// GENERATED DRAFT from test-tasks/TT-3213-02-pond-assignment.md - #3213 §4.2 Pond assignment
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3213-02';
void expect; void api; void auth; void saveExchange;

test('TC-3213-ASSIGN-17 [API] 1. Select ponds in several farms, then check the request/database after saving.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Select ponds in several farms, then check the request/database after saving.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: All ponds are saved, with no duplicate assignments, correct farmId/pondId/memberId, and no item lost by ordering.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-ASSIGN-17', token);
  // await saveExchange(TASK, '17-assign-17-select-ponds-in-several-farms.json', req, res);
  // await saveExchange(TASK, '18-assign-17-api-response.json', req, res);
});

test('TC-3213-ASSIGN-19 [API] 1. The save-assignment API returns 4xx/5xx/timeout.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. The save-assignment API returns 4xx/5xx/timeout.
  // Expected: The modal keeps the current selection, shows an error and allows retry. The card does not show a fake success.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-ASSIGN-19', token);
  // await saveExchange(TASK, '20-assign-19-the-save-assignment-api-returns.json', req, res);
});
