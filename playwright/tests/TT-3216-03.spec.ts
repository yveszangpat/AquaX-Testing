// GENERATED DRAFT from test-tasks/TT-3216-03-pond-detail-feeding-tab.md - #3216 §4.3 Pond detail – Feeding tab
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

const TASK = 'TT-3216-03';
void expect; void api; void auth; void saveExchange;

test('TC-3216-FEED-08 [API] 1. After creating the record, check the API/database/audit or the UI detail.', { tag: ['@P1', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. After creating the record, check the API/database/audit or the UI detail.
  // Expected: Records actor U1, the time of action, pond context and the entered fields.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '09-feed-08-after-creating-the-record-check.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => !!(await activeCrop(world.admin, p.id))), 'an O1 pond with an active crop (P1)');
  const body = await feedingBody(o1, p1.id);
  const started = Date.now();
  const r = await createFeeding(o1, cleanup, body);
  const d = dataOf((await o1.get(`/api/feeding-records/${r.id}`)).body);
  expect(creatorOf(d), 'actor of the record').toBe(o1.userId);
  expect(d.pondId, 'pond of the record').toBe(p1.id);
  expect(Number(d.amount), 'amount').toBe(body.amount);
  expect(Math.abs(Date.parse(d.createdAt) - started), 'time of the action').toBeLessThan(5 * 60_000);
});

test('TC-3216-FEED-13 [API] 1. Tap Submit twice quickly, or retry after a timeout when the first request may', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Tap Submit twice quickly, or retry after a timeout when the first request may have succeeded.
  // Expected: The Submit button shows loading/disabled. Only one record is created per idempotency/business key.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '15-feed-13-tap-submit-twice-quickly-or.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => !!(await activeCrop(world.admin, p.id))), 'an O1 pond with an active crop (P1)');
  const body = await feedingBody(o1, p1.id);
  const [a, b] = await Promise.all([o1.post('/api/feeding-records', body), o1.post('/api/feeding-records', body)]);
  const c = await o1.post('/api/feeding-records', body);
  const ids = [...new Set([a, b, c].filter((x) => x.status < 300).map((x) => idOf(x.body)).filter(Boolean))] as string[];
  for (const id of ids) cleanup.add(`feeding record ${id}`, () => o1.del(`/api/feeding-records/${id}`));
  expect(ids.length, 'the same submit created more than one record').toBe(1);
});

test('TC-3216-FEED-14 [API] 1. Mock the create-feeding API returning 4xx/5xx after the user submits.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Mock the create-feeding API returning 4xx/5xx after the user submits.
  // Expected: An error is shown. The failed record does not falsely appear on the timeline, summary or full history. The user can retry per design.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-FEED-14', token);
  // await saveExchange(TASK, '16-feed-14-mock-the-create-feeding-api.json', req, res);
});

test('TC-3216-FEED-16 [API] 1. Change pondId in the create-feeding request to P2/P3, or mock the API returni', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Change pondId in the create-feeding request to P2/P3, or mock the API returning a record of an out-of-scope pond.
  // Expected: The backend rejects the mutation; the client does not render out-of-scope records; U1's summary/history are unchanged.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '18-feed-16-change-pondid-in-the-create.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => !!(await activeCrop(world.admin, p.id))), 'an O1 pond with an active crop (P1)');
  const p3 = need(scope.outPonds[0], "a pond outside O1's scope (P3)");
  const crop3 = await activeCrop(world.admin, p3.id);
  const body = await feedingBody(o1, p1.id);
  const c = await o1.post('/api/feeding-records', { ...body, pondId: p3.id, cropId: crop3?.id ?? body.cropId });
  deleteIfCreated(world.admin, cleanup, c, (id) => `/api/feeding-records/${id}`);
  // with P3's own crop only the scope differs → 403 / 404; with P1's crop a 400 (crop not in pond) is a refusal too
  if (crop3) expectDenied(c, 'feeding record for P3');
  else expectRejected(c, 'feeding record for P3', [400, 403, 404, 422]);
  expectDeniedOrFiltered(await o1.get('/api/feeding-records', { pondId: p3.id }), named([p3], 'pond'), 'feeding records of P3');
});
