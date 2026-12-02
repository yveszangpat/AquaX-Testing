// GENERATED DRAFT from test-tasks/TT-3214-04-logic-permission-and-backward-compatibility-preserved.md - #3214 §4.4 Logic, permission and backward compatibility preserved
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// LOGIC-18 calibrated 2026-12-02 with support/scan.ts (read-only page scan); LOGIC-16 on /users as Admin.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { account, attachment, uniqueName } from '../support/aquax';
import { ApiClient, Call, Json, anonymous, apiAs, dataOf, expectDenied, expectDeniedOrFiltered, expectNoLeak, expectOk,
  expectOwnContextOnly, expectRejected, expectValidation, idOf, items, keysMatching, mentions, message, need, needAccount,
  record, sleep, today, tokenExpiry, withToken } from '../support/api';
import { Pond, World, activeCrop, createFeeding, createSupportMember, createTicket, creatorOf, deleteIfCreated,
  deleteTicketIfCreated, feedingBody, mergeNamed, named, removeIfCreated, removeSupportMember, supportMember,
  supportMemberBody, testEmail, testPhone, ticket, ticketBody } from '../support/api-world';
import { readAdminPages, findOnPages } from '../support/scan';
import { snap } from '../support/aquax';
import { openPage, row, rows, selectShowing } from '../support/locators';
import { ROLE_LABEL, openUsers, openUsersWith, roleCell, roleOf } from '../support/users-page';

const TASK = 'TT-3214-04';
void expect; void api; void auth; void saveExchange;

test('TC-3214-LOGIC-05 [API] 1. Choose "Hỗ trợ viên" in the role selector and intercept the request.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Choose "Hỗ trợ viên" in the role selector and intercept the request.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The request sends the internal value Manager, not the string "Hỗ trợ viên", in the role key field unless the contract requires it.
  // Account: O1 (OWNER)
  // API half: the backend refuses the display label as a role value. The web half (the value the /users/create form
  // sends) is a web case for selector calibration.
  const admin = await apiAs(request, 'Admin');
  record(TASK, '05-logic-05-choose-ho-tro-vien-in.json', admin);
  record(TASK, '06-logic-05-api-response.json', admin);
  const c = await admin.post('/api/users', { email: testEmail(), fullName: uniqueName('QA-API'), phone: testPhone(), role: 'Hỗ trợ viên' });
  deleteIfCreated(admin, cleanup, c, (id) => `/api/users/${id}`);
  expectValidation(c, /role/, 'create a user with role "Hỗ trợ viên"');
});

test('TC-3214-LOGIC-06 [API] 1. Choose "Kỹ thuật tại hồ" in the role selector and intercept the request.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Choose "Kỹ thuật tại hồ" in the role selector and intercept the request.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The request sends the internal value Technician. The display label is not sent as the database/API value.
  // Account: O1 (OWNER)
  // API half: the backend refuses the display label as a role value. The web half (the value the /users/create form
  // sends) is a web case for selector calibration.
  const admin = await apiAs(request, 'Admin');
  record(TASK, '07-logic-06-choose-ky-thuat-tai-ho.json', admin);
  record(TASK, '08-logic-06-api-response.json', admin);
  const c = await admin.post('/api/users', { email: testEmail(), fullName: uniqueName('QA-API'), phone: testPhone(), role: 'Kỹ thuật tại hồ' });
  deleteIfCreated(admin, cleanup, c, (id) => `/api/users/${id}`);
  expectValidation(c, /role/, 'create a user with role "Kỹ thuật tại hồ"');
});

test('TC-3214-LOGIC-16 1. Render other roles such as Admin or "Chủ hộ tôm" (farm owner).', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Render other roles such as Admin or "Chủ hộ tôm" (farm owner).
  // Expected: Labels and behaviour of other roles are not changed by mistake.
  // Account: Admin (ADMIN). Calibrated 2026-12-02. Names of the other roles per the test plan §3.2: ADMIN
  // "Quản trị hệ thống", OWNER "Chủ hộ tôm". Where the web shows them (seen on Dev): the role badge in the "VAI TRÒ"
  // column of /users (owners), the role filter of /users, and the Admin's own role in the account menu.
  await webLogin(page, 'Admin');
  const isUsers = (r: { url(): string; request(): { method(): string } }) => /\/api\/users(\?|$)/.test(r.url()) && r.request().method() === 'GET';
  const first = page.waitForResponse(isUsers);
  await openPage(page, 'users');
  const users: Json[] = items(await (await first).json());
  const owners = users.filter((u) => (u.roles ?? [u.role]).includes('OWNER'));
  need(owners.length, 'no OWNER user in the Admin users list on Dev');
  for (const [i, u] of owners.entries()) {
    await expect(row(page, u.id).getByText(/^Chủ hộ/), `role badge of owner #${i + 1}`).toHaveText('Chủ hộ tôm');
  }
  await expect(page.getByRole('button', { name: 'Mở menu tài khoản' }), "Admin's own role label").toContainText(/quản trị hệ thống/i);
  await snap(page, TASK, '18-logic-16-render-other-roles-such-as.png');
  // behaviour: filtering by the owner role still lists exactly the owners
  await selectShowing(page.getByRole('main'), 'Tất cả vai trò').click();
  const filtered = page.waitForResponse(isUsers);
  await page.getByRole('option', { name: /^Chủ hộ/ }).or(page.getByTitle(/^Chủ hộ/)).last().click();
  const shown: Json[] = items(await (await filtered).json());
  expect(shown.filter((u) => !(u.roles ?? [u.role]).includes('OWNER')).length, 'the owner role filter lists other roles').toBe(0);
  expect(shown.length, 'the owner role filter misses owners').toBe(owners.length);
  await expect(rows(page), 'rows shown for the owner role filter').toHaveCount(owners.length);
});

