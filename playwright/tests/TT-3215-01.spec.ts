// GENERATED DRAFT from test-tasks/TT-3215-01-access-role-and-data-scope.md - #3215 §4.1 Access, role and data scope
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3215-01';
void expect; void api; void auth; void saveExchange;

test('TC-3215-AUTH-06 [API] 1. Send the farm list, farm detail or pond list API with U1\'s token but an out-o', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Send the farm list, farm detail or pond list API with U1's token but an out-of-scope farmId/pondId.
  // Expected: The backend enforces scope and returns an error or filtered data. Data cannot be obtained by editing the request.
  // Account: U1 (MANAGER)
  const token = await apiLogin(request, 'U1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-AUTH-06', token);
  // await saveExchange(TASK, '07-auth-06-send-the-farm-list-farm.json', req, res);
});

test('TC-3215-AUTH-07 [API] 1. Call the Home API without a scope filter or try to fetch H2 containing P3 dat', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Call the Home API without a scope filter or try to fetch H2 containing P3 data.
  // Expected: The backend returns no out-of-scope data. The client never gets to render data outside the assignment.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3215-AUTH-07', token);
  // await saveExchange(TASK, '08-auth-07-call-the-home-api-without.json', req, res);
});
