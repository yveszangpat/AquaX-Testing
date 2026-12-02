import * as fs from 'fs';
import * as path from 'path';
import { APIRequestContext, APIResponse, Browser, BrowserContext, Page, expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ROOT } from './env';

/** Data code in the task files -> env key prefix (test plan §11). Other codes (O2, T2...) use their own name. */
const ROLE_OF: Record<string, string> = { O1: 'OWNER', U1: 'MANAGER', S1: 'MANAGER', T1: 'TECHNICIAN', Admin: 'ADMIN' };

export function roleOf(code: string): string {
  return ROLE_OF[code] ?? code.toUpperCase();
}

/**
 * Saved login session of a role, written by tests/auth.setup.ts. It holds live session cookies/tokens, so the
 * folder is git-ignored and must never be shared or attached to a report.
 */
export function authFile(role: string): string {
  return path.join(__dirname, '..', '.auth', `${role}.json`);
}

export function account(code: string): { email: string; password: string; role: string } {
  const role = roleOf(code);
  const email = process.env[`AQX_${role}_EMAIL`];
  const password = process.env[`AQX_${role}_PASSWORD`];
  if (!email || !password) {
    throw new Error(`No account for data code ${code}: add AQX_${role}_EMAIL / AQX_${role}_PASSWORD to the env file.`);
  }
  return { email, password, role };
}

type StorageState = {
  cookies: Parameters<import('@playwright/test').BrowserContext['addCookies']>[0];
  origins?: { origin: string; localStorage: { name: string; value: string }[] }[];
};

/**
 * Be logged in on the admin web portal as the account of a data code (O1, Admin, T2...).
 *
 * Fast path: reuse the session tests/auth.setup.ts saved for that role (login once, then every test starts
 * logged in). Falls back to logging in through the login screen when there is no saved session, it has expired,
 * or the test asks for { fresh: true } (login and session test cases must use fresh).
 */
/** Which account each browser context was logged in as (an init script cannot be removed once added). */
const loggedInAs = new WeakMap<BrowserContext, string>();

export async function webLogin(page: Page, code: string, opts: { fresh?: boolean } = {}): Promise<void> {
  const { email, password, role } = account(code);
  const context = page.context();
  const before = loggedInAs.get(context);
  if (before && before !== role) {
    // the first account's session is re-injected on every page load of this context and would overwrite the second
    throw new Error(`webLogin(${code}): this page is already logged in as ${before}. Use a second page: const p2 = await pageAs(browser, '${code}')`);
  }
  loggedInAs.set(context, role);
  await context.clearCookies();

  const file = authFile(role);
  if (!opts.fresh && !process.env.FRESH_LOGIN && fs.existsSync(file)) {
    const state = JSON.parse(fs.readFileSync(file, 'utf8')) as StorageState;
    await context.addCookies(state.cookies);
    for (const o of state.origins ?? []) {
      await context.addInitScript(({ origin, items }) => {
        if (window.location.origin !== origin) return;
        for (const { name, value } of items) window.localStorage.setItem(name, value);
      }, { origin: o.origin, items: o.localStorage });
    }
    await page.goto('/');
    const stillValid = await expect(page).not.toHaveURL(/\/login/i, { timeout: 5_000 }).then(() => true, () => false);
    if (stillValid) return;
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page, `login as ${code} (${role}) did not leave the login page`)
    .not.toHaveURL(/\/login/i, { timeout: 15_000 });
}

/**
 * A new page in its own browser context, logged in as another account (second user in one test: AUTH-06, INT cases).
 * Uses the saved session playwright/.auth/<ROLE>.json from the setup project; close it with p.context().close().
 */
