// GENERATED DRAFT from test-tasks/TT-3195-11-alerts-and-incidents.md - #3195 §4.11 Alerts and incidents
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3195-11';
void expect; void api; void auth; void saveExchange;

test('TC-3195-ALERT-08 [API] 1. The alert API fails but device/water/crop load successfully.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The alert API fails but device/water/crop load successfully.
  // Expected: The alert section shows error/retry; the whole detail does not go blank.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-ALERT-08', token);
  // await saveExchange(TASK, '08-alert-08-the-alert-api-fails-but.json', req, res);
});
