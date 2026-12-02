// GENERATED DRAFT from test-tasks/TT-3212-06-creating-a-pond-assistant-account.md - #3212 §4.6 Creating a pond assistant account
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

const TASK = 'TT-3212-06';
void expect; void api; void auth; void saveExchange;

test('TC-3212-CREATE-04 [API] 1. Check the request/database after creation.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Check the request/database after creation.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: Profile, assistant role, assignments, channel and delivery status are saved; no plaintext password in DB/logs.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '04-create-04-check-the-request-database-after.json', o1);
  record(TASK, '05-create-04-api-response.json', o1);
  const sensitive = /^(password|passwordHash|hash|salt|tempPassword|temporaryPassword|accessToken|refreshToken|token|otp)$/i;
  const m = await createSupportMember(o1, cleanup);
  expect(keysMatching(m.call.body, sensitive), 'secret fields in the create response').toEqual([]);
  const d = await supportMember(o1, m.id);
  expect(keysMatching(d, sensitive), 'secret fields in the member detail').toEqual([]);
  expect([d.fullName, d.email, d.phone], 'profile saved').toEqual([m.sent.fullName, m.sent.email, m.sent.phone]);
  expect(JSON.stringify(d), 'delivery channel / status not saved').toMatch(/EMAIL/);
  expect((await world.user(m.id)).roles, 'internal role of an assistant').toEqual(['MANAGER']);
  test.info().annotations.push({ type: 'not checked', description: 'plaintext password in the database / server logs: needs Dev (no API shows it)' });
});

test('TC-3212-CREATE-05 [API] 1. Check the button state while the create API is pending.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Check the button state while the create API is pending.
  // Expected: The Create button shows loading/disabled to prevent double submit.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-CREATE-05', token);
  // await saveExchange(TASK, '06-create-05-check-the-button-state-while.json', req, res);
});

test('TC-3212-CREATE-06 [API] 1. Double-tap Create, or retry after a timeout when the first request already su', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Double-tap Create, or retry after a timeout when the first request already succeeded.
  // Expected: Only one account is created; no duplicate credentials/assignments and no extra credential messages outside policy.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '07-create-06-double-tap-create-or-retry.json', o1);
  const body = supportMemberBody();
  const [a, b] = await Promise.all([o1.post('/api/users/owner/support-team', body), o1.post('/api/users/owner/support-team', body)]);
  const c = await o1.post('/api/users/owner/support-team', body);
  const ids = [...new Set([a, b, c].filter((x) => x.status < 300).map((x) => idOf(x.body)).filter(Boolean))] as string[];
  for (const id of ids) cleanup.add(`support member ${id}`, () => removeSupportMember(o1, id));
  expect(ids.length, 'the same create made more than one account').toBe(1);
  const list = await o1.get('/api/users/owner/support-team', { search: body.phone });
  expectOk(list, "O1's member list");
  expect(items(list.body).filter((x: Json) => x.email === body.email || x.phone === body.phone).length, 'members with this phone / email').toBe(1);
});

test('TC-3212-CREATE-08 [API] 1. The create API returns a validation/permission/server error.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The create API returns a validation/permission/server error.
  // Expected: The form keeps the user's input, shows a suitable error and creates no fake account/card.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-CREATE-08', token);
  // await saveExchange(TASK, '09-create-08-the-create-api-returns-a.json', req, res);
});