export async function pageAs(browser: Browser, code: string): Promise<Page> {
  const { role } = account(code);
  const file = authFile(role);
  // a context made by hand does not inherit playwright.config.ts "use": repeat what the tests rely on
  const options = { baseURL: process.env.AQX_WEB_URL, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', viewport: { width: 1366, height: 768 } };
  const context = await browser.newContext(fs.existsSync(file) ? { ...options, storageState: file } : options);
  const page = await context.newPage();
  await webLogin(page, code);
  return page;
}

/**
 * Unique name for data a test creates, e.g. uniqueName('QA-POND') -> "QA-POND-261201-1432-a7".
 * Every run makes new records, so a re-run never collides with data left by an earlier one; the QA- prefix lets
 * a tester find and delete test data afterwards (คู่มือ ส่วนที่ 2, ข้อ 7).
 */
export function uniqueName(prefix = 'QA'): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  const stamp = `${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
  return `${prefix}-${stamp}-${Math.random().toString(36).slice(2, 4)}`;
}

/** API base, e.g. https://dev-api.aquax.vn (paths in the API spec start with /api). */
export function api(p: string): string {
  const base = process.env.AQX_API_BASE;
  if (!base) throw new Error('AQX_API_BASE is empty in the env file.');
  return base.replace(/\/$/, '') + p;
}

export function auth(token: string): Record<string, string> {
  return { Authorization: `Bearer ${token}` };
}

const tokens = new Map<string, string>();

/**
 * POST /api/auth/login (08_API Specification §3.2) and return the access token.
 * The token is reused for the rest of the run (one login per role, not one per test). Pass { fresh: true } for
 * login, logout and token-expiry cases.
 */
export async function apiLogin(request: APIRequestContext, code: string, opts: { fresh?: boolean } = {}): Promise<string> {
  const { email, password, role } = account(code);
  if (!opts.fresh && tokens.has(role)) return tokens.get(role)!;
  const res = await request.post(api('/api/auth/login'), { data: { email, password } });
  expect(res.ok(), `login as ${code} failed with HTTP ${res.status()}`).toBeTruthy();
  const body = await res.json();
  const token = body.accessToken ?? body.data?.accessToken ?? body.token;
  if (!token) throw new Error('Login response has no accessToken; check the response shape and update apiLogin().');
  if (!opts.fresh) tokens.set(role, token);
  return token;
}

function evidenceDir(task: string, kind: 'screenshots' | 'attachments'): string {
  const dir = path.join(ROOT, 'test-reports', task, kind);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/** Full path for a screenshot named exactly as in the task file. */
export function shot(task: string, name: string): string {
  return noteEvidence(path.join(evidenceDir(task, 'screenshots'), name));
}

/**
 * Evidence files written during the current test. fixtures/index.ts attaches them to the test after it ends, so
 * they show in the HTML report too (the file stays where the task asks for it).
 */
export const evidenceOfTest = new Map<string, string[]>();

function noteEvidence(file: string): string {
  try {
    const id = test.info().testId;
    evidenceOfTest.set(id, [...(evidenceOfTest.get(id) ?? []), file]);
  } catch {
    // called outside a test (scripts): nothing to attach
  }
  return file;
}

/**
 * Screenshot with every e-mail address on the screen masked (the account menu shows the login e-mail; reports must
 * not). Use instead of page.screenshot({ path: shot(...) }) on logged-in pages.
 */
export async function snap(page: Page, task: string, name: string, opts: { fullPage?: boolean } = {}): Promise<void> {
  await page.screenshot({ path: shot(task, name), fullPage: opts.fullPage ?? true, mask: [page.getByText(/[\w.+-]+@[\w-]+\.[\w.]+/)] });
}

/** Full path for an attachment (API request/response JSON) named exactly as in the task file. */
export function attachment(task: string, name: string): string {
  return noteEvidence(path.join(evidenceDir(task, 'attachments'), name));
}

type Req = { method: string; url: string; headers?: Record<string, string>; body?: unknown };

/** Save request + response as the attachment JSON the task names, with the token masked. */
export async function saveExchange(task: string, name: string, req: Req, res: APIResponse): Promise<void> {
  let body: unknown;
  try { body = await res.json(); } catch { body = await res.text(); }
  const headers = { ...(req.headers ?? {}) };
  if (headers.Authorization) headers.Authorization = 'Bearer ***';
  const data = { request: { ...req, headers }, response: { status: res.status(), body } };
  const text = JSON.stringify(data, null, 2).replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g, '***');
  fs.writeFileSync(noteEvidence(path.join(evidenceDir(task, 'attachments'), name)), text);
}

/** Marks a generated draft: fails on purpose so an unwritten test can never pass. */
export function notAutomated(caseId: string, ..._unused: unknown[]): void {
  throw new Error(`NOT AUTOMATED YET: ${caseId} - write the steps in this test, then remove notAutomated() and @draft`);
}
