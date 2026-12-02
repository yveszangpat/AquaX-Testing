// GENERATED DRAFT from test-tasks/TT-3196-05-water-quality-indicators.md - #3196 §4.5 Water quality indicators
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3196-05';
void expect; void api; void auth; void saveExchange;

test('TC-3196-WATER-13 [API] 1. The API returns P2\'s water data in P1\'s response.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. The API returns P2's water data in P1's response.
  // Expected: The app does not render data with the wrong pond/sensor mapping.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-WATER-13', token);
  // await saveExchange(TASK, '13-water-13-the-api-returns-p2-s.json', req, res);
});

test('TC-3196-WATER-14 [API] 1. One water API fails but crop/device/alert load successfully.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. One water API fails but crop/device/alert load successfully.
  // Expected: The water section shows a suitable error/empty state; other sections display independently.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-WATER-14', token);
  // await saveExchange(TASK, '14-water-14-one-water-api-fails-but.json', req, res);
});

test('TC-3196-WATER-15 [API] 1. Retry the water API after an error.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Retry the water API after an error.
  // Expected: Water data reloads for P1, without duplicates or overwriting another section.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1');
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3196-WATER-15', token);
  // await saveExchange(TASK, '15-water-15-retry-the-water-api-after.json', req, res);
});
