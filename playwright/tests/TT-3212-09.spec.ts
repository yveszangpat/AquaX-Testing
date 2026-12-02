// GENERATED DRAFT from test-tasks/TT-3212-09-resending-login-details-and-password-reset.md - #3212 §4.9 Resending login details and password reset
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

const TASK = 'TT-3212-09';
void expect; void api; void auth; void saveExchange;

test('TC-3212-RESEND-10 [API] 1. Check the audit after resend.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Check the audit after resend.
  // 2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response.
  // Expected: Records member, actor, time, channel, reset event and delivery result.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '11-resend-10-api-response.json', o1, world.admin);
  const m = await createSupportMember(o1, cleanup);
  const since = new Date(Date.now() - 60_000).toISOString();
  expectOk(await o1.post(`/api/users/owner/support-team/${m.id}/resend-credentials`, { deliveryChannel: 'EMAIL' }), 'resend login details');
  const audit = await world.admin.get('/api/users/audit-logs', { from: since, take: 100 });
  expectOk(audit, 'audit log (Admin)');
  const entry = items(audit.body).find((e: Json) => /RESEND|CREDENTIAL|RESET/i.test(e.action ?? '') && JSON.stringify(e).includes(m.id));
  expect(entry, 'no audit entry for the resend').toBeTruthy();
  expect(entry.userId ?? entry.user?.id, 'audit actor').toBe(o1.userId);
  expect(Math.abs(Date.parse(entry.createdAt) - Date.now()), 'audit time').toBeLessThan(5 * 60_000);
  expect(JSON.stringify(entry.metadata ?? {}), 'audit entry has no channel / delivery result').toMatch(/EMAIL/i);
});
