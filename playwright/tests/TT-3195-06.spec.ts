// GENERATED DRAFT from test-tasks/TT-3195-06-devices-and-displayed-status.md - #3195 §4.6 Devices and displayed status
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

const TASK = 'TT-3195-06';
void expect; void api; void auth; void saveExchange;

test('TC-3195-DEVICE-07 [API] 1. The API returns an unassigned device or one outside P1.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns an unassigned device or one outside P1.
  // Expected: That device is not shown.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '07-device-07-the-api-returns-an-unassigned.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => (await world.devicesOf(p.id)).length > 0), 'an O1 pond with a device (P1)');
  const own = await world.contextOf(p1, ['device']);
  const others = [...scope.otherOwnPonds(p1), ...scope.outPonds.slice(0, 5)];
  const foreign = mergeNamed(...(await Promise.all(others.map((p) => world.contextOf(p, ['device'])))), await world.unassignedDevices());
  need(foreign.size, 'no device on another pond and no unassigned device on Dev: nothing to compare');
  expectOwnContextOnly(await o1.get(`/api/ponds/${p1.id}/devices-tab`), own, foreign, 'devices tab of P1');
});
