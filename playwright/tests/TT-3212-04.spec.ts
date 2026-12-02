// GENERATED DRAFT from test-tasks/TT-3212-04-choosing-the-channel-to-send-login.md - #3212 §4.4 Choosing the channel to send login details
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3212-04';
void expect; void api; void auth; void saveExchange;

test('TC-3212-CHANNEL-10 [API] 1. Modify the request to send both phone and email channels as active.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Modify the request to send both phone and email channels as active.
  // Expected: Backend/client enforce a single channel; credentials are not sent to both unless the user chose so.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-CHANNEL-10', token);
  // await saveExchange(TASK, '10-channel-10-modify-the-request-to-send.json', req, res);
});
