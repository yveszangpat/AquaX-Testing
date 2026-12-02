// GENERATED DRAFT from test-tasks/TT-FARMLOG-manual-farming-log-limits-and-closed.md - Manual farming log: limits and closed-crop protection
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

const TASK = 'TT-FARMLOG';
void expect; void api; void auth; void saveExchange;

test('TC-LOG-02 [API] 1. With U1\'s token, call the API to create an environment record for P3.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. With U1's token, call the API to create an environment record for P3.
  // 2. Open P2 (closed crop) and try to enter an environment record.
  // Expected: Logs cannot be written out of scope or into a closed crop.
  // Account: U1 (MANAGER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const u1 = await apiAs(request, 'U1');
  record(TASK, '03-log-02-with-u1-s-token-call.json', u1);
  const scope = await world.scopeOf(u1);
  const note = 'QA automated API test, safe to delete';
  // 1. environment record for P3 (outside U1's scope)
  const p3 = need(scope.outPonds[0] ?? world.ponds.find((p) => !scope.ponds.some((x) => x.id === p.id)), "a pond outside U1's scope (P3)");
  const crop3 = await activeCrop(world.admin, p3.id);
  const c = await u1.post('/api/farming-logs/water', { pondId: p3.id, cropId: crop3?.id ?? '00000000-0000-4000-8000-000000000003', date: today(), phMorning: 7.5, notes: note });
  deleteIfCreated(world.admin, cleanup, c, (id) => `/api/farming-logs/water/${id}`);
  if (crop3) expectDenied(c, 'U1 writes an environment record for P3');
  else expectRejected(c, 'U1 writes an environment record for P3', [400, 403, 404]);
  // 2. environment record into a closed crop of U1's own pond (P2)
  let closed: { pond: Pond; crop: Json } | undefined;
  for (const p of scope.ponds.slice(0, 10)) {
    const k = (await world.cropsOf(p.id)).find((x: Json) => /CLOSED|COMPLETED|HARVESTED|FINISHED/i.test(x.status ?? ''));
    if (k) { closed = { pond: p, crop: k }; break; }
  }
  const k = need(closed, "a closed crop in U1's scope (P2)");
  const w = await u1.post('/api/farming-logs/water', { pondId: k.pond.id, cropId: k.crop.id, date: today(), phMorning: 7.5, notes: note });
  deleteIfCreated(world.admin, cleanup, w, (id) => `/api/farming-logs/water/${id}`);
  expectRejected(w, 'environment record into a closed crop', [400, 403, 409, 422]);
});

test('TC-LOG-03 [API] 1. U1 edits today\'s record while the crop is active.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: closes the crop of P1 (only an Admin override can undo it); needs a throw-away pond and crop from
  // Dev.
  // 1. U1 edits today's record while the crop is active.
  // 2. Close P1's crop.
  // 3. U1 edits the same record again (UI and API).
  // Expected: Closed-crop data is protected from the moment of closing.
  // Account: U1 (MANAGER)
  const token = await apiLogin(request, 'U1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-LOG-03', token);
  // await saveExchange(TASK, '07-log-03-u1-edits-the-same-record.json', req, res);
});
