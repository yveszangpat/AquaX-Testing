// GENERATED DRAFT from test-tasks/TT-3215-04-farm-detail-screen.md - #3215 §4.4 Farm detail screen
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3215-04';
void expect; void api; void auth; void saveExchange;

test('TC-3215-DETAIL-06 [API] 1. Send a create-pond request directly with U1\'s token, even though the UI has n', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Send a create-pond request directly with U1's token, even though the UI has no button.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The backend rejects the mutation by permission/scope. No pond is created.
  // Account: U1 (MANAGER)
  const token = await apiLogin(request, 'U1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-DETAIL-06', token);
  // await saveExchange(TASK, '06-detail-06-send-a-create-pond-request.json', req, res);
  // await saveExchange(TASK, '07-detail-06-api-response.json', req, res);
});

test('TC-3215-DETAIL-16 [API] 1. The API returns farm detail successfully but the pond list fails.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns farm detail successfully but the pond list fails.
  // 2. Tap Retry.
  // Expected: An error state for the pond section, with no fallback to all the farm's ponds. Retry reloads the correct scope.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-DETAIL-16', token);
  // await saveExchange(TASK, '17-detail-16-the-api-returns-farm-detail.json', req, res);
});

test('TC-3215-DETAIL-17 [API] 1. The API returns farm detail with null fields/no size/address/status.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns farm detail with null fields/no size/address/status.
  // Expected: Null/empty shown per design or a suitable placeholder. Not 0 or another farm's data if the backend returns no value.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-DETAIL-17', token);
  // await saveExchange(TASK, '19-detail-17-the-api-returns-farm-detail.json', req, res);
});
