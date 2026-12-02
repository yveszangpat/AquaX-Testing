// GENERATED DRAFT from test-tasks/TT-3212-10-loading-conflict-session-and-recovery.md - #3212 §4.10 Loading, conflict, session and recovery
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3212-10';
void expect; void api; void auth; void saveExchange;

test('TC-3212-COMMON-01 [API] 1. Open the form while the preload/pond list API is loading.', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Open the form while the preload/pond list API is loading.
  // Expected: Shows a loading state; submit is blocked until the required data is ready.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-COMMON-01', token);
  // await saveExchange(TASK, '01-common-01-open-the-form-while-the.json', req, res);
});

test('TC-3212-COMMON-03 [API] 1. The preload, create, update or resend API returns timeout/5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The preload, create, update or resend API returns timeout/5xx.
  // Expected: Shows a suitable error state/retry; no other member's data is used and nothing is falsely created/reset.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-COMMON-03', token);
  // await saveExchange(TASK, '03-common-03-the-preload-create-update-or.json', req, res);
});
