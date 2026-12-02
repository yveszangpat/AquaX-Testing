// GENERATED DRAFT from test-tasks/TT-3212-05-pond-assignment-in-the-form.md - #3212 §4.5 Pond assignment in the form
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3212-05';
void expect; void api; void auth; void saveExchange;

test('TC-3212-ASSIGN-03 [API] 1. After creating with no pond, use the assistant\'s session to request pond data', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. After creating with no pond, use the assistant's session to request pond data.
  // Expected: The account exists but has no pond access until assigned.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-ASSIGN-03', token);
  // await saveExchange(TASK, '03-assign-03-after-creating-with-no-pond.json', req, res);
});

test('TC-3212-ASSIGN-09 [API] 1. The API returns, or the client tries to select, P3 outside scope.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns, or the client tries to select, P3 outside scope.
  // Expected: P3 is not shown/cannot be selected; the backend rejects a modified request.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-ASSIGN-09', token);
  // await saveExchange(TASK, '09-assign-09-the-api-returns-or-the.json', req, res);
});

test('TC-3212-ASSIGN-12 [API] 1. The assignment API returns an error/timeout on submit.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. The assignment API returns an error/timeout on submit.
  // Expected: The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-ASSIGN-12', token);
  // await saveExchange(TASK, '12-assign-12-the-assignment-api-returns-an.json', req, res);
});
