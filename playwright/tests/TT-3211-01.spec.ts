// GENERATED DRAFT from test-tasks/TT-3211-01-access-rights-and-data-scope.md - #3211 §4.1 Access rights and data scope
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

const TASK = 'TT-3211-01';
void expect; void api; void auth; void saveExchange;

test('TC-3211-AUTH-03 [API] 1. O2 calls the member list API directly.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. O2 calls the member list API directly.
  // Expected: The backend rejects the request. The data cannot be obtained by bypassing the mobile app.
  // Account: O2 (O2)
  needAccount('O2');
  const o1 = await apiAs(request, 'O1');
  const o2 = await apiAs(request, 'O2');
  record(TASK, '03-auth-03-o2-calls-the-member-list.json', o2);
  const team = await o1.get('/api/users/owner/support-team');
  expectOk(team, "O1's member list (reference)");
  const foreign = named(items(team.body).map((m: Json) => ({ id: m.id, name: m.fullName ?? m.name })), 'member of O1');
  need(foreign.size, 'O1 has no member to look for');
  expectDeniedOrFiltered(await o2.get('/api/users/owner/support-team'), foreign, 'O2 calls the member list');
});

test('TC-3211-AUTH-05 [API] 1. Modify the request/deep link to fetch X1 or members related to P3.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Modify the request/deep link to fetch X1 or members related to P3.
  // Expected: The backend blocks or filters; the client does not render out-of-scope members/contacts/assignments.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '05-auth-05-modify-the-request-deep-link.json', o1);
  const scope = await world.scopeOf(o1);
  let x1: Json;
  for (const f of scope.outFarms.slice(0, 10)) {
    const m = await world.admin.get(`/api/users/scope/farm/${f.id}/members`);
    x1 = items(m.body).find((x: Json) => ['MANAGER', 'TECHNICIAN'].includes(x.role));
    if (x1) break;
  }
  const x = need(x1, "a support member or technician of another owner's farm (X1)");
  expectDenied(await o1.get(`/api/users/owner/support-team/${x.userId}`), 'O1 opens X1');
  const list = await o1.get('/api/users/owner/support-team', { search: '' });
  expectOk(list, "O1's member list");
  expect(mentions(list, [x.userId]), "X1 is in O1's member list").toEqual([]);
});
