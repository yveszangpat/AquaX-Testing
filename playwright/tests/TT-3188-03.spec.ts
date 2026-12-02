// From test-tasks/TT-3188-03-overview-metrics.md - #3188 §4.3 Overview metrics
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
// METRIC-07 rewritten 2026-12-02 after review: checks the real data the backend sends O1 (page traffic), not
// injected data; data scope is the backend's job. Account O1 (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { openDashboardWithData, ownerScope } from '../support/dashboard-data';
import { DashboardPage } from '../pages/DashboardPage';
import { Json, apiAs, need } from '../support/api';
import { World } from '../support/api-world';
import { snap } from '../support/aquax';
import { ALL_FARMS, TIME_PRESETS, STATUSES, SUMMARY_METRICS, SummaryField } from '../pages/DashboardPage';
import { failSection, farmF1, loadSections, openDashboard, vnTime } from '../support/dashboard-data';

const TASK = 'TT-3188-03';
void expect; void api; void auth; void saveExchange;

test('TC-3188-METRIC-01 1. Use dataset F1/F2 with many ponds and devices.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Use dataset F1/F2 with many ponds and devices.
  // Expected: Shows the correct total number of farms in scope/filter.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const s = d.summary.data.summary;
  expect(s.totalFarms, "total farms differs from O1's farms in Admin's data").toBe(scope.farms.length);
  await expect(dash.main, 'metric on the page').toContainText(dash.metricText('totalFarms', s.totalFarms));
  await snap(page, TASK, '01-metric-01-use-dataset-f1-f2-with.png');
});

test('TC-3188-METRIC-02 1. Compare the total number of ponds with the backend.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Compare the total number of ponds with the backend.
  // Expected: The pond total is correct, without out-of-scope or duplicate ponds.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const s = d.summary.data.summary;
  const ids = d.ponds.data.map((p: Json) => p.id);
  expect(ids.length, 'duplicate ponds in the list').toBe(new Set(ids).size);
  const inScope = new Set(scope.ponds.map((p) => p.id));
  expect(d.ponds.data.filter((p: Json) => !inScope.has(p.id)).map((p: Json) => p.name), 'ponds outside O1').toEqual([]);
  expect(s.totalPonds, "total ponds differs from O1's ponds in Admin's data").toBe(scope.ponds.length);
  expect(s.totalPonds, 'total ponds differs from the pond list').toBe(ids.length);
  await expect(dash.main, 'metric on the page').toContainText(dash.metricText('totalPonds', s.totalPonds));
  await snap(page, TASK, '02-metric-02-compare-the-total-number-of.png');
});

test('TC-3188-METRIC-03 1. Ponds exist in "Ổn định" (stable), "Cần chú ý" (attention) and "Nguy cấp" (cr', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Ponds exist in "Ổn định" (stable), "Cần chú ý" (attention) and "Nguy cấp" (critical).
  // Expected: The three status metrics show the correct counts.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const s = d.summary.data.summary;
  const count = (st: string) => d.ponds.data.filter((p: Json) => p.status === st).length;
  expect([s.stablePonds, s.attentionPonds, s.criticalPonds], 'stable / attention / critical counts differ from the pond statuses').toEqual([count('STABLE'), count('ATTENTION'), count('CRITICAL')]);
  for (const f of ['stablePonds', 'attentionPonds', 'criticalPonds'] as const) await expect(dash.main, `metric ${f}`).toContainText(dash.metricText(f, s[f]));
  const present = ['STABLE', 'ATTENTION', 'CRITICAL'].filter((st) => count(st) > 0);
  test.info().annotations.push({ type: 'statuses on Dev', description: present.join(', ') + (present.length < 3 ? ' (not all three exist: counts of 0 checked)' : '') });
  await snap(page, TASK, '03-metric-03-ponds-exist-in-on-dinh.png');
});

test('TC-3188-METRIC-04 1. Active alerts of several severities exist.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Active alerts of several severities exist.
  // Expected: The number of active alerts is correct for the scope/filter.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const s = d.summary.data.summary;
  // reference: Admin's alert list of O1's farms, every alert not resolved or closed
  let active = 0;
  for (const f of scope.farms) active += (await world.records('/api/alerts', { farmId: f.id, take: 100 })).filter((a: Json) => !['RESOLVED', 'CLOSED'].includes(a.status)).length;
  expect(s.activeAlerts, "active alerts differ from Admin's alert list (status not RESOLVED / CLOSED)").toBe(active);
  expect(s.activeAlerts, "active alerts differ from the farms' alert counts").toBe(d['farm-health'].data.reduce((n: number, f: Json) => n + f.alertCount, 0));
  await expect(dash.main, 'metric on the page').toContainText(dash.metricText('activeAlerts', s.activeAlerts));
  await snap(page, TASK, '04-metric-04-active-alerts-of-several-severities.png');
});

