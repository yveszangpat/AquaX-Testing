// GENERATED DRAFT from test-tasks/TT-3213-01-permission-and-data-scope.md - #3213 §4.1 Permission and data scope
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3213-01';
void expect; void api; void auth; void saveExchange;

test('TC-3213-AUTH-05 [API] 1. Call the API to assign P3 to S1 by editing pondId/farmId in the request.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Call the API to assign P3 to S1 by editing pondId/farmId in the request.
  // Expected: The backend returns a scope/permission error. No out-of-scope assignment is created and the card is not falsely updated.
  // Account: S1 (MANAGER)
  const token = await apiLogin(request, 'S1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-AUTH-05', token);
  // await saveExchange(TASK, '05-auth-05-call-the-api-to-assign.json', req, res);
});
