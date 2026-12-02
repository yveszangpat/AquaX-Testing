// GENERATED DRAFT from test-tasks/TT-3188-03-overview-metrics.md - #3188 §4.3 Overview metrics
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// METRIC-07 calibrated 2026-12-02 (not run yet); account O1, not Admin (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { OUT_OF_SCOPE, OUT_OF_SCOPE_MARK, addOutOfScope, outOfScopeCopy } from '../support/scope-inject';
import { openPage, row, rows } from '../support/locators';

const TASK = 'TT-3188-03';
void expect; void api; void auth; void saveExchange;

test('TC-3188-METRIC-01 1. Use dataset F1/F2 with many ponds and devices.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Use dataset F1/F2 with many ponds and devices.
  // Expected: Shows the correct total number of farms in scope/filter.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-METRIC-01');
  await page.screenshot({ path: shot(TASK, '01-metric-01-use-dataset-f1-f2-with.png'), fullPage: true });
});

test('TC-3188-METRIC-02 1. Compare the total number of ponds with the backend.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Compare the total number of ponds with the backend.
  // Expected: The pond total is correct, without out-of-scope or duplicate ponds.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-METRIC-02');
  await page.screenshot({ path: shot(TASK, '02-metric-02-compare-the-total-number-of.png'), fullPage: true });
});

test('TC-3188-METRIC-03 1. Ponds exist in "Ổn định" (stable), "Cần chú ý" (attention) and "Nguy cấp" (cr', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Ponds exist in "Ổn định" (stable), "Cần chú ý" (attention) and "Nguy cấp" (critical).
  // Expected: The three status metrics show the correct counts.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-METRIC-03');
  await page.screenshot({ path: shot(TASK, '03-metric-03-ponds-exist-in-on-dinh.png'), fullPage: true });
});

test('TC-3188-METRIC-04 1. Active alerts of several severities exist.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Active alerts of several severities exist.
  // Expected: The number of active alerts is correct for the scope/filter.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-METRIC-04');
  await page.screenshot({ path: shot(TASK, '04-metric-04-active-alerts-of-several-severities.png'), fullPage: true });
});

test('TC-3188-METRIC-05 1. An Offline device exists.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. An Offline device exists.
  // Expected: The number of "Ngoại tuyến" (offline) devices matches the backend connection status.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-METRIC-05');
  await page.screenshot({ path: shot(TASK, '05-metric-05-an-offline-device-exists.png'), fullPage: true });
});

test('TC-3188-METRIC-06 1. One or more metrics have the value 0.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. One or more metrics have the value 0.
  // Expected: The metric still shows 0 and its label, not blank/hidden.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-METRIC-06');
  await page.screenshot({ path: shot(TASK, '06-metric-06-one-or-more-metrics-have.png'), fullPage: true });
});

test('TC-3188-METRIC-07 1. The backend returns F3/P4 metrics in the response.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. The backend returns F3/P4 metrics in the response.
  // Expected: The UI does not render or count out-of-scope data.
  // Account: O1 (OWNER; the draft said Admin, but this is the owner Dashboard). Calibrated 2026-12-02: the real
  // /ponds and /ponds-to-handle responses get one extra pond P4 of farm F3 in the browser (support/scope-inject.ts);
  // nothing is sent to the server. The pond table must keep only the real rows and never show P4.
  await webLogin(page, 'O1');
  const p4 = { id: OUT_OF_SCOPE.pondId, name: OUT_OF_SCOPE.pondName, farmId: OUT_OF_SCOPE.farmId, farmName: OUT_OF_SCOPE.farmName };
  const realPonds = await addOutOfScope(page, 'ponds', (b) => b.data.push(outOfScopeCopy(b.data[0], p4)));
  await addOutOfScope(page, 'ponds-to-handle', (b) => b.data.push(outOfScopeCopy(b.data[0], p4)));
  const loaded = page.waitForResponse(/\/api\/dashboard\/owner\/ponds(\?|$)/);
  await openPage(page, 'dashboard');
  await loaded;
  const real = realPonds().data as { name: string }[];
  test.skip(!real.length, 'O1 has no pond on Dev: nothing to compare with (data Q-19)');
  await expect(row(page, real[0].name)).toBeVisible();
  await page.screenshot({ path: shot(TASK, '07-metric-07-the-backend-returns-f3-p4.png'), fullPage: true });
  await expect(rows(page), 'pond table counts the out-of-scope pond P4').toHaveCount(real.length);
  await expect(page.locator('body'), 'out-of-scope pond P4 / farm F3 is shown').not.toContainText(OUT_OF_SCOPE_MARK);
});

test('TC-3188-METRIC-08 1. Change the farm/time/status filter.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. Change the farm/time/status filter.
  // Expected: Metrics update consistently with the filtered dataset.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-METRIC-08');
  await page.screenshot({ path: shot(TASK, '08-metric-08-change-the-farm-time-status.png'), fullPage: true });
});

test('TC-3188-METRIC-09 [API] 1. The metrics API is loading or returns a stale timestamp.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The metrics API is loading or returns a stale timestamp.
  // Expected: The loading/stale indicator is correct; old numbers are not shown as new without an indicator.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-METRIC-09', token);
  // await saveExchange(TASK, '09-metric-09-the-metrics-api-is-loading.json', req, res);
});

test('TC-3188-METRIC-10 [API] 1. The metrics API fails, then Retry.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The metrics API fails, then Retry.
  // Expected: An error state in the metrics area; Retry reloads the correct scope, not mock/fake zeros.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-METRIC-10', token);
  // await saveExchange(TASK, '10-metric-10-the-metrics-api-fails-then.json', req, res);
});
