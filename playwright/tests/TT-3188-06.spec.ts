// From test-tasks/TT-3188-06-filter-by-status-and-combined-filters.md - #3188 §4.6 Filter by status and combined filters
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { Json, apiAs, need } from '../support/api';
import { World } from '../support/api-world';
import { snap } from '../support/aquax';
import { rows } from '../support/locators';
import { DashboardPage, ALL_FARMS, TIME_PRESETS, STATUSES, StatusValue } from '../pages/DashboardPage';
import { farmF1, loadSections, openDashboard } from '../support/dashboard-data';

const TASK = 'TT-3188-06';
void expect; void api; void auth; void saveExchange;

test('TC-3188-STATUSFILTER-01 1. Open the Status filter.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the Status filter.
  // Expected: Options are "Tất cả", "Nguy cấp", "Cần chú ý", "Ổn định" (all, critical, attention, stable).
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  await dash.filterShowing(STATUSES.ALL).click();
  for (const label of Object.values(STATUSES)) await expect(dash.option(label), `option "${label}"`).toBeVisible();
  void d;
  await snap(page, TASK, '01-statusfilter-01-open-the-status-filter.png');
});

test('TC-3188-STATUSFILTER-02 1. Choose "Nguy cấp".', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Choose "Nguy cấp".
  // Expected: Only critical entities in the current scope/filter are shown.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  let current: string = STATUSES.ALL;
  for (const v of ['CRITICAL'] as StatusValue[]) {
    const x = await loadSections(page, () => dash.choose(current, STATUSES[v]));
    current = STATUSES[v];
    expect(x.summary.query.status).toBe(v);
    const mixed = (list: Json[]) => list.filter((p) => p.status !== v).map((p) => `${p.name} (${p.status})`);
    expect(mixed(x.ponds.data), `ponds of another status under "${current}"`).toEqual([]);
    expect(mixed(x['ponds-to-handle'].data), `ponds to handle of another status under "${current}"`).toEqual([]);
    for (const p of x.ponds.data) await expect(dash.pondRow(p.name), `row ${p.name}`).toContainText(current);
    test.info().annotations.push({ type: current, description: `${x.ponds.data.length} pond(s)` });
  }
  void d;
  await snap(page, TASK, '02-statusfilter-02-choose-nguy-cap.png');
});

test('TC-3188-STATUSFILTER-03 1. Choose "Cần chú ý" or "Ổn định".', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Choose "Cần chú ý" or "Ổn định".
  // Expected: Results match each status without mixing others.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  let current: string = STATUSES.ALL;
  for (const v of ['ATTENTION', 'STABLE'] as StatusValue[]) {
    const x = await loadSections(page, () => dash.choose(current, STATUSES[v]));
    current = STATUSES[v];
    expect(x.summary.query.status).toBe(v);
    const mixed = (list: Json[]) => list.filter((p) => p.status !== v).map((p) => `${p.name} (${p.status})`);
    expect(mixed(x.ponds.data), `ponds of another status under "${current}"`).toEqual([]);
    expect(mixed(x['ponds-to-handle'].data), `ponds to handle of another status under "${current}"`).toEqual([]);
    for (const p of x.ponds.data) await expect(dash.pondRow(p.name), `row ${p.name}`).toContainText(current);
    test.info().annotations.push({ type: current, description: `${x.ponds.data.length} pond(s)` });
  }
  void d;
  await snap(page, TASK, '03-statusfilter-03-choose-can-chu-y-or.png');
});

test('TC-3188-STATUSFILTER-04 1. Choose "Tất cả".', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Choose "Tất cả".
  // Expected: All valid data is shown.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  await loadSections(page, () => dash.choose(STATUSES.ALL, STATUSES.CRITICAL));
  const x = await loadSections(page, () => dash.choose(STATUSES.CRITICAL, STATUSES.ALL));
  expect(x.summary.query.status).toBe('ALL');
  expect(x.ponds.data.map((p: Json) => p.id).sort(), "ponds differ from O1's ponds").toEqual(scope.ponds.map((p) => p.id).sort());
  void d;
  await snap(page, TASK, '04-statusfilter-04-choose-tat-ca.png');
});

test('TC-3188-STATUSFILTER-05 1. Combine Farm=F1, Time=7 days, Status=critical.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Combine Farm=F1, Time=7 days, Status=critical.
  // Expected: Conditions apply with AND; only entities meeting all three are returned.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  await loadSections(page, () => dash.choose(ALL_FARMS, f1.name));
  await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D));
  const x = await loadSections(page, () => dash.choose(STATUSES.ALL, STATUSES.CRITICAL));
  expect(x.summary.query, 'query of the combined filter').toEqual({ farmId: f1.id, timePreset: 'LAST_7D', status: 'CRITICAL' });
  const wrong = (list: Json[]) => list.filter((p) => p.farmId !== f1.id || p.status !== 'CRITICAL').map((p) => `${p.name} (${p.status}, ${p.farmName})`);
  expect(wrong(x.ponds.data), 'ponds not meeting farm AND status').toEqual([]);
  expect(wrong(x['ponds-to-handle'].data), 'ponds to handle not meeting farm AND status').toEqual([]);
  const from = Date.parse(x.filters.data.timeRange.from), to = Date.parse(x.filters.data.timeRange.to);
  const outside = (list: Json[], key: string) => list.filter((i) => i.farmId !== f1.id || Date.parse(i[key]) < from || Date.parse(i[key]) > to).map((i) => i.title);
  expect(outside(x.activities.data, 'occurredAt'), 'activity outside farm AND time').toEqual([]);
  expect(outside(x.alerts.data.items, 'createdAt'), 'alerts outside farm AND time').toEqual([]);
  for (const p of x.ponds.data) await expect(dash.pondRow(p.name), `row ${p.name}`).toContainText(STATUSES.CRITICAL);
  need(x.ponds.data.length, 'no critical pond of F1 in the last 7 days: the AND result is empty');
  await snap(page, TASK, '05-statusfilter-05-combine-farm-f1-time-7.png');
});

test('TC-3188-STATUSFILTER-06 1. A valid filter with no results.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. A valid filter with no results.
  // Expected: A clear empty state, keeping the filter choices so the user can adjust them.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  let current: string = STATUSES.ALL, empty: string | undefined;
  for (const v of ['ATTENTION', 'STABLE', 'CRITICAL'] as StatusValue[]) {
    const x = await loadSections(page, () => dash.choose(current, STATUSES[v]));
    current = STATUSES[v];
    if (x.ponds.data.length === 0) { empty = current; break; }
  }
  need(empty, 'every status has ponds today: no valid filter with no results');
  await expect(rows(page), 'pond rows under a filter with no result').toHaveCount(0);
  await expect(dash.main.getByRole('table'), 'no empty-state text in the pond table').toContainText(/Không có|Trống|No data/i);
  await expect(dash.filterShowing(empty!), 'the chosen filter is lost').toBeVisible();
  await expect(dash.filterShowing(TIME_PRESETS.TODAY)).toBeVisible();
  void d;
  await snap(page, TASK, '06-statusfilter-06-a-valid-filter-with-no.png');
});
