import { Locator, Page, expect } from '@playwright/test';

/**
 * Locators for the AquaX admin web that need no testIDs and no change to the app code.
 * Found on dev-admin-portal (2026-12-02, playwright/WEB-SELECTORS.md). They use what the app already has:
 *
 *   1. form fields: Ant Design gives every field the id of its form field name (#name, #email, #farmId,
 *      #ticket-create-title); it does not change with the UI language
 *   2. pages: every page has its own route (/farms, /ponds …) and one page title (h-level heading)
 *   3. tables: each row has data-row-key = the record ID; cells are found by their column header
 *   4. buttons: accessible names, e.g. "Chỉnh sửa <user>" (role + name)
 *
 * Ant Design class names (.ant-select-…) appear only in this file, where the component library gives
 * no role. Specs and Page Objects call these helpers and never use CSS classes themselves.
 */

/** Page route → page title, as the web shows them (Vietnamese UI). */
export const PAGES = {
  dashboard: { path: '/dashboard', title: 'Tổng quan giám sát' },
  users: { path: '/users', title: 'Quản lý người dùng' },
  farms: { path: '/farms', title: 'Quản lý nông trại' },
  ponds: { path: '/ponds', title: 'Quản lý hồ nuôi' },
  devices: { path: '/iot-devices', title: 'Quản lý thiết bị IoT' },
  reports: { path: '/reports', title: 'Báo cáo năng suất nuôi trồng' },
  tickets: { path: '/tickets', title: 'Quản lý sự cố' },
  knowledge: { path: '/knowledge', title: 'Tài liệu chăn nuôi' },
  activity: { path: '/activity-logs', title: 'Nhật ký hoạt động' },
  alerts: { path: '/alerts', title: 'Quản lý cảnh báo' },
  notifications: { path: '/notifications', title: 'Trung tâm thông báo' },
  settings: { path: '/settings', title: 'Cài đặt' },
  createUser: { path: '/users/create', title: 'Tạo người dùng mới' },
  unauthorized: { path: '/unauthorized', title: 'Tài khoản này chưa được cấp quyền vào dashboard' },
} as const;
export type PageName = keyof typeof PAGES;

/** Open a page by its route and wait for its title. */
export async function openPage(page: Page, name: PageName): Promise<void> {
  await page.goto(PAGES[name].path);
  await expectOnPage(page, name);
}

/** The browser is on this page: route and title both match. */
export async function expectOnPage(page: Page, name: PageName): Promise<void> {
  const p = PAGES[name];
  await expect(page).toHaveURL(new RegExp(`${p.path.replace(/[/-]/g, '\\$&')}(?:[/?#]|$)`));
  await expect(page.getByRole('heading', { name: p.title })).toBeVisible();
}

/** Side-menu link to a page (the link's href is the route, so it does not depend on the label). */
export function navLink(page: Page, name: PageName): Locator {
  return page.locator(`a[href="${PAGES[name].path}"]`).first();
}

/**
 * A form field by its form field name, e.g. field(dialog, 'email'), field(page, 'ticket-create-title').
 * Matches id="email" and the prefixed form id="<form>_email".
 */
export function field(scope: Page | Locator, name: string): Locator {
  return scope.locator(`[id="${name}"], [id$="_${name}"]`).first();
}

/** Pick an option of an Ant Design select field, e.g. chooseOption(page, 'role', 'Chủ hộ tôm'). */
export async function chooseOption(page: Page, name: string, option: string | RegExp): Promise<void> {
  await field(page, name).click();
  const list = page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)').last();
  await list.locator('.ant-select-item-option').filter({ hasText: option }).first().click();
}

/**
 * An Ant Design select of a list filter that has no label or id, found by the text it shows (its placeholder or
 * chosen value), e.g. selectShowing(page, 'Tất cả vai trò') on /users. Click it to open the option list.
 */
export function selectShowing(scope: Page | Locator, text: string): Locator {
  return scope.locator('.ant-select').filter({ has: scope.getByText(text, { exact: true }) });
}

/**
 * The open modal or drawer. Create forms for users and farms are full pages (/users/create, /farms/create), not
 * dialogs: use field(page, …) there.
 */
export function dialog(page: Page): Locator {
  return page.getByRole('dialog').last();
}

/** A table row by record ID (data-row-key) or by text in the row. */
export function row(scope: Page | Locator, keyOrText: string | RegExp): Locator {
  if (typeof keyOrText === 'string' && /^[0-9a-f-]{36}$/i.test(keyOrText)) {
    return scope.locator(`[data-row-key="${keyOrText}"]`);
  }
  return scope.locator('[data-row-key]').filter({ hasText: keyOrText }).first();
}

/** All data rows of the table (header and placeholder rows excluded). */
export function rows(scope: Page | Locator): Locator {
  return scope.locator('[data-row-key]');
}

/**
 * A cell of a row by its column header, e.g. cell(row(page, 'Ao 1'), 'TRẠNG THÁI').
 * The header is matched without case; grouped headers (colspan) are counted.
 */
export async function cell(r: Locator, header: string | RegExp): Promise<Locator> {
  const table = r.locator('xpath=ancestor::table[1]');
  const wanted = typeof header === 'string' ? header.toLowerCase() : header.source;
  const isRe = typeof header !== 'string';
  const index = await table.evaluate((t, [w, re]) => {
    const head = t.querySelector('thead tr') ?? t.ownerDocument.querySelector('.ant-table-thead tr');
    if (!head) return -1;
    let col = 0;
    for (const th of Array.from(head.children) as HTMLTableCellElement[]) {
      const text = (th.innerText || '').trim();
      const hit = re ? new RegExp(w as string, 'i').test(text) : text.toLowerCase() === w;
      if (hit) return col;
      col += th.colSpan || 1;
    }
    return -1;
  }, [wanted, isRe] as const);
  if (index < 0) throw new Error(`No column "${header}" in this table`);
  return r.locator('td').nth(index);
}

/** A clickable card (farm, pond …) by its title: the card is a role="button" block holding the title heading. */
export function card(page: Page, title: string | RegExp): Locator {
  return page.getByRole('button').filter({ has: page.getByRole('heading', { name: title }) }).first();
}
