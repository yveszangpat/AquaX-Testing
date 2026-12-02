// GENERATED DRAFT from test-tasks/TT-3215-04-farm-detail-screen.md - #3215 §4.4 Farm detail screen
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

const TASK = 'TT-3215-04';
void expect; void api; void auth; void saveExchange;

test('TC-3215-DETAIL-06 [API] 1. Send a create-pond request directly with U1\'s token, even though the UI has n', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Send a create-pond request directly with U1's token, even though the UI has no button.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The backend rejects the mutation by permission/scope. No pond is created.
  // Account: U1 (MANAGER)
  const world = await World.load(request);
  const u1 = await apiAs(request, 'U1');
  record(TASK, '06-detail-06-send-a-create-pond-request.json', u1);
  record(TASK, '07-detail-06-api-response.json', u1);
  const scope = await world.scopeOf(u1);
  const f = need(scope.farms[0], "a farm in U1's scope");
  const c = await u1.post('/api/ponds', { code: `QA${Date.now().toString(36).toUpperCase().slice(-6)}`, name: uniqueName('QA-API pond'), depth: 1.5, farmId: f.id });
  deleteIfCreated(world.admin, cleanup, c, (id) => `/api/ponds/${id}`);
  expectDenied(c, 'U1 creates a pond through the API');
});

test('TC-3215-DETAIL-16 [API] 1. The API returns farm detail successfully but the pond list fails.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API returns farm detail successfully but the pond list fails.
  // 2. Tap Retry.
  // Expected: An error state for the pond section, with no fallback to all the farm's ponds. Retry reloads the correct scope.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-DETAIL-16', token);
  // await saveExchange(TASK, '17-detail-16-the-api-returns-farm-detail.json', req, res);
});

test('TC-3215-DETAIL-17 [API] 1. The API returns farm detail with null fields/no size/address/status.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API returns farm detail with null fields/no size/address/status.
  // Expected: Null/empty shown per design or a suitable placeholder. Not 0 or another farm's data if the backend returns no value.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-DETAIL-17', token);
  // await saveExchange(TASK, '19-detail-17-the-api-returns-farm-detail.json', req, res);
});
