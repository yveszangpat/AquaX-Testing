// GENERATED DRAFT from test-tasks/TT-3195-09-deleting-a-device-by-swiping-left.md - #3195 §4.9 Deleting a device by swiping left
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3195-09';
void expect; void api; void auth; void saveExchange;

test('TC-3195-DELETE-06 [API] 1. The delete/unassign API for D2 fails/times out.', { tag: ['@agent-run', '@generated', '@draft', '@P1', '@writes-data', '@client-mock'] }, async ({ page, request }) => {
  // STAYS DRAFT: not a direct API call: the case checks how the app reacts when an API is slow, fails or returns
  // wrong data. It needs the app's traffic mocked (Simulator + proxy) or the agent by hand; Q-18 does not unlock
  // it. Backend scope is covered by the [API] cases written on 2026-12-02.
  // 1. The delete/unassign API for D2 fails/times out.
  // Expected: D2 is still shown, the error is clear and retry is allowed; nothing is falsely deleted in the UI.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-DELETE-06', token);
  // await saveExchange(TASK, '06-delete-06-the-delete-unassign-api-for.json', req, res);
});

test('TC-3195-DELETE-11 [API] 1. Modify the request to delete the device master instead of unassigning the map', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: unsafe on shared Dev: 08_API §6.3 documents the admin-only check of DELETE /api/devices/:id as
  // bypassed; if it is still missing, the probe deletes a real device. Run only on a throw-away device from Dev.
  // 1. Modify the request to delete the device master instead of unassigning the mapping when policy only allows unassign.
  // Expected: The backend rejects it/does not delete the device master by mistake.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3195-DELETE-11', token);
  // await saveExchange(TASK, '11-delete-11-modify-the-request-to-delete.json', req, res);
});
