// GENERATED DRAFT from test-tasks/TT-3196-01-permission-and-data-scope.md - #3196 §4.1 Permission and data scope
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3196-01';
void expect; void api; void auth; void saveExchange;

test('TC-3196-ACCESS-04 [API] 1. T1 calls P2\'s detail API directly or changes pondId in the request.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. T1 calls P2's detail API directly or changes pondId in the request.
  // Expected: The backend enforces the assignment and returns an error/not found per policy.
  // Account: T1 (TECHNICIAN)
  const token = await apiLogin(request, 'T1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-ACCESS-04', token);
  // await saveExchange(TASK, '04-access-04-t1-calls-p2-s-detail.json', req, res);
});
