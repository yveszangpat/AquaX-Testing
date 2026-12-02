// GENERATED DRAFT from test-tasks/TT-3198-07-cancel-close-modal-and-refresh-error.md - #3198 §4.7 Cancel, close modal and refresh / error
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

const TASK = 'TT-3198-07';
void expect; void api; void auth; void saveExchange;

test('TC-3198-CLOSE-06 [API] 1. Cancel the modal after the create request succeeded but before the response a', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Cancel the modal after the create request succeeded but before the response arrived.
  // Expected: The app handles it by request status/idempotency; the created ticket is not lost and no duplicate is created.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '06-close-06-cancel-the-modal-after-the.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  const body = ticketBody(p1.id, { idempotencyKey: `qa-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` });
  // double tap (two requests at once), then a retry after a "timeout"
  const [a, b] = await Promise.all([o1.post('/api/tickets', body), o1.post('/api/tickets', body)]);
  const c = await o1.post('/api/tickets', body);
  const ids = [...new Set([a, b, c].filter((x) => x.status < 300).map((x) => idOf(x.body)).filter(Boolean))] as string[];
  for (const id of ids) cleanup.add(`ticket ${id}`, () => o1.del(`/api/tickets/${id}`));
  expect(ids.length, 'the same submit created more than one ticket').toBe(1);
  const list = await o1.get('/api/tickets', { search: body.title, take: 10 });
  expectOk(list, 'ticket list');
  expect(items(list.body).filter((t: Json) => t.title === body.title).length, 'tickets with this title').toBe(1);
});
