// From test-tasks/TT-3188-04-filter-by-farm.md - #3188 §4.4 Filter by farm
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { account, attachment, uniqueName } from '../support/aquax';
import { ApiClient, Call, Json, anonymous, apiAs, dataOf, expectDenied, expectDeniedOrFiltered, expectNoLeak, expectOk,
  expectOwnContextOnly, expectRejected, expectValidation, idOf, items, keysMatching, mentions, message, need, needAccount,
  record, sleep, today, tokenExpiry, withToken } from '../support/api';
import { Pond, World, activeCrop, createFeeding, createSupportMember, createTicket, creatorOf, deleteIfCreated,
  deleteTicketIfCreated, feedingBody, mergeNamed, named, removeIfCreated, removeSupportMember, supportMember,
  supportMemberBody, testEmail, testPhone, ticket, ticketBody } from '../support/api-world';
import { snap } from '../support/aquax';
import { DashboardPage, ALL_FARMS, TIME_PRESETS, STATUSES } from '../pages/DashboardPage';
import { failSection, farmF1, loadSections, openDashboard } from '../support/dashboard-data';

const TASK = 'TT-3188-04';
void expect; void api; void auth; void saveExchange;

test('TC-3188-FARMFILTER-01 1. Open the Farm dropdown.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the Farm dropdown.
  // Expected: Only F1/F2 in O1's scope appear, plus "Tất cả trang trại".
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  expect(d.filters.data.farms.map((f: Json) => f.id).sort(), "farm options differ from O1's farms in Admin's data").toEqual(scope.farms.map((f) => f.id).sort());
  await dash.filterShowing(ALL_FARMS).click();
  await expect(dash.option(ALL_FARMS), '"Tất cả trang trại" option').toBeVisible();
  for (const f of scope.farms) await expect(dash.option(f.name), `option for ${f.name}`).toBeVisible();
  for (const f of scope.outFarms.slice(0, 20)) await expect(page.getByTitle(f.name, { exact: true }), `farm outside O1 offered: ${f.name}`).toHaveCount(0);
  await snap(page, TASK, '01-farmfilter-01-open-the-farm-dropdown.png');
});

test('TC-3188-FARMFILTER-02 [API] 1. Try to select F3 via the query or by editing the DOM/request.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Try to select F3 via the query or by editing the DOM/request.
  // Expected: Cannot be selected/the backend rejects it; the Dashboard does not expose F3.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '02-farmfilter-02-try-to-select-f3-via.json', o1);
  const scope = await world.scopeOf(o1);
  const f3 = need(scope.outFarms[0], "a farm outside O1's scope (F3) on Dev");
  const foreign = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  const filters = await o1.get('/api/dashboard/owner/filters', { timePreset: 'TODAY', status: 'ALL' });
  expectOk(filters, 'Dashboard filters');
  expectNoLeak(filters, foreign, 'farm options of the Dashboard filter');
  for (const section of ['summary', 'ponds', 'farm-health']) {
    expectDeniedOrFiltered(await o1.get(`/api/dashboard/owner/${section}`, { farmId: f3.id, timePreset: 'TODAY', status: 'ALL' }), foreign, `Dashboard ${section} filtered by F3`);
  }
});

test('TC-3188-FARMFILTER-03 1. Select F1.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Select F1.
  // Expected: Metrics, farm cards, pond list, alerts, devices and activity belong only to F1.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const f1 = farmF1(d);
  const x = await loadSections(page, () => dash.choose(ALL_FARMS, f1.name));
  for (const [section, r] of Object.entries(x)) if (section !== 'filters') expect(r.query.farmId, `${section} was not asked for F1`).toBe(f1.id);
  const f1Ponds = new Set(scope.ponds.filter((p) => p.farmId === f1.id).map((p) => p.id));
  const notF1 = (list: Json[], key = 'farmId') => list.filter((i) => i[key] !== f1.id).map((i) => i.name ?? i.title ?? i.id);
  expect(notF1(x.ponds.data), 'ponds of another farm').toEqual([]);
  expect(notF1(x['ponds-to-handle'].data), 'ponds to handle of another farm').toEqual([]);
  expect(x['farm-health'].data.map((f: Json) => f.id), 'farm cards').toEqual([f1.id]);
  expect(notF1(x.alerts.data.items), 'alerts of another farm').toEqual([]);
  expect(notF1(x.activities.data), 'activity of another farm').toEqual([]);
  expect(x.devices.data.items.filter((i: Json) => !f1Ponds.has(i.pondId)).map((i: Json) => i.name), 'devices of another farm').toEqual([]);
  for (const f of scope.farms.filter((g) => g.id !== f1.id)) await expect(dash.farmCard(f.name), `card of ${f.name}`).toHaveCount(0);
  if (scope.farms.length < 2) test.info().annotations.push({ type: 'data', description: 'O1 has one farm on Dev: no other farm could appear' });
  await snap(page, TASK, '03-farmfilter-03-select-f1.png');
});

