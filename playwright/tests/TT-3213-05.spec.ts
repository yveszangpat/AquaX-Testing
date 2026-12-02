// GENERATED DRAFT from test-tasks/TT-3213-05-deleting-a-pond-assistant.md - #3213 §4.5 Deleting a pond assistant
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

const TASK = 'TT-3213-05';
void expect; void api; void auth; void saveExchange;

test('TC-3213-DELETE-02 [API] 1. Send a delete request directly for Active S1.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Send a delete request directly for Active S1.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The backend rejects it. S1 stays Active with its assignments and is not deleted.
  // Account: S1 (MANAGER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '02-delete-02-send-a-delete-request-directly.json', o1);
  record(TASK, '03-delete-02-api-response.json', o1);
  const m = await createSupportMember(o1, cleanup);
  const d = await supportMember(o1, m.id);
  expectRejected(await o1.del(`/api/users/owner/support-team/${m.id}`, { expectedUpdatedAt: d.updatedAt }), 'delete an Active support member', [400, 409, 422]);
  const after = await supportMember(o1, m.id);
  expect(after.isActive, 'the member is no longer Active').toBe(true);
});

test('TC-3213-DELETE-09 [API] 1. The delete API returns an error/timeout.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The delete API returns an error/timeout.
  // Expected: The member stays Deactivated; the delete icon may remain for retry; the member is not falsely removed from the list.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DELETE-09', token);
  // await saveExchange(TASK, '10-delete-09-the-delete-api-returns-an.json', req, res);
});
