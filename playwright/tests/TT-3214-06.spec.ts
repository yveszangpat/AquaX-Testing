// GENERATED DRAFT from test-tasks/TT-3214-06-responsive-and-localization.md - #3214 §4.6 Responsive and localization
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3214-06';
void expect; void api; void auth; void saveExchange;

test('TC-3214-RWD-01 1. Check the standard desktop viewport of the Admin website.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the standard desktop viewport of the Admin website.
  // Expected: Both labels show in full without breaking the layout or hiding actions.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3214-RWD-01');
  await page.screenshot({ path: shot(TASK, '01-rwd-01-check-the-standard-desktop-viewport.png'), fullPage: true });
});
