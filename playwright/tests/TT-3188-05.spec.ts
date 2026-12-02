// From test-tasks/TT-3188-05-filter-by-time.md - #3188 §4.5 Filter by time
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { Json, need } from '../support/api';
import { snap } from '../support/aquax';
import { DashboardPage, ALL_FARMS, TIME_PRESETS, STATUSES, RANGE_TEXT } from '../pages/DashboardPage';
import { chooseRange, farmF1, loadSections, openDashboard, sendsNoQuery, vnDay, vnMidnight, vnTime } from '../support/dashboard-data';

const TASK = 'TT-3188-05';
void expect; void api; void auth; void saveExchange;

test('TC-3188-TIME-01 1. Choose "Hôm nay" (today).', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Choose "Hôm nay" (today).
  // Expected: The range is from 00:00:00 to now in the agreed timezone.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  expect(d.summary.query.timePreset).toBe('TODAY');
  const r = d.filters.data.timeRange;
  // agreed timezone: Vietnam (UTC+7), as the custom range uses (TIME-07)
  expect(new Date(r.from).toISOString(), 'range start is not 00:00:00 today in Vietnam time').toBe(new Date(vnMidnight(vnDay(0))).toISOString());
  expect(Math.abs(Date.parse(r.to) - Date.now()), 'range end is not now').toBeLessThan(3 * 60_000);
  await snap(page, TASK, '01-time-01-choose-hom-nay-today.png');
});

test('TC-3188-TIME-02 1. Choose "24 giờ qua" (last 24 hours).', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Choose "24 giờ qua" (last 24 hours).
  // Expected: The query uses a sliding window from now back 24 hours.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const x = await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_24H));
  expect(x.summary.query.timePreset).toBe('LAST_24H');
  const r = x.filters.data.timeRange;
  expect(Math.abs(Date.parse(r.to) - Date.now()), 'range end is not now').toBeLessThan(3 * 60_000);
  expect(Math.abs(Date.parse(r.to) - Date.parse(r.from) - 24 * 3_600_000), 'range is not a sliding window of 24 hours').toBeLessThan(60_000);
  void d;
  await snap(page, TASK, '02-time-02-choose-24-gio-qua-last.png');
});

test('TC-3188-TIME-03 1. Choose "7 ngày qua" (last 7 days).', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Choose "7 ngày qua" (last 7 days).
  // Expected: The query uses a sliding window from now back 7 days.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const x = await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D));
  expect(x.summary.query.timePreset).toBe('LAST_7D');
  const r = x.filters.data.timeRange;
  expect(Math.abs(Date.parse(r.to) - Date.now()), 'range end is not now').toBeLessThan(3 * 60_000);
  expect(Math.abs(Date.parse(r.to) - Date.parse(r.from) - 168 * 3_600_000), 'range is not a sliding window of 168 hours').toBeLessThan(60_000);
  void d;
  await snap(page, TASK, '03-time-03-choose-7-ngay-qua-last.png');
});

test('TC-3188-TIME-04 1. Choose "Tùy chọn" (custom).', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Choose "Tùy chọn" (custom).
  // Expected: "Từ ngày" (from) and "Đến ngày" (to) fields appear.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const quiet = await sendsNoQuery(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.CUSTOM));
  await expect(dash.fromDate(), '"Từ ngày" field').toBeVisible();
  await expect(dash.toDate(), '"Đến ngày" field').toBeVisible();
  expect(quiet, 'a query was sent before both dates were chosen').toBe(true);
  void d;
  await snap(page, TASK, '04-time-04-choose-tuy-chon-custom.png');
});

test('TC-3188-TIME-05 1. Leave one of the two custom dates empty.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Leave one of the two custom dates empty.
  // Expected: No query; validation shows at the missing field.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  await dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.CUSTOM);
  const quiet = await sendsNoQuery(page, () => dash.pickDay(dash.fromDate(), vnDay(-1)));
  expect(quiet, 'a query was sent with only "Từ ngày"').toBe(true);
  await expect(dash.main.getByText(RANGE_TEXT.incomplete).first(), 'message about the missing date').toBeVisible();
  // "at the missing field": the field is marked invalid (aria-invalid or the date picker's error state)
  const marked = await dash.toDate().evaluate((el) => el.getAttribute('aria-invalid') === 'true' || !!el.closest('[class*="status-error"]'));
  expect(marked, 'the empty "Đến ngày" field is not marked; only a general message is shown').toBe(true);
  void d;
  await snap(page, TASK, '05-time-05-leave-one-of-the-two.png');
});

test('TC-3188-TIME-06 1. Choose a From date later than the To date.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Choose a From date later than the To date.
  // Expected: No query; a date-range error is shown.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  await dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.CUSTOM);
  await dash.pickDay(dash.fromDate(), vnDay(0));
  const quiet = await sendsNoQuery(page, () => dash.pickDay(dash.toDate(), vnDay(-1)));
  expect(quiet, 'a query was sent for From > To').toBe(true);
  await expect(dash.main.getByText(RANGE_TEXT.fromAfterTo).first(), 'date-range error').toBeVisible();
  void d;
  await snap(page, TASK, '06-time-06-choose-a-from-date-later.png');
});

