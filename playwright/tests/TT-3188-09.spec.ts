// GENERATED DRAFT from test-tasks/TT-3188-09-alerts.md - #3188 §4.9 Alerts
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3188-09';
void expect; void api; void auth; void saveExchange;

test('TC-3188-ALERT-01 1. Open the alerts section with A1.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the alerts section with A1.
  // Expected: Shows counts by severity and the alert list in scope/filter.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-01');
  await page.screenshot({ path: shot(TASK, '01-alert-01-open-the-alerts-section-with.png'), fullPage: true });
});

test('TC-3188-ALERT-02 1. Check an alert item.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check an alert item.
  // Expected: Shows severity, pond, content, value/threshold, time and status if any.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-02');
  await page.screenshot({ path: shot(TASK, '02-alert-02-check-an-alert-item.png'), fullPage: true });
});

test('TC-3188-ALERT-03 1. Alerts of P4/F3 are returned in the response.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: the alert list of O1 is empty on Dev (today and last 7 days, 2026-12-02), so the shape of an alert item is unknown and its scope cannot be checked. Needs one alert in range (BA/Dev); then the same method as METRIC-07 (support/dashboard-data.ts: real response, every item inside O1's farms). Account: O1, not Admin.
  // 1. Alerts of P4/F3 are returned in the response.
  // Expected: Not rendered/counted and the drawer does not open.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-03');
  await page.screenshot({ path: shot(TASK, '03-alert-03-alerts-of-p4-f3-are.png'), fullPage: true });
});

test('TC-3188-ALERT-04 1. Click an alert card/item.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Click an alert card/item.
  // Expected: Opens the alert detail drawer for the correct alert.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-04');
  await page.screenshot({ path: shot(TASK, '04-alert-04-click-an-alert-card-item.png'), fullPage: true });
});

test('TC-3188-ALERT-05 1. An alert is missing value/threshold/detail.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. An alert is missing value/threshold/detail.
  // Expected: A clear fallback; the Dashboard does not crash.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-05');
  await page.screenshot({ path: shot(TASK, '05-alert-05-an-alert-is-missing-value.png'), fullPage: true });
});

test('TC-3188-ALERT-06 1. No alerts in the time/filter.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. No alerts in the time/filter.
  // Expected: The section's empty state, distinct from an API error.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-06');
  await page.screenshot({ path: shot(TASK, '06-alert-06-no-alerts-in-the-time.png'), fullPage: true });
});

test('TC-3188-ALERT-07 1. An alert\'s status changes while the Dashboard is open.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. An alert's status changes while the Dashboard is open.
  // Expected: Refresh/realtime updates counts/list per the backend.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-07');
  await page.screenshot({ path: shot(TASK, '07-alert-07-an-alert-s-status-changes.png'), fullPage: true });
});

test('TC-3188-ALERT-08 1. The user clicks an alert handling action outside the task scope/permission.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The user clicks an alert handling action outside the task scope/permission.
  // Expected: Acknowledge/close/escalate permissions are not widened; only the detail opens if allowed.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ALERT-08');
  await page.screenshot({ path: shot(TASK, '08-alert-08-the-user-clicks-an-alert.png'), fullPage: true });
});
