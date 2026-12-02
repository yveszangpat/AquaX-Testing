// GENERATED DRAFT from test-tasks/TT-3195-03-header-crop-and-overview.md - #3195 §4.3 Header, crop and overview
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

const TASK = 'TT-3195-03';
void expect; void api; void auth; void saveExchange;

test('TC-3195-HEADER-08 [API] 1. The API returns P2\'s metadata in P1\'s response.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns P2's metadata in P1's response.
  // Expected: The client does not render wrong-pond data.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '08-header-08-the-api-returns-p2-s.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds), 'an O1 pond (P1)');
  const others = scope.otherOwnPonds(p1);
  need(others.length, 'O1 has only one pond: no P2 to compare with');
  const foreign = named(others, 'pond');
  const detail = await o1.get(`/api/ponds/${p1.id}`);
  expectOk(detail, 'P1 detail');
  expect(dataOf(detail.body)?.id, 'P1 detail returns another pond').toBe(p1.id);
  expectNoLeak(detail, foreign, 'P1 header metadata');
  const dash = await o1.get(`/api/ponds/${p1.id}/dashboard`);
  expectOk(dash, 'P1 dashboard');
  expectNoLeak(dash, foreign, 'P1 dashboard');
});
