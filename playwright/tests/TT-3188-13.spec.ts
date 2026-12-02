// From test-tasks/TT-3188-13-loading-empty-state-error-and-refresh.md - #3188 §4.13 Loading, empty state, error and refresh
// Calibrated 2026-12-02 on Dev as O1 (owner Dashboard): hooks in pages/DashboardPage.ts, the page's own API
// responses through support/dashboard-data.ts, O1's scope from Admin's data (support/api-world.ts).
// COMMON-03 calibrated 2026-12-02 (not run yet); account O1, not Admin (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { openPage, rows } from '../support/locators';
import { Json, need } from '../support/api';
import { snap } from '../support/aquax';
import { DashboardPage, TIME_PRESETS, STATUSES, SUMMARY_METRICS, SummaryField } from '../pages/DashboardPage';
import { Section, OWNER_SECTIONS, failSection, loadSections, openDashboard, settled } from '../support/dashboard-data';

const TASK = 'TT-3188-13';
void expect; void api; void auth; void saveExchange;

test('TC-3188-COMMON-01 1. Open the Dashboard while APIs are pending.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. Open the Dashboard while APIs are pending.
  // Expected: A loading state is shown; old numbers are not shown as new data when freshness is missing.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  await page.route(/\/api\/dashboard\/owner\/(filters|summary|farm-health|ponds|ponds-to-handle|alerts|devices|activities)(\?|$)/, async (r) => { await gate; await r.continue(); });
  await openPage(page, 'dashboard');
  await expect(dash.loadingIcon.first(), 'no loading state while the APIs are pending').toBeVisible();
  await expect(dash.main, 'numbers shown before any data arrived').not.toContainText(/Tổng hồ\s*\d/);
  await snap(page, TASK, '01-common-01-open-the-dashboard-while-apis.png');
  release();
  await expect(dash.main, 'metrics after loading').toContainText(/Tổng hồ\s*\d/);
});

test('TC-3188-COMMON-02 1. One section finishes loading before others.', { tag: ['@P2', '@read-only'] }, async ({ page }) => {
  // 1. One section finishes loading before others.
  // Expected: Successful sections display independently; the whole Dashboard does not go blank.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  await page.route(/\/api\/dashboard\/owner\/activities(\?|$)/, async (r) => { await gate; await r.continue(); });
  const d = await loadSections(page, () => openPage(page, 'dashboard'), OWNER_SECTIONS.filter((s) => s !== 'activities'));
  const p = need(d.ponds.data[0], 'no pond');
  await expect(dash.pondRow(p.name), 'pond list waits for the slow section').toBeVisible();
  await expect(dash.main, 'metrics wait for the slow section').toContainText(dash.metricText('totalPonds', d.summary.data.summary.totalPonds));
  await snap(page, TASK, '02-common-02-one-section-finishes-loading-before.png');
  release();
  await expect(dash.section('Hoạt động gần đây')).toBeVisible();
});

test('TC-3188-COMMON-03 1. All APIs fail.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. All APIs fail.
  // Expected: An overall error state with Retry; no fallback to mock/another account.
  // Account: O1 (OWNER; the draft said Admin, but this is the owner Dashboard). Calibrated 2026-12-02: every API
  // call of the page is aborted in the browser (nothing reaches the server). Error text and button seen on Dev with
  // a snapshot: role "alert" with "Không tải được …" and button "Thử lại".
  // Note 2026-12-02 (snapshot, not a test run): the page showed one error per section (8 alerts), not one overall
  // error state. The assertion keeps the task's expected result; ask the BA if per-section errors are accepted.
  await webLogin(page, 'O1');
  await page.route(/\/api\//, (route) => route.abort());
  await openPage(page, 'dashboard');
  const errors = page.getByRole('alert');
  await expect(errors.first()).toBeVisible();
  await page.screenshot({ path: shot(TASK, '03-common-03-all-apis-fail.png'), fullPage: true });
  await expect(errors, 'one overall error state').toHaveCount(1);
  await expect(errors.getByRole('button', { name: /thử lại|retry/i })).toBeVisible();
  await expect(rows(page), 'data rows shown although every API failed').toHaveCount(0);
});

test('TC-3188-COMMON-04 [API] 1. The water/activity/alert API fails on its own.', { tag: ['@P1', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. The water/activity/alert API fails on its own.
  // Expected: Only the failing section shows an error; successful metrics/sections remain usable.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  // water values are part of the pond list ("Chỉ số nước"): its call is failed for the water case
  const cases: [Section, string][] = [['ponds', 'Điều phối ao nuôi'], ['activities', 'Hoạt động gần đây'], ['alerts', 'Cảnh báo']];
  let first = true;
  for (const [section, title] of cases) {
    const release = await failSection(page, section);
    const d = await loadSections(page, () => (first ? openPage(page, 'dashboard') : page.reload()));
    first = false;
    await expect(dash.error('section').first(), `${section}: no error state`).toBeVisible();
    expect(await dash.errorPlaces(), `${section}: error is not in "${title}" alone`).toEqual([title]);
    await expect(dash.main, `${section}: metrics affected`).toContainText(dash.metricText('totalPonds', d.summary.data.summary.totalPonds));
    const f = need(d['farm-health'].data[0], 'no farm card');
    await expect(dash.farmCard(f.name), `${section}: farm cards affected`).toBeVisible();
    if (section !== 'ponds') await expect(dash.pondRow(need(d.ponds.data[0], 'no pond').name), `${section}: pond list affected`).toBeVisible();
    await snap(page, TASK, '04-common-04-the-water-activity-alert-api.png'.replace('.png', `-${section}.png`));
    await release();
  }
});

test('TC-3188-COMMON-05 1. Retry of the failed section succeeds.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Retry of the failed section succeeds.
  // Expected: Data is in the correct scope/filter, without duplicates and without losing filter choices.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  await loadSections(page, () => dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_7D));
  let failed = false;
  await page.route(/\/api\/dashboard\/owner\/ponds(\?|$)/, async (r) => {
    if (!failed) { failed = true; await r.fulfill({ status: 500, contentType: 'application/json', body: '{"message":"QA simulated error"}' }); } else await r.continue();
  });
  await loadSections(page, () => dash.refresh.click(), ['summary']);
  await expect(dash.errors.first(), 'no error shown for the failed section').toBeVisible();
  const x = await loadSections(page, () => dash.refresh.click());
  expect(x.ponds.query.timePreset, 'retry lost the filter').toBe('LAST_7D');
  const names = x.ponds.data.map((p: Json) => p.name);
  for (const n of names) await expect(dash.pondRow(n), `row ${n} after retry`).toHaveCount(1);
  await expect(rows(page), 'duplicate rows after retry').toHaveCount(Math.min(names.length, 10));
  await expect(dash.filterShowing(TIME_PRESETS.LAST_7D), 'filter lost after retry').toBeVisible();
  void d;
  await snap(page, TASK, '05-common-05-retry-of-the-failed-section.png');
});

