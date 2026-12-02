// GENERATED DRAFT from test-tasks/TT-3195-01-permission-scope-and-navigation.md - #3195 §4.1 Permission, scope and navigation
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3195-01';
void expect; void api; void auth; void saveExchange;

test('TC-3195-ACCESS-06 [API] 1. T1/U1 call the rename/add/delete device API directly with an out-of-scope pon', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. T1/U1 call the rename/add/delete device API directly with an out-of-scope pond/device.
  // Expected: The backend enforces permission/scope; mapping and device name are unchanged.
  // Account: T1 (TECHNICIAN)
  const token = await apiLogin(request, 'T1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-ACCESS-06', token);
  // await saveExchange(TASK, '06-access-06-t1-u1-call-the-rename.json', req, res);
});

test('TC-3195-ACCESS-07 [API] 1. The API returns P2\'s devices/sensors/alerts/incidents in P1\'s response.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns P2's devices/sensors/alerts/incidents in P1's response.
  // Expected: The client removes wrong-context data; it is not counted, listed or linked.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-ACCESS-07', token);
  // await saveExchange(TASK, '07-access-07-the-api-returns-p2-s.json', req, res);
});
