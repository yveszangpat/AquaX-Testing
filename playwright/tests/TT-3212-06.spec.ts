// GENERATED DRAFT from test-tasks/TT-3212-06-creating-a-pond-assistant-account.md - #3212 §4.6 Creating a pond assistant account
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3212-06';
void expect; void api; void auth; void saveExchange;

test('TC-3212-CREATE-04 [API] 1. Check the request/database after creation.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Check the request/database after creation.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: Profile, assistant role, assignments, channel and delivery status are saved; no plaintext password in DB/logs.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-CREATE-04', token);
  // await saveExchange(TASK, '04-create-04-check-the-request-database-after.json', req, res);
  // await saveExchange(TASK, '05-create-04-api-response.json', req, res);
});

test('TC-3212-CREATE-05 [API] 1. Check the button state while the create API is pending.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. Check the button state while the create API is pending.
  // Expected: The Create button shows loading/disabled to prevent double submit.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-CREATE-05', token);
  // await saveExchange(TASK, '06-create-05-check-the-button-state-while.json', req, res);
});

test('TC-3212-CREATE-06 [API] 1. Double-tap Create, or retry after a timeout when the first request already su', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Double-tap Create, or retry after a timeout when the first request already succeeded.
  // Expected: Only one account is created; no duplicate credentials/assignments and no extra credential messages outside policy.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-CREATE-06', token);
  // await saveExchange(TASK, '07-create-06-double-tap-create-or-retry.json', req, res);
});

test('TC-3212-CREATE-08 [API] 1. The create API returns a validation/permission/server error.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. The create API returns a validation/permission/server error.
  // Expected: The form keeps the user's input, shows a suitable error and creates no fake account/card.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-CREATE-08', token);
  // await saveExchange(TASK, '09-create-08-the-create-api-returns-a.json', req, res);
});
