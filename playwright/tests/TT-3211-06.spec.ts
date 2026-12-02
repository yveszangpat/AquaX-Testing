// GENERATED DRAFT from test-tasks/TT-3211-06-loading-empty-state-refresh-and-errors.md - #3211 §4.6 Loading, empty state, refresh and errors
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3211-06';
void expect; void api; void auth; void saveExchange;

test('TC-3211-COMMON-01 [API] 1. Open the screen for the first time while the list API is pending.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Open the screen for the first time while the list API is pending.
  // Expected: Shows a clear loading state; incomplete cards are not rendered.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-COMMON-01', token);
  // await saveExchange(TASK, '01-common-01-open-the-screen-for-the.json', req, res);
});

test('TC-3211-COMMON-05 [API] 1. The list API returns timeout/4xx/5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The list API returns timeout/4xx/5xx.
  // Expected: Shows an error state in the right area and allows Retry.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-COMMON-05', token);
  // await saveExchange(TASK, '05-common-05-the-list-api-returns-timeout.json', req, res);
});

test('TC-3211-COMMON-06 [API] 1. The API fails, then Retry succeeds.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API fails, then Retry succeeds.
  // Expected: The list loads in the correct scope, without duplicates or stale data of unknown origin.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-COMMON-06', token);
  // await saveExchange(TASK, '06-common-06-the-api-fails-then-retry.json', req, res);
});
