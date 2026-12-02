// GENERATED DRAFT from test-tasks/TT-3188-03-overview-metrics.md - #3188 §4.3 Overview metrics
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// METRIC-07 rewritten 2026-12-02 after review: checks the real data the backend sends O1 (page traffic), not
// injected data; data scope is the backend's job. Account O1 (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { openDashboardWithData, ownerScope } from '../support/dashboard-data';
import { DashboardPage } from '../pages/DashboardPage';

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
  // Account: O1 (OWNER). Checks the backend's real responses: every pond belongs to O1's farms, the summary counts
  // only those farms and ponds, and the page shows the summary values.
  await webLogin(page, 'O1');
  const data = await openDashboardWithData(page);
  const scope = ownerScope(data);
  test.info().annotations.push({ type: 'scope', description: `O1's farms from ${scope.source}: ${scope.ids.size}` });
  expect(scope.ids.size, 'O1 has no farm in scope: nothing to check').toBeGreaterThan(0);
  const outside = data.ponds.filter((p) => !scope.ids.has(p.farmId)).map((p) => `${p.name} (farm ${p.farmName})`);
  expect(outside, 'ponds outside O1\'s farms in /ponds').toEqual([]);
  const s = data.summary.summary;
  expect(s.totalFarms, 'summary counts farms outside O1').toBe(scope.ids.size);
  expect(s.totalPonds, 'summary pond count differs from the farms\' pond counts').toBe(data.farmHealth.reduce((n, f) => n + f.pondCount, 0));
  expect(s.offlineDevices, 'summary offline devices differ from the device section').toBe(data.devices.offline);
  const dashboard = new DashboardPage(page);
  for (const f of ['totalFarms', 'totalPonds', 'activeAlerts', 'offlineDevices'] as const) {
    await expect(dashboard.main, `metric ${f} on the page`).toContainText(dashboard.metricText(f, s[f]));
  }
  await page.screenshot({ path: shot(TASK, '07-metric-07-the-backend-returns-f3-p4.png'), fullPage: true });
});

test('TC-3188-METRIC-08 1. Change the farm/time/status filter.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Change the farm/time/status filter.
  // Expected: Metrics update consistently with the filtered dataset.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-METRIC-08');
  await page.screenshot({ path: shot(TASK, '08-metric-08-change-the-farm-time-status.png'), fullPage: true });
});

test('TC-3188-METRIC-09 [API] 1. The metrics API is loading or returns a stale timestamp.', { tag: ['@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the web Dashboard reacts when an API is slow, fails or
  // answers out of order. It can be scripted with page.route like TC-3188-COMMON-03 (no Q-18 needed): next step of
  // the web P1 work.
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

test('TC-3188-METRIC-10 [API] 1. The metrics API fails, then Retry.', { tag: ['@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the web Dashboard reacts when an API is slow, fails or
  // answers out of order. It can be scripted with page.route like TC-3188-COMMON-03 (no Q-18 needed): next step of
  // the web P1 work.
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
