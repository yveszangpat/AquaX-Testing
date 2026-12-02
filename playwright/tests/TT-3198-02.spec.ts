// GENERATED DRAFT from test-tasks/TT-3198-02-devices-and-sensors-section-and-online.md - #3198 §4.2 Devices & Sensors section and online overview
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3198-02';
void expect; void api; void auth; void saveExchange;

test('TC-3198-SECTION-07 [API] 1. The API returns a device with null/unknown/stale status.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API returns a device with null/unknown/stale status.
  // Expected: The UI follows the fallback/stale policy; unknown is not counted as Online.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-SECTION-07', token);
  // await saveExchange(TASK, '07-section-07-the-api-returns-a-device.json', req, res);
});

test('TC-3198-SECTION-12 [API] 1. The device list API returns timeout/5xx.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The device list API returns timeout/5xx.
  // Expected: The section shows an error state; no undetermined x/y online or old list shown as new data.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-SECTION-12', token);
  // await saveExchange(TASK, '12-section-12-the-device-list-api-returns.json', req, res);
});
