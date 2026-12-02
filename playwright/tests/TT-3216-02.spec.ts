// GENERATED DRAFT from test-tasks/TT-3216-02-pond-detail-alerts-tab.md - #3216 §4.2 Pond detail – Alerts tab
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3216-02';
void expect; void api; void auth; void saveExchange;

test('TC-3216-ALT-08 [API] 1. Send a create or edit crop request directly with U1\'s token.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Send a create or edit crop request directly with U1's token.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The backend rejects the mutation in the task scope, even when the client builds the request itself.
  // Account: U1 (MANAGER)
  const token = await apiLogin(request, 'U1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-ALT-08', token);
  // await saveExchange(TASK, '08-alt-08-send-a-create-or-edit.json', req, res);
  // await saveExchange(TASK, '09-alt-08-api-response.json', req, res);
});

test('TC-3216-ALT-11 [API] 1. Use U2, or U1 with a transition outside their permission, to change an alert\'', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Use U2, or U1 with a transition outside their permission, to change an alert's status.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The action is hidden/disabled or blocked on submit. The backend returns a permission error. Status is unchanged.
  // Account: U2 (U2)
  const token = await apiLogin(request, 'U2', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-ALT-11', token);
  // await saveExchange(TASK, '14-alt-11-api-response.json', req, res);
});

test('TC-3216-ALT-13 [API] 1. Tap Submit on the fault report several times, or retry after a timeout when t', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Tap Submit on the fault report several times, or retry after a timeout when the first request already succeeded.
  // Expected: Only one valid report is created for the same submit/idempotency context. The UI shows no duplicates.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-ALT-13', token);
  // await saveExchange(TASK, '16-alt-13-tap-submit-on-the-fault.json', req, res);
});

test('TC-3216-ALT-14 [API] 1. Open the Alerts tab while the API is processing or the network is slow.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the Alerts tab while the API is processing or the network is slow.
  // Expected: A correct loading state is shown; old data is not shown as new when freshness is unknown.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-ALT-14', token);
  // await saveExchange(TASK, '17-alt-14-open-the-alerts-tab-while.json', req, res);
});

test('TC-3216-ALT-17 [API] 1. Mock the API returning A4 with P1\'s data, or an object with an out-of-scope p', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Mock the API returning A4 with P1's data, or an object with an out-of-scope pondId/deviceId.
  // Expected: The client does not render out-of-scope data. The system logs the error per the monitoring policy if required.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-ALT-17', token);
  // await saveExchange(TASK, '21-alt-17-mock-the-api-returning-a4.json', req, res);
});
