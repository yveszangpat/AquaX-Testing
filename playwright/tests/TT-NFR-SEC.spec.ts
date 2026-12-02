// GENERATED DRAFT from test-tasks/TT-NFR-SEC-nfr-security-and-data-isolation.md - NFR – security and data isolation
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// TC-NFR-04 (web) calibrated 2026-12-02 (not run yet). NFR-04, 05, 10 [API] written 2026-12-02 (Q-18 approved,
// not run yet). The web twins of 05 and 10, and 06, stay @draft (reasons in each test).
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

const TASK = 'TT-NFR-SEC';
void expect; void api; void auth; void saveExchange;

test('TC-NFR-04 1. Open the website with http://.', { tag: ['@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the website with http://.
  // 2. Call an API with http://.  -> in the [API] test below
  // Expected: No data is served over HTTP.
  // No login needed: the check is what the server answers to plain http. Written 2026-12-02, not run yet.
  // the web address from the env file with its scheme switched to plain http (not hard-coded)
  const plain = new URL('/login', process.env.AQX_WEB_URL || 'about:blank');
  expect(plain.host, 'AQX_WEB_URL is empty in the env file').not.toBe('');
  plain.protocol = 'http:';
  // the server must redirect to https or refuse plain http, never answer with the page
  // Two correct answers: a redirect to https, or plain http refused (no response at all). Anything else fails.
  const res = await request.get(plain.href, { maxRedirects: 0, failOnStatusCode: false }).catch(() => null);
  test.info().annotations.push({ type: 'http', description: res ? `HTTP ${res.status()}` : 'connection refused (correct)' });
  if (res) {
    expect([301, 302, 307, 308], `${plain.href} answered ${res.status()} instead of a redirect`).toContain(res.status());
    expect(new URL(res.headers()['location'] ?? '', plain.href).protocol, 'redirect target is not https').toBe('https:');
    // the browser follows the redirect: the evidence shows the https page
    await page.goto(plain.href);
    await expect(page).toHaveURL(/^https:\/\//);
  }
  await page.screenshot({ path: shot(TASK, '01-nfr-04-open-the-website-with-http.png'), fullPage: true });
});

test('TC-NFR-04 [API] 1. Open the website with http://.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request }) => {
  // 1. Open the website with http://.
  // 2. Call an API with http://.
  // Expected: No data is served over HTTP.
  // Account: O1 (OWNER)
  // 2. The API over plain http: redirected to https or refused, never answered with data.
  const base = new URL(process.env.AQX_API_BASE || 'about:blank');
  expect(base.host, 'AQX_API_BASE is empty in the env file').not.toBe('');
  const plain = new URL('/api/health', base);
  plain.protocol = 'http:';
  const res = await request.get(plain.href, { maxRedirects: 0, failOnStatusCode: false, timeout: 15_000 }).catch(() => null);
  const seen = { url: plain.href, status: res ? res.status() : 'connection refused', location: res?.headers()['location'] ?? null };
  fs.writeFileSync(attachment(TASK, '02-nfr-04-call-an-api-with-http.json'), JSON.stringify(seen, null, 2));
  test.info().annotations.push({ type: 'http', description: `${seen.status}` });
  if (res) {
    expect([301, 302, 307, 308], `${plain.href} answered ${res.status()} instead of a redirect`).toContain(res.status());
    expect(new URL(res.headers()['location'] ?? '', plain.href).protocol, 'redirect target is not https').toBe('https:');
  }
});

test('TC-NFR-05 1. Call the assistant list and detail APIs.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: the API check is TC-NFR-05 [API] below; this web twin adds nothing the API test does not cover.
  // 1. Call the assistant list and detail APIs.
  // 2. Search the bodies for password, passwordHash, token, refreshToken fields.
  // Expected: 0 sensitive fields in responses.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin', { fresh: true });
  notAutomated('TC-NFR-05');
  await page.screenshot({ path: shot(TASK, '04-nfr-05-search-the-bodies-for-password.png'), fullPage: true });
});

