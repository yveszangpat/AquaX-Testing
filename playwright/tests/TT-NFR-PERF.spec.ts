// GENERATED DRAFT from test-tasks/TT-NFR-PERF-nfr-performance-and-delivery-time.md - NFR – performance and delivery time
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-NFR-PERF';
void expect; void api; void auth; void saveExchange;

test('TC-NFR-01 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.
  // 2. Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times.
  // Expected: Dashboard ≤ 3 s (median of 5 runs).
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-NFR-01');
  await page.screenshot({ path: shot(TASK, '01-nfr-01-open-devtools-network-enable-disable.png'), fullPage: true });
});

test('TC-NFR-01 [API] 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.
  // 2. Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times.
  // Expected: Dashboard ≤ 3 s (median of 5 runs).
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-NFR-01', token);
  // await saveExchange(TASK, '02-nfr-01-record-the-time-from-navigation.json', req, res);
});

test('TC-NFR-02 [API] 1. Call the sensor history API for P1, 24-hour range; repeat 10 times.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Call the sensor history API for P1, 24-hour range; repeat 10 times.
  // 2. Call again with a 30-day range; repeat 10 times.
  // 3. Calculate the p95 response time for each batch.
  // Expected: p95 ≤ 1 s.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-NFR-02', token);
  // await saveExchange(TASK, '03-nfr-02-call-the-sensor-history-api.json', req, res);
});
