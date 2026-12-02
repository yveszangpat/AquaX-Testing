// From test-tasks/TT-3188-10-device-status.md - #3188 §4.10 Device status
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
// DEVICE-03 rewritten 2026-12-02 after review: checks the real data the backend sends O1 (page traffic), not
// injected data; data scope is the backend's job. Account O1 (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { openDashboardWithData, ownerScope } from '../support/dashboard-data';
import { DashboardPage } from '../pages/DashboardPage';
import { Json, apiAs, need } from '../support/api';
import { World } from '../support/api-world';
import { snap } from '../support/aquax';
import { STATUSES, StatusValue } from '../pages/DashboardPage';
import { Loaded, failSection, loadDetail, loadSections, openDashboard } from '../support/dashboard-data';

const TASK = 'TT-3188-10';
void expect; void api; void auth; void saveExchange;

test('TC-3188-DEVICE-01 1. D1 Online and D2 Warning/Offline exist.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. D1 Online and D2 Warning/Offline exist.
  // Expected: The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const dv = d.devices.data;
  const devices = (await Promise.all(scope.ponds.map((p) => world.devicesOf(p.id)))).flat();
  const conn = (x: Json) => x.connectionStatus ?? x.connection ?? x.status;
  expect([dv.online, dv.offline], "online / offline differ from Admin's device list").toEqual([devices.filter((x) => conn(x) === 'ONLINE').length, devices.filter((x) => conn(x) === 'OFFLINE').length]);
  await expect(dash.main, 'device counts on the page').toContainText(new RegExp(`${dv.online}\\s*(Online|Trực tuyến)\\s*${dv.warning}\\s*Cảnh báo\\s*${dv.offline}\\s*(Offline|Ngoại tuyến)`));
  expect.soft(await dash.main.innerText(), 'labels per the task: "Trực tuyến" / "Ngoại tuyến" (page shows Online / Offline: BA question)').toMatch(/Trực tuyến[\s\S]*Ngoại tuyến/);
  await snap(page, TASK, '01-device-01-d1-online-and-d2-warning.png');
});

test('TC-3188-DEVICE-02 1. The dataset has no Warning/Offline devices.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. The dataset has no Warning/Offline devices.
  // Expected: Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const dv = d.devices.data;
  const zero = [['Online', dv.online], ['Cảnh báo', dv.warning], ['Offline', dv.offline]].filter(([, n]) => n === 0);
  need(zero.length, 'no device metric is 0');
  for (const [label] of zero) await expect(dash.main, `metric "${label}" = 0 hidden`).toContainText(new RegExp(`(^|\\s)0\\s*${label}`));
  if (dv.warning + dv.offline > 0) test.info().annotations.push({ type: 'data', description: 'Dev has warning / offline devices; the zero metrics there are are checked' });
  await snap(page, TASK, '02-device-02-the-dataset-has-no-warning.png');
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

test('TC-3188-DEVICE-04 1. A device is powered OFF but its connection is Online, or the reverse.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. A device is powered OFF but its connection is Online, or the reverse.
  // Expected: Mapped by connection status; OFF is not assumed to mean Offline.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const mixed = need(d.devices.data.items.find((x: Json) => (x.powerStatus === 'OFF') === (x.connectionStatus === 'ONLINE')), 'no device whose power and connection disagree');
  const label = mixed.connectionStatus === 'ONLINE' ? 'Online' : 'Offline';
  await expect(dash.device(mixed.name), `${mixed.name} (power ${mixed.powerStatus}, connection ${mixed.connectionStatus})`).toContainText(label);
  const detail = await loadDetail(page, 'devices', () => dash.device(mixed.name).click());
  expect(detail.data?.connectionStatus, 'connection in the drawer data').toBe(mixed.connectionStatus);
  await expect(dash.drawerRow('Kết nối'), 'connection in the drawer').toContainText(mixed.connectionStatus);
  await snap(page, TASK, '04-device-04-a-device-is-powered-off.png');
});

test('TC-3188-DEVICE-05 1. Click the metric/card or item D2.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Click the metric/card or item D2.
  // Expected: Opens the device status drawer for D2.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const d2 = need(d.devices.data.items.find((x: Json) => x.connectionStatus !== 'ONLINE') ?? d.devices.data.items[0], 'no device in the device section (D2)');
  const detail = await loadDetail(page, 'devices', () => dash.device(d2.name).click());
  expect(detail.id, 'drawer asked for another device').toBe(d2.id);
  await expect(dash.drawer, 'device drawer').toBeVisible();
  await expect(dash.drawerRow('Thiết bị'), 'drawer is not about D2').toContainText(d2.name);
  await snap(page, TASK, '05-device-05-click-the-metric-card-or.png');
});

