// GENERATED DRAFT from test-tasks/TT-NFR-SEC-nfr-security-and-data-isolation.md - NFR – security and data isolation
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// TC-NFR-04 (web) calibrated 2026-12-02 (not run yet). NFR-04 [API], 05, 06, 10 stay @draft: Q-18 API permission
// (and accounts for 06, 10).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-NFR-SEC';
void expect; void api; void auth; void saveExchange;

test('TC-NFR-04 1. Open the website with http://.', { tag: ['@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the website with http://.
  // 2. Call an API with http://.  -> in the [API] test below (needs Q-18)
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

test('TC-NFR-04 [API] 1. Open the website with http://.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: calling the API directly needs written permission Q-18 (and AQX_API_BASE in the env file).
  // 1. Open the website with http://.
  // 2. Call an API with http://.
  // Expected: No data is served over HTTP.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-NFR-04', token);
  // await saveExchange(TASK, '02-nfr-04-call-an-api-with-http.json', req, res);
});

test('TC-NFR-05 1. Call the assistant list and detail APIs.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: the steps call the assistant APIs directly: needs written permission Q-18.
  // 1. Call the assistant list and detail APIs.
  // 2. Search the bodies for password, passwordHash, token, refreshToken fields.
  // Expected: 0 sensitive fields in responses.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin', { fresh: true });
  notAutomated('TC-NFR-05');
  await page.screenshot({ path: shot(TASK, '04-nfr-05-search-the-bodies-for-password.png'), fullPage: true });
});

test('TC-NFR-05 [API] 1. Call the assistant list and detail APIs.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: the steps call the assistant APIs directly: needs written permission Q-18.
  // 1. Call the assistant list and detail APIs.
  // 2. Search the bodies for password, passwordHash, token, refreshToken fields.
  // Expected: 0 sensitive fields in responses.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-NFR-05', token);
  // await saveExchange(TASK, '03-nfr-05-call-the-assistant-list-and.json', req, res);
});

test('TC-NFR-06 1. Open the photo URL without a token (private browser window).', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs Q-18 permission and an incident photo URL from a test account (accounts / data Q-19).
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
  // STAYS DRAFT: needs Q-18 permission and two farm owners OA / OB with farms FA / FB (accounts Q-19).
  // 1. With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB.
  // 2. With OA's token export a report with farmId=FB.
  // Expected: 0 data-isolation violations.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin', { fresh: true });
  notAutomated('TC-NFR-10');
  await page.screenshot({ path: shot(TASK, '09-nfr-10-with-oa-s-token-export.png'), fullPage: true });
});

test('TC-NFR-10 [API] 1. With OA\'s token call the FB farm detail API, FB\'s pond list, and the dashboar', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs Q-18 permission and two farm owners OA / OB with farms FA / FB (accounts Q-19).
  // 1. With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB.
  // 2. With OA's token export a report with farmId=FB.
  // Expected: 0 data-isolation violations.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-NFR-10', token);
  // await saveExchange(TASK, '08-nfr-10-with-oa-s-token-call.json', req, res);
});