test('TC-3214-LOGIC-17 [API] 1. The API returns Manager, Technician and other valid roles in one response.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The API returns Manager, Technician and other valid roles in one response.
  // Expected: The UI maps each role correctly; it does not crash or carry the previous row's label to the next row.
  // Account: Admin (ADMIN; the draft said O1, but the role labels of other users are on the Admin users page /users).
  // Calibrated 2026-12-02: the role is the badge in the VAI TRÒ column; GET /api/users gives roles: [<internal key>].
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await webLogin(page, 'Admin');
  // one response with Manager, Technician and other roles, then the same rows in the reverse order: every row keeps
  // its own label (no label carried to the next row)
  let users = await openUsers(page);
  need(new Set(users.map(roleOf)).size >= 3, 'Dev users list has fewer than 3 different roles');
  for (const [i, u] of users.entries()) {
    const want = ROLE_LABEL[String(roleOf(u)).toUpperCase()];
    if (want) await expect(await roleCell(page, u.id), `role of user #${i + 1} (${roleOf(u)})`).toHaveText(want);
  }
  await snap(page, TASK, '19-logic-17-the-api-returns-manager-technician.png');
  users = await openUsersWith(page, (list) => list.reverse());
  for (const [i, u] of users.entries()) {
    const want = ROLE_LABEL[String(roleOf(u)).toUpperCase()];
    if (want) await expect(await roleCell(page, u.id), `role of user #${i + 1} (${roleOf(u)})`).toHaveText(want);
  }
  expect(errors, 'JavaScript errors').toEqual([]);
});

test('TC-3214-LOGIC-18 1. Check the browser console/network/UI tests after the mapping change.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. Check the browser console/network/UI tests after the mapping change.
  // Expected: No JavaScript errors, missing translation keys, undefined labels or raw enums rendered directly.
  // Account: Admin (ADMIN). Written 2026-12-02, not run yet. Read-only: opens every admin page (support/scan.ts);
  // the generated tag @writes-data was wrong for these steps.
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text().slice(0, 200)}`); });
  page.on('pageerror', (e) => errors.push(`page error: ${e.message.slice(0, 200)}`));
  page.on('response', (r) => { if (r.status() >= 500) errors.push(`HTTP ${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`); });
  await webLogin(page, 'Admin');
  test.setTimeout(240_000); // opens about 12 admin pages one after another
  const pages = await readAdminPages(page);
  expect(findOnPages(pages, (p) => p.text.match(/\bundefined\b|\bnull\b|\bNaN\b/g) ?? []), 'undefined / null / NaN shown').toEqual([]);
  expect(findOnPages(pages, (p) => p.labels.filter((l) => /^(OWNER|MANAGER|TECHNICIAN|ADMIN)$/.test(l))), 'raw role enums shown').toEqual([]);
  expect(findOnPages(pages, (p) => p.labels.filter((l) => /^[a-z][A-Za-z]*(\.[A-Za-z_]+){2,}$/.test(l))), 'translation keys shown').toEqual([]);
  expect(errors, 'browser errors while opening the admin pages').toEqual([]);
  await page.screenshot({ path: shot(TASK, '20-logic-18-check-the-browser-console-network.png'), fullPage: true });
});

test('TC-3214-LOGIC-19 [API] 1. Log in as HV-0 and open the pond list.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs accounts HV-0, HV-1 and HV-N (Q-19).
  // 1. Log in as HV-0 and open the pond list.
  // 2. Log in as HV-1, open the pond list, then open P1's detail.
  // 3. As HV-1, edit the deep link/request to P2's pondId.
  // 4. Log in as HV-N and open the pond list.
  // Expected: Data scope at all three boundary values (0, 1, all) is the same as before the release; only the role label changes.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3214-LOGIC-19', token);
  // await saveExchange(TASK, '23-logic-19-as-hv-1-edit-the.json', req, res);
});
