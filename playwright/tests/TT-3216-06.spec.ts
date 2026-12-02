// GENERATED DRAFT from test-tasks/TT-3216-06-loading-empty-error-freshness-and-recovery.md - #3216 §4.6 Loading, empty, error, freshness and recovery
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3216-06';
void expect; void api; void auth; void saveExchange;

test('TC-3216-COM-04 [API] 1. The API returns data with an old timestamp or stale flag.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The API returns data with an old timestamp or stale flag.
  // Expected: The UI shows the stale timestamp/state per policy. The page-load time does not replace the occurrence/action time.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-COM-04', token);
  // await saveExchange(TASK, '04-com-04-the-api-returns-data-with.json', req, res);
});

test('TC-3216-COM-05 [API] 1. Start a create/close submit and watch the button while the request is pending', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Start a create/close submit and watch the button while the request is pending.
  // Expected: The action shows loading/disabled to prevent repeat submits. When the response succeeds or fails, the button state is restored.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-COM-05', token);
  // await saveExchange(TASK, '05-com-05-start-a-create-close-submit.json', req, res);
});

test('TC-3216-COM-08 [API] 1. Go back/forward, switch tabs rapidly or reopen the screen while an old reques', { tag: ['@agent-run', '@generated', '@draft', '@P2', '@read-only', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. Go back/forward, switch tabs rapidly or reopen the screen while an old request is still pending.
  // Expected: Old responses are not rendered into the new pond. Data and loading state are tied to the current request/context.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3216-COM-08', token);
  // await saveExchange(TASK, '08-com-08-go-back-forward-switch-tabs.json', req, res);
});
