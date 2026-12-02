// GENERATED DRAFT from test-tasks/TT-3197-07-running-calibration-and-refreshing-data.md - #3197 §4.7 Running calibration and refreshing data
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3197-07';
void expect; void api; void auth; void saveExchange;

test('TC-3197-CAL-03 [API] 1. Double-tap "Xác nhận" or retry while the request is pending.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: unsafe on shared Dev: each accepted calibration is published to the real IoT gateway; needs a test
  // sensor or a gateway stub from Dev (TEST-DATA-RESET D11).
  // 1. Double-tap "Xác nhận" or retry while the request is pending.
  // Expected: Only one calibration request is processed; no duplicate calibration event.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-CAL-03', token);
  // await saveExchange(TASK, '03-cal-03-double-tap-xac-nhan-or.json', req, res);
});

test('TC-3197-CAL-11 [API] 1. The network drops after the backend received the request but before the respo', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The network drops after the backend received the request but before the response.
  // Expected: The app shows pending/unknown or a needs-check state; it does not blindly retry and create duplicates.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-CAL-11', token);
  // await saveExchange(TASK, '11-cal-11-the-network-drops-after-the.json', req, res);
});
