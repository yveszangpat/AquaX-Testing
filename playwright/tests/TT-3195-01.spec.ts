// GENERATED DRAFT from test-tasks/TT-3195-01-permission-scope-and-navigation.md - #3195 §4.1 Permission, scope and navigation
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

const TASK = 'TT-3195-01';
void expect; void api; void auth; void saveExchange;

test('TC-3195-ACCESS-06 [API] 1. T1/U1 call the rename/add/delete device API directly with an out-of-scope pon', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. T1/U1 call the rename/add/delete device API directly with an out-of-scope pond/device.
  // Expected: The backend enforces permission/scope; mapping and device name are unchanged.
  // Account: T1 (TECHNICIAN)
  // Probe: T1 renames a device of a pond outside its assignment to the name it already has, so a missing check
  // changes nothing. Add and delete are not sent: with a missing check they would change a real device on Dev.
  const world = await World.load(request);
  const t1 = await apiAs(request, 'T1');
  record(TASK, '06-access-06-t1-u1-call-the-rename.json', t1);
  const scope = await world.scopeOf(t1);
  const outside = world.ponds.filter((p) => !scope.ponds.some((x) => x.id === p.id));
  let target: { pond: Pond; device: Json } | undefined;
  for (const p of outside.slice(0, 10)) {
    const d = (await world.devicesOf(p.id)).find((x: Json) => x?.name);
    if (d) { target = { pond: p, device: d }; break; }
  }
  const { pond, device } = need(target, "a named device on a pond outside T1's assignment");
  expectDenied(await t1.patch(`/api/ponds/${pond.id}/devices/${device.id}/display-name`, { name: device.name }), 'T1 renames a device outside its ponds');
  test.info().annotations.push({ type: 'not sent', description: 'add / delete device outside the scope: a missing check would change a real device' });
});

test('TC-3195-ACCESS-07 [API] 1. The API returns P2\'s devices/sensors/alerts/incidents in P1\'s response.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns P2's devices/sensors/alerts/incidents in P1's response.
  // Expected: The client removes wrong-context data; it is not counted, listed or linked.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '07-access-07-the-api-returns-p2-s.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => (await world.devicesOf(p.id)).length > 0), 'an O1 pond with a device (P1)');
  const others = scope.otherOwnPonds(p1);
  need(others.length, 'O1 has only one pond: no P2 to compare with');
  const own = await world.contextOf(p1, ['device', 'sensor']);
  const foreign = mergeNamed(...(await Promise.all(others.map((p) => world.contextOf(p, ['device', 'sensor'])))));
  expectOwnContextOnly(await o1.get(`/api/ponds/${p1.id}/devices-tab`), own, foreign, 'devices of P1');
  for (const tab of ['warnings-tab', 'reports-tab', 'dashboard']) {
    const c = await o1.get(`/api/ponds/${p1.id}/${tab}`);
    expectOk(c, `P1 ${tab}`);
    expectNoLeak(c, foreign, `P1 ${tab} (alerts / incidents)`);
  }
});
