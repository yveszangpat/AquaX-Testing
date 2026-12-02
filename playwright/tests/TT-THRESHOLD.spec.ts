// GENERATED DRAFT from test-tasks/TT-THRESHOLD-water-quality-alert-thresholds-boundary-values.md - Water-quality alert thresholds (boundary values)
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

const TASK = 'TT-THRESHOLD';
void expect; void api; void auth; void saveExchange;

test('TC-THR-07 [API] 1. Enter pH min = 8.5, max = 7.5 and save.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Enter pH min = 8.5, max = 7.5 and save.
  // 2. Enter DO min = 'abc' and save.
  // 3. With an assistant's token, call the update-threshold API.
  // Expected: Only valid configurations by authorised users are saved.
  // Account: O1 (OWNER)
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '16-thr-07-with-an-assistant-s-token.json', o1);
  const scope = await world.scopeOf(o1);
  const p1 = need(scope.ponds[0], 'an O1 pond (P1)');
  const list = await o1.get('/api/parameter-thresholds', { pondId: p1.id });
  expectOk(list, 'thresholds of P1');
  const all = items(list.body);
  const ph = need(all.find((t: Json) => /^ph$/i.test(t.parameter ?? t.code ?? '')), 'P1 has no pH threshold');
  const dox = need(all.find((t: Json) => /^(do|dissolved_?oxygen)$/i.test(t.parameter ?? t.code ?? '')), 'P1 has no DO threshold');
  const restore = (t: Json) => () => o1.put(`/api/parameter-thresholds/${t.id}`, { minValue: t.minValue, maxValue: t.maxValue });
  // 1. min > max
  const a = await o1.put(`/api/parameter-thresholds/${ph.id}`, { minValue: 8.5, maxValue: 7.5 });
  if (a.status < 300) cleanup.add('restore pH threshold', restore(ph));
  expectRejected(a, 'pH min 8.5 > max 7.5', [400, 422]);
  // 2. not a number
  const b = await o1.put(`/api/parameter-thresholds/${dox.id}`, { minValue: 'abc' });
  if (b.status < 300) cleanup.add('restore DO threshold', restore(dox));
  expectRejected(b, "DO min = 'abc'", [400, 422]);
  // 3. assistant (U1), same values: a missing check changes nothing
  const u1 = await apiAs(request, 'U1');
  record(TASK, '16-thr-07-with-an-assistant-s-token.json', u1);
  expectDenied(await u1.put(`/api/parameter-thresholds/${ph.id}`, { minValue: ph.minValue, maxValue: ph.maxValue }), 'assistant updates a threshold');
  const after = items((await o1.get('/api/parameter-thresholds', { pondId: p1.id })).body).find((t: Json) => t.id === ph.id);
  expect([after?.minValue, after?.maxValue], 'pH threshold changed').toEqual([ph.minValue, ph.maxValue]);
});
