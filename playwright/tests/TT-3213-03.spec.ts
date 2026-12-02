// GENERATED DRAFT from test-tasks/TT-3213-03-suspending-a-pond-assistant.md - #3213 §4.3 Suspending a pond assistant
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

const TASK = 'TT-3213-03';
void expect; void api; void auth; void saveExchange;

test('TC-3213-DEACT-04 [API] 1. Tap "Tạm dừng" and the API succeeds.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Tap "Tạm dừng" and the API succeeds.
  // Expected: S1 moves Active → Deactivated. The card shows "Không HĐ"/switch off and the delete icon appears.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '04-deact-04-tap-tam-dung-and-the.json', o1);
  const m = await createSupportMember(o1, cleanup);
  const d = await supportMember(o1, m.id);
  expect(d.isActive, 'a new member starts Active').toBe(true);
  expectOk(await o1.patch(`/api/users/owner/support-team/${m.id}/status`, { expectedUpdatedAt: d.updatedAt, isActive: false }), 'Tạm dừng');
  expect((await supportMember(o1, m.id)).isActive, 'member still Active after Tạm dừng').toBe(false);
  const card = items((await o1.get('/api/users/owner/support-team')).body).find((x: Json) => x.id === m.id);
  expect(card?.isActive, 'the member card still shows Active').toBe(false);
});

test('TC-3213-DEACT-06 [API] 1. Use S1\'s session/token after deactivation to call the pond data API.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Use S1's session/token after deactivation to call the pond data API.
  // Expected: The authorization policy denies pond access or the session/token revocation works correctly. Not just a UI change.
  // Account: S1 (MANAGER)
  // Uses the S1 test account (it must be O1's support member); it is reactivated after the test.
  // S1 and U1 share the MANAGER account of the env file: if the reactivation in cleanup fails, reactivate it by hand
  // (O1 > Hỗ trợ viên > Kích hoạt) before the next run.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  const s1 = (await apiAs(request, 'S1')).withoutRelogin();
  record(TASK, '06-deact-06-use-s1-s-session-token.json', o1, s1);
  const team = await o1.get('/api/users/owner/support-team', { role: 'SUPPORT' });
  expectOk(team, "O1's support members");
  need(items(team.body).some((m: Json) => m.id === s1.userId), 'account S1 is not a support member of O1');
  const p = need((await world.scopeOf(s1)).ponds[0], 'S1 has no pond to read');
  expectOk(await s1.get(`/api/ponds/${p.id}`), 'S1 reads its pond before deactivation (control)');
  const d = await supportMember(o1, s1.userId);
  expectOk(await o1.patch(`/api/users/owner/support-team/${s1.userId}/status`, { expectedUpdatedAt: d.updatedAt, isActive: false }), 'O1 deactivates S1');
  cleanup.add('reactivate S1', async () => {
    const now = await supportMember(o1, s1.userId);
    expectOk(await o1.patch(`/api/users/owner/support-team/${s1.userId}/status`, { expectedUpdatedAt: now.updatedAt, isActive: true }), 'reactivate S1');
  });
  const after = await s1.get(`/api/ponds/${p.id}`);
  expect([401, 403], `S1's old session still reads pond data after deactivation (HTTP ${after.status})`).toContain(after.status);
  const { email, password } = account('S1');
  const relogin = await request.post(api('/api/auth/login'), { data: { email, password }, failOnStatusCode: false });
  expect(relogin.ok(), 'deactivated S1 can still log in').toBeFalsy();
});

test('TC-3213-DEACT-08 [API] 1. The deactivate API returns an error or timeout.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The deactivate API returns an error or timeout.
  // Expected: The card stays Active, switch on, delete icon absent. An error is shown with retry.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DEACT-08', token);
  // await saveExchange(TASK, '08-deact-08-the-deactivate-api-returns-an.json', req, res);
});

test('TC-3213-DEACT-11 [API] 1. The API sets Deactivated but revoking pond access partly fails.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API sets Deactivated but revoking pond access partly fails.
  // Expected: The app does not report full success if access was not revoked; it shows a retry/compensate state per contract.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DEACT-11', token);
  // await saveExchange(TASK, '11-deact-11-the-api-sets-deactivated-but.json', req, res);
});
