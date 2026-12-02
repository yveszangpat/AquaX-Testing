// GENERATED DRAFT from test-tasks/TT-3216-04-incident-list-and-lifecycle.md - #3216 §4.4 Incident list and lifecycle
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

const TASK = 'TT-3216-04';
void expect; void api; void auth; void saveExchange;

test('TC-3216-INC-11 [API] 1. Tap Submit several times, or retry after a timeout when the first request alr', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Tap Submit several times, or retry after a timeout when the first request already succeeded.
  // Expected: Only one ticket is created. The submit button has loading/disabled and retry creates no duplicate.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '13-inc-11-tap-submit-several-times-or.json', o1);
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

test('TC-3216-INC-13 [API] 1. Open I2, which is not eligible to close, try to close it via the UI, then cal', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Open I2, which is not eligible to close, try to close it via the UI, then call the API directly.
  // Expected: The UI hides/disables it or shows the reason. The backend rejects it. I2's status is unchanged.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '15-inc-13-open-i2-which-is-not.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  const t = await createTicket(o1, cleanup, p1.id);
  const d = await ticket(o1, t.id);
  expect(d.status, 'I2 starts as NEW (not eligible to close)').toBe('NEW');
  expectRejected(await o1.post(`/api/tickets/${t.id}/close`, { expectedUpdatedAt: d.updatedAt }), 'close a ticket that is not RESOLVED', [400, 409, 422]);
  expect((await ticket(o1, t.id)).status, 'status changed by a refused close').toBe('NEW');
});

test('TC-3216-INC-14 [API] 1. Use U2 without permission to close I3.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs account U2 (Q-19) and a RESOLVED ticket I3: a NEW ticket is refused by status, not by
  // permission.
  // 1. Use U2 without permission to close I3.
  // 2. Try via UI and API.
  // Expected: The action is hidden/disabled. The backend returns a permission error. No successful close is audited and the status is unchanged.
  // Account: U2 (U2)
  const token = await apiLogin(request, 'U2');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-INC-14', token);
  // await saveExchange(TASK, '17-inc-14-try-via-ui-and-api.json', req, res);
});

test('TC-3216-INC-17 [API] 1. Call the close-incident API for P1 with a user without permission, an out-of-', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Call the close-incident API for P1 with a user without permission, an out-of-scope incident, or an ineligible status.
  // Expected: The backend distinguishes permission/scope/business-rule errors per the contract. Data is unchanged if the request fails.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '22-inc-17-call-the-close-incident-api.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  // a) ineligible status (own NEW ticket) → business-rule error, not a permission error
  const t = await createTicket(o1, cleanup, p1.id);
  const d = await ticket(o1, t.id);
  expectRejected(await o1.post(`/api/tickets/${t.id}/close`, { expectedUpdatedAt: d.updatedAt }), 'close own ticket in status NEW', [400, 409, 422]);
  // b) out-of-scope ticket, not RESOLVED (so even a missing check cannot close it) → permission / scope error
  let foreignTicket: Json;
  for (const f of scope.outFarms.slice(0, 10)) {
    foreignTicket = (await world.records('/api/tickets', { farmId: f.id, take: 20 })).find((x: Json) => !['RESOLVED', 'CLOSED'].includes(x.status));
    if (foreignTicket) break;
  }
  const ft = need(foreignTicket, "a ticket on a farm outside O1's scope");
  expectDenied(await o1.post(`/api/tickets/${ft.id}/close`, { expectedUpdatedAt: ft.updatedAt ?? new Date().toISOString() }), "close a ticket outside O1's scope");
  expect(dataOf((await world.admin.get(`/api/tickets/${ft.id}`)).body)?.status, 'status of the out-of-scope ticket changed').toBe(ft.status);
  test.info().annotations.push({ type: 'not covered', description: 'user without permission on a RESOLVED ticket: needs U2 and ticket I3 (TC-3216-INC-14)' });
});
