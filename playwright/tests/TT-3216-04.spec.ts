// GENERATED DRAFT from test-tasks/TT-3216-04-incident-list-and-lifecycle.md - #3216 §4.4 Incident list and lifecycle
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3216-04';
void expect; void api; void auth; void saveExchange;

test('TC-3216-INC-11 [API] 1. Tap Submit several times, or retry after a timeout when the first request alr', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Tap Submit several times, or retry after a timeout when the first request already succeeded.
  // Expected: Only one ticket is created. The submit button has loading/disabled and retry creates no duplicate.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-INC-11', token);
  // await saveExchange(TASK, '13-inc-11-tap-submit-several-times-or.json', req, res);
});

test('TC-3216-INC-13 [API] 1. Open I2, which is not eligible to close, try to close it via the UI, then cal', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Open I2, which is not eligible to close, try to close it via the UI, then call the API directly.
  // Expected: The UI hides/disables it or shows the reason. The backend rejects it. I2's status is unchanged.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-INC-13', token);
  // await saveExchange(TASK, '15-inc-13-open-i2-which-is-not.json', req, res);
});

test('TC-3216-INC-14 [API] 1. Use U2 without permission to close I3.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Use U2 without permission to close I3.
  // 2. Try via UI and API.
  // Expected: The action is hidden/disabled. The backend returns a permission error. No successful close is audited and the status is unchanged.
  // Account: U2 (U2)
  const token = await apiLogin(request, 'U2');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-INC-14', token);
  // await saveExchange(TASK, '17-inc-14-try-via-ui-and-api.json', req, res);
});

test('TC-3216-INC-17 [API] 1. Call the close-incident API for P1 with a user without permission, an out-of-', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Call the close-incident API for P1 with a user without permission, an out-of-scope incident, or an ineligible status.
  // Expected: The backend distinguishes permission/scope/business-rule errors per the contract. Data is unchanged if the request fails.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-INC-17', token);
  // await saveExchange(TASK, '22-inc-17-call-the-close-incident-api.json', req, res);
});
