// GENERATED DRAFT from test-tasks/TT-3211-01-access-rights-and-data-scope.md - #3211 §4.1 Access rights and data scope
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3211-01';
void expect; void api; void auth; void saveExchange;

test('TC-3211-AUTH-03 [API] 1. O2 calls the member list API directly.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. O2 calls the member list API directly.
  // Expected: The backend rejects the request. The data cannot be obtained by bypassing the mobile app.
  // Account: O2 (O2)
  const token = await apiLogin(request, 'O2');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-AUTH-03', token);
  // await saveExchange(TASK, '03-auth-03-o2-calls-the-member-list.json', req, res);
});

test('TC-3211-AUTH-05 [API] 1. Modify the request/deep link to fetch X1 or members related to P3.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Modify the request/deep link to fetch X1 or members related to P3.
  // Expected: The backend blocks or filters; the client does not render out-of-scope members/contacts/assignments.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-AUTH-05', token);
  // await saveExchange(TASK, '05-auth-05-modify-the-request-deep-link.json', req, res);
});
