// GENERATED DRAFT from test-tasks/TT-3197-01-permission-and-scope-of-actions.md - #3197 §4.1 Permission and scope of actions
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3197-01';
void expect; void api; void auth; void saveExchange;

test('TC-3197-ACCESS-04 [API] 1. T2/U1 call the command or calibration API directly.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. T2/U1 call the command or calibration API directly.
  // Expected: The backend enforces permission and rejects the request; no successful command/calibration log is created.
  // Account: T2 (T2)
  const token = await apiLogin(request, 'T2');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-ACCESS-04', token);
  // await saveExchange(TASK, '04-access-04-t2-u1-call-the-command.json', req, res);
});

test('TC-3197-ACCESS-05 [API] 1. T1 uses a deep link/request to act on a device/sensor in P2.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. T1 uses a deep link/request to act on a device/sensor in P2.
  // Expected: Client/backend block it; no command/calibration is sent outside the assignment.
  // Account: T1 (TECHNICIAN)
  const token = await apiLogin(request, 'T1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3197-ACCESS-05', token);
  // await saveExchange(TASK, '05-access-05-t1-uses-a-deep-link.json', req, res);
});
