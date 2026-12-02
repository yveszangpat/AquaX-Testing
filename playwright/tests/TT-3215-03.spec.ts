// GENERATED DRAFT from test-tasks/TT-3215-03-farm-list-screen.md - #3215 §4.3 Farm list screen
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3215-03';
void expect; void api; void auth; void saveExchange;

test('TC-3215-FARM-13 [API] 1. Open the list while the API is pending.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Open the list while the API is pending.
  // Expected: A loading state is shown and cards without complete data cannot be tapped.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-FARM-13', token);
  // await saveExchange(TASK, '13-farm-13-open-the-list-while-the.json', req, res);
});

test('TC-3215-FARM-14 [API] 1. Mock the farm list API returning timeout/4xx/5xx, then tap Retry.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Mock the farm list API returning timeout/4xx/5xx, then tap Retry.
  // Expected: A suitable error state. Retry reloads the correct scope without another account's data.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-FARM-14', token);
  // await saveExchange(TASK, '14-farm-14-mock-the-farm-list-api.json', req, res);
});
