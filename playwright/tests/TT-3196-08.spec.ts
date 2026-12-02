// GENERATED DRAFT from test-tasks/TT-3196-08-related-incidents-tickets.md - #3196 §4.8 Related incidents / tickets
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3196-08';
void expect; void api; void auth; void saveExchange;

test('TC-3196-INCIDENT-08 [API] 1. The incident API fails but water/devices/alerts succeed.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The incident API fails but water/devices/alerts succeed.
  // Expected: The incident section shows error/retry; other sections are not affected.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-INCIDENT-08', token);
  // await saveExchange(TASK, '08-incident-08-the-incident-api-fails-but.json', req, res);
});
