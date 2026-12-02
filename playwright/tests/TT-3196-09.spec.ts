// GENERATED DRAFT from test-tasks/TT-3196-09-loading-refresh-and-faulty-data.md - #3196 §4.9 Loading, refresh and faulty data
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3196-09';
void expect; void api; void auth; void saveExchange;

test('TC-3196-COMMON-04 [API] 1. The water API fails but crop/device/alert/incident succeed.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The water API fails but crop/device/alert/incident succeed.
  // Expected: Only the water section reports an error; other sections remain usable.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-COMMON-04', token);
  // await saveExchange(TASK, '04-common-04-the-water-api-fails-but.json', req, res);
});

test('TC-3196-COMMON-07 [API] 1. Retry several times after API errors.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Retry several times after API errors.
  // Expected: No duplicate requests/results outside policy; on success the data is in the correct scope.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-COMMON-07', token);
  // await saveExchange(TASK, '07-common-07-retry-several-times-after-api.json', req, res);
});
