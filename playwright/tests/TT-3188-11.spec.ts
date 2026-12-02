// From test-tasks/TT-3188-11-recent-activity.md - #3188 §4.11 Recent activity
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { Json, apiAs, need } from '../support/api';
import { World } from '../support/api-world';
import { snap } from '../support/aquax';
import { DashboardPage, TIME_PRESETS } from '../pages/DashboardPage';
import { chooseRange, failSection, loadSections, openDashboard, vnDay, vnTime } from '../support/dashboard-data';

const TASK = 'TT-3188-11';
void expect; void api; void auth; void saveExchange;

test('TC-3188-ACTIVITY-01 1. Open activity in a time range containing ACT1.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open activity in a time range containing ACT1.
  // Expected: All valid activity related to ponds in scope/filter is shown.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const acts: Json[] = w.activities.data;
  need(acts.length, 'no activity in the last 60 days (ACT1)');
  const ponds = new Set(scope.ponds.map((p) => p.id));
  expect(acts.filter((a) => a.pondId && !ponds.has(a.pondId)).map((a) => a.title), 'activity of ponds outside O1').toEqual([]);
  for (const a of acts) await expect(dash.main, `activity "${a.title}" ${vnTime(a.occurredAt)}`).toContainText(`${a.pondName} · ${vnTime(a.occurredAt)}`);
  void d;
  await snap(page, TASK, '01-activity-01-open-activity-in-a-time.png');
});

test('TC-3188-ACTIVITY-02 1. Check the order of ACT1.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check the order of ACT1.
  // Expected: Newest activity first, sorted by timestamp descending.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const acts: Json[] = w.activities.data;
  need(acts.length >= 2, 'fewer than 2 activities: no order to check');
  for (let i = 1; i < acts.length; i++) expect(Date.parse(acts[i - 1].occurredAt), `${acts[i - 1].title} is listed before a newer activity`).toBeGreaterThanOrEqual(Date.parse(acts[i].occurredAt));
  const text = (await dash.main.innerText()).split('Hoạt động gần đây').pop()!;
  let at = -1;
  for (const a of acts) {
    const next = text.indexOf(vnTime(a.occurredAt), at + 1);
    expect(next, `activity "${a.title}" ${vnTime(a.occurredAt)} is not shown in the order of the list`).toBeGreaterThan(at);
    at = next;
  }
  void d;
  await snap(page, TASK, '02-activity-02-check-the-order-of-act1.png');
});

test('TC-3188-ACTIVITY-03 1. Check an activity item.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check an activity item.
  // Expected: Has pond, content and time; plus actor/device/alert if the backend provides them.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const a = need(w.activities.data[0], 'no activity in the last 60 days (ACT1)');
  await expect(dash.main, 'content').toContainText(a.title);
  await expect(dash.main, 'pond and time').toContainText(`${a.pondName} · ${vnTime(a.occurredAt)}`);
  if (a.description) await expect(dash.main, 'details').toContainText(a.description);
  if (a.actor?.fullName) await expect(dash.main, 'actor').toContainText(a.actor.fullName);
  void d;
  await snap(page, TASK, '03-activity-03-check-an-activity-item.png');
});

test('TC-3188-ACTIVITY-04 1. The dataset has alert, device, feeding, user action and pond update events.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. The dataset has alert, device, feeding, user action and pond update events.
  // Expected: Not only alerts; all valid operational events appear.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const types = [...new Set(w.activities.data.map((a: Json) => a.type))] as string[];
  test.info().annotations.push({ type: 'event types on Dev', description: types.join(', ') });
  need(types.length >= 2, 'only one kind of event on Dev');
  expect(types.filter((x) => x !== 'ALERT').length, 'only alerts are listed as activity').toBeGreaterThan(0);
  for (const type of types) {
    const a = w.activities.data.find((x: Json) => x.type === type);
    await expect(dash.main, `${type} event "${a.title}" not shown`).toContainText(`${a.pondName} · ${vnTime(a.occurredAt)}`);
  }
  void d;
  await snap(page, TASK, '04-activity-04-the-dataset-has-alert-device.png');
});

