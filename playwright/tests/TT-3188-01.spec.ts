// From test-tasks/TT-3188-01-login-role-and-data-scope.md - #3188 §4.1 Login, role and data scope
// AUTH-01, 04, 07 calibrated 2026-12-02 (not run yet). AUTH-02, 03, 05, 08 stay @draft (reasons in each test).
// AUTH-06 is run by the AI agent (SCRIPT-INDEX.md: revoking access changes data).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { account, attachment, uniqueName } from '../support/aquax';
import { ApiClient, Call, Json, anonymous, apiAs, dataOf, expectDenied, expectDeniedOrFiltered, expectNoLeak, expectOk,
  expectOwnContextOnly, expectRejected, expectValidation, idOf, items, keysMatching, mentions, message, need, needAccount,
  record, sleep, today, tokenExpiry, withToken } from '../support/api';
import { Pond, World, activeCrop, createFeeding, createSupportMember, createTicket, creatorOf, deleteIfCreated,
  deleteTicketIfCreated, feedingBody, mergeNamed, named, removeIfCreated, removeSupportMember, supportMember,
  supportMemberBody, testEmail, testPhone, ticket, ticketBody } from '../support/api-world';
import { PAGES, openPage, expectOnPage, navLink, rows, cell } from '../support/locators';
import { LoginPage } from '../pages/LoginPage';
import { snap } from '../support/aquax';
import { DashboardPage } from '../pages/DashboardPage';

const TASK = 'TT-3188-01';
void expect; void api; void auth; void saveExchange;

test('TC-3188-AUTH-01 1. Log in to the website as O1.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. Log in to the website as O1.
  // Expected: Login succeeds and the user lands on the Dashboard.
  // Account: O1 (OWNER). Calibrated 2026-12-02 from the live page (route + page title, WEB-SELECTORS.md).
  await webLogin(page, 'O1', { fresh: true });
  await page.goto('/');
  await expect(page, 'still on the login page').not.toHaveURL(/\/login/i);
  await expectOnPage(page, 'dashboard');
  await page.screenshot({ path: shot(TASK, '01-auth-01-log-in-to-the-website.png'), fullPage: true });
});

test('TC-3188-AUTH-02 1. Log in as O2, who is not a farm owner.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. Log in as O2, who is not a farm owner.
  // Expected: The farm-owner Dashboard is not accessible; a suitable error/redirect is shown.
  // Account: O2 (logged in, not a farm owner).
  needAccount('O2');
  await webLogin(page, 'O2', { fresh: true });
  const ownerData = page.waitForResponse((r) => /\/api\/dashboard\/owner\//.test(r.url()) && r.ok(), { timeout: 8000 }).then(() => true, () => false);
  await page.goto('/dashboard');
  const dash = new DashboardPage(page);
  expect(await ownerData, 'the owner Dashboard API answered O2 with data').toBe(false);
  await expect(dash.title, 'O2 sees the farm-owner Dashboard').toHaveCount(0);
  test.info().annotations.push({ type: 'shown instead', description: page.url() });
  await snap(page, TASK, '02-auth-02-log-in-as-o2-who.png');
});

