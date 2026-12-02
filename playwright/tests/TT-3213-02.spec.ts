// GENERATED DRAFT from test-tasks/TT-3213-02-pond-assignment.md - #3213 §4.2 Pond assignment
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

const TASK = 'TT-3213-02';
void expect; void api; void auth; void saveExchange;

test('TC-3213-ASSIGN-17 [API] 1. Select ponds in several farms, then check the request/database after saving.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Select ponds in several farms, then check the request/database after saving.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: All ponds are saved, with no duplicate assignments, correct farmId/pondId/memberId, and no item lost by ordering.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '17-assign-17-select-ponds-in-several-farms.json', o1);
  record(TASK, '18-assign-17-api-response.json', o1);
  const scope = await world.scopeOf(o1);
  const farms = [...new Set(scope.ponds.map((p) => p.farmId))];
  need(farms.length >= 2, 'O1 has ponds in only one farm: the case needs ponds of several farms');
  const picked = farms.map((f) => scope.ponds.find((p) => p.farmId === f)!).slice(0, 4).reverse();
  const m = await createSupportMember(o1, cleanup);
  const d = await supportMember(o1, m.id);
  expectOk(await o1.put(`/api/users/owner/support-team/${m.id}/assignments`, { expectedUpdatedAt: d.updatedAt, pondIds: picked.map((p) => p.id) }), 'save ponds of several farms');
  const after = dataOf((await world.admin.get(`/api/users/${m.id}`)).body);
  const saved: string[] = after?.pondIds ?? (after?.assignedPonds ?? []).map((p: Json) => p.id);
  expect([...saved].sort(), 'saved ponds').toEqual(picked.map((p) => p.id).sort());
  expect(saved.length, 'duplicate assignments').toBe(new Set(saved).size);
  for (const p of after?.assignedPonds ?? []) expect(p.farmId, `farm of pond ${p.name}`).toBe(picked.find((x) => x.id === p.id)?.farmId);
});

test('TC-3213-ASSIGN-19 [API] 1. The save-assignment API returns 4xx/5xx/timeout.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The save-assignment API returns 4xx/5xx/timeout.
  // Expected: The modal keeps the current selection, shows an error and allows retry. The card does not show a fake success.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-ASSIGN-19', token);
  // await saveExchange(TASK, '20-assign-19-the-save-assignment-api-returns.json', req, res);
});
