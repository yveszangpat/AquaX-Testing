// GENERATED DRAFT from test-tasks/TT-3216-03-pond-detail-feeding-tab.md - #3216 §4.3 Pond detail – Feeding tab
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3216-03';
void expect; void api; void auth; void saveExchange;

test('TC-3216-FEED-08 [API] 1. After creating the record, check the API/database/audit or the UI detail.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. After creating the record, check the API/database/audit or the UI detail.
  // Expected: Records actor U1, the time of action, pond context and the entered fields.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-FEED-08', token);
  // await saveExchange(TASK, '09-feed-08-after-creating-the-record-check.json', req, res);
});

test('TC-3216-FEED-13 [API] 1. Tap Submit twice quickly, or retry after a timeout when the first request may', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Tap Submit twice quickly, or retry after a timeout when the first request may have succeeded.
  // Expected: The Submit button shows loading/disabled. Only one record is created per idempotency/business key.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-FEED-13', token);
  // await saveExchange(TASK, '15-feed-13-tap-submit-twice-quickly-or.json', req, res);
});

test('TC-3216-FEED-14 [API] 1. Mock the create-feeding API returning 4xx/5xx after the user submits.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. Mock the create-feeding API returning 4xx/5xx after the user submits.
  // Expected: An error is shown. The failed record does not falsely appear on the timeline, summary or full history. The user can retry per design.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-FEED-14', token);
  // await saveExchange(TASK, '16-feed-14-mock-the-create-feeding-api.json', req, res);
});

test('TC-3216-FEED-16 [API] 1. Change pondId in the create-feeding request to P2/P3, or mock the API returni', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Change pondId in the create-feeding request to P2/P3, or mock the API returning a record of an out-of-scope pond.
  // Expected: The backend rejects the mutation; the client does not render out-of-scope records; U1's summary/history are unchanged.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-FEED-16', token);
  // await saveExchange(TASK, '18-feed-16-change-pondid-in-the-create.json', req, res);
});
