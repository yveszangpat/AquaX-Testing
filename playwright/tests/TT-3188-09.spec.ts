// From test-tasks/TT-3188-09-alerts.md - #3188 §4.9 Alerts
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { Json, apiAs, need } from '../support/api';
import { World } from '../support/api-world';
import { snap } from '../support/aquax';
import { DashboardPage } from '../pages/DashboardPage';
import { chooseRange, openDashboard, vnDay, vnTime } from '../support/dashboard-data';

const TASK = 'TT-3188-09';
void expect; void api; void auth; void saveExchange;

test('TC-3188-ALERT-01 1. Open the alerts section with A1.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the alerts section with A1.
  // Expected: Shows counts by severity and the alert list in scope/filter.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const a = w.alerts.data;
  await expect(dash.main, 'counts by severity').toContainText(new RegExp(`Cảnh báo\\s*${a.summary.critical}\\s*${a.summary.warning}\\s*${a.summary.info}`));
  need(a.items.length, 'no alert in the last 60 days (A1)');
  for (const x of a.items) await expect(dash.alertItem(x, vnTime(x.createdAt)), `alert ${x.code}`).toBeVisible();
  const from = Date.parse(w.summary.query.from), to = Date.parse(w.summary.query.to);
  expect(a.items.filter((x: Json) => Date.parse(x.createdAt) < from || Date.parse(x.createdAt) > to).map((x: Json) => x.code), 'alerts outside the range').toEqual([]);
  void d;
  await snap(page, TASK, '01-alert-01-open-the-alerts-section-with.png');
});

test('TC-3188-ALERT-02 1. Check an alert item.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check an alert item.
  // Expected: Shows severity, pond, content, value/threshold, time and status if any.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const a = need(w.alerts.data.items[0], 'no alert in the last 60 days (A1)');
  const item = dash.alertItem(a, vnTime(a.createdAt));
  await expect(item, 'title').toContainText(a.title);
  await expect(item, 'pond').toContainText(a.pondName);
  await expect(item, 'time').toContainText(vnTime(a.createdAt));
  await expect(item, 'severity').toContainText(a.severity);
  if (a.description) await expect(item, 'content').toContainText(a.description);
  if (a.value !== null) await expect(item, 'value').toContainText(String(a.value));
  void d;
  await snap(page, TASK, '02-alert-02-check-an-alert-item.png');
});

test('TC-3188-ALERT-03 1. Alerts of P4/F3 are returned in the response.', { tag: ['@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Alerts of P4/F3 are returned in the response.
  // Expected: Not rendered/counted and the drawer does not open.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  // backend half of the case (CLAUDE.md: scope is checked on the backend's real data)
  const items: Json[] = w.alerts.data.items;
  need(items.length, 'no alert in the last 60 days');
  const farms = new Set(scope.farms.map((f) => f.id)), ponds = new Set(scope.ponds.map((p) => p.id));
  expect(items.filter((a) => !farms.has(a.farmId) || !ponds.has(a.pondId)).map((a) => `${a.code} (${a.pondName}, ${a.farmName})`), 'alerts of ponds outside O1').toEqual([]);
  for (const f of scope.outFarms.slice(0, 20)) await expect(dash.main.getByText(f.name), `farm outside O1 shown: ${f.name}`).toHaveCount(0);
  void d;
  await snap(page, TASK, '03-alert-03-alerts-of-p4-f3-are.png');
});

test('TC-3188-ALERT-04 1. Click an alert card/item.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Click an alert card/item.
  // Expected: Opens the alert detail drawer for the correct alert.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const a = need(w.alerts.data.items[0], 'no alert in the last 60 days (A1)');
  await dash.alertItem(a, vnTime(a.createdAt)).click();
  await expect(dash.drawer, 'alert drawer').toBeVisible();
  await expect(dash.drawer, 'drawer is not about this alert').toContainText(a.title);
  await expect(dash.drawer, 'pond of the alert').toContainText(a.pondName);
  void d;
  await snap(page, TASK, '04-alert-04-click-an-alert-card-item.png');
});

test('TC-3188-ALERT-05 1. An alert is missing value/threshold/detail.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. An alert is missing value/threshold/detail.
  // Expected: A clear fallback; the Dashboard does not crash.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const a = need(w.alerts.data.items.find((x: Json) => x.value === null || x.thresholdMin === null), 'no alert without value / threshold');
  const item = dash.alertItem(a, vnTime(a.createdAt));
  await expect(item).toBeVisible();
  await expect(item, 'placeholder text leaks').not.toContainText(/null|undefined|NaN/);
  await item.click();
  await expect(dash.drawer, 'detail of an alert without value does not open').toBeVisible();
  await expect(dash.drawer, 'placeholder text leaks in the drawer').not.toContainText(/null|undefined|NaN/);
  expect(errors, 'JavaScript errors').toEqual([]);
  void d;
  await snap(page, TASK, '05-alert-05-an-alert-is-missing-value.png');
});

test('TC-3188-ALERT-06 1. No alerts in the time/filter.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. No alerts in the time/filter.
  // Expected: The section's empty state, distinct from an API error.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  need(d.alerts.data.items.length === 0, 'O1 has alerts today: no empty filter');
  await expect(dash.empty('alerts'), 'empty state of the alert section').toBeVisible();
  await expect(dash.errors, 'an error is shown instead of an empty state').toHaveCount(0);
  await snap(page, TASK, '06-alert-06-no-alerts-in-the-time.png');
});

test('TC-3188-ALERT-07 1. An alert\'s status changes while the Dashboard is open.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. An alert's status changes while the Dashboard is open.
  // Expected: Refresh/realtime updates counts/list per the backend.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-07');
  await page.screenshot({ path: shot(TASK, '07-alert-07-an-alert-s-status-changes.png'), fullPage: true });
});

test('TC-3188-ALERT-08 1. The user clicks an alert handling action outside the task scope/permission.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. The user clicks an alert handling action outside the task scope/permission.
  // Expected: Acknowledge/close/escalate permissions are not widened; only the detail opens if allowed.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const a = need(w.alerts.data.items[0], 'no alert in the last 60 days (A1)');
  await dash.alertItem(a, vnTime(a.createdAt)).click();
  await expect(dash.drawer).toBeVisible();
  const actions = (await dash.drawer.getByRole('button').allInnerTexts()).map((s) => s.trim()).filter(Boolean);
  expect(actions.filter((s) => /xác nhận|tiếp nhận|đóng cảnh báo|xử lý|leo thang|chuyển|acknowledge|escalate|resolve/i.test(s)), 'handling actions offered on the Dashboard drawer').toEqual([]);
  void d;
  await snap(page, TASK, '08-alert-08-the-user-clicks-an-alert.png');
});
