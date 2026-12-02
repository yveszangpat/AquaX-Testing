// GENERATED DRAFT from test-tasks/TT-3197-08-loading-error-session-and-recovery.md - #3197 §4.8 Loading, error, session and recovery
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3197-08';
void expect; void api; void auth; void saveExchange;

test('TC-3197-COMMON-02 [API] 1. The device API returns timeout/5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The device API returns timeout/5xx.
  // Expected: The device section shows an error state with Retry; no command is sent without a valid context.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-COMMON-02', token);
  // await saveExchange(TASK, '02-common-02-the-device-api-returns-timeout.json', req, res);
});

test('TC-3197-COMMON-03 [API] 1. The sensor/calibration API returns timeout/5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The sensor/calibration API returns timeout/5xx.
  // Expected: The modal/section shows an error state; no fake value update; retry is allowed.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-COMMON-03', token);
  // await saveExchange(TASK, '03-common-03-the-sensor-calibration-api-returns.json', req, res);
});
