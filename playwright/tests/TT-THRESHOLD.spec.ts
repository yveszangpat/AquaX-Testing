// GENERATED DRAFT from test-tasks/TT-THRESHOLD-water-quality-alert-thresholds-boundary-values.md - Water-quality alert thresholds (boundary values)
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-THRESHOLD';
void expect; void api; void auth; void saveExchange;

test('TC-THR-07 [API] 1. Enter pH min = 8.5, max = 7.5 and save.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Enter pH min = 8.5, max = 7.5 and save.
  // 2. Enter DO min = 'abc' and save.
  // 3. With an assistant's token, call the update-threshold API.
  // Expected: Only valid configurations by authorised users are saved.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-THR-07', token);
  // await saveExchange(TASK, '16-thr-07-with-an-assistant-s-token.json', req, res);
});
