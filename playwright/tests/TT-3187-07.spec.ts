// GENERATED DRAFT from test-tasks/TT-3187-07-notification-list-and-existing-actions-preserved.md - #3187 §4.7 Notification List and existing actions preserved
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

const TASK = 'TT-3187-07';
void expect; void api; void auth; void saveExchange;

test('TC-3187-LIST-11 [API] 1. U1 changes settings (global off), then opens the notification list.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. U1 changes settings (global off), then opens the notification list.
  // 2. With U1's token, call the mark-read API with U2's notificationId.
  // 3. With U1's token, call the delete API with U2's notificationId.
  // Expected: New settings do not extend actions beyond the user's own notifications.
  // Account: U1 (MANAGER)
  needAccount('U2');
  const u1 = await apiAs(request, 'U1');
  const u2 = await apiAs(request, 'U2');
  record(TASK, '12-list-11-with-u1-s-token-call.json', u1, u2);
  record(TASK, '13-list-11-with-u1-s-token-call.json', u1, u2);
  // 1. U1 turns push off globally (restored after the test)
  const s = await u1.get('/api/notifications/settings');
  expectOk(s, 'U1 notification settings');
  const before = dataOf(s.body);
  expectOk(await u1.patch('/api/notifications/settings', { pushEnabled: false }), 'U1 turns push off');
  cleanup.add('restore U1 push setting', () => u1.patch('/api/notifications/settings', { pushEnabled: before?.pushEnabled ?? true }));
  const list = await u2.get('/api/notifications', { take: 20 });
  expectOk(list, 'U2 notification list');
  const n = need(items(list.body)[0], 'U2 has no notification on Dev');
  // 2.–3. U1 uses U2's notificationId
  expectDenied(await u1.patch(`/api/notifications/${n.id}/read`), "U1 marks U2's notification read");
  expectDenied(await u1.del(`/api/notifications/${n.id}`), "U1 deletes U2's notification");
  const after = items((await u2.get('/api/notifications', { take: 20 })).body).find((x: Json) => x.id === n.id);
  expect(after, "U2's notification was deleted by U1").toBeTruthy();
  expect(after.isRead ?? after.readAt ?? null, "read state of U2's notification changed").toEqual(n.isRead ?? n.readAt ?? null);
});
