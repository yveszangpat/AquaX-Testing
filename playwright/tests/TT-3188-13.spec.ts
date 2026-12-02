// GENERATED DRAFT from test-tasks/TT-3188-13-loading-empty-state-error-and-refresh.md - #3188 §4.13 Loading, empty state, error and refresh
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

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

test('TC-3188-COMMON-03 1. All APIs fail.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. All APIs fail.
  // Expected: An overall error state with Retry; no fallback to mock/another account.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-COMMON-03');
  await page.screenshot({ path: shot(TASK, '03-common-03-all-apis-fail.png'), fullPage: true });
});

test('TC-3188-COMMON-04 [API] 1. The water/activity/alert API fails on its own.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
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

test('TC-3188-COMMON-07 [API] 1. API responses arrive out of order or stale.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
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
