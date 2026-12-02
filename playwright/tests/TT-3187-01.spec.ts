// GENERATED DRAFT from test-tasks/TT-3187-01-access-to-notification-list-and-settings.md - #3187 §4.1 Access to Notification List and Settings
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3187-01';
void expect; void api; void auth; void saveExchange;

test('TC-3187-ACCESS-08 [API] 1. The settings API is loading.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. The settings API is loading.
  // Expected: The modal shows loading; saved settings are not overwritten by defaults while waiting.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3187-ACCESS-08', token);
  // await saveExchange(TASK, '08-access-08-the-settings-api-is-loading.json', req, res);
});

test('TC-3187-ACCESS-09 [API] 1. The settings API fails to load.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The settings API fails to load.
  // Expected: Shows an error with Retry; defaults are not silently applied/saved.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3187-ACCESS-09', token);
  // await saveExchange(TASK, '09-access-09-the-settings-api-fails-to.json', req, res);
});
