// GENERATED DRAFT from test-tasks/TT-3212-01-permission-opening-the-form-fixed-role.md - #3212 §4.1 Permission, opening the form, fixed role
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3212-01';
void expect; void api; void auth; void saveExchange;

test('TC-3212-AUTH-04 [API] 1. O2 calls the create/update assistant API directly.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. O2 calls the create/update assistant API directly.
  // Expected: The backend rejects the request. No account is created; profile and assignments are unchanged.
  // Account: O2 (O2)
  const token = await apiLogin(request, 'O2');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-AUTH-04', token);
  // await saveExchange(TASK, '04-auth-04-o2-calls-the-create-update.json', req, res);
});

test('TC-3212-AUTH-07 [API] 1. Modify the request to send another role or a role key other than assistant.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Modify the request to send another role or a role key other than assistant.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The backend rejects it or forces the correct role per contract. No out-of-scope role is created.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-AUTH-07', token);
  // await saveExchange(TASK, '07-auth-07-modify-the-request-to-send.json', req, res);
  // await saveExchange(TASK, '08-auth-07-api-response.json', req, res);
});

test('TC-3212-AUTH-08 [API] 1. O1 opens the add-assistant form and enters valid data (does not save yet).', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. O1 opens the add-assistant form and enters valid data (does not save yet).
  // 2. On the web, the Admin revokes O1's permission to manage assistants.
  // 3. O1 taps Save.
  // 4. Check the assistant list and the list API.
  // Expected: Permission is checked at submit time, not only when the form opens.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-AUTH-08', token);
  // await saveExchange(TASK, '12-auth-08-check-the-assistant-list-and.json', req, res);
});
