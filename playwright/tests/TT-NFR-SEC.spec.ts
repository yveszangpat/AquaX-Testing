// GENERATED DRAFT from test-tasks/TT-NFR-SEC-nfr-security-and-data-isolation.md - NFR – security and data isolation
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-NFR-SEC';
void expect; void api; void auth; void saveExchange;

test('TC-NFR-04 1. Open the website with http://.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the website with http://.
  // 2. Call an API with http://.
  // Expected: No data is served over HTTP.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-NFR-04');
  await page.screenshot({ path: shot(TASK, '01-nfr-04-open-the-website-with-http.png'), fullPage: true });
});

test('TC-NFR-04 [API] 1. Open the website with http://.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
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
  // 1. Call the assistant list and detail APIs.
  // 2. Search the bodies for password, passwordHash, token, refreshToken fields.
  // Expected: 0 sensitive fields in responses.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin', { fresh: true });
  notAutomated('TC-NFR-05');
  await page.screenshot({ path: shot(TASK, '04-nfr-05-search-the-bodies-for-password.png'), fullPage: true });
});

test('TC-NFR-05 [API] 1. Call the assistant list and detail APIs.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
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
  // 1. With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB.
  // 2. With OA's token export a report with farmId=FB.
  // Expected: 0 data-isolation violations.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin', { fresh: true });
  notAutomated('TC-NFR-10');
  await page.screenshot({ path: shot(TASK, '09-nfr-10-with-oa-s-token-export.png'), fullPage: true });
});

test('TC-NFR-10 [API] 1. With OA\'s token call the FB farm detail API, FB\'s pond list, and the dashboar', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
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
