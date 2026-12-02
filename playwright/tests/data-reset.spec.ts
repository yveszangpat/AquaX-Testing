// Test data for the data-changing cases, made through the Admin web (manual/TEST-DATA-RESET.md D6, D13).
// Run before a round:   cd playwright && DATA_RESET=1 npx playwright test data-reset --project=chromium
// Idempotent: each step first looks for the record and only creates what is missing. Every record starts with "QA-"
// so it can be found and removed. Names are fixed and go into the env file once:
//   AQX_DATA_POND_NO_CROP="QA-Ao không vụ 01"         pond of F1 without a crop (SM-03; also P3 for U1 scope cases)
//   AQX_DATA_ASSIGNED_INCIDENT="QA-SM08 Sự cố cho KTV" open incident on P1 assigned to T1 (SM-08 completes it)
// Dev API answers 403 to scripted calls (2026-12-02), so this uses the Admin pages, the way an admin would.
import { test, expect } from '../fixtures';
import { Page } from '@playwright/test';
import { webLogin } from '../support/aquax';

export const POND_NO_CROP = 'QA-Ao không vụ 01';
export const ASSIGNED_INCIDENT = 'QA-SM08 Sự cố cho KTV';
const FARM = process.env.AQX_DATA_FARM_NAME ?? '';
const POND = process.env.AQX_DATA_POND_NAME ?? '';

/** Pick an Ant Design select option by its visible text (first option when text is omitted). */
async function choose(page: Page, field: ReturnType<Page['locator']>, text?: string) {
  await field.click();
  // some selects are searchable, some are read-only: type only when the input accepts it
  if (text && !(await field.getAttribute('readonly').catch(() => null) !== null)) await field.fill(text);
  const options = page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)').last().locator('.ant-select-item-option');
  const option = text ? options.filter({ hasText: text }).first() : options.first();
  await option.waitFor();
  const label = (await option.innerText()).trim();
  await option.click();
  // wait until the list has closed, or the next select would pick from this one while it animates out
  await expect(page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)')).toHaveCount(0);
  return label;
}

/** Assign the open ticket in `row` to the pond's technician on the "Phân công" page, without sending a notification. */
async function assignToTechnician(page: Page, row: ReturnType<Page['locator']>) {
  await row.click();
  await page.getByText('Thông tin ticket').waitFor();      // detail loaded, so the assignee line is there
  await page.waitForTimeout(1_000);
  if (!(await page.getByText('Chưa phân công').count())) return 'already assigned';
  await page.getByRole('button', { name: 'Phân công' }).click();
  await page.getByRole('heading', { name: 'Chọn Kỹ thuật tại hồ' }).waitFor();
  // T1 is the technician of P1 (pond detail: "Kỹ thuật viên"); AQX_DATA_TECHNICIAN_NAME picks one when there are several
  const name = process.env.AQX_DATA_TECHNICIAN_NAME;
  const techs = page.getByRole('button', { name: name ? new RegExp(name) : /ticket đang xử lý/ });
  const tech = (await techs.first().innerText()).split('\n').find((l) => l.trim().length > 2)?.trim() ?? '?';
  await techs.first().click();
  await page.getByPlaceholder('Nhập ghi chú cho Kỹ thuật tại hồ...').fill('QA test data for SM-08');
  await page.getByRole('checkbox', { name: 'Gửi thông báo cho người xử lý' }).uncheck();   // no real email (D9)
  await page.getByRole('button', { name: 'Phân công' }).last().click();
  await expect(page.getByText('Chưa phân công')).toHaveCount(0, { timeout: 15_000 });
  return `assigned to ${tech}`;
}

test.describe.configure({ mode: 'serial' });
test.setTimeout(120_000);

test.beforeEach(() => {
  expect(FARM, 'AQX_DATA_FARM_NAME must be set').not.toBe('');
  expect(POND, 'AQX_DATA_POND_NAME must be set').not.toBe('');
});

