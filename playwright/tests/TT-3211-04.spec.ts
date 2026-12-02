// GENERATED DRAFT from test-tasks/TT-3211-04-member-card-and-displayed-data.md - #3211 §4.4 Member card and displayed data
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

const TASK = 'TT-3211-04';
void expect; void api; void auth; void saveExchange;

test('TC-3211-CARD-16 [API] 1. The API returns pond P3 in the member\'s assignment.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns pond P3 in the member's assignment.
  // Expected: The client does not render P3; the backend/data validation records the bad data per policy.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '16-card-16-the-api-returns-pond-p3.json', o1);
  const scope = await world.scopeOf(o1);
  const foreign = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  const list = await o1.get('/api/users/owner/support-team');
  expectOk(list, "O1's member list");
  const members = items(list.body);
  need(members.length, 'O1 has no support member or technician on Dev');
  expectNoLeak(list, foreign, "assignments in O1's member list");
  for (const m of members.slice(0, 5)) {
    expectNoLeak(await o1.get(`/api/users/owner/support-team/${m.id}`), foreign, `assignments of member ${m.fullName ?? m.id}`);
  }
});
