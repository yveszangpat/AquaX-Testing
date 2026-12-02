// GENERATED DRAFT from test-tasks/TT-3213-03-suspending-a-pond-assistant.md - #3213 §4.3 Suspending a pond assistant
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3213-03';
void expect; void api; void auth; void saveExchange;

test('TC-3213-DEACT-04 [API] 1. Tap "Tạm dừng" and the API succeeds.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. Tap "Tạm dừng" and the API succeeds.
  // Expected: S1 moves Active → Deactivated. The card shows "Không HĐ"/switch off and the delete icon appears.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DEACT-04', token);
  // await saveExchange(TASK, '04-deact-04-tap-tam-dung-and-the.json', req, res);
});

test('TC-3213-DEACT-06 [API] 1. Use S1\'s session/token after deactivation to call the pond data API.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Use S1's session/token after deactivation to call the pond data API.
  // Expected: The authorization policy denies pond access or the session/token revocation works correctly. Not just a UI change.
  // Account: S1 (MANAGER)
  const token = await apiLogin(request, 'S1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DEACT-06', token);
  // await saveExchange(TASK, '06-deact-06-use-s1-s-session-token.json', req, res);
});

test('TC-3213-DEACT-08 [API] 1. The deactivate API returns an error or timeout.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The deactivate API returns an error or timeout.
  // Expected: The card stays Active, switch on, delete icon absent. An error is shown with retry.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DEACT-08', token);
  // await saveExchange(TASK, '08-deact-08-the-deactivate-api-returns-an.json', req, res);
});

test('TC-3213-DEACT-11 [API] 1. The API sets Deactivated but revoking pond access partly fails.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The API sets Deactivated but revoking pond access partly fails.
  // Expected: The app does not report full success if access was not revoked; it shows a retry/compensate state per contract.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3213-DEACT-11', token);
  // await saveExchange(TASK, '11-deact-11-the-api-sets-deactivated-but.json', req, res);
});
