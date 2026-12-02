import { Page } from '@playwright/test';
import { PAGES, PageName, openPage } from './locators';

/**
 * Read-only page scans for wording and UI-quality cases (TT-3214-04 / -05). Opens every admin page by its route
 * (support/locators.ts PAGES) and reads what is on screen. Nothing is clicked except opening the role list on the
 * create-user form, which is never submitted.
 */

/** Admin pages that the Admin account can open (dashboard is the owner's page, unauthorized is an error page). */
export const ADMIN_PAGES = (Object.keys(PAGES) as PageName[]).filter((n) => !['dashboard', 'unauthorized'].includes(n));

export type PageText = {
  name: PageName;
  /** visible text of the page */
  text: string;
  /** trimmed text of every element that has its own text (badges, cells, labels, options) */
  labels: string[];
};

/** Text of one page as the user sees it. */
export async function readPage(page: Page, name: PageName): Promise<PageText> {
  await openPage(page, name);
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  if (name === 'createUser') {
    // the role options only exist in the DOM while the list is open
    await page.locator('[id="role"], [id$="_role"]').first().click();
    await page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)').last().waitFor();
  }
  return page.evaluate((n) => {
    const labels: string[] = [];
    for (const el of Array.from(document.body.querySelectorAll('*'))) {
      // only text a user can see: Ant Design keeps a 0-px accessibility list of raw option values (MANAGER …)
      const box = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      if (box.width === 0 || box.height === 0 || style.visibility === 'hidden' || style.display === 'none') continue;
      const own = Array.from(el.childNodes).filter((c) => c.nodeType === Node.TEXT_NODE).map((c) => c.textContent ?? '').join('').trim();
      if (own) labels.push(own);
    }
    return { name: n, text: document.body.innerText, labels };
  }, name) as Promise<PageText>;
}

/** Read every admin page. */
export async function readAdminPages(page: Page): Promise<PageText[]> {
  const out: PageText[] = [];
  for (const name of ADMIN_PAGES) out.push(await readPage(page, name));
  return out;
}

/** Each page where one of the patterns appears, with what matched: "users: KTV, Kỹ thuật viên". */
export function findOnPages(pages: PageText[], test: (p: PageText) => string[]): string[] {
  return pages.map((p) => [p.name, test(p)] as const).filter(([, hits]) => hits.length).map(([n, hits]) => `${n}: ${[...new Set(hits)].join(', ')}`);
}
