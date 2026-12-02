// GENERATED DRAFT from test-tasks/TT-3214-05-consistency-spelling-and-wording.md - #3214 §4.5 Consistency, spelling and wording
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
// CONS-03, CONS-04 calibrated 2026-12-02 with support/scan.ts (read-only page scan; not run yet).
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { readAdminPages, findOnPages } from '../support/scan';

const TASK = 'TT-3214-05';
void expect; void api; void auth; void saveExchange;

test('TC-3214-CONS-03 1. Scan the whole Admin website after the release using the H1 inventory or a so', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. Scan the whole Admin website after the release using the H1 inventory or a source/UI snapshot search.
  // Expected: No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager.
  // Account: Admin (ADMIN). Written 2026-12-02, not run yet. The role term on the web is "Hỗ trợ viên" (create-user
  // role list). "Quản lý" alone as a label (badge, cell, option) is the old Manager term; page titles such as
  // "Quản lý người dùng" are longer labels and are not counted.
  await webLogin(page, 'Admin');
  test.setTimeout(240_000); // opens about 12 admin pages one after another
  const pages = await readAdminPages(page);
  expect(findOnPages(pages, (p) => p.labels.filter((l) => l === 'Hỗ trợ viên')), 'the Manager term "Hỗ trợ viên" is shown nowhere').not.toEqual([]);
  expect(findOnPages(pages, (p) => p.labels.filter((l) => l === 'Quản lý')), 'pages that still label Manager "Quản lý"').toEqual([]);
  await page.screenshot({ path: shot(TASK, '03-cons-03-scan-the-whole-admin-website.png'), fullPage: true });
});

test('TC-3214-CONS-04 1. Scan the whole Admin website after the release using the H1 inventory.', { tag: ['@P0', '@read-only'] }, async ({ page }) => {
  // 1. Scan the whole Admin website after the release using the H1 inventory.
  // Expected: No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician.
  // Account: Admin (ADMIN). Written 2026-12-02, not run yet. The role term on the web is "Kỹ thuật tại hồ".
  await webLogin(page, 'Admin');
  test.setTimeout(240_000); // opens about 12 admin pages one after another
  const pages = await readAdminPages(page);
  expect(findOnPages(pages, (p) => p.text.match(/\bKTV\b|Kỹ thuật viên/g) ?? []), 'pages that use another Technician term').toEqual([]);
  await page.screenshot({ path: shot(TASK, '04-cons-04-scan-the-whole-admin-website.png'), fullPage: true });
});
