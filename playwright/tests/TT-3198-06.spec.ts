// GENERATED DRAFT from test-tasks/TT-3198-06-submitting-the-report-and-linking-the.md - #3198 §4.6 Submitting the report and linking the ticket
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3198-06';
void expect; void api; void auth; void saveExchange;

test('TC-3198-CREATE-03 [API] 1. Check the ticket after creation.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Check the ticket after creation.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: The requester is the logged-in U1; creation time and initial status follow the workflow.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-CREATE-03', token);
  // await saveExchange(TASK, '04-create-03-api-response.json', req, res);
});

test('TC-3198-CREATE-04 [API] 1. Check the button while the create request is pending.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. Check the button while the create request is pending.
  // Expected: "Gửi phiếu" shows loading/disabled; no double submit.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-CREATE-04', token);
  // await saveExchange(TASK, '05-create-04-check-the-button-while-the.json', req, res);
});

test('TC-3198-CREATE-05 [API] 1. Double-tap "Gửi phiếu" or retry after a timeout when the first request succee', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Double-tap "Gửi phiếu" or retry after a timeout when the first request succeeded.
  // Expected: Only one ticket is created (idempotent); no duplicate attachments/tickets.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-CREATE-05', token);
  // await saveExchange(TASK, '06-create-05-double-tap-gui-phieu-or.json', req, res);
});

test('TC-3198-CREATE-06 [API] 1. The create API returns validation/permission/5xx.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. The create API returns validation/permission/5xx.
  // Expected: The modal keeps the entered data, shows an error, does not report fake success and allows retry where suitable.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-CREATE-06', token);
  // await saveExchange(TASK, '07-create-06-the-create-api-returns-validation.json', req, res);
});

test('TC-3198-CREATE-11 [API] 1. Choose device D1 but the request sends a different pondId/P1 or a wrong farmI', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Choose device D1 but the request sends a different pondId/P1 or a wrong farmId.
  // Expected: The backend validates the hierarchy and rejects it; no wrong-context ticket is saved.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-CREATE-11', token);
  // await saveExchange(TASK, '12-create-11-choose-device-d1-but-the.json', req, res);
});