test('TC-NFR-05 [API] 1. Call the assistant list and detail APIs.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request }) => {
  // 1. Call the assistant list and detail APIs.
  // 2. Search the bodies for password, passwordHash, token, refreshToken fields.
  // Expected: 0 sensitive fields in responses.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '03-nfr-05-call-the-assistant-list-and.json', o1);
  const sensitive = /^(password|passwordHash|hash|salt|tempPassword|temporaryPassword|accessToken|refreshToken|token|otp)$/i;
  const list = await o1.get('/api/users/owner/support-team');
  expectOk(list, 'assistant list');
  expect(keysMatching(list.body, sensitive), 'sensitive fields in the list').toEqual([]);
  const members = items(list.body);
  need(members.length, 'O1 has no assistant on Dev');
  for (const m of members.slice(0, 5)) {
    const d = await o1.get(`/api/users/owner/support-team/${m.id}`);
    expectOk(d, 'assistant detail');
    expect(keysMatching(d.body, sensitive), `sensitive fields in the detail of ${m.fullName ?? m.id}`).toEqual([]);
  }
});

test('TC-NFR-06 1. Open the photo URL without a token (private browser window).', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs an incident / ticket photo URL. Checked 2026-12-02: none of the 3 tickets on Dev has a photo,
  // and there is no incident list for Admin (/api/incidents 404). Unblock: a ticket with a photo from a test account
  // (Q-19), then the three opens are plain requests (no token, out-of-scope token, in-scope token).
  // 1. Open the photo URL without a token (private browser window).
  // 2. Open the photo URL with the token of a user outside P1's scope.
  // 3. Open the photo URL with an in-scope user's token.
  // Expected: Photos are accessible only with authentication and correct scope.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin', { fresh: true });
  notAutomated('TC-NFR-06');
  await page.screenshot({ path: shot(TASK, '05-nfr-06-open-the-photo-url-without.png'), fullPage: true });
  await page.screenshot({ path: shot(TASK, '06-nfr-06-open-the-photo-url-with.png'), fullPage: true });
  await page.screenshot({ path: shot(TASK, '07-nfr-06-open-the-photo-url-with.png'), fullPage: true });
});

test('TC-NFR-10 1. With OA\'s token call the FB farm detail API, FB\'s pond list, and the dashboar', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: the API check is TC-NFR-10 [API] below (OA = O1, FB = a farm of another owner from Admin's
  // farm list); the web half needs a second owner account OB (Q-19).
  // 1. With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB.
  // 2. With OA's token export a report with farmId=FB.
  // Expected: 0 data-isolation violations.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin', { fresh: true });
  notAutomated('TC-NFR-10');
  await page.screenshot({ path: shot(TASK, '09-nfr-10-with-oa-s-token-export.png'), fullPage: true });
});

test('TC-NFR-10 [API] 1. With OA\'s token call the FB farm detail API, FB\'s pond list, and the dashboar', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB.
  // 2. With OA's token export a report with farmId=FB.
  // Expected: 0 data-isolation violations.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '08-nfr-10-with-oa-s-token-call.json', o1);
  const scope = await world.scopeOf(o1);
  // OA = O1, FB = a farm of another owner (Admin's Farm.ownerId)
  const fb = need(scope.outFarms.find((f) => f.ownerId && f.ownerId !== o1.userId) ?? scope.outFarms[0], 'a farm of another owner (FB)');
  const foreign = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  expectDenied(await o1.get(`/api/farms/${fb.id}`), 'FB farm detail');
  expectDenied(await o1.get(`/api/farms/owner/${fb.id}/detail`), 'FB farm detail (owner app)');
  expectDeniedOrFiltered(await o1.get('/api/ponds', { farmId: fb.id }), foreign, 'FB pond list');
  expectDeniedOrFiltered(await o1.get('/api/dashboard/owner/summary', { farmId: fb.id, timePreset: 'TODAY', status: 'ALL' }), foreign, 'Dashboard with farmId=FB');
  // 2. report export for FB (a wrong backend would only create an export job; no e-mail is asked for)
  expectDenied(await o1.post('/api/reports/excel', { farmId: fb.id, reportTypes: ['water', 'devices', 'feeding', 'incidents'], format: 'XLSX' }), 'export a report of FB');
});
