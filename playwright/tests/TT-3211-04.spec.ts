// GENERATED DRAFT from test-tasks/TT-3211-04-member-card-and-displayed-data.md - #3211 §4.4 Member card and displayed data
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3211-04';
void expect; void api; void auth; void saveExchange;

test('TC-3211-CARD-16 [API] 1. The API returns pond P3 in the member\'s assignment.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns pond P3 in the member's assignment.
  // Expected: The client does not render P3; the backend/data validation records the bad data per policy.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-CARD-16', token);
  // await saveExchange(TASK, '16-card-16-the-api-returns-pond-p3.json', req, res);
});
