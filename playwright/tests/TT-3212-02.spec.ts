// GENERATED DRAFT from test-tasks/TT-3212-02-form-and-personal-information.md - #3212 §4.2 Form and personal information
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3212-02';
void expect; void api; void auth; void saveExchange;

test('TC-3212-FORM-07 [API] 1. Mock preload data with missing/null fields or a failing preload API.', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Mock preload data with missing/null fields or a failing preload API.
  // Expected: The form shows loading/error, does not take another member's data, and allows retry if supported.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-FORM-07', token);
  // await saveExchange(TASK, '07-form-07-mock-preload-data-with-missing.json', req, res);
});
