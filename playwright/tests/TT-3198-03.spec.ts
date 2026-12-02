// GENERATED DRAFT from test-tasks/TT-3198-03-opening-the-modal-and-device-context.md - #3198 §4.3 Opening the modal and device context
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

const TASK = 'TT-3198-03';
void expect; void api; void auth; void saveExchange;

test('TC-3198-MODAL-04 [API] 1. Edit the displayed device name or the deviceId in the client request to creat', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Edit the displayed device name or the deviceId in the client request to create a ticket for D2.
  // Expected: The backend uses the verified context identifier; no ticket is created for another device.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '04-modal-04-edit-the-displayed-device-name.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  let d2: Json;
  for (const p of [...scope.otherOwnPonds(p1), ...scope.outPonds.slice(0, 10)]) {
    d2 = (await world.devicesOf(p.id))[0];
    if (d2) break;
  }
  need(d2, 'a device on a pond other than P1');
  const c = await o1.post('/api/tickets', ticketBody(p1.id, { deviceId: d2.id }));
  deleteTicketIfCreated(o1, cleanup, c);
  expectRejected(c, 'ticket for P1 with the device of another pond', [400, 403, 404, 422]);
});

test('TC-3198-MODAL-07 [API] 1. Open the modal for a valid device while the context API responds slowly.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Open the modal for a valid device while the context API responds slowly.
  // Expected: A suitable loading state; submit is blocked until the context is fully determined.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-MODAL-07', token);
  // await saveExchange(TASK, '07-modal-07-open-the-modal-for-a.json', req, res);
});

test('TC-3198-MODAL-12 [API] 1. U2 tries to open the modal via deep link/icon or calls the API.', { tag: ['@P1', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. U2 tries to open the modal via deep link/icon or calls the API.
  // Expected: UI/backend block by permission; no device/pond context outside permission leaks.
  // Account: U2 (U2)
  needAccount('U2');
  const world = await World.load(request);
  const u2 = await apiAs(request, 'U2');
  record(TASK, '12-modal-12-u2-tries-to-open-the.json', u2);
  const scope = await world.scopeOf(u2);
  const p = need(world.ponds.find((x) => !scope.ponds.some((y) => y.id === x.id)), "a pond outside U2's permission");
  expectDenied(await u2.get(`/api/ponds/${p.id}/devices-tab`), 'U2 opens the device context of the ticket modal');
  expectDenied(await u2.get(`/api/ponds/${p.id}`), 'U2 opens the pond context of the ticket modal');
});