test('TC-3188-DEVICE-06 1. Check the D2 drawer.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check the D2 drawer.
  // Expected: Shows name, type, status, heartbeat, last data, latest error/incident and pond.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const d2 = need(d.devices.data.items.find((x: Json) => x.connectionStatus !== 'ONLINE') ?? d.devices.data.items[0], 'no device in the device section (D2)');
  const detail = await loadDetail(page, 'devices', () => dash.device(d2.name).click());
  expect(detail.id, 'drawer asked for another device').toBe(d2.id);
  await expect(dash.drawer, 'device drawer').toBeVisible();
  const x = detail.data;
  await expect(dash.drawerRow('Thiết bị'), 'name').toContainText(d2.name);
  await expect(dash.drawerRow('Loại'), 'type').toContainText(d2.type);
  await expect(dash.drawerRow('Kết nối'), 'status').toContainText(d2.connectionStatus);
  await expect(dash.drawerRow('Heartbeat cuối'), 'heartbeat').toBeVisible();
  await expect(dash.drawerRow('Dữ liệu cuối'), 'last data').toBeVisible();
  await expect(dash.drawerRow('Sự cố gần nhất'), 'latest error / incident').toBeVisible();
  await expect(dash.drawerRow('Hồ'), 'pond').toContainText(d2.pondName);
  await expect(dash.drawer, 'placeholder text leaks').not.toContainText(/null|undefined|NaN/);
  void x;
  await snap(page, TASK, '06-device-06-check-the-d2-drawer.png');
});

test('TC-3188-DEVICE-07 1. No devices in scope.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. No devices in scope.
  // Expected: The section shows 0 metrics/empty per design without breaking the Dashboard.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  let current: string = STATUSES.ALL, x: Loaded | undefined;
  for (const v of ['STABLE', 'ATTENTION'] as StatusValue[]) {
    const y = await loadSections(page, () => dash.choose(current, STATUSES[v]));
    current = STATUSES[v];
    if (y.devices.data.online + y.devices.data.warning + y.devices.data.offline === 0) { x = y; break; }
  }
  need(x, 'every filter has devices: no "no devices" view');
  await expect(dash.main, 'device metrics show 0').toContainText(/Online\s*0\/0/);
  await expect(dash.empty('devices'), 'empty state of the device section').toBeVisible();
  await expect(dash.title, 'the Dashboard broke').toBeVisible();
  void d;
  await snap(page, TASK, '07-device-07-no-devices-in-scope.png');
});

test('TC-3188-DEVICE-08 [API] 1. The device API fails but other sections succeed.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The device API fails but other sections succeed.
  // Expected: The device section shows error/retry; not fake zeros when real data is unknown.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const release = await failSection(page, 'devices');
  const d = await openDashboard(page);
  await expect(dash.error('section').first(), 'no error state for the devices').toBeVisible();
  expect(await dash.errorPlaces(), 'error state is not in "Tình trạng thiết bị" alone').toEqual(['Tình trạng thiết bị']);
  await expect(dash.retry(dash.error('section').first())).toBeVisible();
  await expect(dash.main, 'device counts shown although their data failed (fake zeros)').not.toContainText(/\d+\s*Online\s*\d+\s*Cảnh báo\s*\d+\s*Offline/);
  const p = need(d.ponds.data[0], 'no pond');
  await expect(dash.pondRow(p.name), 'other sections affected').toBeVisible();
  await expect(dash.main, 'metrics affected').toContainText(dash.metricText('totalPonds', d.summary.data.summary.totalPonds));
  await snap(page, TASK, '08-device-08-the-device-api-fails-but.png');
  await release();
  const x = await loadSections(page, () => dash.retry(dash.error('section').first()).click(), ['devices']);
  await expect(dash.main, 'device counts after retry').toContainText(new RegExp(`${x.devices.data.online}\\s*Online\\s*${x.devices.data.warning}\\s*Cảnh báo\\s*${x.devices.data.offline}\\s*Offline`));
});
