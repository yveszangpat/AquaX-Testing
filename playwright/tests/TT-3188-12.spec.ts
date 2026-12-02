// GENERATED DRAFT from test-tasks/TT-3188-12-detail-drawers.md - #3188 §4.12 Detail drawers
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3188-12';
void expect; void api; void auth; void saveExchange;

test('TC-3188-DRAWER-01 1. Open the farm detail drawer from F1.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the farm detail drawer from F1.
  // Expected: Shows name, identifier, total ponds, ponds by status and F1's pond list.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-01');
  await page.screenshot({ path: shot(TASK, '01-drawer-01-open-the-farm-detail-drawer.png'), fullPage: true });
});

test('TC-3188-DRAWER-02 1. Check the pond list in the farm drawer.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the pond list in the farm drawer.
  // Expected: Only F1's ponds; shows the main issue/status if any.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-02');
  await page.screenshot({ path: shot(TASK, '02-drawer-02-check-the-pond-list-in.png'), fullPage: true });
});

test('TC-3188-DRAWER-03 1. Open the pond detail drawer from P3.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the pond detail drawer from P3.
  // Expected: Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-03');
  await page.screenshot({ path: shot(TASK, '03-drawer-03-open-the-pond-detail-drawer.png'), fullPage: true });
});

test('TC-3188-DRAWER-04 1. Check water data in the pond drawer.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check water data in the pond drawer.
  // Expected: Value/unit/time/status match the pond and sensor mapping.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-04');
  await page.screenshot({ path: shot(TASK, '04-drawer-04-check-water-data-in-the.png'), fullPage: true });
});

test('TC-3188-DRAWER-05 1. Open the device status drawer from D2.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the device status drawer from D2.
  // Expected: Correct device, status, heartbeat, last data, issue and related pond.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-05');
  await page.screenshot({ path: shot(TASK, '05-drawer-05-open-the-device-status-drawer.png'), fullPage: true });
});

test('TC-3188-DRAWER-06 1. Open the alert detail drawer from A1.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the alert detail drawer from A1.
  // Expected: Correct severity, title, pond, metric/value/threshold, status and timestamps.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-06');
  await page.screenshot({ path: shot(TASK, '06-drawer-06-open-the-alert-detail-drawer.png'), fullPage: true });
});

test('TC-3188-DRAWER-07 1. Close each drawer with the close button/clicking outside per design.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Close each drawer with the close button/clicking outside per design.
  // Expected: The drawer closes; Dashboard filters are kept.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-07');
  await page.screenshot({ path: shot(TASK, '07-drawer-07-close-each-drawer-with-the.png'), fullPage: true });
});

test('TC-3188-DRAWER-08 1. The object is deleted/revoked while the drawer is loading.', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The object is deleted/revoked while the drawer is loading.
  // Expected: Shows not found/no permission, not old data.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-08');
  await page.screenshot({ path: shot(TASK, '08-drawer-08-the-object-is-deleted-revoked.png'), fullPage: true });
});

test('TC-3188-DRAWER-09 1. A link from the P1 drawer to an out-of-scope P2 object.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs an out-of-scope pond P2 of a second owner (account / data Q-19).
  // 1. A link from the P1 drawer to an out-of-scope P2 object.
  // Expected: Backend/UI block it; navigation does not grant new permissions.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-DRAWER-09');
  await page.screenshot({ path: shot(TASK, '09-drawer-09-a-link-from-the-p1.png'), fullPage: true });
});

test('TC-3188-DRAWER-10 [API] 1. The drawer API fails.', { tag: ['@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the web Dashboard reacts when an API is slow, fails or
  // answers out of order. It can be scripted with page.route like TC-3188-COMMON-03 (no Q-18 needed): next step of
  // the web P1 work.
  // 1. The drawer API fails.
  // Expected: An error state with Retry in the drawer; the Dashboard behind keeps its filters/data.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-DRAWER-10', token);
  // await saveExchange(TASK, '10-drawer-10-the-drawer-api-fails.json', req, res);
});
