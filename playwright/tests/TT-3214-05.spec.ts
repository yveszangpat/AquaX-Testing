// GENERATED DRAFT from test-tasks/TT-3214-05-consistency-spelling-and-wording.md - #3214 §4.5 Consistency, spelling and wording
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3214-05';
void expect; void api; void auth; void saveExchange;

test('TC-3214-CONS-03 1. Scan the whole Admin website after the release using the H1 inventory or a so', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Scan the whole Admin website after the release using the H1 inventory or a source/UI snapshot search.
  // Expected: No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3214-CONS-03');
  await page.screenshot({ path: shot(TASK, '03-cons-03-scan-the-whole-admin-website.png'), fullPage: true });
});

test('TC-3214-CONS-04 1. Scan the whole Admin website after the release using the H1 inventory.', { tag: ['@generated', '@draft', '@P0', '@read-only'] }, async ({ page, request }) => {
  // 1. Scan the whole Admin website after the release using the H1 inventory.
  // Expected: No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3214-CONS-04');
  await page.screenshot({ path: shot(TASK, '04-cons-04-scan-the-whole-admin-website.png'), fullPage: true });
});
