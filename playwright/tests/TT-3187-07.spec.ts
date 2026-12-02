// GENERATED DRAFT from test-tasks/TT-3187-07-notification-list-and-existing-actions-preserved.md - #3187 §4.7 Notification List and existing actions preserved
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3187-07';
void expect; void api; void auth; void saveExchange;

test('TC-3187-LIST-11 [API] 1. U1 changes settings (global off), then opens the notification list.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // 1. U1 changes settings (global off), then opens the notification list.
  // 2. With U1's token, call the mark-read API with U2's notificationId.
  // 3. With U1's token, call the delete API with U2's notificationId.
  // Expected: New settings do not extend actions beyond the user's own notifications.
  // Account: U1 (MANAGER)
  const token = await apiLogin(request, 'U1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3187-LIST-11', token);
  // await saveExchange(TASK, '12-list-11-with-u1-s-token-call.json', req, res);
  // await saveExchange(TASK, '13-list-11-with-u1-s-token-call.json', req, res);
});
