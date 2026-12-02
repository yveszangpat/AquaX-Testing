// From test-tasks/TT-3188-02-layout-header-and-sections.md - #3188 §4.2 Layout, header and sections
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { Json, apiAs, dataOf, need } from '../support/api';
import { World } from '../support/api-world';
import { snap } from '../support/aquax';
import { DashboardPage, ALL_FARMS, TIME_PRESETS, STATUSES, DASHBOARD_SECTIONS, SUMMARY_METRICS, TimePreset, StatusValue } from '../pages/DashboardPage';
import { loadSections, openDashboard } from '../support/dashboard-data';
import type { Locator } from '@playwright/test';
type Box = { x: number; y: number; width: number; height: number };

const TASK = 'TT-3188-02';
void expect; void api; void auth; void saveExchange;

test('TC-3188-LAYOUT-01 1. Open the Dashboard.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the Dashboard.
  // Expected: The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  await expect(dash.logo, 'AquaX logo').toBeVisible();
  await expect(dash.title, 'title "Tổng quan giám sát"').toBeVisible();
  await expect(dash.main.getByText('Theo dõi sức khỏe trang trại và hồ nuôi trong phạm vi quản lý.'), 'description').toBeVisible();
  void d;
  await snap(page, TASK, '01-layout-01-open-the-dashboard.png');
});

test('TC-3188-LAYOUT-02 1. Check the account header.', { tag: ['@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the account header.
  // Expected: Shows the farm owner's account info and profile/logout actions per design.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's name from the profile API (the screenshot masks the e-mail)
  const profile = dataOf((await (await apiAs(request, 'O1')).get('/api/auth/profile')).body);
  const name = need(profile?.fullName ?? profile?.name, 'the profile API returned no name for O1');
  await expect(dash.accountMenu(), "account header shows the owner's name").toContainText(name);
  await dash.accountMenu().click();
  const menu = page.getByRole('tooltip');
  await expect(menu.getByRole('button', { name: 'Đăng xuất' }), 'logout action').toBeVisible();
  await expect(menu.getByText('Cài đặt'), 'settings / profile action').toBeVisible();
  void d;
  await snap(page, TASK, '02-layout-02-check-the-account-header.png');
});

test('TC-3188-LAYOUT-03 1. Check the filter area.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check the filter area.
  // Expected: The Farm, Time and Status filters are in the right positions.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const box = async (l: Locator, what: string) => { await expect(l, what).toBeVisible(); return (await l.boundingBox())!; };
  const search = await box(dash.search(), 'search box');
  const farm = await box(dash.filterShowing(ALL_FARMS), 'Farm filter');
  const time = await box(dash.filterShowing(TIME_PRESETS.TODAY), 'Time filter');
  const status = await box(dash.filterShowing(STATUSES.ALL), 'Status filter');
  const refresh = await box(dash.refresh, 'refresh button');
  const xs = [search, farm, time, status, refresh].map((b) => Math.round(b.x));
  expect(xs, 'filter bar order left to right: search, farm, time, status, refresh').toEqual([...xs].sort((a, b) => a - b));
  const mid = (b: { y: number; height: number }) => b.y + b.height / 2;
  for (const [what, b] of [['time', time], ['status', status]] as const) {
    expect(Math.abs(mid(b) - mid(farm)), `${what} filter is not on the same row as the farm filter`).toBeLessThan(12);
  }
  void d;
  await snap(page, TASK, '03-layout-03-check-the-filter-area.png');
});

test('TC-3188-LAYOUT-04 1. Check the main sections.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check the main sections.
  // Expected: Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  for (const label of Object.values(SUMMARY_METRICS)) await expect(dash.main, `overview metric "${label}"`).toContainText(label);
  for (const s of DASHBOARD_SECTIONS) await expect(dash.section(s), `section "${s}"`).toBeVisible();
  void d;
  await snap(page, TASK, '04-layout-04-check-the-main-sections.png');
});

