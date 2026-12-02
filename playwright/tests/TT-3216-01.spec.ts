// GENERATED DRAFT from test-tasks/TT-3216-01-access-authorization-and-data-scope.md - #3216 §4.1 Access, authorization and data scope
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

const TASK = 'TT-3216-01';
void expect; void api; void auth; void saveExchange;

test('TC-3216-AUTH-05 [API] 1. Send a deep link to P3\'s detail screen or call the API for P3 data with U1\'s ', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Send a deep link to P3's detail screen or call the API for P3 data with U1's token.
  // Expected: The backend returns a permission/not-found error per the security policy. No out-of-scope data is returned and the client does not decide permissions itself.
  // Account: U1 (MANAGER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const u1 = await apiAs(request, 'U1');
  record(TASK, '06-auth-05-send-a-deep-link-to.json', u1);
  const scope = await world.scopeOf(u1);
  const p3 = need(scope.outPonds[0] ?? world.ponds.find((p) => !scope.ponds.some((x) => x.id === p.id)), "a pond outside U1's scope (P3)");
  expectDenied(await u1.get(`/api/ponds/${p3.id}`), 'U1 opens P3');
  for (const tab of ['warnings-tab', 'feeding-tab', 'devices-tab', 'reports-tab']) {
    expectDenied(await u1.get(`/api/ponds/${p3.id}/${tab}`), `U1 opens P3 ${tab}`);
  }
});

test('TC-3216-AUTH-10 [API] 1. Use U2 to open an action without permission, then call the matching endpoint ', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: the case does not name the action / endpoint U2 must not use: ask the BA which one, then write it
  // like TC-3216-ALT-11.
  // 1. Use U2 to open an action without permission, then call the matching endpoint directly.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The action is hidden or disabled in the UI. The backend also rejects the direct request with a permission error.
  // Account: U2 (U2)
  const token = await apiLogin(request, 'U2', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-AUTH-10', token);
  // await saveExchange(TASK, '15-auth-10-api-response.json', req, res);
});
