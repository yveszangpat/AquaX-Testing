// GENERATED DRAFT from test-tasks/TT-3196-05-water-quality-indicators.md - #3196 §4.5 Water quality indicators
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

const TASK = 'TT-3196-05';
void expect; void api; void auth; void saveExchange;

test('TC-3196-WATER-13 [API] 1. The API returns P2\'s water data in P1\'s response.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns P2's water data in P1's response.
  // Expected: The app does not render data with the wrong pond/sensor mapping.
  // Account: O1 (OWNER)
  // Backend half of the case (CLAUDE.md: scope is checked on the backend's real data). The client half (a mocked
  // response with wrong data) is an app case for the agent.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '13-water-13-the-api-returns-p2-s.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => (await world.sensorsOf(p.id)).length > 0), 'an O1 pond with sensors (P1)');
  const own = await world.contextOf(p1, ['sensor']);
  const foreign = mergeNamed(...(await Promise.all(scope.otherOwnPonds(p1).map((p) => world.contextOf(p, ['sensor'])))));
  need(foreign.size, 'O1 has only one pond: no P2 to compare with');
  const series = await o1.get(`/api/ponds/${p1.id}/water-timeseries`, { range: '7D' });
  expectOk(series, 'water time series of P1');
  expectNoLeak(series, foreign, 'water time series of P1');
  expectOwnContextOnly(await o1.get(`/api/sensors/pond/${p1.id}`), own, foreign, 'sensors of P1');
});

test('TC-3196-WATER-14 [API] 1. One water API fails but crop/device/alert load successfully.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. One water API fails but crop/device/alert load successfully.
  // Expected: The water section shows a suitable error/empty state; other sections display independently.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-WATER-14', token);
  // await saveExchange(TASK, '14-water-14-one-water-api-fails-but.json', req, res);
});

test('TC-3196-WATER-15 [API] 1. Retry the water API after an error.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Retry the water API after an error.
  // Expected: Water data reloads for P1, without duplicates or overwriting another section.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-WATER-15', token);
  // await saveExchange(TASK, '15-water-15-retry-the-water-api-after.json', req, res);
});
