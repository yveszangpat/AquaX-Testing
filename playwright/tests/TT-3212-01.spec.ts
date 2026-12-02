// GENERATED DRAFT from test-tasks/TT-3212-01-permission-opening-the-form-fixed-role.md - #3212 §4.1 Permission, opening the form, fixed role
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

const TASK = 'TT-3212-01';
void expect; void api; void auth; void saveExchange;

test('TC-3212-AUTH-04 [API] 1. O2 calls the create/update assistant API directly.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. O2 calls the create/update assistant API directly.
  // Expected: The backend rejects the request. No account is created; profile and assignments are unchanged.
  // Account: O2 (O2)
  needAccount('O2');
  const o1 = await apiAs(request, 'O1');
  const o2 = await apiAs(request, 'O2');
  record(TASK, '04-auth-04-o2-calls-the-create-update.json', o2);
  const c = await o2.post('/api/users/owner/support-team', supportMemberBody());
  removeIfCreated(o2, cleanup, c, 'support member created by O2');
  expectDenied(c, 'O2 (not a farm owner) creates a support member');
  const team = await o1.get('/api/users/owner/support-team');
  const m = need(items(team.body)[0], 'O1 has no support member to target');
  // update with the value it already has: a missing check changes nothing
  expectDenied(await o2.put(`/api/users/owner/support-team/${m.id}`, { note: m.note ?? '' }), "O2 updates O1's support member");
});

test('TC-3212-AUTH-07 [API] 1. Modify the request to send another role or a role key other than assistant.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Modify the request to send another role or a role key other than assistant.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The backend rejects it or forces the correct role per contract. No out-of-scope role is created.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '07-auth-07-modify-the-request-to-send.json', o1);
  record(TASK, '08-auth-07-api-response.json', o1);
  const c = await o1.post('/api/users/owner/support-team', supportMemberBody({ role: 'ADMIN' }));
  removeIfCreated(o1, cleanup, c, 'support member created with a forged role');
  // rejected (unknown field) or forced to the assistant role
  expect([200, 201, 400], `create with role ADMIN answered ${c.status}`).toContain(c.status);
  if (c.status === 400) expect(message(c), 'the 400 must be about role').toMatch(/role/);
  else expect((await World.load(request).then((w) => w.user(idOf(c.body)!))).roles, 'role taken from the request').toEqual(['MANAGER']);
});

test('TC-3212-AUTH-08 [API] 1. O1 opens the add-assistant form and enters valid data (does not save yet).', { tag: ['@generated', '@draft', '@P0', '@writes-data', '@agent-run'] }, async ({ page, request }) => {
  // STAYS DRAFT: two people in sequence (Admin revokes O1 between opening the form and saving): the agent runs it
  // by hand.
  // 1. O1 opens the add-assistant form and enters valid data (does not save yet).
  // 2. On the web, the Admin revokes O1's permission to manage assistants.
  // 3. O1 taps Save.
  // 4. Check the assistant list and the list API.
  // Expected: Permission is checked at submit time, not only when the form opens.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-AUTH-08', token);
  // await saveExchange(TASK, '12-auth-08-check-the-assistant-list-and.json', req, res);
});
