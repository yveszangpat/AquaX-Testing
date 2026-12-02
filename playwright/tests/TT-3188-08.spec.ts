// From test-tasks/TT-3188-08-ponds-needing-action.md - #3188 §4.8 Ponds needing action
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
import { DashboardPage, TIME_PRESETS, STATUSES, StatusValue } from '../pages/DashboardPage';
import { loadDetail, loadSections, openDashboard, vnTime } from '../support/dashboard-data';

const TASK = 'TT-3188-08';
void expect; void api; void auth; void saveExchange;

test('TC-3188-POND-01 1. Open the "Hồ cần xử lý" (ponds needing action) section.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the "Hồ cần xử lý" (ponds needing action) section.
  // Expected: Ponds with issues in scope/filter are shown.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const pth: Json[] = d['ponds-to-handle'].data;
  const p3 = need(pth[0], 'no pond needs action on Dev today (P3)');
  const c = dash.pondToHandle(p3.name);
  await expect(dash.main, 'count of ponds to handle').toContainText(new RegExp(`Hồ cần xử lý\\s*${pth.length}\\s*mở`));
  for (const p of pth) {
    expect(p.status, `${p.name} is listed but stable`).not.toBe('STABLE');
    await expect(dash.pondToHandle(p.name), `card of ${p.name}`).toBeVisible();
  }
  void c;
  await snap(page, TASK, '01-pond-01-open-the-ho-can-xu.png');
});

test('TC-3188-POND-02 1. Check card P3.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check card P3.
  // Expected: Has pond name, farm, status, cause/metric, value and update time.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const pth: Json[] = d['ponds-to-handle'].data;
  const p3 = need(pth[0], 'no pond needs action on Dev today (P3)');
  const c = dash.pondToHandle(p3.name);
  await expect(c, 'pond name').toContainText(p3.name);
  await expect(c, 'status').toContainText(p3.statusLabel);
  await expect(c, 'cause').toContainText(p3.issueReason);
  await expect(c, 'update time').toContainText(vnTime(p3.updatedAt));
  if (p3.currentMetric) await expect(c, 'metric value').toContainText(String(p3.currentMetric.value));
  else test.info().annotations.push({ type: 'data', description: 'P3 has no current metric (cause is a device problem): value not checked' });
  await expect(c, 'farm of the pond').toContainText(p3.farmName);
  await snap(page, TASK, '02-pond-02-check-card-p3.png');
});

test('TC-3188-POND-03 1. P3 has device/assignee/feeding data.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. P3 has device/assignee/feeding data.
  // Expected: Also shows device status, person in charge, feeding activity/suggestion if data exists.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const pth: Json[] = d['ponds-to-handle'].data;
  const p3 = need(pth[0], 'no pond needs action on Dev today (P3)');
  const c = dash.pondToHandle(p3.name);
  need(p3.deviceStatus || p3.assignedTo || p3.feeding, 'P3 has no device, assignee or feeding data');
  if (p3.deviceStatus) await expect(c, 'device status').toContainText(`Thiết bị: ${p3.deviceStatus.online} online, ${p3.deviceStatus.warning} cảnh báo, ${p3.deviceStatus.offline} offline`);
  if (p3.assignedTo) await expect(c, 'person in charge').toContainText(`Phụ trách: ${p3.assignedTo.fullName}`);
  if (p3.feeding) await expect(c, 'feeding').toContainText(`Cho ăn: ${p3.feeding.amount} ${p3.feeding.unit} ${p3.feeding.feedType}`);
  if (p3.suggestion) await expect(c, 'suggestion').toContainText(p3.suggestion);
  await snap(page, TASK, '03-pond-03-p3-has-device-assignee-feeding.png');
});