test('TC-3188-COMMON-06 1. Refresh after the backend updated data.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Refresh after the backend updated data.
  // Expected: Metrics/lists/activity/status update with the new data; valid filters are kept.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // No data is changed on Dev: the refresh must ask every section again with the same filters and show what comes back.
  await loadSections(page, () => dash.choose(STATUSES.ALL, STATUSES.CRITICAL));
  const x = await loadSections(page, () => dash.refresh.click());
  for (const [section, r] of Object.entries(x)) expect(r.query.status, `${section} lost the filter on refresh`).toBe('CRITICAL');
  const s = x.summary.data.summary;
  for (const f of Object.keys(SUMMARY_METRICS) as SummaryField[]) await expect(dash.main, `metric ${f} after refresh`).toContainText(dash.metricText(f, s[f]));
  await expect(dash.filterShowing(STATUSES.CRITICAL), 'filter lost on refresh').toBeVisible();
  void d;
  await snap(page, TASK, '06-common-06-refresh-after-the-backend-updated.png');
});

test('TC-3188-COMMON-07 [API] 1. API responses arrive out of order or stale.', { tag: ['@P0', '@read-only', '@client-mock'] }, async ({ page }) => {
  // 1. API responses arrive out of order or stale.
  // Expected: The Dashboard uses the latest version/timestamp; old responses do not overwrite new data.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const d = await openDashboard(page);
  // The answer for "24 giờ qua" is held back and marked (Tổng hồ = 987) until the answer for "7 ngày qua" is shown.
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  await page.route(/\/api\/dashboard\/owner\/summary\?.*LAST_24H/, async (r) => {
    const res = await r.fetch();
    const body = await res.json();
    body.data.summary.totalPonds = 987;
    await gate;
    await r.fulfill({ response: res, json: body });
  });
  const stale = page.waitForResponse((r) => /\/summary\?.*LAST_24H/.test(r.url()));
  await dash.choose(TIME_PRESETS.TODAY, TIME_PRESETS.LAST_24H);
  const x = await loadSections(page, () => dash.choose(TIME_PRESETS.LAST_24H, TIME_PRESETS.LAST_7D), ['summary']);
  expect(x.summary.query.timePreset).toBe('LAST_7D');
  const total = x.summary.data.summary.totalPonds;
  await expect(dash.main, 'latest metrics').toContainText(dash.metricText('totalPonds', total));
  release();
  await stale;
  await settled(page);
  await expect(dash.main, 'the old answer overwrote the new one').not.toContainText(dash.metricText('totalPonds', 987));
  await expect(dash.main, 'latest metrics lost').toContainText(dash.metricText('totalPonds', total));
  await expect(dash.filterShowing(TIME_PRESETS.LAST_7D)).toBeVisible();
  await snap(page, TASK, '07-common-07-api-responses-arrive-out-of.png');
  void d;
});

test('TC-3188-COMMON-08 1. A null/invalid value in one metric/card.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. A null/invalid value in one metric/card.
  // Expected: A suitable placeholder; other metrics are not affected and the UI does not crash.
  // Account: O1 (OWNER): the Dashboard is the owner's page (Admin lands on /users).
  // One metric is answered null and one with text (the rest of the response is real).
  await webLogin(page, 'O1');
  const dash = new DashboardPage(page);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route(/\/api\/dashboard\/owner\/summary(\?|$)/, async (r) => {
    const res = await r.fetch();
    const body = await res.json();
    body.data.summary.activeAlerts = null;
    body.data.summary.offlineDevices = 'abc';
    await r.fulfill({ response: res, json: body });
  });
  const d = await openDashboard(page);
  await expect(dash.title, 'the Dashboard crashed').toBeVisible();
  for (const label of [SUMMARY_METRICS.activeAlerts, SUMMARY_METRICS.offlineDevices]) {
    await expect(dash.main, `"${label}" label disappears`).toContainText(label);
  }
  await expect(dash.main, 'raw invalid value shown').not.toContainText(/null|NaN|undefined|abc/);
  const s = d.summary.data.summary;
  for (const f of ['totalFarms', 'totalPonds', 'stablePonds', 'criticalPonds'] as const) await expect(dash.main, `metric ${f} affected`).toContainText(dash.metricText(f, s[f]));
  expect(errors, 'JavaScript errors').toEqual([]);
  await snap(page, TASK, '08-common-08-a-null-invalid-value-in.png');
});
