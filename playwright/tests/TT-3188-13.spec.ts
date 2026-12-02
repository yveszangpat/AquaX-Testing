// GENERATED DRAFT from test-tasks/TT-3188-13-loading-empty-state-error-and-refresh.md - #3188 §4.13 Loading, empty state, error and refresh
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// COMMON-03 calibrated 2026-12-02 (not run yet); account O1, not Admin (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { openPage, rows } from '../support/locators';

const TASK = 'TT-3188-13';
void expect; void api; void auth; void saveExchange;

test('TC-3188-COMMON-01 1. Open the Dashboard while APIs are pending.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the Dashboard while APIs are pending.
  // Expected: A loading state is shown; old numbers are not shown as new data when freshness is missing.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-COMMON-01');
  await page.screenshot({ path: shot(TASK, '01-common-01-open-the-dashboard-while-apis.png'), fullPage: true });
});

test('TC-3188-COMMON-02 1. One section finishes loading before others.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. One section finishes loading before others.
  // Expected: Successful sections display independently; the whole Dashboard does not go blank.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-COMMON-02');
  await page.screenshot({ path: shot(TASK, '02-common-02-one-section-finishes-loading-before.png'), fullPage: true });
});

test('TC-3188-COMMON-03 1. All APIs fail.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. All APIs fail.
  // Expected: An overall error state with Retry; no fallback to mock/another account.
  // Account: O1 (OWNER; the draft said Admin, but this is the owner Dashboard). Calibrated 2026-12-02: every API
  // call of the page is aborted in the browser (nothing reaches the server). Error text and button seen on Dev with
  // a snapshot: role "alert" with "Không tải được …" and button "Thử lại".
  // Note 2026-12-02 (snapshot, not a test run): the page showed one error per section (8 alerts), not one overall
  // error state. The assertion keeps the task's expected result; ask the BA if per-section errors are accepted.
  await webLogin(page, 'O1');
  await page.route(/\/api\//, (route) => route.abort());
  await openPage(page, 'dashboard');
  const errors = page.getByRole('alert');
  await expect(errors.first()).toBeVisible();
  await page.screenshot({ path: shot(TASK, '03-common-03-all-apis-fail.png'), fullPage: true });
  await expect(errors, 'one overall error state').toHaveCount(1);
  await expect(errors.getByRole('button', { name: /thử lại|retry/i })).toBeVisible();
  await expect(rows(page), 'data rows shown although every API failed').toHaveCount(0);
});

test('TC-3188-COMMON-04 [API] 1. The water/activity/alert API fails on its own.', { tag: ['@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the web Dashboard reacts when an API is slow, fails or
  // answers out of order. It can be scripted with page.route like TC-3188-COMMON-03 (no Q-18 needed): next step of
  // the web P1 work.
  // 1. The water/activity/alert API fails on its own.
  // Expected: Only the failing section shows an error; successful metrics/sections remain usable.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-COMMON-04', token);
  // await saveExchange(TASK, '04-common-04-the-water-activity-alert-api.json', req, res);
});

test('TC-3188-COMMON-05 1. Retry of the failed section succeeds.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Retry of the failed section succeeds.
  // Expected: Data is in the correct scope/filter, without duplicates and without losing filter choices.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-COMMON-05');
  await page.screenshot({ path: shot(TASK, '05-common-05-retry-of-the-failed-section.png'), fullPage: true });
});

test('TC-3188-COMMON-06 1. Refresh after the backend updated data.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Refresh after the backend updated data.
  // Expected: Metrics/lists/activity/status update with the new data; valid filters are kept.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-COMMON-06');
  await page.screenshot({ path: shot(TASK, '06-common-06-refresh-after-the-backend-updated.png'), fullPage: true });
});

test('TC-3188-COMMON-07 [API] 1. API responses arrive out of order or stale.', { tag: ['@generated', '@draft', '@P0', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the web Dashboard reacts when an API is slow, fails or
  // answers out of order. It can be scripted with page.route like TC-3188-COMMON-03 (no Q-18 needed): next step of
  // the web P1 work.
  // 1. API responses arrive out of order or stale.
  // Expected: The Dashboard uses the latest version/timestamp; old responses do not overwrite new data.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-COMMON-07', token);
  // await saveExchange(TASK, '07-common-07-api-responses-arrive-out-of.json', req, res);
});

test('TC-3188-COMMON-08 1. A null/invalid value in one metric/card.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. A null/invalid value in one metric/card.
  // Expected: A suitable placeholder; other metrics are not affected and the UI does not crash.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-COMMON-08');
  await page.screenshot({ path: shot(TASK, '08-common-08-a-null-invalid-value-in.png'), fullPage: true });
});
