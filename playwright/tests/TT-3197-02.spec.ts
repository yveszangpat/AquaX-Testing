// GENERATED DRAFT from test-tasks/TT-3197-02-device-display-and-control-status.md - #3197 §4.2 Device display and control status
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

const TASK = 'TT-3197-02';
void expect; void api; void auth; void saveExchange;

test('TC-3197-DEVICE-11 [API] 1. The API returns a P2 device in P1\'s response.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns a P2 device in P1's response.
  // Expected: The client removes the wrong-scope device and does not allow opening/control/calibration.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '11-device-11-the-api-returns-a-p2.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => (await world.devicesOf(p.id)).length > 0), 'an O1 pond with a device (P1)');
  const own = await world.contextOf(p1, ['device']);
  const others = [...scope.otherOwnPonds(p1), ...scope.outPonds.slice(0, 5)];
  const foreign = mergeNamed(...(await Promise.all(others.map((p) => world.contextOf(p, ['device'])))), await world.unassignedDevices());
  need(foreign.size, 'no device on another pond and no unassigned device on Dev: nothing to compare');
  expectOwnContextOnly(await o1.get(`/api/ponds/${p1.id}/devices-tab`), own, foreign, 'devices tab of P1');
});

test('TC-3197-DEVICE-14 [API] 1. The device list API fails.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The device list API fails.
  // Expected: An error state is shown; devices without context cannot be controlled; retry is allowed.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-DEVICE-14', token);
  // await saveExchange(TASK, '14-device-14-the-device-list-api-fails.json', req, res);
});

test('TC-3197-DEVICE-16 [API] 1. The client tries to change the device identifier, pondId or target state in t', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. The client tries to change the device identifier, pondId or target state in the request.
  // Expected: The backend validates mapping/scope/target state and rejects invalid requests.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '16-device-16-the-client-tries-to-change.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => (await world.devicesOf(p.id)).length > 0), 'an O1 pond with a device (P1)');
  const d1 = (await world.devicesOf(p1.id))[0];
  // a target state outside SendCommandDto: refused before anything reaches the device
  expectValidation(await o1.post(`/api/ponds/${p1.id}/devices/${d1.id}/commands`, { command: 'EXPLODE' }), /command/, 'command with an unknown target state');
  // a device identifier that is not on P1 (does not exist): refused, nothing sent
  expectRejected(await o1.post(`/api/ponds/${p1.id}/devices/00000000-0000-4000-8000-00000000d016/commands`, { command: 'TURN_OFF' }), 'command for a device that is not on P1', [400, 403, 404]);
  test.info().annotations.push({ type: 'not sent', description: "a valid command for a real device under another pondId: a missing check would switch it; needs a test device (D-question)" });
});
