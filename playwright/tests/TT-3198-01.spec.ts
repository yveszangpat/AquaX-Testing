// GENERATED DRAFT from test-tasks/TT-3198-01-scope-data-loading-and-screen-preserved.md - #3198 §4.1 Scope, data loading and screen preserved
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

const TASK = 'TT-3198-01';
void expect; void api; void auth; void saveExchange;

test('TC-3198-SCOPE-02 [API] 1. Use a deep link/request changing pondId to P2 or device D3.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Use a deep link/request changing pondId to P2 or device D3.
  // Expected: Backend/client block access; out-of-scope devices or a wrong-context ticket modal are not rendered.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '02-scope-02-use-a-deep-link-request.json', o1);
  const scope = await world.scopeOf(o1);
  const p2 = need(scope.outPonds[0], "a pond outside O1's scope on Dev");
  expectDenied(await o1.get(`/api/ponds/${p2.id}/devices-tab`), 'devices of a pond outside the scope');
  expectDenied(await o1.get(`/api/ponds/${p2.id}`), 'detail of a pond outside the scope');
  const d3 = need((await world.devicesOf(p2.id))[0] ?? (await world.devicesOf(scope.outPonds[1]?.id ?? p2.id))[0], 'a device on a pond outside the scope (D3)');
  expectDenied(await o1.get(`/api/devices/${d3.id}`), 'device D3 outside the scope');
});

test('TC-3198-SCOPE-03 [API] 1. Mock the API returning D3 in P1\'s list.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Mock the API returning D3 in P1's list.
  // Expected: The client does not render D3; the wrong-scope data is logged per the monitoring policy if any.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '03-scope-03-mock-the-api-returning-d3.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => (await world.devicesOf(p.id)).length > 0), 'an O1 pond with a device (P1)');
  const own = await world.contextOf(p1, ['device']);
  const others = [...scope.otherOwnPonds(p1), ...scope.outPonds.slice(0, 5)];
  const foreign = mergeNamed(...(await Promise.all(others.map((p) => world.contextOf(p, ['device'])))), await world.unassignedDevices());
  need(foreign.size, 'no device on another pond and no unassigned device on Dev: nothing to compare');
  expectOwnContextOnly(await o1.get(`/api/ponds/${p1.id}/devices-tab`), own, foreign, 'devices tab of P1');
});

test('TC-3198-SCOPE-05 [API] 1. U2 without ticket-creation permission taps a device icon or calls the create ', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. U2 without ticket-creation permission taps a device icon or calls the create API.
  // Expected: The icon/action is hidden/disabled or the backend rejects it; no ticket is created.
  // Account: U2 (U2)
  needAccount('U2');
  const world = await World.load(request);
  const u2 = await apiAs(request, 'U2');
  record(TASK, '05-scope-05-u2-without-ticket-creation-permission.json', u2);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  const c = await u2.post('/api/tickets', ticketBody(p1.id));
  deleteTicketIfCreated(world.admin, cleanup, c);
  expectDenied(c, 'U2 (no ticket permission) creates a ticket');
});

test('TC-3198-SCOPE-07 [API] 1. P1\'s assignment changes while the modal/request is being processed.', { tag: ['@generated', '@draft', '@P1', '@read-only', '@agent-run'] }, async ({ page, request }) => {
  // STAYS DRAFT: race: the assignment must change between opening the modal and submit (Admin + O1 in sequence):
  // the agent runs it by hand.
  // 1. P1's assignment changes while the modal/request is being processed.
  // Expected: The request checks the latest scope; no ticket is created for a context no longer permitted.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-SCOPE-07', token);
  // await saveExchange(TASK, '07-scope-07-p1-s-assignment-changes-while.json', req, res);
});

test('TC-3198-SCOPE-08 [API] 1. The user tries to pass a different requester in the create-ticket request.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. The user tries to pass a different requester in the create-ticket request.
  // Expected: The backend ignores/rejects the fake requester; the requester must be the logged-in U1.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '08-scope-08-the-user-tries-to-pass.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  const c = await o1.post('/api/tickets', ticketBody(p1.id, { createdById: world.admin.userId }));
  deleteTicketIfCreated(o1, cleanup, c);
  // rejected (unknown field) or ignored: the requester is always the logged-in user
  expect([200, 201, 400], `ticket with a forged requester answered ${c.status}`).toContain(c.status);
  if (c.status === 400) expect(message(c), 'the 400 must be about createdById').toMatch(/createdById/);
  else expect(creatorOf(await ticket(o1, idOf(c.body)!)), 'requester taken from the request instead of the login').toBe(o1.userId);
});
