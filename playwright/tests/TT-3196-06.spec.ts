// GENERATED DRAFT from test-tasks/TT-3196-06-devices.md - #3196 §4.6 Devices
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3196-06';
void expect; void api; void auth; void saveExchange;

test('TC-3196-DEVICE-07 [API] 1. The API returns a device outside P1 or an unassigned device.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns a device outside P1 or an unassigned device.
  // Expected: The device is not shown in the section.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-DEVICE-07', token);
  // await saveExchange(TASK, '07-device-07-the-api-returns-a-device.json', req, res);
});

test('TC-3196-DEVICE-09 [API] 1. The device list API fails but water/alerts/crop succeed.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. The device list API fails but water/alerts/crop succeed.
  // Expected: The device section shows error/retry; other sections still display.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-DEVICE-09', token);
  // await saveExchange(TASK, '09-device-09-the-device-list-api-fails.json', req, res);
});
