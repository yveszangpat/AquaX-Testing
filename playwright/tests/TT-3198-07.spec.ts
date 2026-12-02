// GENERATED DRAFT from test-tasks/TT-3198-07-cancel-close-modal-and-refresh-error.md - #3198 §4.7 Cancel, close modal and refresh / error
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3198-07';
void expect; void api; void auth; void saveExchange;

test('TC-3198-CLOSE-06 [API] 1. Cancel the modal after the create request succeeded but before the response a', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Cancel the modal after the create request succeeded but before the response arrived.
  // Expected: The app handles it by request status/idempotency; the created ticket is not lost and no duplicate is created.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-CLOSE-06', token);
  // await saveExchange(TASK, '06-close-06-cancel-the-modal-after-the.json', req, res);
});