test('TC-3188-ACTIVITY-05 1. Activity outside the time boundary.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Activity outside the time boundary.
  // Expected: Excluded per the time filter/timezone contract.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const todays: Json[] = d.activities.data;
  need(todays.length, 'no activity today: nothing to exclude');
  const y = await chooseRange(page, dash, vnDay(-1), vnDay(-1));
  const from = Date.parse(y.summary.query.from), to = Date.parse(y.summary.query.to);
  expect(y.activities.data.filter((a: Json) => Date.parse(a.occurredAt) < from || Date.parse(a.occurredAt) > to).map((a: Json) => `${a.title} ${a.occurredAt}`), 'activity outside yesterday').toEqual([]);
  const ids = new Set(y.activities.data.map((a: Json) => a.id));
  expect(todays.filter((a) => ids.has(a.id)).map((a) => a.title), "today's activity listed for yesterday").toEqual([]);
  for (const a of todays) await expect(dash.main, `today's activity shown for yesterday: ${a.title}`).not.toContainText(`${a.pondName} · ${vnTime(a.occurredAt)}`);
  await snap(page, TASK, '05-activity-05-activity-outside-the-time-boundary.png');
});

test('TC-3188-ACTIVITY-06 1. Activity of P4/F3 is returned.', { tag: ['@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Activity of P4/F3 is returned.
  // Expected: Not rendered or counted.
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
  const acts: Json[] = w.activities.data;
  need(acts.length, 'no activity in the last 60 days');
  const farms = new Set(scope.farms.map((f) => f.id)), ponds = new Set(scope.ponds.map((p) => p.id));
  expect(acts.filter((a) => (a.farmId && !farms.has(a.farmId)) || (a.pondId && !ponds.has(a.pondId))).map((a) => `${a.title} (${a.pondName}, ${a.farmName})`), 'activity of ponds outside O1').toEqual([]);
  for (const p of scope.outPonds.slice(0, 20)) await expect(dash.main, `pond outside O1 shown: ${p.name}`).not.toContainText(`${p.name} · `);
  void d;
  await snap(page, TASK, '06-activity-06-activity-of-p4-f3-is.png');
});

test('TC-3188-ACTIVITY-07 1. No activity in the filter.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. No activity in the filter.
  // Expected: A clear "Hoạt động gần đây" (recent activity) empty state.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  let empty: string | undefined;
  let current: string = TIME_PRESETS.TODAY;
  for (const day of [vnDay(-1), vnDay(-2), vnDay(-3), vnDay(-5), vnDay(-10)]) {
    const y = await chooseRange(page, dash, day, day, current);
    current = TIME_PRESETS.CUSTOM;
    if (y.activities.data.length === 0) { empty = day; break; }
  }
  need(empty, 'every recent day has activity');
  await expect(dash.empty('activities'), 'empty state of "Hoạt động gần đây"').toBeVisible();
  void d;
  await snap(page, TASK, '07-activity-07-no-activity-in-the-filter.png');
});

test('TC-3188-ACTIVITY-08 [API] 1. The activity API fails.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The activity API fails.
  // Expected: The activity section shows error/retry; old data without a clear timestamp is not used.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const shown: Json[] = w.activities.data.slice(0, 5);
  need(shown.length, 'no activity in the last 60 days: nothing that could stay on screen');
  const release = await failSection(page, 'activities');
  await loadSections(page, () => dash.refresh.click());
  await expect(dash.error('section').first(), 'no error state for the activity').toBeVisible();
  expect(await dash.errorPlaces(), 'error state is not in "Hoạt động gần đây" alone').toEqual(['Hoạt động gần đây']);
  for (const a of shown) await expect(dash.main, `old activity still shown: ${a.title}`).not.toContainText(`${a.pondName} · ${vnTime(a.occurredAt)}`);
  await expect(dash.retry(dash.error('section').first())).toBeVisible();
  await snap(page, TASK, '08-activity-08-the-activity-api-fails.png');
  await release();
  void d;
});
