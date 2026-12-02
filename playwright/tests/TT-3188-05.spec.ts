// GENERATED DRAFT from test-tasks/TT-3188-05-filter-by-time.md - #3188 §4.5 Filter by time
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';

const TASK = 'TT-3188-05';
void expect; void api; void auth; void saveExchange;

test('TC-3188-TIME-01 1. Choose "Hôm nay" (today).', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Choose "Hôm nay" (today).
  // Expected: The range is from 00:00:00 to now in the agreed timezone.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  // await page.getByText('Hôm nay').click();
  notAutomated('TC-3188-TIME-01');
  await page.screenshot({ path: shot(TASK, '01-time-01-choose-hom-nay-today.png'), fullPage: true });
});

test('TC-3188-TIME-02 1. Choose "24 giờ qua" (last 24 hours).', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Choose "24 giờ qua" (last 24 hours).
  // Expected: The query uses a sliding window from now back 24 hours.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  // await page.getByText('24 giờ qua').click();
  notAutomated('TC-3188-TIME-02');
  await page.screenshot({ path: shot(TASK, '02-time-02-choose-24-gio-qua-last.png'), fullPage: true });
});

test('TC-3188-TIME-03 1. Choose "7 ngày qua" (last 7 days).', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Choose "7 ngày qua" (last 7 days).
  // Expected: The query uses a sliding window from now back 7 days.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  // await page.getByText('7 ngày qua').click();
  notAutomated('TC-3188-TIME-03');
  await page.screenshot({ path: shot(TASK, '03-time-03-choose-7-ngay-qua-last.png'), fullPage: true });
});

test('TC-3188-TIME-04 1. Choose "Tùy chọn" (custom).', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Choose "Tùy chọn" (custom).
  // Expected: "Từ ngày" (from) and "Đến ngày" (to) fields appear.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  // await page.getByText('Tùy chọn').click();
  notAutomated('TC-3188-TIME-04');
  await page.screenshot({ path: shot(TASK, '04-time-04-choose-tuy-chon-custom.png'), fullPage: true });
});

test('TC-3188-TIME-05 1. Leave one of the two custom dates empty.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Leave one of the two custom dates empty.
  // Expected: No query; validation shows at the missing field.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-TIME-05');
  await page.screenshot({ path: shot(TASK, '05-time-05-leave-one-of-the-two.png'), fullPage: true });
});

test('TC-3188-TIME-06 1. Choose a From date later than the To date.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Choose a From date later than the To date.
  // Expected: No query; a date-range error is shown.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-TIME-06');
  await page.screenshot({ path: shot(TASK, '06-time-06-choose-a-from-date-later.png'), fullPage: true });
});

test('TC-3188-TIME-07 1. Choose a multi-day range including the start/end days.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Choose a multi-day range including the start/end days.
  // Expected: The whole start and end days are included in the timezone.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-TIME-07');
  await page.screenshot({ path: shot(TASK, '07-time-07-choose-a-multi-day-range.png'), fullPage: true });
});

test('TC-3188-TIME-08 1. Check activity/alerts exactly at the 00:00 and 23:59:59 boundaries.', { tag: ['@generated', '@draft', '@P1', '@read-only'] }, async ({ page, request }) => {
  // 1. Check activity/alerts exactly at the 00:00 and 23:59:59 boundaries.
  // Expected: Boundary records are included/excluded per the data contract.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-TIME-08');
  await page.screenshot({ path: shot(TASK, '08-time-08-check-activity-alerts-exactly-at.png'), fullPage: true });
});

test('TC-3188-TIME-09 1. Change timezone or check DST if the system supports it.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. Change timezone or check DST if the system supports it.
  // Expected: Filters and timestamps are consistent with the system/user timezone.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-TIME-09');
  await page.screenshot({ path: shot(TASK, '09-time-09-change-timezone-or-check-dst.png'), fullPage: true });
});

test('TC-3188-TIME-10 1. Change the time filter while farm/status filters are selected.', { tag: ['@generated', '@draft', '@P1', '@writes-data'] }, async ({ page, request }) => {
  // 1. Change the time filter while farm/status filters are selected.
  // Expected: Time-dependent alerts/activity/metrics update with AND logic with the current filters.
  // Account: Admin (ADMIN)
  await webLogin(page, 'Admin');
  notAutomated('TC-3188-TIME-10');
  await page.screenshot({ path: shot(TASK, '10-time-10-change-the-time-filter-while.png'), fullPage: true });
});
