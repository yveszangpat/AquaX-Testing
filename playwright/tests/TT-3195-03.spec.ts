// GENERATED DRAFT from test-tasks/TT-3195-03-header-crop-and-overview.md - #3195 §4.3 Header, crop and overview
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3195-03';
void expect; void api; void auth; void saveExchange;

test('TC-3195-HEADER-08 [API] 1. The API returns P2\'s metadata in P1\'s response.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns P2's metadata in P1's response.
  // Expected: The client does not render wrong-pond data.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-HEADER-08', token);
  // await saveExchange(TASK, '08-header-08-the-api-returns-p2-s.json', req, res);
});
