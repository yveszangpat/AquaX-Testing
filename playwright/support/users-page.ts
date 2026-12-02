import { Locator, Page } from '@playwright/test';
import { cell, openPage, row } from './locators';

/**
 * Admin users page (/users), seen on Dev 2026-12-02: a table with the columns NGƯỜI DÙNG, VAI TRÒ, PHẠM VI ĐƯỢC GÁN,
 * TRẠNG THÁI, ĐĂNG NHẬP LẦN CUỐI, THAO TÁC; the role is a badge in VAI TRÒ; the page loads GET /api/users, whose
 * items carry roles: ['OWNER' | 'MANAGER' | 'TECHNICIAN' …] (internal keys).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = any;

/** Role names per the test plan §3.2 (#3214: MANAGER and TECHNICIAN renamed, internal keys unchanged). */
export const ROLE_LABEL: Record<string, string> = {
  ADMIN: 'Quản trị hệ thống',
  OWNER: 'Chủ hộ tôm',
  MANAGER: 'Hỗ trợ viên',
  TECHNICIAN: 'Kỹ thuật tại hồ',
};
/** Old Manager / Technician terms that must not be shown after #3214 (TT-3214 MAP-10, CONS). */
export const OLD_ROLE_TERMS = /(^|[^\p{L}])(Quản lý|KTV|Kỹ thuật viên)(?=$|[^\p{L}])/iu;

export const isUsersList = (r: { url(): string; request(): { method(): string } }): boolean =>
  /\/api\/users(\?|$)/.test(r.url()) && r.request().method() === 'GET';

/** Role key of a user record (roles[0], or role). */
export const roleOf = (u: Json): string | undefined => (Array.isArray(u?.roles) ? u.roles[0] : u?.role) ?? undefined;

/**
 * Open /users with the users list the real backend sends, changed in the browser by `change` (UI-behaviour cases
 * only; nothing reaches the server). Returns the list the page received.
 */
export async function openUsersWith(page: Page, change: (users: Json[]) => Json[]): Promise<Json[]> {
  let shown: Json[] = [];
  await page.route(/\/api\/users(\?|$)/, async (r) => {
    if (r.request().method() !== 'GET') return r.continue();
    const res = await r.fetch();
    const body = await res.json();
    shown = change(structuredClone(body.data.items));
    body.data.items = shown;
    await r.fulfill({ response: res, json: body });
  });
  const loaded = page.waitForResponse(isUsersList);
  await openPage(page, 'users');
  await loaded;
  return shown;
}

/** Open /users and return the list the backend sent. */
export async function openUsers(page: Page): Promise<Json[]> {
  const loaded = page.waitForResponse(isUsersList);
  await openPage(page, 'users');
  return (await (await loaded).json()).data.items;
}

/** The VAI TRÒ (role) cell of a user's row (rows are keyed by the user id). */
export function roleCell(page: Page, userId: string): Promise<Locator> {
  return cell(row(page, userId), 'VAI TRÒ');
}
