// GENERATED DRAFT from test-tasks/TT-3188-07-farm-health.md - #3188 §4.7 Farm health
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// FARM-04 calibrated 2026-12-02 (not run yet); account O1, not Admin (owner Dashboard).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { OUT_OF_SCOPE, OUT_OF_SCOPE_MARK, addOutOfScope, outOfScopeCopy } from '../support/scope-inject';
import { openPage } from '../support/locators';
import { DashboardPage } from '../pages/DashboardPage';

const TASK = 'TT-3188-07';
void expect; void api; void auth; void saveExchange;

test('TC-3188-FARM-01 1. Open the farm health section with F1/F2.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the farm health section with F1/F2.
  // Expected: Each farm in scope/filter has one card.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARM-01');
  await page.screenshot({ path: shot(TASK, '01-farm-01-open-the-farm-health-section.png'), fullPage: true });
});

test('TC-3188-FARM-02 1. Check card F1.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check card F1.
  // Expected: Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARM-02');
  await page.screenshot({ path: shot(TASK, '02-farm-02-check-card-f1.png'), fullPage: true });
});

test('TC-3188-FARM-03 1. A farm has critical and attention ponds.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. A farm has critical and attention ponds.
  // Expected: The farm status summary follows the confirmed rule and does not contradict pond statuses.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARM-03');
  await page.screenshot({ path: shot(TASK, '03-farm-03-a-farm-has-critical-and.png'), fullPage: true });
});

test('TC-3188-FARM-04 1. Card F1 contains pond/device figures belonging to F3.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. Card F1 contains pond/device figures belonging to F3.
  // Expected: Data outside the farm is not shown/counted.
  // Account: O1 (OWNER; the draft said Admin, but this is the owner Dashboard). Calibrated 2026-12-02: the real
  // /farm-health response gets one extra farm F3 in the browser (support/scope-inject.ts); nothing is sent to the
  // server. The "Sức khỏe trang trại" section must show only O1's farm cards. Figures inside F1's own card are
  // computed by the backend and are checked at the API level (TC-3188-AUTH-05, needs Q-18).
  await webLogin(page, 'O1');
  const f3 = { id: OUT_OF_SCOPE.farmId, name: OUT_OF_SCOPE.farmName };
  const realFarms = await addOutOfScope(page, 'farm-health', (b) => b.data.push(outOfScopeCopy(b.data[0], f3)));
  const loaded = page.waitForResponse(/\/api\/dashboard\/owner\/farm-health(\?|$)/);
  await openPage(page, 'dashboard');
  await loaded;
  const real = realFarms().data as { name: string }[];
  test.skip(!real.length, 'O1 has no farm on Dev: nothing to compare with (data Q-19)');
  const dashboard = new DashboardPage(page);
  await expect(dashboard.farmCard(real[0].name)).toBeVisible();
  await page.screenshot({ path: shot(TASK, '04-farm-04-card-f1-contains-pond-device.png'), fullPage: true });
  await expect(dashboard.farmCard(OUT_OF_SCOPE.farmName), 'out-of-scope farm F3 has a card').toHaveCount(0);
  await expect(page.locator('body'), 'out-of-scope farm F3 is shown').not.toContainText(OUT_OF_SCOPE_MARK);
});

test('TC-3188-FARM-05 1. Click card F1.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Click card F1.
  // Expected: Opens the farm detail drawer for F1.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARM-05');
  await page.screenshot({ path: shot(TASK, '05-farm-05-click-card-f1.png'), fullPage: true });
});

test('TC-3188-FARM-06 1. F1 has no ponds matching the status/time filter.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. F1 has no ponds matching the status/time filter.
  // Expected: Card/counts reflect the filter; no old figures of unclear state.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARM-06');
  await page.screenshot({ path: shot(TASK, '06-farm-06-f1-has-no-ponds-matching.png'), fullPage: true });
});

test('TC-3188-FARM-07 [API] 1. The farm card API fails for one farm.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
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

test('TC-3188-FARM-08 1. No farm in scope or filter.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. No farm in scope or filter.
  // Expected: The section shows a clear empty state, not mock cards.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARM-08');
  await page.screenshot({ path: shot(TASK, '08-farm-08-no-farm-in-scope-or.png'), fullPage: true });
});