test('TC-3188-FARMFILTER-04 1. Select "Tất cả trang trại" again.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Select "Tất cả trang trại" again.
  // Expected: The Dashboard restores F1+F2 data within O1's scope.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const f1 = farmF1(d);
  await loadSections(page, () => dash.choose(ALL_FARMS, f1.name));
  const x = await loadSections(page, () => dash.choose(f1.name, ALL_FARMS));
  expect(x.summary.query.farmId, 'still filtered by a farm').toBeUndefined();
  expect(x['farm-health'].data.map((f: Json) => f.id).sort(), "farm cards differ from O1's farms").toEqual(scope.farms.map((f) => f.id).sort());
  expect(x.ponds.data.length, "pond list differs from O1's ponds").toBe(scope.ponds.length);
  await expect(dash.filterShowing(ALL_FARMS)).toBeVisible();
  await snap(page, TASK, '04-farmfilter-04-select-tat-ca-trang-trai.png');
});

test('TC-3188-FARMFILTER-05 1. F1 is revoked/deleted/locked while selected.', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. F1 is revoked/deleted/locked while selected.
  // Expected: The filter clears the invalid selection, reloads options and shows a suitable message.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARMFILTER-05');
  await page.screenshot({ path: shot(TASK, '05-farmfilter-05-f1-is-revoked-deleted-locked.png'), fullPage: true });
});

test('TC-3188-FARMFILTER-06 1. Combine the F1 filter with time/status.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Combine the F1 filter with time/status.
  // Expected: Results apply AND logic without exposing other farms' data.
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
  await snap(page, TASK, '06-farmfilter-06-combine-the-f1-filter-with.png');
});

test('TC-3188-FARMFILTER-07 1. Open/close a drawer while F1 is selected.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. Open/close a drawer while F1 is selected.
  // Expected: The F1 filter is kept after closing the drawer.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  const x = await loadSections(page, () => dash.choose(ALL_FARMS, f1.name));
  const p = need(x.ponds.data[0], 'F1 has no pond');
  await dash.main.getByRole('table').getByRole('button', { name: p.name, exact: true }).click();
  await expect(dash.drawer, 'pond drawer').toBeVisible();
  await dash.drawerClose.click();
  await expect(dash.drawer).toBeHidden();
  await expect(dash.filterShowing(f1.name), 'the F1 filter is lost after closing the drawer').toBeVisible();
  await snap(page, TASK, '07-farmfilter-07-open-close-a-drawer-while.png');
});

test('TC-3188-FARMFILTER-08 [API] 1. The farm list API fails.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // 1. The farm list API fails.
  // Expected: The filter shows error/retry; it does not fall back to all farms in the system.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const release = await failSection(page, 'filters');
  await openDashboard(page);
  const err = dash.error('filters');
  await expect(err, 'no error state for the farm list').toBeVisible();
  await expect(dash.retry(err), 'no retry').toBeVisible();
  await dash.filterShowing(ALL_FARMS).click();
  for (const f of scope.outFarms.slice(0, 20)) await expect(page.getByTitle(f.name, { exact: true }), `falls back to a farm outside O1: ${f.name}`).toHaveCount(0);
  await snap(page, TASK, '08-farmfilter-08-the-farm-list-api-fails.png');
  await page.keyboard.press('Escape');
  await release();
  const x = await loadSections(page, () => dash.retry(err).click(), ['filters']);
  expect(x.filters.data.farms.map((f: Json) => f.id).sort(), "after retry the farm list differs from O1's farms").toEqual(scope.farms.map((f) => f.id).sort());
  await expect(err, 'error stays after a successful retry').toHaveCount(0);
});
