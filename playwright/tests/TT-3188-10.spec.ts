// GENERATED DRAFT from test-tasks/TT-3188-10-device-status.md - #3188 §4.10 Device status
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// DEVICE-03 rewritten 2026-12-02 after review: checks the real data the backend sends O1 (page traffic), not
// injected data; data scope is the backend's job. Account O1 (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { openDashboardWithData, ownerScope } from '../support/dashboard-data';
import { DashboardPage } from '../pages/DashboardPage';

const TASK = 'TT-3188-10';
void expect; void api; void auth; void saveExchange;

test('TC-3188-DEVICE-01 1. D1 Online and D2 Warning/Offline exist.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. D1 Online and D2 Warning/Offline exist.
  // Expected: The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DEVICE-01');
  await page.screenshot({ path: shot(TASK, '01-device-01-d1-online-and-d2-warning.png'), fullPage: true });
});

test('TC-3188-DEVICE-02 1. The dataset has no Warning/Offline devices.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The dataset has no Warning/Offline devices.
  // Expected: Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DEVICE-02');
  await page.screenshot({ path: shot(TASK, '02-device-02-the-dataset-has-no-warning.png'), fullPage: true });
});

test('TC-3188-DEVICE-03 1. Out-of-scope devices or devices of P4 are returned.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. Out-of-scope devices or devices of P4 are returned.
  // Expected: Not counted/rendered in the section.
  // Account: O1 (OWNER). Checks the backend's real /devices response: every device is on a pond of O1's farms,
  // the totals count only those devices, and the section shows some of them.
  await webLogin(page, 'O1');
  const data = await openDashboardWithData(page);
  const scope = ownerScope(data);
  expect(scope.ids.size, 'O1 has no farm in scope: nothing to check').toBeGreaterThan(0);
  const ponds = new Set(data.ponds.map((p) => p.id));
  const { items, online, warning, offline } = data.devices;
  expect(items.filter((d) => !scope.ids.has(d.farmId) || !ponds.has(d.pondId)).map((d) => d.name), 'devices outside O1\'s farms / ponds').toEqual([]);
  expect(online + warning + offline, 'device totals count devices that are not in the list').toBe(items.length);
  // the section shows the backend's devices only (some, not always all: on Dev 4 of 5 were listed, OBS-318810-01)
  const dashboard = new DashboardPage(page);
  const shown: string[] = [];
  for (const d of items) if (await dashboard.device(d.name).count()) shown.push(d.name);
  test.info().annotations.push({ type: 'devices shown', description: `${shown.length} of ${items.length}` });
  expect(shown.length, 'no device of O1 is shown in the section').toBeGreaterThan(0);
  await page.screenshot({ path: shot(TASK, '03-device-03-out-of-scope-devices-or.png'), fullPage: true });
});

test('TC-3188-DEVICE-04 1. A device is powered OFF but its connection is Online, or the reverse.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. A device is powered OFF but its connection is Online, or the reverse.
  // Expected: Mapped by connection status; OFF is not assumed to mean Offline.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DEVICE-04');
  await page.screenshot({ path: shot(TASK, '04-device-04-a-device-is-powered-off.png'), fullPage: true });
});

test('TC-3188-DEVICE-05 1. Click the metric/card or item D2.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Click the metric/card or item D2.
  // Expected: Opens the device status drawer for D2.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DEVICE-05');
  await page.screenshot({ path: shot(TASK, '05-device-05-click-the-metric-card-or.png'), fullPage: true });
});

test('TC-3188-DEVICE-06 1. Check the D2 drawer.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the D2 drawer.
  // Expected: Shows name, type, status, heartbeat, last data, latest error/incident and pond.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DEVICE-06');
  await page.screenshot({ path: shot(TASK, '06-device-06-check-the-d2-drawer.png'), fullPage: true });
});

test('TC-3188-DEVICE-07 1. No devices in scope.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. No devices in scope.
  // Expected: The section shows 0 metrics/empty per design without breaking the Dashboard.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DEVICE-07');
  await page.screenshot({ path: shot(TASK, '07-device-07-no-devices-in-scope.png'), fullPage: true });
});

test('TC-3188-DEVICE-08 [API] 1. The device API fails but other sections succeed.', { tag: ['@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the web Dashboard reacts when an API is slow, fails or
  // answers out of order. It can be scripted with page.route like TC-3188-COMMON-03 (no Q-18 needed): next step of
  // the web P1 work.
  // 1. The device API fails but other sections succeed.
  // Expected: The device section shows error/retry; not fake zeros when real data is unknown.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-DEVICE-08', token);
  // await saveExchange(TASK, '08-device-08-the-device-api-fails-but.json', req, res);
});
