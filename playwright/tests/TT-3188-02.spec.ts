// GENERATED DRAFT from test-tasks/TT-3188-02-layout-header-and-sections.md - #3188 §4.2 Layout, header and sections
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3188-02';
void expect; void api; void auth; void saveExchange;

test('TC-3188-LAYOUT-01 1. Open the Dashboard.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the Dashboard.
  // Expected: The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-LAYOUT-01');
  await page.screenshot({ path: shot(TASK, '01-layout-01-open-the-dashboard.png'), fullPage: true });
});

test('TC-3188-LAYOUT-02 1. Check the account header.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the account header.
  // Expected: Shows the farm owner's account info and profile/logout actions per design.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin', { fresh: true });
  notAutomated('TC-3188-LAYOUT-02');
  await page.screenshot({ path: shot(TASK, '02-layout-02-check-the-account-header.png'), fullPage: true });
});

test('TC-3188-LAYOUT-03 1. Check the filter area.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the filter area.
  // Expected: The Farm, Time and Status filters are in the right positions.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-LAYOUT-03');
  await page.screenshot({ path: shot(TASK, '03-layout-03-check-the-filter-area.png'), fullPage: true });
});

test('TC-3188-LAYOUT-04 1. Check the main sections.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check the main sections.
  // Expected: Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-LAYOUT-04');
  await page.screenshot({ path: shot(TASK, '04-layout-04-check-the-main-sections.png'), fullPage: true });
});

test('TC-3188-LAYOUT-05 1. Resize to desktop/tablet or zoom the browser.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Resize to desktop/tablet or zoom the browser.
  // Expected: The layout does not break, cards do not overlap, and filters remain usable.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-LAYOUT-05');
  await page.screenshot({ path: shot(TASK, '05-layout-05-resize-to-desktop-tablet-or.png'), fullPage: true });
});

test('TC-3188-LAYOUT-06 1. Open the Dashboard for the first time.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Open the Dashboard for the first time.
  // Expected: Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-LAYOUT-06');
  await page.screenshot({ path: shot(TASK, '06-layout-06-open-the-dashboard-for-the.png'), fullPage: true });
});

test('TC-3188-LAYOUT-07 1. Refresh the browser or reopen the tab.', { tag: ['@generated', '@draft', '@P2', '@read-only'] }, async ({ page, request }) => {
  // 1. Refresh the browser or reopen the tab.
  // Expected: Filters are kept or reset per policy; no out-of-scope data is shown.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-LAYOUT-07');
  await page.screenshot({ path: shot(TASK, '07-layout-07-refresh-the-browser-or-reopen.png'), fullPage: true });
});

test('TC-3188-LAYOUT-08 1. The backend omits a section/config.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. The backend omits a section/config.
  // Expected: The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-LAYOUT-08');
  await page.screenshot({ path: shot(TASK, '08-layout-08-the-backend-omits-a-section.png'), fullPage: true });
});
