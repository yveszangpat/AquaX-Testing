// GENERATED DRAFT from test-tasks/TT-3198-04-validation-of-incident-type-title-severity.md - #3198 §4.4 Validation of incident type, title, severity and description
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3198-04';
void expect; void api; void auth; void saveExchange;

test('TC-3198-FORM-04 [API] 1. The issue category API returns empty/invalid.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The issue category API returns empty/invalid.
  // Expected: The UI shows a suitable configuration error; tickets with an invalid issue key cannot be created.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-FORM-04', token);
  // await saveExchange(TASK, '04-form-04-the-issue-category-api-returns.json', req, res);
});
