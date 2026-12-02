// GENERATED DRAFT from test-tasks/TT-3215-05-navigation-refresh-and-session.md - #3215 §4.5 Navigation, refresh and session
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3215-05';
void expect; void api; void auth; void saveExchange;

test('TC-3215-NAV-10 [API] 1. Switch tabs rapidly while Home and farm list requests run at the same time.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Switch tabs rapidly while Home and farm list requests run at the same time.
  // Expected: Each response is tied to the right screen/context, with no cross-overwriting and no duplicate requests/results outside policy.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-NAV-10', token);
  // await saveExchange(TASK, '10-nav-10-switch-tabs-rapidly-while-home.json', req, res);
});
