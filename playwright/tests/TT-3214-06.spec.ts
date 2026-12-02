// From test-tasks/TT-3214-06-responsive-and-localization.md - #3214 §4.6 Responsive and localization
// RWD-01 calibrated 2026-12-02 on Dev as Admin (/users). The other cases of this task are app / tablet cases.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated, snap } from '../support/aquax';
import { openPage } from '../support/locators';

const TASK = 'TT-3214-06';
void expect; void api; void auth; void saveExchange; void apiLogin; void shot; void notAutomated;

test('TC-3214-RWD-01 1. Check the standard desktop viewport of the Admin website.', { tag: ['@P1', '@read-only'] }, async ({ page }) => {
  // 1. Check the standard desktop viewport of the Admin website.
  // Expected: Both labels show in full without breaking the layout or hiding actions.
  // Account: Admin (ADMIN). The two labels are the role badges "Hỗ trợ viên" and "Kỹ thuật tại hồ" in the "VAI TRÒ"
  // column of /users (seen 2026-12-02); standard desktop = 1366×768 and 1920×1080 (task environment).
  await webLogin(page, 'Admin');
  for (const [width, height] of [[1366, 768], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await openPage(page, 'users');
    const table = page.getByRole('table');
    for (const label of ['Hỗ trợ viên', 'Kỹ thuật tại hồ']) {
      const badge = table.getByText(label, { exact: true });
      await expect(badge.first(), `${width}px: no user with the role "${label}" on Dev`).toBeVisible();
      const cut = await badge.evaluateAll((els) => els.filter((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1).length);
      expect(cut, `${width}px: "${label}" is cut off`).toBe(0);
    }
    const wider = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(wider, `${width}px: the page is wider than the window`).toBeLessThanOrEqual(1);
    // every row action (edit, deactivate) must be inside the window without scrolling the table sideways
    const outside = await table.getByRole('button').evaluateAll((bs) => bs.filter((b) => {
      const r = b.getBoundingClientRect();
      return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1);
    }).length);
    await snap(page, TASK, width === 1366 ? '01-rwd-01-check-the-standard-desktop-viewport.png' : `01-rwd-01-check-the-standard-desktop-viewport-${width}.png`);
    expect(outside, `${width}px: row actions are outside the window (hidden until the table is scrolled sideways)`).toBe(0);
  }
});
