// GENERATED DRAFT from test-tasks/TT-3216-02-pond-detail-alerts-tab.md - #3216 §4.2 Pond detail – Alerts tab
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

const TASK = 'TT-3216-02';
void expect; void api; void auth; void saveExchange;

test('TC-3216-ALT-08 [API] 1. Send a create or edit crop request directly with U1\'s token.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Send a create or edit crop request directly with U1's token.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The backend rejects the mutation in the task scope, even when the client builds the request itself.
  // Account: U1 (MANAGER)
  const world = await World.load(request);
  const u1 = await apiAs(request, 'U1');
  record(TASK, '08-alt-08-send-a-create-or-edit.json', u1);
  record(TASK, '09-alt-08-api-response.json', u1);
  const scope = await world.scopeOf(u1);
  const withCrop = need(await world.pondWhere(scope.ponds, async (p) => !!(await activeCrop(world.admin, p.id))), "a pond in U1's scope with an active crop");
  const crop = (await activeCrop(world.admin, withCrop.id))!;
  // edit with no field: a missing check changes nothing
  expectDenied(await u1.put(`/api/crops/${crop.id}`, {}), 'U1 edits a crop');
  // create only on a pond without an active crop, so a 409 cannot hide the permission answer
  const empty = await world.pondWhere(scope.ponds, async (p) => !(await activeCrop(world.admin, p.id)));
  if (empty) {
    const c = await u1.post('/api/crops', { pondId: empty.id, startDate: new Date().toISOString(), plannedEndDate: new Date(Date.now() + 90 * 86400_000).toISOString() });
    deleteIfCreated(world.admin, cleanup, c, (id) => `/api/crops/${id}`);
    expectDenied(c, 'U1 creates a crop');
  } else {
    test.info().annotations.push({ type: 'not sent', description: "create crop: every pond in U1's scope has an active crop" });
  }
});

test('TC-3216-ALT-11 [API] 1. Use U2, or U1 with a transition outside their permission, to change an alert\'', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Use U2, or U1 with a transition outside their permission, to change an alert's status.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The action is hidden/disabled or blocked on submit. The backend returns a permission error. Status is unchanged.
  // Account: U2 (U2)
  needAccount('U2');
  const world = await World.load(request);
  const u2 = await apiAs(request, 'U2');
  record(TASK, '14-alt-11-api-response.json', u2);
  const scope = await world.scopeOf(await apiAs(request, 'O1'));
  let open: Json;
  for (const p of scope.ponds.slice(0, 10)) {
    open = (await world.records('/api/alerts', { pondId: p.id, take: 20 })).find((a: Json) => !/CLOSED|RESOLVED/i.test(a.status ?? ''));
    if (open) break;
  }
  const a = need(open, 'an open alert on an O1 pond');
  const c = await u2.post(`/api/alerts/${a.id}/acknowledge`, {});
  if (c.status < 300) test.info().annotations.push({ type: 'changed', description: `alert ${a.id} was acknowledged by the probe: set it back by hand` });
  expectDenied(c, 'U2 changes the status of an alert');
  expect(dataOf((await world.admin.get(`/api/alerts/${a.id}`)).body)?.status, 'alert status changed').toBe(a.status);
});

test('TC-3216-ALT-13 [API] 1. Tap Submit on the fault report several times, or retry after a timeout when t', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Tap Submit on the fault report several times, or retry after a timeout when the first request already succeeded.
  // Expected: Only one valid report is created for the same submit/idempotency context. The UI shows no duplicates.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '16-alt-13-tap-submit-on-the-fault.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  const body = ticketBody(p1.id, { idempotencyKey: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` });
  // double tap (two requests at once), then a retry after a "timeout"
  const [a, b] = await Promise.all([o1.post('/api/tickets', body), o1.post('/api/tickets', body)]);
  const c = await o1.post('/api/tickets', body);
  const ids = [...new Set([a, b, c].filter((x) => x.status < 300).map((x) => idOf(x.body)).filter(Boolean))] as string[];
  for (const id of ids) cleanup.add(`ticket ${id}`, () => o1.del(`/api/tickets/${id}`));
  expect(ids.length, 'the same submit created more than one ticket').toBe(1);
  const list = await o1.get('/api/tickets', { search: body.title, take: 10 });
  expectOk(list, 'ticket list');
  expect(items(list.body).filter((t: Json) => t.title === body.title).length, 'tickets with this title').toBe(1);
});

test('TC-3216-ALT-14 [API] 1. Open the Alerts tab while the API is processing or the network is slow.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Open the Alerts tab while the API is processing or the network is slow.
  // Expected: A correct loading state is shown; old data is not shown as new when freshness is unknown.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-ALT-14', token);
  // await saveExchange(TASK, '17-alt-14-open-the-alerts-tab-while.json', req, res);
});

test('TC-3216-ALT-17 [API] 1. Mock the API returning A4 with P1\'s data, or an object with an out-of-scope p', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Mock the API returning A4 with P1's data, or an object with an out-of-scope pondId/deviceId.
  // Expected: The client does not render out-of-scope data. The system logs the error per the monitoring policy if required.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '21-alt-17-mock-the-api-returning-a4.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds), 'an O1 pond (P1)');
  const outside = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  const all = await o1.get('/api/alerts', { take: 50 });
  expectOk(all, "O1's alert list");
  expectNoLeak(all, outside, "O1's alert list");
  const others = named(scope.otherOwnPonds(p1), 'pond');
  const mine = await o1.get('/api/alerts', { pondId: p1.id, take: 50 });
  expectOk(mine, 'alert list of P1');
  expectNoLeak(mine, mergeNamed(others, outside), 'alert list of P1');
  for (const a of items(mine.body)) expect(a.pondId ?? p1.id, `alert ${a.id} of the P1 list belongs to another pond`).toBe(p1.id);
});
