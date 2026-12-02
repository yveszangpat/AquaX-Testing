// GENERATED DRAFT from test-tasks/TT-3198-05-attached-photos.md - #3198 §4.5 Attached photos
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3198-05';
void expect; void api; void auth; void saveExchange;

test('TC-3198-ATTACH-11 [API] 1. Use a URL/file reference of a photo belonging to another ticket/device in the', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Use a URL/file reference of a photo belonging to another ticket/device in the request.
  // Expected: The backend rejects attachments not belonging to the current session/form.
  // Account: O1 (OWNER)
  const token = await apiLogin(request, 'O1', { fresh: true });
  // TODO: send the request the steps describe, for example:
  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };
  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });
  // expect(res.status()).toBe(403);
  notAutomated('TC-3198-ATTACH-11', token);
  // await saveExchange(TASK, '11-attach-11-use-a-url-file-reference.json', req, res);
});
