import { test, expect } from '@playwright/test';
import { PAGES, PageName, openPage, navLink, field, rows, cell, card, chooseOption, expectOnPage } from '../support/locators';

// Read-only: opens pages and forms, picks a value in a form that is never submitted. Admin session unless stated.

test('every admin page opens by route and shows its title', async ({ page }) => {
  for (const name of Object.keys(PAGES) as PageName[]) {
    if (['dashboard', 'unauthorized', 'createUser'].includes(name)) continue;
    await openPage(page, name);
  }
});

test('side menu links point at the routes', async ({ page }) => {
  await openPage(page, 'users');
  await navLink(page, 'alerts').click();
  await expectOnPage(page, 'alerts');
});

test('table cells found by column header', async ({ page }) => {
  for (const [name, header] of [['tickets', 'TRẠNG THÁI'], ['alerts', /mức độ/], ['devices', 'KẾT NỐI']] as const) {
    await openPage(page, name);
    const first = rows(page).first();
    if (!(await first.count())) {
      test.info().annotations.push({ type: 'note', description: `${name}: table empty, column check skipped` });
      continue;
    }
    await expect(await cell(first, header)).not.toBeEmpty();
  }
});

test('form fields found by field name', async ({ page }) => {
  await page.goto(PAGES.createUser.path);
  await expectOnPage(page, 'createUser');
  for (const f of ['fullName', 'email', 'phone', 'role']) await expect(field(page, f)).toBeVisible();
  await openPage(page, 'tickets');
  await page.getByRole('button', { name: 'Tạo sự cố mới' }).click();
  await expect(field(page, 'ticket-create-title')).toBeVisible();
});

test('select option by field name (form not submitted)', async ({ page }) => {
  await page.goto(PAGES.createUser.path);
  await chooseOption(page, 'role', 'Chủ hộ');
  await expect(page.getByText('Chủ hộ', { exact: true }).first()).toBeVisible();
});

test('pond card found by its title', async ({ page }) => {
  await openPage(page, 'ponds');
  const title = (await page.getByRole('heading').filter({ hasText: /^Ao / }).first().innerText()).trim();
  await expect(card(page, title).getByRole('button', { name: 'Xem chi tiết' })).toBeVisible();
});

for (const [role, landing] of [['OWNER', 'dashboard'], ['MANAGER', 'unauthorized'], ['TECHNICIAN', 'unauthorized']] as const) {
  test.describe(role, () => {
    test.use({ storageState: `.auth/${role}.json` });
    test(`${role} lands on ${landing}`, async ({ page }) => {
      await page.goto('/');
      await expectOnPage(page, landing);
    });
  });
}
