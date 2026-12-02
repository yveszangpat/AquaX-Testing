// GENERATED DRAFT from test-tasks/TT-3198-01-scope-data-loading-and-screen-preserved.md - #3198 §4.1 Scope, data loading and screen preserved
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3198-01';
void expect; void api; void auth; void saveExchange;

test('TC-3198-SCOPE-02 [API] 1. Use a deep link/request changing pondId to P2 or device D3.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Use a deep link/request changing pondId to P2 or device D3.
  // Expected: Backend/client block access; out-of-scope devices or a wrong-context ticket modal are not rendered.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-SCOPE-02', token);
  // await saveExchange(TASK, '02-scope-02-use-a-deep-link-request.json', req, res);
});

test('TC-3198-SCOPE-03 [API] 1. Mock the API returning D3 in P1\'s list.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Mock the API returning D3 in P1's list.
  // Expected: The client does not render D3; the wrong-scope data is logged per the monitoring policy if any.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-SCOPE-03', token);
  // await saveExchange(TASK, '03-scope-03-mock-the-api-returning-d3.json', req, res);
});

test('TC-3198-SCOPE-05 [API] 1. U2 without ticket-creation permission taps a device icon or calls the create ', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. U2 without ticket-creation permission taps a device icon or calls the create API.
  // Expected: The icon/action is hidden/disabled or the backend rejects it; no ticket is created.
  // Account: U2 (U2)
  const token = await apiLogin(request, 'U2');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-SCOPE-05', token);
  // await saveExchange(TASK, '05-scope-05-u2-without-ticket-creation-permission.json', req, res);
});

test('TC-3198-SCOPE-07 [API] 1. P1\'s assignment changes while the modal/request is being processed.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. P1's assignment changes while the modal/request is being processed.
  // Expected: The request checks the latest scope; no ticket is created for a context no longer permitted.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-SCOPE-07', token);
  // await saveExchange(TASK, '07-scope-07-p1-s-assignment-changes-while.json', req, res);
});

test('TC-3198-SCOPE-08 [API] 1. The user tries to pass a different requester in the create-ticket request.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. The user tries to pass a different requester in the create-ticket request.
  // Expected: The backend ignores/rejects the fake requester; the requester must be the logged-in U1.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-SCOPE-08', token);
  // await saveExchange(TASK, '08-scope-08-the-user-tries-to-pass.json', req, res);
});
