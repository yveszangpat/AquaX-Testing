// GENERATED DRAFT from test-tasks/TT-3214-07-error-handling-fallback-history-and-regression.md - #3214 §4.7 Error handling, fallback, history and regression output
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { ROLE_LABEL, OLD_ROLE_TERMS, openUsersWith, roleCell, roleOf } from '../support/users-page';
import { row, rows } from '../support/locators';
import { Json, need } from '../support/api';
import { snap } from '../support/aquax';

const TASK = 'TT-3214-07';
void expect; void api; void auth; void saveExchange;

test('TC-3214-ERR-01 [API] 1. The API returns the unknown role value `Supervisor`.', { tag: ['@P0', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The API returns the unknown role value `Supervisor`.
  // Expected: The UI uses the defined fallback label and logs/monitors it; it does not show raw technical values unless the product allows it.
  // Account: Admin (ADMIN; the draft said O1, but the role labels of other users are on the Admin users page /users).
  // Calibrated 2026-12-02: the role is the badge in the VAI TRÒ column; GET /api/users gives roles: [<internal key>].
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await webLogin(page, 'Admin');
  let odd: Json;
  const users = await openUsersWith(page, (list) => {
    odd = list.find((u) => roleOf(u) === 'MANAGER') ?? list[0];
    odd.roles = ['Supervisor'];
    return list;
  });
  await expect(page.getByRole('heading', { name: 'Quản lý người dùng' }), 'the page crashed').toBeVisible();
  const c = await roleCell(page, odd.id);
  await expect(c, 'the raw value "Supervisor" is shown').not.toContainText(/supervisor/i);
  for (const label of Object.values(ROLE_LABEL)) await expect(c, `the unknown role takes the label "${label}"`).not.toHaveText(label);
  test.info().annotations.push({ type: 'fallback shown', description: JSON.stringify(await c.innerText()) });
  const others = users.filter((u) => u.id !== odd.id);
  for (const [i, u] of others.entries()) {
    const want = ROLE_LABEL[String(roleOf(u)).toUpperCase()];
    if (want) await expect(await roleCell(page, u.id), `role of user #${i + 1} (${roleOf(u)})`).toHaveText(want);
  }
  await snap(page, TASK, '01-err-01-the-api-returns-the-unknown.png');
  expect(errors, 'JavaScript errors').toEqual([]);
});

test('TC-3214-ERR-02 [API] 1. The API returns a null or empty role, or the role field is missing.', { tag: ['@P0', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The API returns a null or empty role, or the role field is missing.
  // Expected: The UI uses the fallback/empty state per policy, does not crash and does not take another row's label.
  // Account: Admin (ADMIN; the draft said O1, but the role labels of other users are on the Admin users page /users).
  // Calibrated 2026-12-02: the role is the badge in the VAI TRÒ column; GET /api/users gives roles: [<internal key>].
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await webLogin(page, 'Admin');
  const broken: Json[] = [];
  const users = await openUsersWith(page, (list) => {
    if (list.length < 3) return list;
    const [a, b, c] = list;
    a.roles = null; b.roles = []; delete c.roles; delete c.role;
    broken.push(a, b, c);
    return list;
  });
  need(broken.length === 3, 'fewer than 3 users on Dev');
  await expect(page.getByRole('heading', { name: 'Quản lý người dùng' }), 'the page crashed').toBeVisible();
  for (const [i, u] of broken.entries()) {
    const c = await roleCell(page, u.id);
    for (const label of Object.values(ROLE_LABEL)) await expect(c, `row #${i + 1} with no role takes the label "${label}"`).not.toHaveText(label);
    await expect(c, `row #${i + 1}: placeholder text leaks`).not.toContainText(/null|undefined|NaN/);
  }
  const others = users.filter((u) => !broken.includes(u));
  for (const [i, u] of others.entries()) {
    const want = ROLE_LABEL[String(roleOf(u)).toUpperCase()];
    if (want) await expect(await roleCell(page, u.id), `role of user #${i + 1} (${roleOf(u)})`).toHaveText(want);
  }
  await snap(page, TASK, '02-err-02-the-api-returns-a-null.png');
  expect(errors, 'JavaScript errors').toEqual([]);
});

test('TC-3214-ERR-03 [API] 1. The API returns legacy `Manager`/`Technician` with the old display label.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The API returns legacy `Manager`/`Technician` with the old display label.
  // Expected: The UI maps by internal key first and shows the new label.
  // Account: Admin (ADMIN; the draft said O1, but the role labels of other users are on the Admin users page /users).
  // Calibrated 2026-12-02: the role is the badge in the VAI TRÒ column; GET /api/users gives roles: [<internal key>].
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await webLogin(page, 'Admin');
  // legacy records: role written as "Manager" / "Technician" with the old display label
  const legacy: Record<string, [string, string]> = { MANAGER: ['Manager', 'Quản lý'], TECHNICIAN: ['Technician', 'Kỹ thuật viên'] };
  const changed: [Json, string][] = [];
  await openUsersWith(page, (list) => list.map((u) => {
    const k = roleOf(u);
    if (!k || !legacy[k]) return u;
    changed.push([u, k]);
    return { ...u, roles: [legacy[k][0]], roleName: legacy[k][1], roleLabel: legacy[k][1] };
  }));
  need(changed.length, 'Dev has no MANAGER / TECHNICIAN user');
  for (const [u, k] of changed) await expect(await roleCell(page, u.id), `legacy ${legacy[k][0]} is not shown as "${ROLE_LABEL[k]}"`).toHaveText(ROLE_LABEL[k]);
  await snap(page, TASK, '03-err-03-the-api-returns-legacy-manager.png');
  expect(errors, 'JavaScript errors').toEqual([]);
});

test('TC-3214-ERR-09 [API] 1. The API responds slowly or errors while the role mapping is loading.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The API responds slowly or errors while the role mapping is loading.
  // Expected: The UI does not crash, does not randomly show the old label, and handles loading/error per design.
  // Account: Admin (ADMIN; the draft said O1, but the role labels of other users are on the Admin users page /users).
  // Calibrated 2026-12-02: the role is the badge in the VAI TRÒ column; GET /api/users gives roles: [<internal key>].
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await webLogin(page, 'Admin');
  // 1) the users list is held back: while it loads no role label (old or new) may be shown for a row
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  await page.route(/\/api\/users(\?|$)/, async (r) => { if (r.request().method() === 'GET') await gate; await r.continue(); });
  await page.goto('/users');
  await expect(page.getByRole('heading', { name: 'Quản lý người dùng' }), 'the page crashed while loading').toBeVisible();
  const main = page.getByRole('main');
  await expect(main.getByText(OLD_ROLE_TERMS), 'an old role label is shown while loading').toHaveCount(0);
  await snap(page, TASK, '09-err-09-the-api-responds-slowly-or.png');
  release();
  await expect(rows(page).first(), 'rows after loading').toBeVisible();
  await page.unrouteAll({ behavior: 'wait' });
  // 2) the users list fails: an error state, no crash, no rows with stale labels
  await page.route(/\/api\/users(\?|$)/, (r) => (r.request().method() === 'GET'
    ? r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'QA simulated error' }) })
    : r.continue()));
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Quản lý người dùng' }), 'the page crashed after the error').toBeVisible();
  await expect(rows(page), 'rows shown although the list failed').toHaveCount(0);
  await expect(main.getByText(OLD_ROLE_TERMS), 'an old role label is shown after the error').toHaveCount(0);
  await expect(page.getByRole('alert').or(main.getByText(/lỗi|không tải|thử lại/i)).first(), 'no error state for the failed list').toBeVisible();
  expect(errors, 'JavaScript errors').toEqual([]);
});
