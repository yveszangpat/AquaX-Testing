// GENERATED DRAFT from test-tasks/TT-3214-01-role-mapping-and-internal-data.md - #3214 §4.1 Role mapping and internal data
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

const TASK = 'TT-3214-01';
void expect; void api; void auth; void saveExchange;

test('TC-3214-MAP-05 [API] 1. Call the API before and after the release and check P1\'s role key.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Call the API before and after the release and check P1's role key.
  // Expected: The internal role key is still Manager. The API contract and query values are unchanged.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '05-map-05-call-the-api-before-and.json', o1);
  const c = await o1.get('/api/users/owner/support-team', { role: 'SUPPORT' });
  expectOk(c, 'member list');
  const list = items(c.body);
  need(list.length, 'O1 has no Hỗ trợ viên on Dev');
  for (const m of list) expect(m.roles ?? [m.role], `role key of ${m.fullName ?? m.id}`).toContain('MANAGER');
  expect(c.text, 'display label sent as the role key').not.toMatch(/"roles?"\s*:\s*\[?\s*"Hỗ trợ viên"/);
  test.info().annotations.push({ type: 'compare', description: 'before / after the release: compare this attachment with the one of the previous build' });
});

test('TC-3214-MAP-06 [API] 1. Call the API before and after the release and check P2\'s role key.', { tag: ['@P0', '@read-only', '@api'] }, async ({ request, cleanup }) => {
  // 1. Call the API before and after the release and check P2's role key.
  // Expected: The internal role key is still Technician. The API contract and query values are unchanged.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '06-map-06-call-the-api-before-and.json', o1);
  const c = await o1.get('/api/users/owner/support-team', { role: 'TECHNICIAN' });
  expectOk(c, 'member list');
  const list = items(c.body);
  need(list.length, 'O1 has no Kỹ thuật tại hồ on Dev');
  for (const m of list) expect(m.roles ?? [m.role], `role key of ${m.fullName ?? m.id}`).toContain('TECHNICIAN');
  expect(c.text, 'display label sent as the role key').not.toMatch(/"roles?"\s*:\s*\[?\s*"Kỹ thuật tại hồ"/);
  test.info().annotations.push({ type: 'compare', description: 'before / after the release: compare this attachment with the one of the previous build' });
});

test('TC-3214-MAP-09 [API] 1. The API returns raw values Manager and Technician from several endpoints.', { tag: ['@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the page maps a role value the API returns. Web part:
  // page.route on the admin pages (no Q-18 needed); app part: a mocked response for the agent.
  // 1. The API returns raw values Manager and Technician from several endpoints.
  // Expected: The UI maps to the new label for every endpoint and never shows the raw enum.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3214-MAP-09', token);
  // await saveExchange(TASK, '09-map-09-the-api-returns-raw-values.json', req, res);
});

test('TC-3214-MAP-10 [API] 1. The API returns legacy values compatible with Manager/Technician, including d', { tag: ['@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the page maps a role value the API returns. Web part:
  // page.route on the admin pages (no Q-18 needed); app part: a mocked response for the agent.
  // 1. The API returns legacy values compatible with Manager/Technician, including data with the old display text.
  // Expected: The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3214-MAP-10', token);
  // await saveExchange(TASK, '10-map-10-the-api-returns-legacy-values.json', req, res);
});
