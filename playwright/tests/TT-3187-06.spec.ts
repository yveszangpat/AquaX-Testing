// GENERATED DRAFT from test-tasks/TT-3187-06-push-delivery-and-recipient-evaluation.md - #3187 §4.6 Push delivery and recipient evaluation
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3187-06';
void expect; void api; void auth; void saveExchange;

test('TC-3187-DELIVERY-14 [API] 1. Try to edit userId/category/toggle in the request to push to another recipien', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Try to edit userId/category/toggle in the request to push to another recipient.
  // Expected: The backend ignores/rejects it; nothing is sent to the wrong recipient.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3187-DELIVERY-14', token);
  // await saveExchange(TASK, '14-delivery-14-try-to-edit-userid-category.json', req, res);
});
