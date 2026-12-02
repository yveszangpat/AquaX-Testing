// GENERATED DRAFT from test-tasks/TT-SESSION-session-and-token-expiry.md - Session and token expiry
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-SESSION';
void expect; void api; void auth; void saveExchange;

test('TC-SEC-01 [API] 1. Call the pond list API with the access token at exp − 5 s.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Call the pond list API with the access token at exp − 5 s.
  // 2. Call the same API at exp + 5 s.
  // 3. Use the refresh token to get a new token, then use the same old refresh token a second time.
  // Expected: Expired or reused tokens cannot access the API.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-SEC-01', token);
  // await saveExchange(TASK, '01-sec-01-call-the-pond-list-api.json', req, res);
  // await saveExchange(TASK, '02-sec-01-call-the-same-api-at.json', req, res);
});
