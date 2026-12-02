// GENERATED DRAFT from test-tasks/TT-3196-04-current-farming-cycle.md - #3196 §4.4 Current farming cycle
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

const TASK = 'TT-3196-04';
void expect; void api; void auth; void saveExchange;

test('TC-3196-CROP-08 [API] 1. The crop API returns a crop of P2/another pond.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The crop API returns a crop of P2/another pond.
  // Expected: The app does not render a wrong-context crop.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '08-crop-08-the-crop-api-returns-a.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => !!(await activeCrop(world.admin, p.id))), 'an O1 pond with an active crop (P1)');
  const foreign = mergeNamed(...(await Promise.all(scope.otherOwnPonds(p1).map((p) => world.contextOf(p, ['crop'])))));
  need(foreign.size, 'O1 has only one pond: no P2 to compare with');
  const crop = await activeCrop(o1, p1.id);
  expect(crop, 'O1 gets no active crop for P1 although Admin sees one').toBeTruthy();
  expect(crop.pondId ?? p1.id, 'the active crop of P1 belongs to another pond').toBe(p1.id);
  expectNoLeak(o1.calls[o1.calls.length - 1], foreign, 'active crop of P1');
  const list = await o1.get('/api/crops', { pondId: p1.id });
  expectOk(list, 'crop list of P1');
  expectNoLeak(list, foreign, 'crop list of P1');
});
