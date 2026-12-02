// GENERATED DRAFT from test-tasks/TT-3213-01-permission-and-data-scope.md - #3213 §4.1 Permission and data scope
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

const TASK = 'TT-3213-01';
void expect; void api; void auth; void saveExchange;

test('TC-3213-AUTH-05 [API] 1. Call the API to assign P3 to S1 by editing pondId/farmId in the request.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Call the API to assign P3 to S1 by editing pondId/farmId in the request.
  // Expected: The backend returns a scope/permission error. No out-of-scope assignment is created and the card is not falsely updated.
  // Account: S1 (MANAGER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  const s1 = await apiAs(request, 'S1');
  record(TASK, '05-auth-05-call-the-api-to-assign.json', s1);
  const scope = await world.scopeOf(o1);
  const p3 = need(scope.outPonds[0], "a pond outside O1's scope (P3)");
  const me = dataOf((await world.admin.get(`/api/users/${s1.userId}`)).body);
  const c = await s1.put(`/api/users/owner/support-team/${s1.userId}/assignments`, { expectedUpdatedAt: me.updatedAt, pondIds: [...(me.pondIds ?? []), p3.id] });
  if (c.status < 300) {
    cleanup.add('restore S1 pond assignment', async () => {
      const now = await supportMember(o1, s1.userId);
      await o1.put(`/api/users/owner/support-team/${s1.userId}/assignments`, { expectedUpdatedAt: now.updatedAt, pondIds: me.pondIds ?? [] });
    });
  }
  expectDenied(c, 'S1 assigns P3 through the API');
  expect(dataOf((await world.admin.get(`/api/users/${s1.userId}`)).body)?.pondIds ?? [], 'P3 was assigned to S1').not.toContain(p3.id);
});
