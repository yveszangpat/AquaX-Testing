// GENERATED DRAFT from test-tasks/TT-3216-01-access-authorization-and-data-scope.md - #3216 §4.1 Access, authorization and data scope
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3216-01';
void expect; void api; void auth; void saveExchange;

test('TC-3216-AUTH-05 [API] 1. Send a deep link to P3\'s detail screen or call the API for P3 data with U1\'s ', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Send a deep link to P3's detail screen or call the API for P3 data with U1's token.
  // Expected: The backend returns a permission/not-found error per the security policy. No out-of-scope data is returned and the client does not decide permissions itself.
  // Account: U1 (MANAGER)
  const token = await apiLogin(request, 'U1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-AUTH-05', token);
  // await saveExchange(TASK, '06-auth-05-send-a-deep-link-to.json', req, res);
});

test('TC-3216-AUTH-10 [API] 1. Use U2 to open an action without permission, then call the matching endpoint ', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Use U2 to open an action without permission, then call the matching endpoint directly.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The action is hidden or disabled in the UI. The backend also rejects the direct request with a permission error.
  // Account: U2 (U2)
  const token = await apiLogin(request, 'U2', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-AUTH-10', token);
  // await saveExchange(TASK, '15-auth-10-api-response.json', req, res);
});