test('TC-3188-METRIC-05 1. An Offline device exists.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. An Offline device exists.
  // Expected: The number of "Ngoại tuyến" (offline) devices matches the backend connection status.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const s = d.summary.data.summary;
  // reference: Admin's device list of O1's ponds, by connection status
  const devices = (await Promise.all(scope.ponds.map((p) => world.devicesOf(p.id)))).flat();
  need(devices.length, 'O1 has no device on Dev');
  const conn = (x: Json) => x.connectionStatus ?? x.connection ?? x.status;
  const offline = devices.filter((x) => conn(x) === 'OFFLINE').length;
  test.info().annotations.push({ type: 'devices', description: `${devices.length} devices of O1, ${offline} offline (Admin)` });
  expect(s.offlineDevices, 'offline devices differ from the connection status in Admin\'s device list').toBe(offline);
  expect(s.offlineDevices, 'offline devices differ from the device section').toBe(d.devices.data.offline);
  await expect(dash.main, 'metric on the page').toContainText(dash.metricText('offlineDevices', s.offlineDevices));
  await snap(page, TASK, '05-metric-05-an-offline-device-exists.png');
});

test('TC-3188-METRIC-06 1. One or more metrics have the value 0.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. One or more metrics have the value 0.
  // Expected: The metric still shows 0 and its label, not blank/hidden.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const s = d.summary.data.summary;
  const zeros = (Object.keys(SUMMARY_METRICS) as SummaryField[]).filter((k) => s[k] === 0);
  need(zeros.length, 'no overview metric is 0 on Dev today');
  for (const k of zeros) await expect(dash.main, `metric ${SUMMARY_METRICS[k]} = 0 is hidden or blank`).toContainText(dash.metricText(k, 0));
  await snap(page, TASK, '06-metric-06-one-or-more-metrics-have.png');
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

test('TC-3188-METRIC-08 1. Change the farm/time/status filter.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Change the farm/time/status filter.
  // Expected: Metrics update consistently with the filtered dataset.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  const steps: [string, string][] = [[TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D], [STATUSES.ALL, STATUSES.CRITICAL], [ALL_FARMS, f1.name]];
  for (const [from, to] of steps) {
    const x = await loadSections(page, () => dash.choose(from, to));
    const s = x.summary.data.summary;
    expect(s.totalPonds, `after "${to}": total ponds differ from the filtered pond list`).toBe(x.ponds.data.length);
    for (const f of Object.keys(SUMMARY_METRICS) as SummaryField[]) await expect(dash.main, `after "${to}": metric ${f}`).toContainText(dash.metricText(f, s[f]));
  }
  await snap(page, TASK, '08-metric-08-change-the-farm-time-status.png');
});

test('TC-3188-METRIC-09 [API] 1. The metrics API is loading or returns a stale timestamp.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The metrics API is loading or returns a stale timestamp.
  // Expected: The loading/stale indicator is correct; old numbers are not shown as new without an indicator.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the metrics of the next filter are held back in the browser until the loading state is checked
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  await page.route(/\/api\/dashboard\/owner\/summary\?.*LAST_7D/, async (r) => { await gate; await r.continue(); });
  const pending = loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D), ['summary']);
  await expect(dash.loadingIcon.first(), 'no loading state while the metrics are loading').toBeVisible();
  await snap(page, TASK, '09-metric-09-the-metrics-api-is-loading.png');
  const before = vnTime(new Date().toISOString());
  release();
  const x = await pending;
  const after = vnTime(new Date().toISOString());
  await expect(dash.main, 'new metrics').toContainText(dash.metricText('totalPonds', x.summary.data.summary.totalPonds));
  await expect(dash.updated(), '"Cập nhật" time is not the time of the new data').toHaveText(new RegExp(`(${before}|${after})`));
  void d;
});

test('TC-3188-METRIC-10 [API] 1. The metrics API fails, then Retry.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The metrics API fails, then Retry.
  // Expected: An error state in the metrics area; Retry reloads the correct scope, not mock/fake zeros.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const release = await failSection(page, 'summary');
  await openDashboard(page);
  await expect(dash.error('section').first(), 'no error state for the metrics').toBeVisible();
  expect(await dash.errorPlaces(), 'error state is not in the metrics area (above the sections)').toEqual(['top']);
  for (const label of Object.values(SUMMARY_METRICS)) await expect(dash.main, `"${label}" shows a number although its data failed`).not.toContainText(new RegExp(`${label}\\s*\\d`));
  await snap(page, TASK, '10-metric-10-the-metrics-api-fails-then.png');
  await release();
  const x = await loadSections(page, () => dash.retry(dash.error('section').first()).click(), ['summary']);
  expect(x.summary.query, 'retry asked for another scope / filter').toEqual({ timePreset: 'TODAY', status: 'ALL' });
  const s = x.summary.data.summary;
  for (const f of Object.keys(SUMMARY_METRICS) as SummaryField[]) await expect(dash.main, `metric ${f} after retry`).toContainText(dash.metricText(f, s[f]));
  await expect(dash.errors, 'error stays after a successful retry').toHaveCount(0);
});
