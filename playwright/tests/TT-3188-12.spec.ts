// From test-tasks/TT-3188-12-detail-drawers.md - #3188 §4.12 Detail drawers
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { Json, apiAs, need } from '../support/api';
import { World } from '../support/api-world';
import { snap } from '../support/aquax';
import { DashboardPage, TIME_PRESETS, ERROR_TEXT } from '../pages/DashboardPage';
import { chooseRange, failSection, farmF1, loadDetail, loadSections, openDashboard, vnDay, vnTime } from '../support/dashboard-data';

const TASK = 'TT-3188-12';
void expect; void api; void auth; void saveExchange;

test('TC-3188-DRAWER-01 1. Open the farm detail drawer from F1.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the farm detail drawer from F1.
  // Expected: Shows name, identifier, total ponds, ponds by status and F1's pond list.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const detail = await loadDetail(page, 'farms', () => dash.farmCard(f1.name).click());
  await expect(page.getByText('Không tìm thấy trang bạn yêu cầu.'), 'the page turns into the 404 page').toHaveCount(0);
  await expect(dash.drawer, 'farm drawer does not open').toBeVisible();
  expect(errors, 'JavaScript errors').toEqual([]);
  const f = detail.data;
  await expect(dash.drawer, 'name').toContainText(f1.name);
  if (f?.code) await expect(dash.drawer, 'identifier').toContainText(f.code);
  const fh = d['farm-health'].data.find((x: Json) => x.id === f1.id);
  await expect(dash.drawer, 'total ponds').toContainText(String(fh.pondCount));
  for (const p of d.ponds.data.filter((x: Json) => x.farmId === f1.id)) await expect(dash.drawer, `pond ${p.name} in the list`).toContainText(p.name);
  await snap(page, TASK, '01-drawer-01-open-the-farm-detail-drawer.png');
});

test('TC-3188-DRAWER-02 1. Check the pond list in the farm drawer.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the pond list in the farm drawer.
  // Expected: Only F1's ponds; shows the main issue/status if any.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const f1 = farmF1(d);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const detail = await loadDetail(page, 'farms', () => dash.farmCard(f1.name).click());
  await expect(page.getByText('Không tìm thấy trang bạn yêu cầu.'), 'the page turns into the 404 page').toHaveCount(0);
  await expect(dash.drawer, 'farm drawer does not open').toBeVisible();
  expect(errors, 'JavaScript errors').toEqual([]);
  for (const p of scope.ponds.filter((x) => x.farmId === f1.id)) await expect(dash.drawer, `pond ${p.name} of F1 missing`).toContainText(p.name);
  for (const p of scope.ponds.filter((x) => x.farmId !== f1.id)) await expect(dash.drawer, `pond ${p.name} of another farm listed`).not.toContainText(p.name);
  void detail;
  await snap(page, TASK, '02-drawer-02-check-the-pond-list-in.png');
});

test('TC-3188-DRAWER-03 1. Open the pond detail drawer from P3.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the pond detail drawer from P3.
  // Expected: Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const p3 = need(d['ponds-to-handle'].data[0] ?? d.ponds.data[0], 'no pond (P3)');
  const detail = await loadDetail(page, 'ponds', () => (d['ponds-to-handle'].data[0] ? dash.pondToHandle(p3.name) : dash.main.getByRole('table').getByRole('button', { name: p3.name, exact: true })).click());
  await expect(dash.drawer, 'pond drawer').toBeVisible();
  const x = detail.data;
  await expect(dash.drawerRow('Hồ'), 'pond').toContainText(p3.name);
  await expect(dash.drawerRow('Trạng thái'), 'status').toContainText(x.statusLabel);
  const parts: [unknown, string][] = [[x.crop, 'Vụ nuôi hiện tại'], [x.feeding, 'Cho ăn gần nhất'], [x.waterQuality, 'Chất lượng nước'], [x.alerts, 'Cảnh báo đang hoạt động'], [x.devices, 'Thiết bị kết nối'], [x.openIssues, 'Sự cố đang mở']];
  for (const [value, label] of parts) if (value !== undefined && value !== null) await expect(dash.drawer, `section "${label}"`).toContainText(label);
  if (x.assignedTo) await expect(dash.drawerRow('Phụ trách'), 'person in charge').toContainText(x.assignedTo.fullName);
  await snap(page, TASK, '03-drawer-03-open-the-pond-detail-drawer.png');
});

test('TC-3188-DRAWER-04 1. Check water data in the pond drawer.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check water data in the pond drawer.
  // Expected: Value/unit/time/status match the pond and sensor mapping.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const p3 = need(d['ponds-to-handle'].data[0] ?? d.ponds.data[0], 'no pond (P3)');
  const detail = await loadDetail(page, 'ponds', () => (d['ponds-to-handle'].data[0] ? dash.pondToHandle(p3.name) : dash.main.getByRole('table').getByRole('button', { name: p3.name, exact: true })).click());
  await expect(dash.drawer, 'pond drawer').toBeVisible();
  const x = detail.data;
  const water: Json[] = Array.isArray(x.waterQuality) ? x.waterQuality : x.waterQuality?.metrics ?? [];
  need(water.length, 'the pond has no water data');
  for (const m of water) {
    await expect(dash.drawerHeading(`${m.label}: ${m.value} ${m.unit}`), `value and unit of ${m.label}`).toBeVisible();
    await expect(dash.drawer, `time / status of ${m.label}`).toContainText(`Đo lúc ${vnTime(m.measuredAt)} · ${m.status}`);
  }
  await snap(page, TASK, '04-drawer-04-check-water-data-in-the.png');
});

