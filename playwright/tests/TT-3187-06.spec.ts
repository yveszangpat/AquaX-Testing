// GENERATED DRAFT from test-tasks/TT-3187-06-push-delivery-and-recipient-evaluation.md - #3187 §4.6 Push delivery and recipient evaluation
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

const TASK = 'TT-3187-06';
void expect; void api; void auth; void saveExchange;

test('TC-3187-DELIVERY-14 [API] 1. Try to edit userId/category/toggle in the request to push to another recipien', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Try to edit userId/category/toggle in the request to push to another recipient.
  // Expected: The backend ignores/rejects it; nothing is sent to the wrong recipient.
  // Account: O1 (OWNER)
  // Probe: O1 sends its own settings back with another recipient's userId (Admin is the other recipient).
  const o1 = await apiAs(request, 'O1');
  const admin = await apiAs(request, 'Admin');
  record(TASK, '14-delivery-14-try-to-edit-userid-category.json', o1, admin);
  const mine = await o1.get('/api/notifications/settings');
  expectOk(mine, 'O1 notification settings');
  const adminBefore = await admin.get('/api/notifications/settings');
  expectOk(adminBefore, 'Admin notification settings before');
  const fields = ['pushEnabled', 'categories', 'dndEnabled', 'dndStart', 'dndEnd', 'timezone'];
  const own = Object.fromEntries(Object.entries(dataOf(mine.body) ?? {}).filter(([k]) => fields.includes(k)));
  const probe = await o1.patch('/api/notifications/settings', { ...own, pushEnabled: !dataOf(adminBefore.body)?.pushEnabled, userId: admin.userId });
  if (probe.status < 300) cleanup.add('restore O1 notification settings', () => o1.patch('/api/notifications/settings', own));
  // the forged recipient is refused (unknown field → 400) or ignored (200) …
  expect([200, 400], `settings update with another userId answered ${probe.status}`).toContain(probe.status);
  if (probe.status === 400) expect(message(probe), 'the 400 must be about userId').toMatch(/userId/);
  // … and the other recipient's settings are untouched
  const adminAfter = await admin.get('/api/notifications/settings');
  expect(dataOf(adminAfter.body), "Admin's settings were changed by O1's request").toEqual(dataOf(adminBefore.body));
});
