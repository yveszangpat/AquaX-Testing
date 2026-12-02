// GENERATED DRAFT from test-tasks/TT-3188-11-recent-activity.md - #3188 §4.11 Recent activity
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3188-11';
void expect; void api; void auth; void saveExchange;

test('TC-3188-ACTIVITY-01 1. Open activity in a time range containing ACT1.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open activity in a time range containing ACT1.
  // Expected: All valid activity related to ponds in scope/filter is shown.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ACTIVITY-01');
  await page.screenshot({ path: shot(TASK, '01-activity-01-open-activity-in-a-time.png'), fullPage: true });
});

test('TC-3188-ACTIVITY-02 1. Check the order of ACT1.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the order of ACT1.
  // Expected: Newest activity first, sorted by timestamp descending.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ACTIVITY-02');
  await page.screenshot({ path: shot(TASK, '02-activity-02-check-the-order-of-act1.png'), fullPage: true });
});

test('TC-3188-ACTIVITY-03 1. Check an activity item.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check an activity item.
  // Expected: Has pond, content and time; plus actor/device/alert if the backend provides them.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ACTIVITY-03');
  await page.screenshot({ path: shot(TASK, '03-activity-03-check-an-activity-item.png'), fullPage: true });
});

test('TC-3188-ACTIVITY-04 1. The dataset has alert, device, feeding, user action and pond update events.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The dataset has alert, device, feeding, user action and pond update events.
  // Expected: Not only alerts; all valid operational events appear.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ACTIVITY-04');
  await page.screenshot({ path: shot(TASK, '04-activity-04-the-dataset-has-alert-device.png'), fullPage: true });
});

test('TC-3188-ACTIVITY-05 1. Activity outside the time boundary.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Activity outside the time boundary.
  // Expected: Excluded per the time filter/timezone contract.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ACTIVITY-05');
  await page.screenshot({ path: shot(TASK, '05-activity-05-activity-outside-the-time-boundary.png'), fullPage: true });
});

test('TC-3188-ACTIVITY-06 1. Activity of P4/F3 is returned.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: the activity list of O1 is empty on Dev (today and last 7 days, 2026-12-02), so the shape of an activity item is unknown. Needs one activity in range (BA/Dev); then the same method as METRIC-07 (support/dashboard-data.ts). Account: O1, not Admin.
  // 1. Activity of P4/F3 is returned.
  // Expected: Not rendered or counted.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ACTIVITY-06');
  await page.screenshot({ path: shot(TASK, '06-activity-06-activity-of-p4-f3-is.png'), fullPage: true });
});

test('TC-3188-ACTIVITY-07 1. No activity in the filter.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. No activity in the filter.
  // Expected: A clear "Hoạt động gần đây" (recent activity) empty state.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-ACTIVITY-07');
  await page.screenshot({ path: shot(TASK, '07-activity-07-no-activity-in-the-filter.png'), fullPage: true });
});

test('TC-3188-ACTIVITY-08 [API] 1. The activity API fails.', { tag: ['@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the web Dashboard reacts when an API is slow, fails or
  // answers out of order. It can be scripted with page.route like TC-3188-COMMON-03 (no Q-18 needed): next step of
  // the web P1 work.
  // 1. The activity API fails.
  // Expected: The activity section shows error/retry; old data without a clear timestamp is not used.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-ACTIVITY-08', token);
  // await saveExchange(TASK, '08-activity-08-the-activity-api-fails.json', req, res);
});
