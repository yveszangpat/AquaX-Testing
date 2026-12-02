// From test-tasks/TT-3188-07-farm-health.md - #3188 §4.7 Farm health
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
// FARM-04 rewritten 2026-12-02 after review: checks the real data the backend sends O1 (page traffic), not
// injected data; data scope is the backend's job. Account O1 (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { openDashboardWithData, ownerScope } from '../support/dashboard-data';
import { DashboardPage } from '../pages/DashboardPage';
import { Json, apiAs, need } from '../support/api';
import { World } from '../support/api-world';
import { snap } from '../support/aquax';
import { STATUSES, StatusValue } from '../pages/DashboardPage';
import { Loaded, farmF1, loadDetail, loadSections, openDashboard } from '../support/dashboard-data';

const TASK = 'TT-3188-07';
void expect; void api; void auth; void saveExchange;

test('TC-3188-FARM-01 1. Open the farm health section with F1/F2.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the farm health section with F1/F2.
  // Expected: Each farm in scope/filter has one card.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const fh = d['farm-health'].data;
  expect(fh.map((f: Json) => f.id).sort(), "farm cards differ from O1's farms").toEqual(scope.farms.map((f) => f.id).sort());
  for (const f of scope.farms) await expect(dash.farmCard(f.name), `card of ${f.name}`).toHaveCount(1);
  await snap(page, TASK, '01-farm-01-open-the-farm-health-section.png');
});

test('TC-3188-FARM-02 1. Check card F1.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check card F1.
  // Expected: Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  const f = need(d['farm-health'].data.find((x: Json) => x.id === f1.id), 'no farm-health entry for F1');
  const c = dash.farmCard(f.name);
  await expect(c, 'card of F1').toBeVisible();
  const shows = async (n: number, label: string) => expect(c, `card shows "${n} ${label}"`).toContainText(new RegExp(`(^|\\s)${n}\\s*${label}`));
  await expect(c, 'area / identifier of F1').toContainText(f.ward ?? f.region ?? f.address);
  await shows(f.pondCount, 'Ao'); await shows(f.stablePonds, 'Ổn'); await shows(f.attentionPonds, 'Chú ý'); await shows(f.criticalPonds, 'Nguy');
  await shows(f.alertCount, 'Cảnh báo');
  await shows(f.deviceOnline, 'Online'); await shows(f.deviceWarning, 'TB cảnh báo'); await shows(f.deviceOffline, 'Offline');
  await snap(page, TASK, '02-farm-02-check-card-f1.png');
});

test('TC-3188-FARM-03 1. A farm has critical and attention ponds.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. A farm has critical and attention ponds.
  // Expected: The farm status summary follows the confirmed rule and does not contradict pond statuses.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // rule assumed: a farm takes the worst status of its ponds (critical > attention > stable)
  for (const f of d['farm-health'].data) {
    const expected = f.criticalPonds > 0 ? 'CRITICAL' : f.attentionPonds > 0 ? 'ATTENTION' : 'STABLE';
    expect(f.status, `status of ${f.name} contradicts its ponds`).toBe(expected);
    await expect(dash.farmCard(f.name), `card of ${f.name}`).toContainText(STATUSES[expected as StatusValue]);
  }
  const both = d['farm-health'].data.some((f: Json) => f.criticalPonds > 0 && f.attentionPonds > 0);
  if (!both) test.info().annotations.push({ type: 'data', description: 'no farm with both critical and attention ponds on Dev: the rule is checked on the farms there are' });
  await snap(page, TASK, '03-farm-03-a-farm-has-critical-and.png');
});

test('TC-3188-FARM-04 1. Card F1 contains pond/device figures belonging to F3.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. Card F1 contains pond/device figures belonging to F3.
  // Expected: Data outside the farm is not shown/counted.
  // Account: O1 (OWNER). Checks the backend's real responses: only O1's farms get a card, and each card's pond and
  // device figures equal the ponds and devices of that farm alone.
  await webLogin(page, 'O1');
  const data = await openDashboardWithData(page);
  const scope = ownerScope(data);
  expect(scope.ids.size, 'O1 has no farm in scope: nothing to check').toBeGreaterThan(0);
  expect(data.farmHealth.filter((f) => !scope.ids.has(f.id)).map((f) => f.name), 'farm cards outside O1\'s farms').toEqual([]);
  const dashboard = new DashboardPage(page);
  for (const f of data.farmHealth) {
    await expect(dashboard.farmCard(f.name), `card of ${f.name}`).toBeVisible();
    expect(f.pondCount, `${f.name}: pond count includes other farms' ponds`).toBe(data.ponds.filter((p) => p.farmId === f.id).length);
    expect(f.deviceOnline + f.deviceWarning + f.deviceOffline, `${f.name}: device count includes other farms' devices`)
      .toBe(data.devices.items.filter((d) => d.farmId === f.id).length);
  }
  await page.screenshot({ path: shot(TASK, '04-farm-04-card-f1-contains-pond-device.png'), fullPage: true });
});

