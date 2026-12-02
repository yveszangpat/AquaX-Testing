// GENERATED DRAFT from test-tasks/TT-3215-02-home-screen.md - #3215 §4.2 Home screen
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3215-02';
void expect; void api; void auth; void saveExchange;

test('TC-3215-HOME-04 [API] 1. Mock a config/API that returns the quick-actions section or farm-owner admin ', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Mock a config/API that returns the quick-actions section or farm-owner admin actions.
  // Expected: The UI applies the role-specific rule and does not render that section/action for the assistant.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-HOME-04', token);
  // await saveExchange(TASK, '04-home-04-mock-a-config-api-that.json', req, res);
});

test('TC-3215-HOME-12 [API] 1. Mock the metrics/alerts API failing, then tap Retry.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Mock the metrics/alerts API failing, then tap Retry.
  // Expected: An error state or placeholder per design; Retry calls the API again and does not substitute stale data without a clear timestamp.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-HOME-12', token);
  // await saveExchange(TASK, '12-home-12-mock-the-metrics-alerts-api.json', req, res);
});

test('TC-3215-HOME-13 [API] 1. Mock the metrics API succeeding but with an old/stale timestamp.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Mock the metrics API succeeding but with an old/stale timestamp.
  // Expected: The UI shows the stale timestamp/state per policy, or hides the metric if freshness cannot be determined. Old data is not presented as current.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-HOME-13', token);
  // await saveExchange(TASK, '13-home-13-mock-the-metrics-api-succeeding.json', req, res);
});

test('TC-3215-HOME-15 [API] 1. Switch tabs rapidly or reopen Home while an old request is still running.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Switch tabs rapidly or reopen Home while an old request is still running.
  // Expected: The old response does not overwrite the new context. Loading and data are tied to the current request.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-HOME-15', token);
  // await saveExchange(TASK, '15-home-15-switch-tabs-rapidly-or-reopen.json', req, res);
});
