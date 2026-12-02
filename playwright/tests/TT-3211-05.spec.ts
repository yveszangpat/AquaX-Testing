// GENERATED DRAFT from test-tasks/TT-3211-05-status-change-and-action-entry-points.md - #3211 §4.5 Status change and action entry points
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3211-05';
void expect; void api; void auth; void saveExchange;

test('TC-3211-ACTION-10 [API] 1. Double-tap an action or act while the previous request is pending.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Double-tap an action or act while the previous request is pending.
  // Expected: The button shows loading/disabled; no duplicate flow/request is created.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3211-ACTION-10', token);
  // await saveExchange(TASK, '10-action-10-double-tap-an-action-or.json', req, res);
});
