// GENERATED DRAFT from test-tasks/TT-3214-03-assignment-ticket-alert-report-and-output.md - #3214 §4.3 Assignment, ticket, alert, report and output
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3214-03';
void expect; void api; void auth; void saveExchange;

test('TC-3214-FLOW-04 [API] 1. Open a ticket whose assignee/requester is P1.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not an API call: a role label check on the ticket screens (app / web UI).
  // 1. Open a ticket whose assignee/requester is P1.
  // Expected: Ticket detail, list, timeline and assignee context show "Hỗ trợ viên".
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3214-FLOW-04', token);
  // await saveExchange(TASK, '04-flow-04-open-a-ticket-whose-assignee.json', req, res);
});

test('TC-3214-FLOW-05 [API] 1. Open a ticket whose assignee/requester is P2.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not an API call: a role label check on the ticket screens (app / web UI).
  // 1. Open a ticket whose assignee/requester is P2.
  // Expected: Ticket detail, list, timeline and assignee context show "Kỹ thuật tại hồ".
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3214-FLOW-05', token);
  // await saveExchange(TASK, '05-flow-05-open-a-ticket-whose-assignee.json', req, res);
});
