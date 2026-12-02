// GENERATED DRAFT from test-tasks/TT-3213-06-state-sync-authorization-and-audit.md - #3213 §4.6 State sync, authorization and audit
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3213-06';
void expect; void api; void auth; void saveExchange;

test('TC-3213-SYNC-07 [API] 1. Assign ponds to a Deactivated member where policy allows.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs a login of the deactivated member; temporary passwords go by e-mail to a mailbox QA cannot
  // read (ask Dev for a test mailbox).
  // 1. Assign ponds to a Deactivated member where policy allows.
  // 2. Then call the data API.
  // Expected: The assignment is saved but the member still cannot access ponds while Deactivated; only activation restores access.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-SYNC-07', token);
  // await saveExchange(TASK, '08-sync-07-then-call-the-data-api.json', req, res);
});
