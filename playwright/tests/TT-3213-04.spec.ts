// GENERATED DRAFT from test-tasks/TT-3213-04-activating-a-pond-assistant.md - #3213 §4.4 Activating a pond assistant
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3213-04';
void expect; void api; void auth; void saveExchange;

test('TC-3213-REACT-04 [API] 1. Tap "Kích hoạt" for S3 with assignment A1 and the API succeeds.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: needs account S3, deactivated, with assignment A1 (Q-19 data set).
  // 1. Tap "Kích hoạt" for S3 with assignment A1 and the API succeeds.
  // Expected: S3 moves Deactivated → Active. The switch is on and access to P1/P2 is restored.
  // Account: S3 (S3)
  const token = await apiLogin(request, 'S3');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-REACT-04', token);
  // await saveExchange(TASK, '04-react-04-tap-kich-hoat-for-s3.json', req, res);
});

test('TC-3213-REACT-08 [API] 1. The activate API returns an error/timeout.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The activate API returns an error/timeout.
  // Expected: The card stays Deactivated, switch off, assignments unchanged, with an error/retry.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-REACT-08', token);
  // await saveExchange(TASK, '08-react-08-the-activate-api-returns-an.json', req, res);
});
