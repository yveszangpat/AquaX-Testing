// GENERATED DRAFT from test-tasks/TT-SESSION-session-and-token-expiry.md - Session and token expiry
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { account, attachment, uniqueName } from '../support/aquax';
import { ApiClient, Call, Json, anonymous, apiAs, dataOf, expectDenied, expectDeniedOrFiltered, expectNoLeak, expectOk,
  expectOwnContextOnly, expectRejected, expectValidation, idOf, items, keysMatching, mentions, message, need, needAccount,
  record, sleep, today, tokenExpiry, withToken } from '../support/api';
import { Pond, World, activeCrop, createFeeding, createSupportMember, createTicket, creatorOf, deleteIfCreated,
  deleteTicketIfCreated, feedingBody, mergeNamed, named, removeIfCreated, removeSupportMember, supportMember,
  supportMemberBody, testEmail, testPhone, ticket, ticketBody } from '../support/api-world';

const TASK = 'TT-SESSION';
void expect; void api; void auth; void saveExchange;

test('TC-SEC-01 [API] 1. Call the pond list API with the access token at exp − 5 s.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request }) => {
  // 1. Call the pond list API with the access token at exp − 5 s.
  // 2. Call the same API at exp + 5 s.
  // 3. Use the refresh token to get a new token, then use the same old refresh token a second time.
  // Expected: Expired or reused tokens cannot access the API.
  // Account: O1 (OWNER)
  // Two fresh mobile sessions (mobile login returns the refresh token in JSON): one for refresh-token reuse, one
  // left untouched to expire. The test waits until the access token's exp (decoded from the JWT).
  const anon = anonymous(request);
  const a = await apiAs(request, 'O1', { fresh: true, mobile: true });
  const b = await apiAs(request, 'O1', { fresh: true, mobile: true });
  const access = withToken(request, 'O1', b.token);
  record(TASK, '01-sec-01-call-the-pond-list-api.json', anon, access);
  record(TASK, '02-sec-01-call-the-same-api-at.json', anon, access);
  const farmId = need(dataOf((await a.get('/api/auth/profile')).body)?.farms?.[0]?.id, 'O1 has no farm');
  // 3. refresh once, then reuse the old refresh token
  const old = need(a.refreshToken, 'login with x-client-type: mobile returned no refreshToken');
  const mobile = { headers: { 'x-client-type': 'mobile', 'x-refresh-token': old } };
  expectOk(await anon.post('/api/auth/refresh', { refreshToken: old }, mobile), 'refresh with a valid refresh token');
  const reuse = await anon.post('/api/auth/refresh', { refreshToken: old }, mobile);
  expect([401, 403], `the old refresh token worked a second time (HTTP ${reuse.status})`).toContain(reuse.status);
  // 1.–2. the untouched access token just before and just after exp
  const exp = tokenExpiry(b.token);
  const minutes = Math.round((exp - Date.now()) / 60_000);
  test.info().annotations.push({ type: 'access token lifetime', description: `${minutes} min` });
  // the expiry half waits for the token's real lifetime: only with LONG_TESTS=1 (or when it is short)
  test.skip(minutes > 2 && !process.env.LONG_TESTS, `NOT RUN (expiry half): waits ${minutes} min for the token to expire; run again with LONG_TESTS=1`);
  test.skip(minutes > 65, `BLOCKED: the access token lives ${minutes} min; too long for one automated run`);
  test.setTimeout(exp - Date.now() + 120_000);
  await sleep(exp - 5_000 - Date.now());
  expectOk(await access.get('/api/ponds', { farmId }), 'pond list at exp − 5 s');
  await sleep(exp + 5_000 - Date.now());
  expect((await access.get('/api/ponds', { farmId })).status, 'pond list at exp + 5 s').toBe(401);
});
