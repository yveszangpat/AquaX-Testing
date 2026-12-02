// GENERATED DRAFT from test-tasks/TT-3196-01-permission-and-data-scope.md - #3196 §4.1 Permission and data scope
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

const TASK = 'TT-3196-01';
void expect; void api; void auth; void saveExchange;

test('TC-3196-ACCESS-04 [API] 1. T1 calls P2\'s detail API directly or changes pondId in the request.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. T1 calls P2's detail API directly or changes pondId in the request.
  // Expected: The backend enforces the assignment and returns an error/not found per policy.
  // Account: T1 (TECHNICIAN)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const t1 = await apiAs(request, 'T1');
  record(TASK, '04-access-04-t1-calls-p2-s-detail.json', t1);
  const scope = await world.scopeOf(t1);
  const notMine = world.ponds.filter((p) => !scope.ponds.some((x) => x.id === p.id));
  // prefer a pond on the same farm as T1's own pond: the closest wrong pondId
  const p2 = need(notMine.find((p) => scope.farms.some((f) => f.id === p.farmId)) ?? notMine[0], 'a pond not assigned to T1 (P2)');
  expectDenied(await t1.get(`/api/ponds/${p2.id}`), 'T1 opens P2 detail');
  for (const tab of ['devices-tab', 'feeding-tab', 'warnings-tab', 'dashboard']) {
    expectDenied(await t1.get(`/api/ponds/${p2.id}/${tab}`), `T1 opens P2 ${tab}`);
  }
});
