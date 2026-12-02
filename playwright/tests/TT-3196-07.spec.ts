// GENERATED DRAFT from test-tasks/TT-3196-07-active-alerts.md - #3196 §4.7 Active alerts
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3196-07';
void expect; void api; void auth; void saveExchange;

test('TC-3196-ALERT-10 [API] 1. The alert API fails but other sections succeed.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The alert API fails but other sections succeed.
  // Expected: The alert section shows error/retry; the whole screen does not go blank and no mock alerts are used.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-ALERT-10', token);
  // await saveExchange(TASK, '10-alert-10-the-alert-api-fails-but.json', req, res);
});
