// GENERATED DRAFT from test-tasks/TT-3195-06-devices-and-displayed-status.md - #3195 §4.6 Devices and displayed status
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3195-06';
void expect; void api; void auth; void saveExchange;

test('TC-3195-DEVICE-07 [API] 1. The API returns an unassigned device or one outside P1.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns an unassigned device or one outside P1.
  // Expected: That device is not shown.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-DEVICE-07', token);
  // await saveExchange(TASK, '07-device-07-the-api-returns-an-unassigned.json', req, res);
});
