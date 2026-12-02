// GENERATED DRAFT from test-tasks/TT-3187-05-saving-sync-and-when-settings-take.md - #3187 §4.5 Saving, sync and when settings take effect
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3187-05';
void expect; void api; void auth; void saveExchange;

test('TC-3187-SAVE-04 [API] 1. The save API returns a validation error.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The save API returns a validation error.
  // Expected: An error is shown, no fake success, and the user's input is kept.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3187-SAVE-04', token);
  // await saveExchange(TASK, '04-save-04-the-save-api-returns-a.json', req, res);
});

test('TC-3187-SAVE-05 [API] 1. The save API times out/returns 5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The save API times out/returns 5xx.
  // Expected: The modal keeps the values, allows retry and does not apply a partial config.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3187-SAVE-05', token);
  // await saveExchange(TASK, '05-save-05-the-save-api-times-out.json', req, res);
});
