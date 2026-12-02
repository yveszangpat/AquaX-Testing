// GENERATED DRAFT from test-tasks/TT-INT-09-assigning-an-incident-to-an-invalid.md - Assigning an incident to an invalid person is rejected
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-INT-09';
void expect; void api; void auth; void saveExchange;

test('TC-INT-09 [API] 1. An authorised user assigns I1 to T3 (via API if the UI does not show T3).', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs accounts T3 and U4 and incident I1 (Q-19).
  // 1. An authorised user assigns I1 to T3 (via API if the UI does not show T3).
  // 2. With U4's token, call the API to assign I1 to T1.
  // Expected: Only authorised users can assign, and only to valid in-scope people.
  // Account: T3 (T3)
  const token = await apiLogin(request, 'T3', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-INT-09', token);
  // await saveExchange(TASK, '01-int-09-an-authorised-user-assigns-i1.json', req, res);
  // await saveExchange(TASK, '02-int-09-with-u4-s-token-call.json', req, res);
});
