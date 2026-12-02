// GENERATED DRAFT from test-tasks/TT-3212-09-resending-login-details-and-password-reset.md - #3212 §4.9 Resending login details and password reset
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3212-09';
void expect; void api; void auth; void saveExchange;

test('TC-3212-RESEND-10 [API] 1. Check the audit after resend.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Check the audit after resend.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: Records member, actor, time, channel, reset event and delivery result.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-RESEND-10', token);
  // await saveExchange(TASK, '11-resend-10-api-response.json', req, res);
});