test('D13 pond of F1 without a crop', { tag: ['@data-reset'] }, async ({ page }) => {
  await webLogin(page, 'Admin');
  await page.goto('/ponds');
  await page.getByPlaceholder('Tìm theo tên hồ...').fill(POND_NO_CROP);
  const card = page.getByRole('button', { name: new RegExp(`^${POND_NO_CROP}\\b`) });
  await page.waitForTimeout(2_500);   // search is debounced; the page polls, so it never goes network-idle
  if (await card.count()) {
    // exists: it must still have no crop, otherwise SM-03 cannot run (close the crop first, D13)
    await expect(card.first(), `${POND_NO_CROP} has a crop: close it before SM-03`).not.toContainText('Vụ nuôi hiện tại');
    test.info().annotations.push({ type: 'data', description: `${POND_NO_CROP}: exists, no crop` });
    return;
  }
  await page.getByRole('button', { name: 'Thêm hồ mới' }).click();
  await page.locator('#name').fill(POND_NO_CROP);
  await choose(page, page.locator('#farmId'), FARM);
  await page.locator('#size').fill('500');
  await page.locator('#depth').fill('1.5');
  await page.locator('#description').fill('QA test data (TEST-DATA-RESET D13): pond with no crop for SM-03. Do not use.');
  await page.getByRole('button', { name: 'Tạo mới' }).click();
  await page.getByPlaceholder('Tìm theo tên hồ...').fill(POND_NO_CROP);
  await expect(card.first()).toBeVisible({ timeout: 15_000 });
  test.info().annotations.push({ type: 'data', description: `${POND_NO_CROP}: created in ${FARM}` });
});

test('D6 open incident on P1 assigned to T1', { tag: ['@data-reset'] }, async ({ page }) => {
  await webLogin(page, 'Admin');
  await page.goto('/tickets');
  await page.getByPlaceholder('Tìm theo ID, tiêu đề, tên người xử lý...').fill(ASSIGNED_INCIDENT);
  await page.waitForTimeout(2_500);   // search is debounced; the page polls, so it never goes network-idle
  const open = page.locator('tr[data-row-key]', { hasText: ASSIGNED_INCIDENT })
    .filter({ hasNotText: /Đã giải quyết|Đã đóng|Đã xử lý|Resolved|Closed/i });
  if (await open.count()) {
    const how = await assignToTechnician(page, open.first());
    test.info().annotations.push({ type: 'data', description: `${ASSIGNED_INCIDENT}: an open one exists, ${how}` });
    return;
  }
  await page.getByRole('button', { name: 'Tạo sự cố mới' }).click();
  await choose(page, page.locator('#ticket-create-farm'), FARM);
  await choose(page, page.locator('#ticket-create-pond'), POND);
  const category = await choose(page, page.locator('#ticket-create-category'));
  const device = await choose(page, page.locator('#ticket-create-device'));
  await page.locator('#ticket-create-title').fill(ASSIGNED_INCIDENT);
  await page.locator('#ticket-create-description').fill('QA test data (TEST-DATA-RESET D6) for SM-08: the technician accepts and completes it.');
  await page.getByRole('radio', { name: /^Thấp/ }).check();
  await page.getByRole('button', { name: 'Tạo phiếu sự cố' }).click();
  await page.waitForURL((u) => !u.pathname.endsWith('/create'), { timeout: 20_000 });
  test.info().annotations.push({ type: 'data', description: `${ASSIGNED_INCIDENT}: created (${category}, ${device})` });
  // no assignee field on the create form: assign on the detail page
  await page.goto('/tickets');
  await page.getByPlaceholder('Tìm theo ID, tiêu đề, tên người xử lý...').fill(ASSIGNED_INCIDENT);
  await page.waitForTimeout(2_500);
  const how = await assignToTechnician(page, open.first());
  test.info().annotations.push({ type: 'data', description: `${ASSIGNED_INCIDENT}: ${how}` });
});