test('TC-3188-DRAWER-05 1. Open the device status drawer from D2.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the device status drawer from D2.
  // Expected: Correct device, status, heartbeat, last data, issue and related pond.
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
  await snap(page, TASK, '05-drawer-05-open-the-device-status-drawer.png');
});

test('TC-3188-DRAWER-06 1. Open the alert detail drawer from A1.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the alert detail drawer from A1.
  // Expected: Correct severity, title, pond, metric/value/threshold, status and timestamps.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const a = need(w.alerts.data.items[0], 'no alert in the last 60 days (A1)');
  await dash.alertItem(a, vnTime(a.createdAt)).click();
  await expect(dash.drawer, 'alert drawer').toBeVisible();
  for (const [what, value] of [['severity', a.severity], ['title', a.title], ['pond', a.pondName], ['status', a.status], ['time', vnTime(a.createdAt)]]) {
    await expect(dash.drawer, what).toContainText(value);
  }
  if (a.value !== null) await expect(dash.drawer, 'value').toContainText(String(a.value));
  if (a.thresholdMin !== null || a.thresholdMax !== null) await expect(dash.drawer, 'threshold').toContainText(String(a.thresholdMin ?? a.thresholdMax));
  void d;
  await snap(page, TASK, '06-drawer-06-open-the-alert-detail-drawer.png');
});

test('TC-3188-DRAWER-07 1. Close each drawer with the close button/clicking outside per design.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Close each drawer with the close button/clicking outside per design.
  // Expected: The drawer closes; Dashboard filters are kept.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D));
  const p = need(d.ponds.data[0], 'no pond');
  const dv = need(d.devices.data.items[0], 'no device');
  for (const [what, open] of [['pond', dash.main.getByRole('table').getByRole('button', { name: p.name, exact: true })], ['device', dash.device(dv.name)]] as const) {
    await open.click();
    await expect(dash.drawer, `${what} drawer`).toBeVisible();
    await dash.drawerClose.click();
    await expect(dash.drawer, `${what} drawer does not close with "Đóng"`).toBeHidden();
    await expect(dash.filterShowing(TIME_PRESETS.LAST_7D), `filter lost after closing the ${what} drawer`).toBeVisible();
  }
  test.info().annotations.push({ type: 'not covered', description: 'farm drawer: it does not open (TC-3188-FARM-05)' });
  await snap(page, TASK, '07-drawer-07-close-each-drawer-with-the.png');
});

test('TC-3188-DRAWER-08 1. The object is deleted/revoked while the drawer is loading.', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The object is deleted/revoked while the drawer is loading.
  // Expected: Shows not found/no permission, not old data.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-08');
  await page.screenshot({ path: shot(TASK, '08-drawer-08-the-object-is-deleted-revoked.png'), fullPage: true });
});

test('TC-3188-DRAWER-09 1. A link from the P1 drawer to an out-of-scope P2 object.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: the drawers have no link to another farm / pond / device (checked 2026-12-02), so the step cannot be
  // done in the UI; ask the BA whether the case still applies. Backend side: TC-3188-POND-05 [API].
  // 1. A link from the P1 drawer to an out-of-scope P2 object.
  // Expected: Backend/UI block it; navigation does not grant new permissions.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-09');
  await page.screenshot({ path: shot(TASK, '09-drawer-09-a-link-from-the-p1.png'), fullPage: true });
});

test('TC-3188-DRAWER-10 [API] 1. The drawer API fails.', { tag: ['@P2', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The drawer API fails.
  // Expected: An error state with Retry in the drawer; the Dashboard behind keeps its filters/data.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D));
  const p = need(d.ponds.data[0], 'no pond');
  const release = await failSection(page, 'detail');
  await dash.main.getByRole('table').getByRole('button', { name: p.name, exact: true }).click();
  const err = dash.drawer.getByRole('alert').filter({ hasText: ERROR_TEXT.detail });
  await expect(err, 'no error state in the drawer').toBeVisible();
  await expect(dash.retry(err), 'no retry in the drawer').toBeVisible();
  await snap(page, TASK, '10-drawer-10-the-drawer-api-fails.png');
  await release();
  const detail = await loadDetail(page, 'ponds', () => dash.retry(err).click());
  expect(detail.id).toBe(p.id);
  await expect(dash.drawerRow('Hồ'), 'drawer after retry').toContainText(p.name);
  await dash.drawerClose.click();
  await expect(dash.filterShowing(TIME_PRESETS.LAST_7D), 'filter lost behind the drawer').toBeVisible();
  await expect(dash.pondRow(p.name), 'data behind the drawer lost').toBeVisible();
});
