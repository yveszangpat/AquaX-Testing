// GENERATED DRAFT from test-tasks/TT-FARMLOG-manual-farming-log-limits-and-closed.md - Manual farming log: limits and closed-crop protection
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-FARMLOG';
void expect; void api; void auth; void saveExchange;

test('TC-LOG-02 [API] 1. With U1\'s token, call the API to create an environment record for P3.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. With U1's token, call the API to create an environment record for P3.
  // 2. Open P2 (closed crop) and try to enter an environment record.
  // Expected: Logs cannot be written out of scope or into a closed crop.
  // Account: U1 (MANAGER)
  const token = await apiLogin(request, 'U1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-LOG-02', token);
  // await saveExchange(TASK, '03-log-02-with-u1-s-token-call.json', req, res);
});

test('TC-LOG-03 [API] 1. U1 edits today\'s record while the crop is active.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. U1 edits today's record while the crop is active.
  // 2. Close P1's crop.
  // 3. U1 edits the same record again (UI and API).
  // Expected: Closed-crop data is protected from the moment of closing.
  // Account: U1 (MANAGER)
  const token = await apiLogin(request, 'U1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-LOG-03', token);
  // await saveExchange(TASK, '07-log-03-u1-edits-the-same-record.json', req, res);
});
