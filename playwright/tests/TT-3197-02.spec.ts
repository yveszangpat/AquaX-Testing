// GENERATED DRAFT from test-tasks/TT-3197-02-device-display-and-control-status.md - #3197 §4.2 Device display and control status
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3197-02';
void expect; void api; void auth; void saveExchange;

test('TC-3197-DEVICE-11 [API] 1. The API returns a P2 device in P1\'s response.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns a P2 device in P1's response.
  // Expected: The client removes the wrong-scope device and does not allow opening/control/calibration.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-DEVICE-11', token);
  // await saveExchange(TASK, '11-device-11-the-api-returns-a-p2.json', req, res);
});

test('TC-3197-DEVICE-14 [API] 1. The device list API fails.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The device list API fails.
  // Expected: An error state is shown; devices without context cannot be controlled; retry is allowed.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-DEVICE-14', token);
  // await saveExchange(TASK, '14-device-14-the-device-list-api-fails.json', req, res);
});

test('TC-3197-DEVICE-16 [API] 1. The client tries to change the device identifier, pondId or target state in t', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. The client tries to change the device identifier, pondId or target state in the request.
  // Expected: The backend validates mapping/scope/target state and rejects invalid requests.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-DEVICE-16', token);
  // await saveExchange(TASK, '16-device-16-the-client-tries-to-change.json', req, res);
});
