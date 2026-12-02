// GENERATED DRAFT from test-tasks/TT-NFR-PERF-nfr-performance-and-delivery-time.md - NFR – performance and delivery time
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import * as fs from 'fs';
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { account, attachment, uniqueName } from '../support/aquax';
import { ApiClient, Call, Json, anonymous, apiAs, dataOf, expectDenied, expectDeniedOrFiltered, expectNoLeak, expectOk,
  expectOwnContextOnly, expectRejected, expectValidation, idOf, items, keysMatching, mentions, message, need, needAccount,
  record, sleep, today, tokenExpiry, withToken } from '../support/api';
import { Pond, World, activeCrop, createFeeding, createSupportMember, createTicket, creatorOf, deleteIfCreated,
  deleteTicketIfCreated, feedingBody, mergeNamed, named, removeIfCreated, removeSupportMember, supportMember,
  supportMemberBody, testEmail, testPhone, ticket, ticketBody } from '../support/api-world';
import { openDashboardWithData } from '../support/dashboard-data';

const TASK = 'TT-NFR-PERF';
void expect; void api; void auth; void saveExchange;

test('TC-NFR-01 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: the timing runs in the browser as TC-NFR-01 [API] below (O1's Dashboard, cache disabled, median of
  // 5 loads); this twin adds nothing. The report takes the case result from that test.
  // 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.
  // 2. Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times.
  // Expected: Dashboard ≤ 3 s (median of 5 runs).
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-NFR-01');
  await page.screenshot({ path: shot(TASK, '01-nfr-01-open-devtools-network-enable-disable.png'), fullPage: true });
});

test('TC-NFR-01 [API] 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.', { tag: ['@P1', '@read-only', '@api'] }, async ({ page }) => {
  // 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.
  // 2. Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times.
  // Expected: Dashboard ≤ 3 s (median of 5 runs).
  // Account: O1 (OWNER)
  // Web timing of the owner Dashboard, cache disabled (Chrome DevTools protocol), median of 5 loads.
  await webLogin(page, 'O1');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  const times: number[] = [];
  for (let i = 0; i < 5; i++) {
    const t0 = Date.now();
    await openDashboardWithData(page);
    times.push(Date.now() - t0);
  }
  const median = [...times].sort((a, b) => a - b)[2];
  test.info().annotations.push({ type: 'load times', description: `${times.join(', ')} ms; median ${median} ms` });
  fs.writeFileSync(attachment(TASK, '02-nfr-01-record-the-time-from-navigation.json'), JSON.stringify({ account: 'O1', cache: 'disabled', loadsMs: times, medianMs: median }, null, 2));
  expect(median, 'Dashboard load time, median of 5').toBeLessThanOrEqual(3000);
});

test('TC-NFR-02 [API] 1. Call the sensor history API for P1, 24-hour range; repeat 10 times.', { tag: ['@P1', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Call the sensor history API for P1, 24-hour range; repeat 10 times.
  // 2. Call again with a 30-day range; repeat 10 times.
  // 3. Calculate the p95 response time for each batch.
  // Expected: p95 ≤ 1 s.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '03-nfr-02-call-the-sensor-history-api.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(await world.pondWhere(scope.ponds, async (p) => (await world.sensorsOf(p.id)).length > 0), 'an O1 pond with sensors (P1)');
  const p95 = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.ceil(xs.length * 0.95) - 1];
  for (const [label, range] of [['24 hours', '24H'], ['30 days', '30D']] as const) {
    const ms: number[] = [];
    for (let i = 0; i < 10; i++) {
      const c = await o1.get(`/api/ponds/${p1.id}/water-timeseries`, { range });
      expectOk(c, `sensor history ${label}`);
      ms.push(c.ms);
    }
    test.info().annotations.push({ type: `p95 ${label}`, description: `${p95(ms)} ms (${ms.join(', ')})` });
    expect(p95(ms), `p95 of the ${label} sensor history`).toBeLessThanOrEqual(1000);
  }
});
