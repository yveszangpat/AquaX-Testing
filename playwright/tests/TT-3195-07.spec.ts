// GENERATED DRAFT from test-tasks/TT-3195-07-renaming-a-device.md - #3195 §4.7 Renaming a device
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3195-07';
void expect; void api; void auth; void saveExchange;

test('TC-3195-RENAME-03 [API] 1. Tap D1\'s icon but the request/modal context uses D2.', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Tap D1's icon but the request/modal context uses D2.
  // Expected: Backend/client keep D1; the wrong device is not renamed.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-RENAME-03', token);
  // await saveExchange(TASK, '03-rename-03-tap-d1-s-icon-but.json', req, res);
});

test('TC-3195-RENAME-09 [API] 1. The rename API fails/times out.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The rename API fails/times out.
  // Expected: The old name stays in the list, the new input stays in the modal, and retry is allowed.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-RENAME-09', token);
  // await saveExchange(TASK, '09-rename-09-the-rename-api-fails-times.json', req, res);
});