test('TC-3188-POND-04 1. Critical and attention ponds exist.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Critical and attention ponds exist.
  // Expected: Critical first; within the same severity, sorted by occurrence/duration rule.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const pth: Json[] = d['ponds-to-handle'].data;
  const p3 = need(pth[0], 'no pond needs action on Dev today (P3)');
  const c = dash.pondToHandle(p3.name);
  // rule assumed: critical first, then attention; same severity: the problem that started first comes first
  const w = await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D));
  const list: Json[] = w['ponds-to-handle'].data.length > pth.length ? w['ponds-to-handle'].data : pth;
  need(list.length >= 2, 'fewer than 2 ponds need action on Dev: no order to check');
  const rank = (p: Json) => (p.status === 'CRITICAL' ? 0 : 1);
  for (let i = 1; i < list.length; i++) {
    const [a, b] = [list[i - 1], list[i]];
    expect(rank(a), `${a.name} (${a.status}) is listed before ${b.name} (${b.status})`).toBeLessThanOrEqual(rank(b));
    if (rank(a) === rank(b)) expect(Date.parse(a.firstProblemAt), `${a.name} and ${b.name}: same severity, not by start time`).toBeLessThanOrEqual(Date.parse(b.firstProblemAt));
  }
  const ys = await Promise.all(list.map(async (p) => (await dash.pondToHandle(p.name).boundingBox())?.y ?? -1));
  expect(ys, 'cards are not shown in the order of the list').toEqual([...ys].sort((m, n) => m - n));
  void c;
  await snap(page, TASK, '04-pond-04-critical-and-attention-ponds-exist.png');
});

test('TC-3188-POND-05 [API] 1. The API returns pond P4 outside scope.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns pond P4 outside scope.
  // Expected: Not shown in the list, count, search or drawer.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '05-pond-05-the-api-returns-pond-p4.json', o1);
  const scope = await world.scopeOf(o1);
  const p4 = need(scope.outPonds[0], "a pond outside O1's scope (P4) on Dev");
  const foreign = named(scope.outPonds, 'pond');
  for (const section of ['ponds', 'ponds-to-handle', 'summary']) {
    const c = await o1.get(`/api/dashboard/owner/${section}`, { timePreset: 'TODAY', status: 'ALL' });
    expectOk(c, `Dashboard ${section}`);
    expectNoLeak(c, foreign, `Dashboard ${section} (list, count, search source)`);
  }
  expectDenied(await o1.get(`/api/dashboard/owner/ponds/${p4.id}`), 'pond drawer of P4');
});

test('TC-3188-POND-06 1. Click card P3.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Click card P3.
  // Expected: Opens the pond detail drawer for P3.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const pth: Json[] = d['ponds-to-handle'].data;
  const p3 = need(pth[0], 'no pond needs action on Dev today (P3)');
  const c = dash.pondToHandle(p3.name);
  const detail = await loadDetail(page, 'ponds', () => c.click());
  expect(detail.id, 'drawer asked for another pond').toBe(p3.id);
  await expect(dash.drawer, 'pond drawer').toBeVisible();
  await expect(dash.drawerRow('Hồ'), 'drawer is not about P3').toContainText(p3.name);
  await snap(page, TASK, '06-pond-06-click-card-p3.png');
});

test('TC-3188-POND-07 1. No ponds needing action in the filter.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. No ponds needing action in the filter.
  // Expected: A positive empty state, e.g. "Không có hồ cần xử lý" (no ponds need action).
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  let current: string = STATUSES.ALL, found = false;
  for (const v of ['STABLE', 'ATTENTION'] as StatusValue[]) {
    const x = await loadSections(page, () => dash.choose(current, STATUSES[v]));
    current = STATUSES[v];
    if (x['ponds-to-handle'].data.length === 0) { found = true; break; }
  }
  need(found, 'every filter has ponds needing action');
  await expect(dash.empty('pondsToHandle'), 'positive empty state of "Hồ cần xử lý"').toBeVisible();
  void d;
  await snap(page, TASK, '07-pond-07-no-ponds-needing-action-in.png');
});

test('TC-3188-POND-08 1. Issue/value data is null or stale.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. Issue/value data is null or stale.
  // Expected: A clear placeholder/stale indicator; no 0 or fake cause.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const stale = (p: Json) => !p.currentMetric || Date.now() - Date.parse(p.updatedAt) > 86_400_000;
  const p = need(d['ponds-to-handle'].data.find(stale), 'no pond needing action with a missing or stale value');
  const c = dash.pondToHandle(p.name);
  await expect(c).toBeVisible();
  await expect(c, 'placeholder text leaks').not.toContainText(/null|undefined|NaN/);
  await expect(c, 'the real cause is replaced').toContainText(p.issueReason);
  await expect(c, 'the last update time (how old the data is) is missing').toContainText(vnTime(p.updatedAt));
  await snap(page, TASK, '08-pond-08-issue-value-data-is-null.png');
});