test('TC-3188-AUTH-03 1. O2 changes the URL/query to open the Dashboard.', { tag: ['@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. O2 changes the URL/query to open the Dashboard.
  // Expected: Backend/UI block access; no Dashboard data is rendered.
  // Account: O2 (not a farm owner) opens the Dashboard URL with O1's farm in the query.
  needAccount('O2');
  const world = await World.load(request);
  const f1 = need((await world.scopeOf(await apiAs(request, 'O1'))).farms[0], 'O1 has no farm');
  await webLogin(page, 'O2', { fresh: true });
  const ownerData = page.waitForResponse((r) => /\/api\/dashboard\/owner\//.test(r.url()) && r.ok(), { timeout: 8000 }).then(() => true, () => false);
  await page.goto(`/dashboard?farmId=${f1.id}&timePreset=LAST_7D&status=ALL`);
  const dash = new DashboardPage(page);
  expect(await ownerData, 'the owner Dashboard API answered O2 with data').toBe(false);
  await expect(dash.title, 'O2 sees the farm-owner Dashboard').toHaveCount(0);
  await expect(page.getByText(f1.name), "O1's farm is rendered for O2").toHaveCount(0);
  await snap(page, TASK, '03-auth-03-o2-changes-the-url-query.png');
});

test('TC-3188-AUTH-04 1. O1 opens the Dashboard with F1/F2.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. O1 opens the Dashboard with F1/F2.
  // Expected: Only farms, ponds, devices, alerts and activity in O1's scope are shown.
  // Account: O1 (OWNER). O1's farm comes from AQX_DATA_FARM_NAME in the env file.
  const farm = process.env.AQX_DATA_FARM_NAME ?? '';
  test.skip(!farm, 'AQX_DATA_FARM_NAME is empty in the env file: no farm to compare the Dashboard with');
  await webLogin(page, 'O1');
  await openPage(page, 'dashboard');
  // An owner sees only the Dashboard in the side menu, no admin pages.
  for (const other of ['users', 'farms', 'ponds', 'devices'] as const) await expect(navLink(page, other)).toHaveCount(0);
  // Every pond row of the Dashboard table belongs to O1's farm (the farm name is under the pond name).
  const all = rows(page);
  // an empty table would let the loop below check nothing and pass
  await expect(all, 'Dashboard table has no pond row to check').not.toHaveCount(0);
  const n = await all.count();
  for (let i = 0; i < n; i++) {
    await expect(await cell(all.nth(i), 'Ao nuôi'), `row ${i + 1} is outside O1's farm`).toContainText(farm);
  }
  await page.screenshot({ path: shot(TASK, '04-auth-04-o1-opens-the-dashboard-with.png'), fullPage: true });
});

test('TC-3188-AUTH-05 [API] 1. Modify the filter/query/API request to fetch F3/P4.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Modify the filter/query/API request to fetch F3/P4.
  // Expected: The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '05-auth-05-modify-the-filter-query-api.json', o1);
  const scope = await world.scopeOf(o1);
  const f3 = need(scope.outFarms[0], "a farm outside O1's scope (F3) on Dev");
  const foreign = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  for (const section of ['summary', 'filters', 'ponds', 'ponds-to-handle', 'farm-health', 'alerts', 'devices', 'activities']) {
    const c = await o1.get(`/api/dashboard/owner/${section}`, { farmId: f3.id, timePreset: 'TODAY', status: 'ALL' });
    expectDeniedOrFiltered(c, foreign, `Dashboard ${section} asked for F3`);
  }
  expectDenied(await o1.get(`/api/dashboard/owner/farms/${f3.id}`), 'farm drawer of F3');
  const p4 = need(scope.outPonds[0], "a pond outside O1's scope (P4) on Dev");
  expectDenied(await o1.get(`/api/dashboard/owner/ponds/${p4.id}`), 'pond drawer of P4');
});

test('TC-3188-AUTH-06 1. Revoke access to F1 or P1, then reload the Dashboard.', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Revoke access to F1 or P1, then reload the Dashboard.
  // Expected: Data no longer permitted is removed on the next load; filters/lists/counts follow the new scope.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-AUTH-06');
  await page.screenshot({ path: shot(TASK, '06-auth-06-revoke-access-to-f1-or.png'), fullPage: true });
});

test('TC-3188-AUTH-07 1. The session expires while viewing the Dashboard.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. The session expires while viewing the Dashboard.
  // Expected: Asks to log in again; no other user's cache or old data outside policy is shown.
  // Account: O1 (OWNER) — the Dashboard is the owner's page; Admin lands on /users. Own fresh login, so the
  // saved session in .auth/ stays valid for other tests. Expiry is simulated by removing the session the web
  // keeps (localStorage aquax.auth.token / aquax.auth.user, seen 2026-12-02) and its cookies.
  await webLogin(page, 'O1', { fresh: true });
  await openPage(page, 'dashboard');
  await page.evaluate(() => { localStorage.removeItem('aquax.auth.token'); localStorage.removeItem('aquax.auth.user'); });
  await page.context().clearCookies();
  await page.reload();
  await expect(page).toHaveURL(/\/login/i);
  await expect(new LoginPage(page).email).toBeVisible();
  await expect(page.getByRole('heading', { name: PAGES.dashboard.title })).toHaveCount(0);
  await expect(rows(page)).toHaveCount(0);
  await page.screenshot({ path: shot(TASK, '07-auth-07-the-session-expires-while-viewing.png'), fullPage: true });
});

test('TC-3188-AUTH-08 1. O1 has no assigned farm/pond.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs an owner account with no farm or pond (Q-19); O1 has a farm.
  // 1. O1 has no assigned farm/pond.
  // Expected: The Dashboard shows a suitable empty state, without mock data or another account's data.
  // Account: O1 (OWNER)
  await webLogin(page, 'O1');
  notAutomated('TC-3188-AUTH-08');
  await page.screenshot({ path: shot(TASK, '08-auth-08-o1-has-no-assigned-farm.png'), fullPage: true });
});
