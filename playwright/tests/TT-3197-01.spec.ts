// GENERATED DRAFT from test-tasks/TT-3197-01-permission-and-scope-of-actions.md - #3197 §4.1 Permission and scope of actions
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

const TASK = 'TT-3197-01';
void expect; void api; void auth; void saveExchange;

test('TC-3197-ACCESS-04 [API] 1. T2/U1 call the command or calibration API directly.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs account T2 (Q-19), and a command / calibration POST would switch a real device if the check
  // is missing; the read-only scope probes are in TC-3197-ACCESS-05.
  // 1. T2/U1 call the command or calibration API directly.
  // Expected: The backend enforces permission and rejects the request; no successful command/calibration log is created.
  // Account: T2 (T2)
  const token = await apiLogin(request, 'T2');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-ACCESS-04', token);
  // await saveExchange(TASK, '04-access-04-t2-u1-call-the-command.json', req, res);
});

test('TC-3197-ACCESS-05 [API] 1. T1 uses a deep link/request to act on a device/sensor in P2.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. T1 uses a deep link/request to act on a device/sensor in P2.
  // Expected: Client/backend block it; no command/calibration is sent outside the assignment.
  // Account: T1 (TECHNICIAN)
  // Reference: Admin's farms (Farm.ownerId), ponds and user assignments (support/api-world.ts), never O1's own answers.
  const world = await World.load(request);
  const t1 = await apiAs(request, 'T1');
  record(TASK, '05-access-05-t1-uses-a-deep-link.json', t1);
  const scope = await world.scopeOf(t1);
  const p2 = need(world.ponds.find((p) => !scope.ponds.some((x) => x.id === p.id)), "a pond outside T1's assignment (P2)");
  expectDenied(await t1.get(`/api/ponds/${p2.id}/devices-tab`), 'T1 opens the devices of P2');
  expectDenied(await t1.get(`/api/ponds/${p2.id}/sensor-calibration`), 'T1 opens the calibration context of P2');
  test.info().annotations.push({ type: 'not sent', description: 'command / calibration POST on P2: a missing check would switch a real device or sensor; the read checks above cover the scope' });
});
