// GENERATED DRAFT from test-tasks/TT-3214-01-role-mapping-and-internal-data.md - #3214 §4.1 Role mapping and internal data
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { account, attachment, uniqueName } from '../support/aquax';
import { ApiClient, Call, Json, anonymous, apiAs, dataOf, expectDenied, expectDeniedOrFiltered, expectNoLeak, expectOk,
  expectOwnContextOnly, expectRejected, expectValidation, idOf, items, keysMatching, mentions, message, need, needAccount,
  record, sleep, today, tokenExpiry, withToken } from '../support/api';
import { Pond, World, activeCrop, createFeeding, createSupportMember, createTicket, creatorOf, deleteIfCreated,
  deleteTicketIfCreated, feedingBody, mergeNamed, named, removeIfCreated, removeSupportMember, supportMember,
  supportMemberBody, testEmail, testPhone, ticket, ticketBody } from '../support/api-world';
import { ROLE_LABEL, OLD_ROLE_TERMS, openUsers, openUsersWith, roleCell, roleOf } from '../support/users-page';
import { openPage, row } from '../support/locators';
import { snap } from '../support/aquax';

const TASK = 'TT-3214-01';
void expect; void api; void auth; void saveExchange;

test('TC-3214-MAP-05 [API] 1. Call the API before and after the release and check P1\'s role key.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Call the API before and after the release and check P1's role key.
  // Expected: The internal role key is still Manager. The API contract and query values are unchanged.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '05-map-05-call-the-api-before-and.json', o1);
  const c = await o1.get('/api/users/owner/support-team', { role: 'SUPPORT' });
  expectOk(c, 'member list');
  const list = items(c.body);
  need(list.length, 'O1 has no Hỗ trợ viên on Dev');
  for (const m of list) expect(m.roles ?? [m.role], `role key of ${m.fullName ?? m.id}`).toContain('MANAGER');
  expect(c.text, 'display label sent as the role key').not.toMatch(/"roles?"\s*:\s*\[?\s*"Hỗ trợ viên"/);
  test.info().annotations.push({ type: 'compare', description: 'before / after the release: compare this attachment with the one of the previous build' });
});

test('TC-3214-MAP-06 [API] 1. Call the API before and after the release and check P2\'s role key.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Call the API before and after the release and check P2's role key.
  // Expected: The internal role key is still Technician. The API contract and query values are unchanged.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '06-map-06-call-the-api-before-and.json', o1);
  const c = await o1.get('/api/users/owner/support-team', { role: 'TECHNICIAN' });
  expectOk(c, 'member list');
  const list = items(c.body);
  need(list.length, 'O1 has no Kỹ thuật tại hồ on Dev');
  for (const m of list) expect(m.roles ?? [m.role], `role key of ${m.fullName ?? m.id}`).toContain('TECHNICIAN');
  expect(c.text, 'display label sent as the role key').not.toMatch(/"roles?"\s*:\s*\[?\s*"Kỹ thuật tại hồ"/);
  test.info().annotations.push({ type: 'compare', description: 'before / after the release: compare this attachment with the one of the previous build' });
});

test('TC-3214-MAP-09 [API] 1. The API returns raw values Manager and Technician from several endpoints.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The API returns raw values Manager and Technician from several endpoints.
  // Expected: The UI maps to the new label for every endpoint and never shows the raw enum.
  // Account: Admin (ADMIN; the draft said O1, but the role labels of other users are on the Admin users page /users).
  // Calibrated 2026-12-02: the role is the badge in the VAI TRÒ column; GET /api/users gives roles: [<internal key>].
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await webLogin(page, 'Admin');
  // real data: the backend returns the internal keys MANAGER / TECHNICIAN; every place that shows a user's role must
  // show the new label (users list, and the user's own page)
  const users = await openUsers(page);
  need(users.some((u) => roleOf(u) === 'MANAGER') && users.some((u) => roleOf(u) === 'TECHNICIAN'), 'Dev has no MANAGER or no TECHNICIAN user');
  for (const [i, u] of users.entries()) {
    const want = ROLE_LABEL[String(roleOf(u)).toUpperCase()];
    if (want) await expect(await roleCell(page, u.id), `role of user #${i + 1} (${roleOf(u)})`).toHaveText(want);
  }
  const raw = page.getByRole('main').getByText(/^(MANAGER|TECHNICIAN|Manager|Technician)$/);
  await expect(raw, 'raw role values shown on /users').toHaveCount(0);
  await snap(page, TASK, '09-map-09-the-api-returns-raw-values.png');
  for (const role of ['MANAGER', 'TECHNICIAN']) {
    const u = users.find((x) => roleOf(x) === role)!;
    await row(page, u.id).getByRole('button', { name: /^Chỉnh sửa/ }).click();
    await expect(page.getByRole('main'), `${role}: the edit page shows the raw value`).not.toContainText(new RegExp(`\\b${role}\\b`, 'i'));
    await expect(page.getByRole('main'), `${role}: the edit page does not show "${ROLE_LABEL[role]}"`).toContainText(ROLE_LABEL[role]);
    await openPage(page, 'users');
  }
  expect(errors, 'JavaScript errors').toEqual([]);
});

test('TC-3214-MAP-10 [API] 1. The API returns legacy values compatible with Manager/Technician, including d', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The API returns legacy values compatible with Manager/Technician, including data with the old display text.
  // Expected: The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope.
  // Account: Admin (ADMIN; the draft said O1, but the role labels of other users are on the Admin users page /users).
  // Calibrated 2026-12-02: the role is the badge in the VAI TRÒ column; GET /api/users gives roles: [<internal key>].
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await webLogin(page, 'Admin');
  // legacy data: the same users carry the old display text next to the internal key (in the browser only)
  const old: Record<string, string> = { MANAGER: 'Quản lý', TECHNICIAN: 'Kỹ thuật viên' };
  const users = await openUsersWith(page, (list) => list.map((u) => {
    const k = roleOf(u);
    return k && old[k] ? { ...u, roleName: old[k], roleLabel: old[k], roleDisplayName: old[k] } : u;
  }));
  need(users.some((u) => old[roleOf(u) ?? '']), 'Dev has no MANAGER / TECHNICIAN user');
  for (const [i, u] of users.entries()) {
    const want = ROLE_LABEL[String(roleOf(u)).toUpperCase()];
    if (want) await expect(await roleCell(page, u.id), `role of user #${i + 1} (${roleOf(u)})`).toHaveText(want);
  }
  await snap(page, TASK, '10-map-10-the-api-returns-legacy-values.png');
  const text = await page.getByRole('main').innerText();
  const hits = text.split('\n').map((l) => l.trim()).filter((l) => OLD_ROLE_TERMS.test(l) && l !== 'Quản lý người dùng');
  expect(hits, 'old role terms shown on /users ("Quản lý", "KTV", "Kỹ thuật viên")').toEqual([]);
  expect(errors, 'JavaScript errors').toEqual([]);
});
