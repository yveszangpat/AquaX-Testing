// GENERATED DRAFT from test-tasks/TT-3213-07-loading-empty-state-retry-and-error.md - #3213 §4.7 Loading, empty state, retry and error handling
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3213-07';
void expect; void api; void auth; void saveExchange;

test('TC-3213-COM-03 [API] 1. The farm/pond API returns timeout/5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The farm/pond API returns timeout/5xx.
  // Expected: Shows an error state with Retry; no old data of unknown freshness is rendered.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-COM-03', token);
  // await saveExchange(TASK, '03-com-03-the-farm-pond-api-returns.json', req, res);
});

test('TC-3213-COM-04 [API] 1. The API returns duplicate ponds or ponds with a mismatched farmId.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API returns duplicate ponds or ponds with a mismatched farmId.
  // Expected: The client removes/logs abnormal data per policy; no duplicate checkboxes or assignments to the wrong farm.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-COM-04', token);
  // await saveExchange(TASK, '04-com-04-the-api-returns-duplicate-ponds.json', req, res);
});

test('TC-3213-COM-08 [API] 1. The API returns partial success for deactivate or reactivate, e.g. status cha', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API returns partial success for deactivate or reactivate, e.g. status changed but access not synced.
  // Expected: The UI shows a needs-action/partial-failure state; it does not report full success while authorization is wrong.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-COM-08', token);
  // await saveExchange(TASK, '08-com-08-the-api-returns-partial-success.json', req, res);
});
