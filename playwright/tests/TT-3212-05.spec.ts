// GENERATED DRAFT from test-tasks/TT-3212-05-pond-assignment-in-the-form.md - #3212 §4.5 Pond assignment in the form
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

const TASK = 'TT-3212-05';
void expect; void api; void auth; void saveExchange;

test('TC-3212-ASSIGN-03 [API] 1. After creating with no pond, use the assistant\'s session to request pond data', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs a login of the new assistant; its temporary password goes by e-mail to a mailbox QA cannot
  // read (ask Dev for a test mailbox).
  // 1. After creating with no pond, use the assistant's session to request pond data.
  // Expected: The account exists but has no pond access until assigned.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-ASSIGN-03', token);
  // await saveExchange(TASK, '03-assign-03-after-creating-with-no-pond.json', req, res);
});

test('TC-3212-ASSIGN-09 [API] 1. The API returns, or the client tries to select, P3 outside scope.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns, or the client tries to select, P3 outside scope.
  // Expected: P3 is not shown/cannot be selected; the backend rejects a modified request.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '09-assign-09-the-api-returns-or-the.json', o1);
  const scope = await world.scopeOf(o1);
  const p3 = need(scope.outPonds[0], "a pond outside O1's scope (P3)");
  const options = await o1.get('/api/users/owner/support-team/options');
  expectOk(options, 'farm / pond options of the form');
  expectNoLeak(options, mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond')), 'farm / pond options of the form');
  const m = await createSupportMember(o1, cleanup);
  const d = await supportMember(o1, m.id);
  expectRejected(await o1.put(`/api/users/owner/support-team/${m.id}/assignments`, { expectedUpdatedAt: d.updatedAt, pondIds: [p3.id] }), 'assign P3 (outside O1) in a modified request', [400, 403, 404]);
  expect((await supportMember(o1, m.id)).pondIds ?? [], 'P3 was assigned').not.toContain(p3.id);
});

test('TC-3212-ASSIGN-12 [API] 1. The assignment API returns an error/timeout on submit.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The assignment API returns an error/timeout on submit.
  // Expected: The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-ASSIGN-12', token);
  // await saveExchange(TASK, '12-assign-12-the-assignment-api-returns-an.json', req, res);
});
