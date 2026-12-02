// GENERATED DRAFT from test-tasks/TT-3188-01-login-role-and-data-scope.md - #3188 §4.1 Login, role and data scope
// AUTH-01, 04, 07 calibrated 2026-12-02 (not run yet). AUTH-02, 03, 05, 08 stay @draft (reasons in each test).
// AUTH-06 is run by the AI agent (SCRIPT-INDEX.md: revoking access changes data).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { PAGES, openPage, expectOnPage, navLink, rows, cell } from '../support/locators';
import { LoginPage } from '../pages/LoginPage';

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

test('TC-3188-AUTH-02 1. Log in as O2, who is not a farm owner.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs account O2 (not a farm owner), not in the env file yet (Q-19).
  // 1. Log in as O2, who is not a farm owner.
  // Expected: The farm-owner Dashboard is not accessible; a suitable error/redirect is shown.
  // Account: O2 (O2)
  await webLogin(page, 'O2');
  notAutomated('TC-3188-AUTH-02');
  await page.screenshot({ path: shot(TASK, '02-auth-02-log-in-as-o2-who.png'), fullPage: true });
});

test('TC-3188-AUTH-03 1. O2 changes the URL/query to open the Dashboard.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs account O2 (not a farm owner), not in the env file yet (Q-19).
  // 1. O2 changes the URL/query to open the Dashboard.
  // Expected: Backend/UI block access; no Dashboard data is rendered.
  // Account: O2 (O2)
  await webLogin(page, 'O2');
  notAutomated('TC-3188-AUTH-03');
  await page.screenshot({ path: shot(TASK, '03-auth-03-o2-changes-the-url-query.png'), fullPage: true });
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

test('TC-3188-AUTH-05 [API] 1. Modify the filter/query/API request to fetch F3/P4.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: API call needs Q-18 permission, AQX_API_BASE and the F3/P4 IDs (AQX_DATA_*).
  // 1. Modify the filter/query/API request to fetch F3/P4.
  // Expected: The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-AUTH-05', token);
  // await saveExchange(TASK, '05-auth-05-modify-the-filter-query-api.json', req, res);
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