test('TC-3188-TIME-07 1. Choose a multi-day range including the start/end days.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Choose a multi-day range including the start/end days.
  // Expected: The whole start and end days are included in the timezone.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const start = vnDay(-3), end = vnDay(-1);
  const x = await chooseRange(page, dash, start, end);
  expect(x.summary.query.timePreset).toBe('CUSTOM');
  expect(new Date(x.summary.query.from).toISOString(), 'range does not start at 00:00:00 of the first day (Vietnam time)').toBe(new Date(vnMidnight(start)).toISOString());
  expect(new Date(x.summary.query.to).toISOString(), 'range does not end at 23:59:59.999 of the last day (Vietnam time)').toBe(new Date(vnMidnight(end) + 86_400_000 - 1).toISOString());
  void d;
  await snap(page, TASK, '07-time-07-choose-a-multi-day-range.png');
});

test('TC-3188-TIME-08 1. Check activity/alerts exactly at the 00:00 and 23:59:59 boundaries.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check activity/alerts exactly at the 00:00 and 23:59:59 boundaries.
  // Expected: Boundary records are included/excluded per the data contract.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // the alerts and most activities on Dev are from late October: a custom range of the last 60 days holds them
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  const from = Date.parse(w.summary.query.from), to = Date.parse(w.summary.query.to);
  expect(new Date(from).toISOString(), 'start boundary 00:00:00.000').toBe(new Date(vnMidnight(vnDay(-60))).toISOString());
  expect(new Date(to).toISOString(), 'end boundary 23:59:59.999 (inclusive)').toBe(new Date(vnMidnight(vnDay(0)) + 86_400_000 - 1).toISOString());
  const out = (list: Json[], key: string) => list.filter((i) => Date.parse(i[key]) < from || Date.parse(i[key]) > to).map((i) => `${i.title} ${i[key]}`);
  expect(out(w.activities.data, 'occurredAt'), 'activity outside the range').toEqual([]);
  expect(out(w.alerts.data.items, 'createdAt'), 'alerts outside the range').toEqual([]);
  need(w.activities.data.length + w.alerts.data.items.length, 'no activity or alert in the last 60 days');
  test.info().annotations.push({ type: 'data', description: 'no record exactly at 00:00 / 23:59:59 on Dev: the contract (inclusive day bounds) and every returned record are checked' });
  void d;
  await snap(page, TASK, '08-time-08-check-activity-alerts-exactly-at.png');
});

test('TC-3188-TIME-09 1. Change timezone or check DST if the system supports it.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Change timezone or check DST if the system supports it.
  // Expected: Filters and timestamps are consistent with the system/user timezone.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // Vietnam has no daylight saving time; the check is that every time shown is the record's time in Vietnam time
  expect(await page.evaluate(() => Intl.DateTimeFormat().resolvedOptions().timeZone)).toMatch(/^Asia\/(Ho_Chi_Minh|Saigon)$/);
  const p = need(d.ponds.data.find((x: Json) => x.updatedAt), 'no pond with an update time');
  await expect(dash.pondRow(p.name), `update time of ${p.name}`).toContainText(vnTime(p.updatedAt));
  const w = await chooseRange(page, dash, vnDay(-60), vnDay(0));
  for (const a of w.activities.data.slice(0, 5)) await expect(dash.main, `time of activity ${a.title}`).toContainText(`${a.pondName} · ${vnTime(a.occurredAt)}`);
  expect(new Date(w.summary.query.from).toISOString(), 'custom range not in Vietnam time').toBe(new Date(vnMidnight(vnDay(-60))).toISOString());
  await snap(page, TASK, '09-time-09-change-timezone-or-check-dst.png');
});

test('TC-3188-TIME-10 1. Change the time filter while farm/status filters are selected.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Change the time filter while farm/status filters are selected.
  // Expected: Time-dependent alerts/activity/metrics update with AND logic with the current filters.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const f1 = farmF1(d);
  await loadSections(page, () => dash.choose(ALL_FARMS, f1.name));
  await loadSections(page, () => dash.choose(STATUSES.ALL, STATUSES.CRITICAL));
  const x = await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D));
  for (const [section, r] of Object.entries(x)) expect(r.query, `${section}: farm / status lost when the time changed`).toMatchObject({ farmId: f1.id, status: 'CRITICAL', timePreset: 'LAST_7D' });
  const from = Date.parse(x.filters.data.timeRange.from), to = Date.parse(x.filters.data.timeRange.to);
  expect(x.activities.data.filter((a: Json) => a.farmId !== f1.id || Date.parse(a.occurredAt) < from || Date.parse(a.occurredAt) > to).map((a: Json) => a.title), 'activity not meeting farm AND time').toEqual([]);
  expect(x.ponds.data.filter((p: Json) => p.status !== 'CRITICAL' || p.farmId !== f1.id).map((p: Json) => p.name), 'ponds not meeting farm AND status').toEqual([]);
  const s = x.summary.data.summary;
  await expect(dash.main, 'metrics after the time change').toContainText(dash.metricText('totalPonds', s.totalPonds));
  await snap(page, TASK, '10-time-10-change-the-time-filter-while.png');
});
