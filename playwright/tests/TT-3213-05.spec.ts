// GENERATED DRAFT from test-tasks/TT-3213-05-deleting-a-pond-assistant.md - #3213 §4.5 Deleting a pond assistant
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3213-05';
void expect; void api; void auth; void saveExchange;

test('TC-3213-DELETE-02 [API] 1. Send a delete request directly for Active S1.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Send a delete request directly for Active S1.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The backend rejects it. S1 stays Active with its assignments and is not deleted.
  // Account: S1 (MANAGER)
  const token = await apiLogin(request, 'S1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DELETE-02', token);
  // await saveExchange(TASK, '02-delete-02-send-a-delete-request-directly.json', req, res);
  // await saveExchange(TASK, '03-delete-02-api-response.json', req, res);
});

test('TC-3213-DELETE-09 [API] 1. The delete API returns an error/timeout.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. The delete API returns an error/timeout.
  // Expected: The member stays Deactivated; the delete icon may remain for retry; the member is not falsely removed from the list.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DELETE-09', token);
  // await saveExchange(TASK, '10-delete-09-the-delete-api-returns-an.json', req, res);
});
