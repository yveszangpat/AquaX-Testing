// GENERATED DRAFT from test-tasks/TT-3215-01-access-role-and-data-scope.md - #3215 §4.1 Access, role and data scope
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

const TASK = 'TT-3215-01';
void expect; void api; void auth; void saveExchange;

test('TC-3215-AUTH-06 [API] 1. Send the farm list, farm detail or pond list API with U1\'s token but an out-o', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Send the farm list, farm detail or pond list API with U1's token but an out-of-scope farmId/pondId.
  // Expected: The backend enforces scope and returns an error or filtered data. Data cannot be obtained by editing the request.
  // Account: U1 (MANAGER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const u1 = await apiAs(request, 'U1');
  record(TASK, '07-auth-06-send-the-farm-list-farm.json', u1);
  const scope = await world.scopeOf(u1);
  const f = need(scope.outFarms[0], "a farm outside U1's scope");
  const foreign = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  expectDenied(await u1.get(`/api/farms/owner/${f.id}/detail`), 'U1 opens a farm detail outside its scope');
  expectDenied(await u1.get(`/api/farms/${f.id}`), 'U1 opens a farm outside its scope');
  expectDeniedOrFiltered(await u1.get('/api/ponds', { farmId: f.id }), foreign, 'U1 lists ponds of a farm outside its scope');
  const own = await u1.get('/api/farms/owner/list');
  expectOk(own, "U1's farm list");
  expectNoLeak(own, foreign, "U1's farm list");
});

test('TC-3215-AUTH-07 [API] 1. Call the Home API without a scope filter or try to fetch H2 containing P3 dat', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Call the Home API without a scope filter or try to fetch H2 containing P3 data.
  // Expected: The backend returns no out-of-scope data. The client never gets to render data outside the assignment.
  // Account: O1 (OWNER)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const o1 = await apiAs(request, 'O1');
  record(TASK, '08-auth-07-call-the-home-api-without.json', o1);
  const scope = await world.scopeOf(o1);
  const foreign = mergeNamed(named(scope.outFarms, 'farm'), named(scope.outPonds, 'pond'));
  const home = await o1.get('/api/farms/owner/home');
  expectOwnContextOnly(home, named(scope.ponds, 'pond'), foreign, 'Home');
  for (const path of ['/api/farms/owner/list', '/api/farms/viewer/home', '/api/dashboard/owner/summary']) {
    const c = await o1.get(path);
    expectOk(c, path);
    expectNoLeak(c, foreign, path);
  }
});