test('TC-3188-FARM-05 1. Click card F1.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Click card F1.
  // Expected: Opens the farm detail drawer for F1.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const detail = await loadDetail(page, 'farms', () => dash.farmCard(f1.name).click());
  expect(detail.status, 'farm detail API').toBe(200);
  expect(detail.id, 'drawer asked for another farm').toBe(f1.id);
  await expect(page.getByText('Không tìm thấy trang bạn yêu cầu.'), 'the page turns into the 404 page').toHaveCount(0);
  await expect(dash.drawer, 'farm drawer does not open').toBeVisible();
  await expect(dash.drawer, 'drawer is not about F1').toContainText(f1.name);
  expect(errors, 'JavaScript errors').toEqual([]);
  await snap(page, TASK, '05-farm-05-click-card-f1.png');
});

test('TC-3188-FARM-06 1. F1 has no ponds matching the status/time filter.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. F1 has no ponds matching the status/time filter.
  // Expected: Card/counts reflect the filter; no old figures of unclear state.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  let current: string = STATUSES.ALL, x: Loaded | undefined;
  for (const v of ['ATTENTION', 'STABLE', 'CRITICAL'] as StatusValue[]) {
    const y = await loadSections(page, () => dash.choose(current, STATUSES[v]));
    current = STATUSES[v];
    if (!y.ponds.data.some((p: Json) => p.farmId === f1.id)) { x = y; break; }
  }
  need(x, 'F1 has ponds in every status today: no filter without F1 ponds');
  const f = x!['farm-health'].data.find((g: Json) => g.id === f1.id);
  if (f) {
    await expect(dash.farmCard(f1.name), 'card of F1 shows the unfiltered pond count').toContainText(new RegExp(`(^|\\s)${f.pondCount}\\s*Ao`));
    expect(f.pondCount, 'F1 card counts ponds outside the filter').toBe(0);
  } else {
    await expect(dash.farmCard(f1.name), 'old F1 card still shown').toHaveCount(0);
  }
  await snap(page, TASK, '06-farm-06-f1-has-no-ponds-matching.png');
});

test('TC-3188-FARM-07 [API] 1. The farm card API fails for one farm.', { tag: ['@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: the Dashboard loads every farm card with one call (/api/dashboard/owner/farm-health, seen on Dev
  // 2026-12-02): there is no per-farm call that can fail for one farm. Ask the BA whether the case means the whole
  // section (then it is TC-3188-COMMON-04 for farm-health).
  // 1. The farm card API fails for one farm.
  // Expected: That card shows error/retry; other farm cards are not affected.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-FARM-07', token);
  // await saveExchange(TASK, '07-farm-07-the-farm-card-api-fails.json', req, res);
});

test('TC-3188-FARM-08 1. No farm in scope or filter.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. No farm in scope or filter.
  // Expected: The section shows a clear empty state, not mock cards.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  let current: string = STATUSES.ALL, x: Loaded | undefined;
  for (const v of ['ATTENTION', 'STABLE', 'CRITICAL'] as StatusValue[]) {
    const y = await loadSections(page, () => dash.choose(current, STATUSES[v]));
    current = STATUSES[v];
    if (!y.ponds.data.some((p: Json) => p.farmId === f1.id)) { x = y; break; }
  }
  need(x, 'F1 has ponds in every status today: no filter without F1 ponds');
  need(x!['farm-health'].data.length === 0, 'the filter without F1 ponds still has farm cards');
  await expect(dash.empty('farmHealth'), 'empty state of the farm section').toBeVisible();
  await expect(dash.farmCard(f1.name), 'card shown under an empty result').toHaveCount(0);
  await snap(page, TASK, '08-farm-08-no-farm-in-scope-or.png');
});