test('TC-3188-LAYOUT-05 1. Resize to desktop/tablet or zoom the browser.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. Resize to desktop/tablet or zoom the browser.
  // Expected: The layout does not break, cards do not overlap, and filters remain usable.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  const overlap = (a: Box, b: Box) => Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
  for (const [width, height] of [[1920, 1080], [1366, 768], [1280, 800], [1024, 768]]) {
    await page.setViewportSize({ width, height });
    // a fresh load at this size, so nothing left from the previous size (an open dropdown) is measured
    await page.reload();
    await expect(dash.title).toBeVisible();
    await expect(dash.section('Hoạt động gần đây')).toBeVisible();
    const wider = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(wider, `${width}px: the page is wider than the window (horizontal scroll)`).toBeLessThanOrEqual(1);
    const parts = [dash.filterShowing(ALL_FARMS), dash.filterShowing(TIME_PRESETS.TODAY), dash.filterShowing(STATUSES.ALL), ...DASHBOARD_SECTIONS.map((s) => dash.section(s))];
    const boxes = (await Promise.all(parts.map((p) => p.boundingBox()))).filter((b): b is Box => !!b);
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      expect(overlap(boxes[i], boxes[j]), `${width}px: two parts of the Dashboard overlap`).toBe(0);
    }
    // filters stay usable
    await dash.filterShowing(TIME_PRESETS.TODAY).click();
    await expect(dash.option(TIME_PRESETS.LAST_7D), `${width}px: time filter does not open`).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dash.option(TIME_PRESETS.LAST_7D), `${width}px: time filter does not close`).toBeHidden();
  }
  void d;
  await snap(page, TASK, '05-layout-05-resize-to-desktop-tablet-or.png');
});

test('TC-3188-LAYOUT-06 1. Open the Dashboard for the first time.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Open the Dashboard for the first time.
  // Expected: Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  await expect(dash.filterShowing(ALL_FARMS), 'farm filter default').toBeVisible();
  await expect(dash.filterShowing(TIME_PRESETS.TODAY), 'time filter default').toBeVisible();
  // the task names the status default "Tất cả tình trạng"; its option list (STATUSFILTER-01) names it "Tất cả"
  await expect(dash.main.getByTitle(/^Tất cả( tình trạng)?$/), 'status filter default').toBeVisible();
  expect(d.summary.query, 'first load query (no farmId, today, all statuses)').toEqual({ timePreset: 'TODAY', status: 'ALL' });
  await snap(page, TASK, '06-layout-06-open-the-dashboard-for-the.png');
});

test('TC-3188-LAYOUT-07 1. Refresh the browser or reopen the tab.', { tag: ['@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Refresh the browser or reopen the tab.
  // Expected: Filters are kept or reset per policy; no out-of-scope data is shown.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // reference: O1's farms and ponds from Admin's data (Farm.ownerId, memberships), not from O1's own answers
  const world = await World.load(request);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D));
  await loadSections(page, () => dash.choose(STATUSES.ALL, STATUSES.CRITICAL));
  const after = await loadSections(page, () => page.reload());
  const q = after.summary.query;
  test.info().annotations.push({ type: 'policy seen', description: q.timePreset === 'LAST_7D' ? 'filters kept after reload' : 'filters reset after reload' });
  // whatever the policy, the filters shown are the ones the data was loaded with
  await expect(dash.filterShowing(TIME_PRESETS[q.timePreset as TimePreset]), 'time filter shown differs from the data loaded').toBeVisible();
  await expect(dash.filterShowing(STATUSES[q.status as StatusValue]), 'status filter shown differs from the data loaded').toBeVisible();
  const inScope = new Set(scope.farms.map((f) => f.id));
  expect(after.ponds.data.filter((p: Json) => !inScope.has(p.farmId)).map((p: Json) => p.name), 'ponds outside O1 after reload').toEqual([]);
  void d;
  await snap(page, TASK, '07-layout-07-refresh-the-browser-or-reopen.png');
});

test('TC-3188-LAYOUT-08 1. The backend omits a section/config.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. The backend omits a section/config.
  // Expected: The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  // The farm-health section is answered without its data (a backend that omits a section); the rest is real.
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route(/\/api\/dashboard\/owner\/farm-health(\?|$)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true }) }));
  const ponds = page.waitForResponse((r) => /\/api\/dashboard\/owner\/ponds\?/.test(r.url()));
  await page.goto('/dashboard');
  await expect(dash.title, 'the Dashboard crashed').toBeVisible();
  await expect(page.getByText('Không tìm thấy trang bạn yêu cầu.'), 'the app shows its 404 page').toHaveCount(0);
  const p = need(dataOf(await (await ponds).json())[0], 'O1 has no pond');
  await expect(dash.pondRow(p.name), 'other sections stop rendering').toBeVisible();
  await expect(dash.section('Sức khỏe trang trại'), 'the missing section disappears without a placeholder').toBeVisible();
  expect(errors, 'JavaScript errors on the page').toEqual([]);
  await snap(page, TASK, '08-layout-08-the-backend-omits-a-section.png');
});
