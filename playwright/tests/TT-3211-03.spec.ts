// GENERATED DRAFT from test-tasks/TT-3211-03-member-search.md - #3211 §4.3 Member search
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3211-03';
void expect; void api; void auth; void saveExchange;

test('TC-3211-SEARCH-11 [API] 1. Search while the API is pending, switch tabs, or type new keywords rapidly.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Search while the API is pending, switch tabs, or type new keywords rapidly.
  // Expected: The final response matches the current keyword/tab; old results are not rendered or appended twice.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-SEARCH-11', token);
  // await saveExchange(TASK, '11-search-11-search-while-the-api-is.json', req, res);
});

test('TC-3211-SEARCH-12 [API] 1. The search API returns a timeout/5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The search API returns a timeout/5xx.
  // Expected: Shows an error state with Retry; no mock data or other users' data is shown.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-SEARCH-12', token);
  // await saveExchange(TASK, '12-search-12-the-search-api-returns-a.json', req, res);
});
