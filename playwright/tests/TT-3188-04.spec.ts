// GENERATED DRAFT from test-tasks/TT-3188-04-filter-by-farm.md - #3188 §4.4 Filter by farm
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

const TASK = 'TT-3188-04';
void expect; void api; void auth; void saveExchange;

test('TC-3188-FARMFILTER-01 1. Open the Farm dropdown.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the Farm dropdown.
  // Expected: Only F1/F2 in O1's scope appear, plus "Tất cả trang trại".
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARMFILTER-01');
  await page.screenshot({ path: shot(TASK, '01-farmfilter-01-open-the-farm-dropdown.png'), fullPage: true });
});

test('TC-3188-FARMFILTER-02 [API] 1. Try to select F3 via the query or by editing the DOM/request.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Try to select F3 via the query or by editing the DOM/request.
  // Expected: Cannot be selected/the backend rejects it; the Dashboard does not expose F3.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '02-farmfilter-02-try-to-select-f3-via.json', o1);
  const scope = await world.scopeOf(o1);
  const f3 = need(scope.outFarms[0], "a farm outside O1's scope (F3) on Dev");
  const foreign = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  const filters = await o1.get('/api/dashboard/owner/filters', { timePreset: 'TODAY', status: 'ALL' });
  expectOk(filters, 'Dashboard filters');
  expectNoLeak(filters, foreign, 'farm options of the Dashboard filter');
  for (const section of ['summary', 'ponds', 'farm-health']) {
    expectDeniedOrFiltered(await o1.get(`/api/dashboard/owner/${section}`, { farmId: f3.id, timePreset: 'TODAY', status: 'ALL' }), foreign, `Dashboard ${section} filtered by F3`);
  }
});

test('TC-3188-FARMFILTER-03 1. Select F1.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Select F1.
  // Expected: Metrics, farm cards, pond list, alerts, devices and activity belong only to F1.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARMFILTER-03');
  await page.screenshot({ path: shot(TASK, '03-farmfilter-03-select-f1.png'), fullPage: true });
});

test('TC-3188-FARMFILTER-04 1. Select "Tất cả trang trại" again.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Select "Tất cả trang trại" again.
  // Expected: The Dashboard restores F1+F2 data within O1's scope.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  // await page.getByText('Tất cả trang trại').click();
  notAutomated('TC-3188-FARMFILTER-04');
  await page.screenshot({ path: shot(TASK, '04-farmfilter-04-select-tat-ca-trang-trai.png'), fullPage: true });
});

test('TC-3188-FARMFILTER-05 1. F1 is revoked/deleted/locked while selected.', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. F1 is revoked/deleted/locked while selected.
  // Expected: The filter clears the invalid selection, reloads options and shows a suitable message.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARMFILTER-05');
  await page.screenshot({ path: shot(TASK, '05-farmfilter-05-f1-is-revoked-deleted-locked.png'), fullPage: true });
});

test('TC-3188-FARMFILTER-06 1. Combine the F1 filter with time/status.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Combine the F1 filter with time/status.
  // Expected: Results apply AND logic without exposing other farms' data.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARMFILTER-06');
  await page.screenshot({ path: shot(TASK, '06-farmfilter-06-combine-the-f1-filter-with.png'), fullPage: true });
});

test('TC-3188-FARMFILTER-07 1. Open/close a drawer while F1 is selected.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Open/close a drawer while F1 is selected.
  // Expected: The F1 filter is kept after closing the drawer.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-FARMFILTER-07');
  await page.screenshot({ path: shot(TASK, '07-farmfilter-07-open-close-a-drawer-while.png'), fullPage: true });
});

test('TC-3188-FARMFILTER-08 [API] 1. The farm list API fails.', { tag: ['@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the web Dashboard reacts when an API is slow, fails or
  // answers out of order. It can be scripted with page.route like TC-3188-COMMON-03 (no Q-18 needed): next step of
  // the web P1 work.
  // 1. The farm list API fails.
  // Expected: The filter shows error/retry; it does not fall back to all farms in the system.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3188-FARMFILTER-08', token);
  // await saveExchange(TASK, '08-farmfilter-08-the-farm-list-api-fails.json', req, res);
});
