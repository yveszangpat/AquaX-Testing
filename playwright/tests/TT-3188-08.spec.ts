// GENERATED DRAFT from test-tasks/TT-3188-08-ponds-needing-action.md - #3188 §4.8 Ponds needing action
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3188-08';
void expect; void api; void auth; void saveExchange;

test('TC-3188-POND-01 1. Open the "Hồ cần xử lý" (ponds needing action) section.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the "Hồ cần xử lý" (ponds needing action) section.
  // Expected: Ponds with issues in scope/filter are shown.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  // await page.getByText('Hồ cần xử lý').click();
  notAutomated('TC-3188-POND-01');
  await page.screenshot({ path: shot(TASK, '01-pond-01-open-the-ho-can-xu.png'), fullPage: true });
});

test('TC-3188-POND-02 1. Check card P3.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check card P3.
  // Expected: Has pond name, farm, status, cause/metric, value and update time.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-POND-02');
  await page.screenshot({ path: shot(TASK, '02-pond-02-check-card-p3.png'), fullPage: true });
});

test('TC-3188-POND-03 1. P3 has device/assignee/feeding data.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. P3 has device/assignee/feeding data.
  // Expected: Also shows device status, person in charge, feeding activity/suggestion if data exists.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-POND-03');
  await page.screenshot({ path: shot(TASK, '03-pond-03-p3-has-device-assignee-feeding.png'), fullPage: true });
});

test('TC-3188-POND-04 1. Critical and attention ponds exist.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Critical and attention ponds exist.
  // Expected: Critical first; within the same severity, sorted by occurrence/duration rule.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-POND-04');
  await page.screenshot({ path: shot(TASK, '04-pond-04-critical-and-attention-ponds-exist.png'), fullPage: true });
});

test('TC-3188-POND-05 [API] 1. The API returns pond P4 outside scope.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns pond P4 outside scope.
  // Expected: Not shown in the list, count, search or drawer.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-POND-05', token);
  // await saveExchange(TASK, '05-pond-05-the-api-returns-pond-p4.json', req, res);
});

test('TC-3188-POND-06 1. Click card P3.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Click card P3.
  // Expected: Opens the pond detail drawer for P3.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-POND-06');
  await page.screenshot({ path: shot(TASK, '06-pond-06-click-card-p3.png'), fullPage: true });
});

test('TC-3188-POND-07 1. No ponds needing action in the filter.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. No ponds needing action in the filter.
  // Expected: A positive empty state, e.g. "Không có hồ cần xử lý" (no ponds need action).
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-POND-07');
  await page.screenshot({ path: shot(TASK, '07-pond-07-no-ponds-needing-action-in.png'), fullPage: true });
});

test('TC-3188-POND-08 1. Issue/value data is null or stale.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Issue/value data is null or stale.
  // Expected: A clear placeholder/stale indicator; no 0 or fake cause.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-POND-08');
  await page.screenshot({ path: shot(TASK, '08-pond-08-issue-value-data-is-null.png'), fullPage: true });
});
