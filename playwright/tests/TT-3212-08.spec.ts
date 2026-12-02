// GENERATED DRAFT from test-tasks/TT-3212-08-editing-a-pond-assistant.md - #3212 §4.8 Editing a pond assistant
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3212-08';
void expect; void api; void auth; void saveExchange;

test('TC-3212-EDIT-09 [API] 1. The update API returns an error/timeout.', { tag: ['@agent-run', '@generated', '@draft', '@P0', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The update API returns an error/timeout.
  // Expected: Card/form do not show fake updated data; an error is shown and the current backend data is kept.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3212-EDIT-09', token);
  // await saveExchange(TASK, '09-edit-09-the-update-api-returns-an.json', req, res);
});
