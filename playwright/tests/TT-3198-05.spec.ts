// GENERATED DRAFT from test-tasks/TT-3198-05-attached-photos.md - #3198 §4.5 Attached photos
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

const TASK = 'TT-3198-05';
void expect; void api; void auth; void saveExchange;

test('TC-3198-ATTACH-11 [API] 1. Use a URL/file reference of a photo belonging to another ticket/device in the', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Use a URL/file reference of a photo belonging to another ticket/device in the request.
  // Expected: The backend rejects attachments not belonging to the current session/form.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '11-attach-11-use-a-url-file-reference.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  // a photo of another ticket (Admin's view)
  let other: string | undefined;
  for (const t of (await world.records('/api/tickets', { take: 50 })).slice(0, 25)) {
    const d = dataOf((await world.admin.get(`/api/tickets/${t.id}`)).body);
    other = (d?.attachments ?? [])[0]?.id;
    if (other) break;
  }
  const attachmentId = need(other, 'a ticket with a photo on Dev');
  const mine = await createTicket(o1, cleanup, p1.id);
  expectRejected(await o1.get(`/api/tickets/${mine.id}/attachments/${attachmentId}/download`), "another ticket's photo through O1's ticket", [400, 403, 404]);
});
