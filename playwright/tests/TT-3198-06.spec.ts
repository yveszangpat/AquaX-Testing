// GENERATED DRAFT from test-tasks/TT-3198-06-submitting-the-report-and-linking-the.md - #3198 §4.6 Submitting the report and linking the ticket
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

const TASK = 'TT-3198-06';
void expect; void api; void auth; void saveExchange;

test('TC-3198-CREATE-03 [API] 1. Check the ticket after creation.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Check the ticket after creation.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The requester is the logged-in U1; creation time and initial status follow the workflow.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '04-create-03-api-response.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  const started = Date.now();
  const t = await createTicket(o1, cleanup, p1.id);
  const d = await ticket(o1, t.id);
  expect(creatorOf(d), 'requester is not the logged-in user').toBe(o1.userId);
  expect(d.status, 'initial status').toBe('NEW');
  expect(Math.abs(Date.parse(d.createdAt) - started), 'createdAt is not the time of creation').toBeLessThan(5 * 60_000);
});

test('TC-3198-CREATE-04 [API] 1. Check the button while the create request is pending.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Check the button while the create request is pending.
  // Expected: "Gửi phiếu" shows loading/disabled; no double submit.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-CREATE-04', token);
  // await saveExchange(TASK, '05-create-04-check-the-button-while-the.json', req, res);
});

test('TC-3198-CREATE-05 [API] 1. Double-tap "Gửi phiếu" or retry after a timeout when the first request succee', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Double-tap "Gửi phiếu" or retry after a timeout when the first request succeeded.
  // Expected: Only one ticket is created (idempotent); no duplicate attachments/tickets.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '06-create-05-double-tap-gui-phieu-or.json', o1);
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

test('TC-3198-CREATE-06 [API] 1. The create API returns validation/permission/5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The create API returns validation/permission/5xx.
  // Expected: The modal keeps the entered data, shows an error, does not report fake success and allows retry where suitable.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-CREATE-06', token);
  // await saveExchange(TASK, '07-create-06-the-create-api-returns-validation.json', req, res);
});

test('TC-3198-CREATE-11 [API] 1. Choose device D1 but the request sends a different pondId/P1 or a wrong farmI', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Choose device D1 but the request sends a different pondId/P1 or a wrong farmId.
  // Expected: The backend validates the hierarchy and rejects it; no wrong-context ticket is saved.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '12-create-11-choose-device-d1-but-the.json', o1);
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
  test.info().annotations.push({ type: 'note', description: 'CreateTicketDto has no farmId: the farm follows the pond, so a wrong farmId cannot be sent' });
});
