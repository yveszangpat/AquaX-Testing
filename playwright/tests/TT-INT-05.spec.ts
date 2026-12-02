// GENERATED DRAFT from test-tasks/TT-INT-05-record-on-the-app-visible-on.md - Record on the app → visible on the web; read status in sync
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-INT-05';
void expect; void api; void auth; void saveExchange;

test('TC-INT-05 1. Record an environment entry in the app for P1.', { tag: ['@generated', '@draft', '@P0', '@writes-data'] }, async ({ page, request }) => {
  // STAYS DRAFT: step 1 is in the iOS app (no build yet) and writes data; run by the agent once the build arrives.
  // 1. Record an environment entry in the app for P1.
  // 2. Open P1's history on the web.
  // 3. Mark a notification as read in the app, then open the web.
  // Expected: The cross-module flow completes with consistent data at every step.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-INT-05');
  await page.screenshot({ path: shot(TASK, '01-int-05-record-an-environment-entry-in.png'), fullPage: true });
  await page.screenshot({ path: shot(TASK, '02-int-05-open-p1-s-history-on.png'), fullPage: true });
  await page.screenshot({ path: shot(TASK, '03-int-05-mark-a-notification-as-read.png'), fullPage: true });
});
