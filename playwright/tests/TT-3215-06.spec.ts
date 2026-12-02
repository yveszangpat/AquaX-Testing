// GENERATED DRAFT from test-tasks/TT-3215-06-loading-empty-state-error-and-data.md - #3215 §4.6 Loading, empty state, error and data freshness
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

const TASK = 'TT-3215-06';
void expect; void api; void auth; void saveExchange;

test('TC-3215-COM-04 [API] 1. Mock 401, 403, 404, timeout and 5xx for each API.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Mock 401, 403, 404, timeout and 5xx for each API.
  // Expected: The app distinguishes session, permission, not-found and server errors per the error contract.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-COM-04', token);
  // await saveExchange(TASK, '04-com-04-mock-401-403-404-timeout.json', req, res);
});

test('TC-3215-COM-06 [API] 1. The API returns data successfully but with a stale timestamp or stale flag.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API returns data successfully but with a stale timestamp or stale flag.
  // Expected: The UI shows the stale state/timestamp or hides the metric per policy; it does not assume the data is current.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-COM-06', token);
  // await saveExchange(TASK, '06-com-06-the-api-returns-data-successfully.json', req, res);
});

test('TC-3215-COM-07 [API] 1. The API returns an out-of-scope object in a list, metric or cache.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. The API returns an out-of-scope object in a list, metric or cache.
  // Expected: The client does not render it, does not include it in counts/filters/navigation, and logs it if policy requires.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '07-com-07-the-api-returns-an-out.json', o1);
  const scope = await world.scopeOf(o1);
  const foreign = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  const home = await o1.get('/api/farms/owner/home');
  expectOwnContextOnly(home, named(scope.ponds, 'pond'), foreign, 'Home');
  for (const path of ['/api/farms/owner/list', '/api/farms/viewer/home', '/api/dashboard/owner/summary']) {
    const c = await o1.get(path);
    expectOk(c, path);
    expectNoLeak(c, foreign, path);
  }
  // counts: Home counts only the ponds in scope
  expect(dataOf(home.body)?.summary?.totalPonds, 'Home pond count includes ponds outside the scope').toBe(scope.ponds.length);
});

test('TC-3215-COM-08 [API] 1. The assignment is revoked while a request is pending; the old response arrive', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The assignment is revoked while a request is pending; the old response arrives after the scope changed.
  // Expected: The old response is not rendered if no longer valid for the scope/version. The app uses the latest scope.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-COM-08', token);
  // await saveExchange(TASK, '08-com-08-the-assignment-is-revoked-while.json', req, res);
});

test('TC-3215-COM-09 [API] 1. Try to navigate or request detail after the backend returned a permission fai', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Try to navigate or request detail after the backend returned a permission failure.
  // Expected: The app stops the flow, does not retry endlessly and does not show the denied data.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-COM-09', token);
  // await saveExchange(TASK, '09-com-09-try-to-navigate-or-request.json', req, res);
});
