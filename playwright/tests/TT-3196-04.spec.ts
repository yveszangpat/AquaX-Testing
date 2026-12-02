// GENERATED DRAFT from test-tasks/TT-3196-04-current-farming-cycle.md - #3196 §4.4 Current farming cycle
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3196-04';
void expect; void api; void auth; void saveExchange;

test('TC-3196-CROP-08 [API] 1. The crop API returns a crop of P2/another pond.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The crop API returns a crop of P2/another pond.
  // Expected: The app does not render a wrong-context crop.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-CROP-08', token);
  // await saveExchange(TASK, '08-crop-08-the-crop-api-returns-a.json', req, res);
});
