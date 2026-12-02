// GENERATED DRAFT from test-tasks/TT-3188-08-ponds-needing-action.md - #3188 §4.8 Ponds needing action
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { account, attachment, uniqueName } from '../support/aquax';
import { ApiClient, Call, Json, anonymous, apiAs, dataOf, expectDenied, expectDeniedOrFiltered, expectNoLeak, expectOk,
  expectOwnContextOnly, expectRejected, expectValidation, idOf, items, keysMatching, mentions, message, need, needAccount,
  record, sleep, today, tokenExpiry, withToken } from '../support/api';
import { Pond, World, activeCrop, createFeeding, createSupportMember, createTicket, creatorOf, deleteIfCreated,
  deleteTicketIfCreated, feedingBody, mergeNamed, named, removeIfCreated, removeSupportMember, supportMember,
  supportMemberBody, testEmail, testPhone, ticket, ticketBody } from '../support/api-world';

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

test('TC-3188-POND-05 [API] 1. The API returns pond P4 outside scope.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns pond P4 outside scope.
  // Expected: Not shown in the list, count, search or drawer.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '05-pond-05-the-api-returns-pond-p4.json', o1);
  const scope = await world.scopeOf(o1);
  const p4 = need(scope.outPonds[0], "a pond outside O1's scope (P4) on Dev");
  const foreign = named(scope.outPonds, 'pond');
  for (const section of ['ponds', 'ponds-to-handle', 'summary']) {
    const c = await o1.get(`/api/dashboard/owner/${section}`, { timePreset: 'TODAY', status: 'ALL' });
    expectOk(c, `Dashboard ${section}`);
    expectNoLeak(c, foreign, `Dashboard ${section} (list, count, search source)`);
  }
  expectDenied(await o1.get(`/api/dashboard/owner/ponds/${p4.id}`), 'pond drawer of P4');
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
