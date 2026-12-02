import * as fs from 'fs';
import { APIRequestContext, expect, test } from '@playwright/test';
import { account, api, attachment } from './aquax';

/**
 * Direct calls to the AquaX backend for the [API] cases (permission Q-18).
 * Contract: 08_API Specification + the Swagger document of Dev (/api/docs-json, read 2026-12-02): every path starts
 * with /api, items come back as { data, message }, lists as { data: [...] | { items } , meta }, errors as
 * { message } with 400 (validation, unknown body fields are rejected), 401 (no / bad token), 403 (role), 404.
 *
 * Every call a test makes through an ApiClient is kept and written, masked, to the attachment JSON the task names
 * (record() + the evidence fixture), also when the test fails.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Json = any;

export type Call = {
  as: string;
  method: string;
  path: string;
  status: number;
  /** response time in ms */
  ms: number;
  body: Json;
  text: string;
  sent?: Json;
};

type Session = { token: string; userId: string; role: string; refreshToken?: string };
const sessions = new Map<string, Session>();

type Query = Record<string, string | number | boolean | undefined>;
type Opts = { query?: Query; headers?: Record<string, string> };

export class ApiClient {
  readonly calls: Call[] = [];
  private relogin = true;

  constructor(private readonly request: APIRequestContext, readonly code: string, private session: Session | null,
    private readonly mobile = false) {}

  get userId(): string { return this.need().userId; }
  get role(): string { return this.need().role; }
  get token(): string { return this.need().token; }
  get refreshToken(): string | undefined { return this.need().refreshToken; }

  private need(): Session {
    if (!this.session) throw new Error('anonymous client has no session');
    return this.session;
  }

  /** The same account, but a 401 is returned to the test instead of logging in again (session / expiry cases). */
  withoutRelogin(): ApiClient {
    const c = new ApiClient(this.request, this.code, this.session, this.mobile);
    c.relogin = false;
    return c;
  }

  async call(method: string, path: string, data?: Json, opts: Opts = {}): Promise<Call> {
    const url = new URL(api(path));
    for (const [k, v] of Object.entries(opts.query ?? {})) if (v !== undefined) url.searchParams.set(k, String(v));
    for (let attempt = 0; ; attempt++) {
      const headers: Record<string, string> = { ...(opts.headers ?? {}) };
      if (this.session) headers.Authorization = `Bearer ${this.session.token}`;
      const t0 = Date.now();
      const res = await this.request.fetch(url.href, { method, headers, data, failOnStatusCode: false, maxRedirects: 0 });
      const ms = Date.now() - t0;
      // rate limit (100 / min / IP): wait and send again instead of failing the case
      if (res.status() === 429 && attempt < 3) {
        await sleep(Math.min(Number(res.headers()['retry-after'] ?? 20) * 1000, 60_000));
        continue;
      }
      // a cached token may have expired during a long run: log in again once
      if (res.status() === 401 && this.session && this.relogin && attempt === 0) {
        sessions.delete(sessionKey(this.code, this.mobile));
        this.session = (await login(this.request, this.code, this.mobile)).session;
        sessions.set(sessionKey(this.code, this.mobile), this.session);
        continue;
      }
      const text = await res.text();
      let body: Json = text;
      try { body = JSON.parse(text); } catch { /* not JSON */ }
      const call: Call = { as: this.code, method, path: url.pathname + url.search, status: res.status(), ms, body, text, sent: data };
      this.calls.push(call);
      return call;
    }
  }

  get(path: string, query?: Query, opts: Opts = {}): Promise<Call> { return this.call('GET', path, undefined, { ...opts, query }); }
  post(path: string, data?: Json, opts: Opts = {}): Promise<Call> { return this.call('POST', path, data ?? {}, opts); }
  put(path: string, data?: Json, opts: Opts = {}): Promise<Call> { return this.call('PUT', path, data ?? {}, opts); }
  patch(path: string, data?: Json, opts: Opts = {}): Promise<Call> { return this.call('PATCH', path, data ?? {}, opts); }
  del(path: string, data?: Json, opts: Opts = {}): Promise<Call> { return this.call('DELETE', path, data, opts); }
}

const sessionKey = (code: string, mobile: boolean) => `${account(code).role}${mobile ? ':mobile' : ''}`;

async function login(request: APIRequestContext, code: string, mobile: boolean): Promise<{ session: Session }> {
  const { email, password, role } = account(code);
  const send = () => request.post(api('/api/auth/login'), {
    data: { email, password },
    headers: mobile ? { 'x-client-type': 'mobile' } : {},
    failOnStatusCode: false,
  });
  let res = await send();
  // Dev limits logins per minute: wait as the server asks, like the other calls (ApiClient.call)
  for (let attempt = 1; res.status() === 429 && attempt <= 3; attempt++) {
    test.setTimeout(test.info().timeout + 60_000);
    await sleep(Math.min(Number(res.headers()['retry-after'] ?? 20) * 1000, 60_000));
    res = await send();
  }
  expect(res.ok(), `API login as ${code} (${role}) failed with HTTP ${res.status()}`).toBeTruthy();
  const d = dataOf(await res.json());
  const session = { token: d?.accessToken, userId: d?.user?.id, role: d?.user?.role ?? role, refreshToken: d?.refreshToken };
  if (!session.token || !session.userId) {
    throw new Error('Login response has no data.accessToken / data.user.id (AuthSessionResponseDto): check the contract.');
  }
  return { session };
}

/**
 * Logged-in API client for a data code (O1, Admin, U1, T1 …). One login per role and run (login is limited to
 * 10 / min); { fresh: true } for session cases, { mobile: true } for the mobile refresh-token flow.
 */
export async function apiAs(request: APIRequestContext, code: string, opts: { fresh?: boolean; mobile?: boolean } = {}): Promise<ApiClient> {
  const mobile = !!opts.mobile;
  const key = sessionKey(code, mobile);
  let session = opts.fresh ? undefined : sessions.get(key);
  if (!session) {
    session = (await login(request, code, mobile)).session;
    if (!opts.fresh) sessions.set(key, session);
  }
  return new ApiClient(request, code, session, mobile);
}

/** Client without a token (public endpoints, 401 checks). */
export function anonymous(request: APIRequestContext): ApiClient {
  return new ApiClient(request, 'anonymous', null);
}

/** Client that sends a given access token as is (no new login on 401): token expiry and revocation cases. */
export function withToken(request: APIRequestContext, code: string, token: string): ApiClient {
  return new ApiClient(request, code, { token, userId: '', role: '' }).withoutRelogin();
}

/** The case needs an account the env file may not have yet (Q-19): BLOCKED (skipped) with the reason. */
export function needAccount(code: string): void {
  let missing = false;
  try { account(code); } catch { missing = true; }
  test.skip(missing, `BLOCKED: no account for data code ${code} in the env file yet (test plan Q-19)`);
}

/** A value the case needs from the Dev data; BLOCKED (skipped) with the reason when Dev has none. */
export function need<T>(value: T | undefined | null | false, what: string): T {
  test.skip(!value, `BLOCKED: ${what} (ask the BA for test data, Q-19)`);
  return value as T;
}

// ---------- reading responses ----------

/** The payload of { data, message } (or the body itself). */
export function dataOf(body: Json): Json {
  return body && typeof body === 'object' && 'data' in body ? body.data : body;
}

/** The list in a response, whatever the wrapper: data[], data.items, data.farms, data.ponds, data.members … */
export function items(body: Json): Json[] {
  const d = dataOf(body);
  if (Array.isArray(d)) return d;
  if (d && typeof d === 'object') {
    for (const k of ['items', 'data', 'farms', 'ponds', 'members', 'users', 'devices', 'tickets', 'alerts', 'records', 'parameters', 'thresholds', 'list', 'results']) {
      if (Array.isArray(d[k])) return d[k];
    }
  }
  return [];
}

/** The id of a created record: data.id, data.user.id, data.member.id … */
export function idOf(body: Json): string | undefined {
  const d = dataOf(body);
  return d?.id ?? d?.user?.id ?? d?.member?.id ?? d?.ticket?.id ?? d?.record?.id ?? d?.supportUserId;
}

/** The server's message, joined when it is a list (validation errors). */
export function message(c: Call): string {
  const m = c.body?.message ?? c.body?.error ?? c.text;
  return Array.isArray(m) ? m.join('; ') : String(m ?? '');
}

/** Which of these ids (or names) appear anywhere in the response. */
export function mentions(c: Call | Json, values: Iterable<string>): string[] {
  const text = typeof c === 'object' && c && 'text' in c && 'status' in c ? (c as Call).text : JSON.stringify(c);
  return [...new Set([...values].filter((v) => v && v.length >= 3 && text.includes(v)))];
}

/** Paths of keys whose name matches, at any depth (e.g. sensitive fields). */
export function keysMatching(body: Json, re: RegExp, at = '$'): string[] {
  if (!body || typeof body !== 'object') return [];
  const out: string[] = [];
  for (const [k, v] of Object.entries(body)) {
    const p = Array.isArray(body) ? `${at}[${k}]` : `${at}.${k}`;
    if (!Array.isArray(body) && re.test(k)) out.push(p);
    out.push(...keysMatching(v, re, p));
  }
  return out;
}

// ---------- assertions (named expect* so the spec checklist counts them as assertions) ----------

const hint = (c: Call): string => {
  if (c.status === 400) return ` — 400 is a validation error, not a permission check; the probe body may be wrong. Server: ${message(c).slice(0, 200)}`;
  if (c.status === 401) return ' — 401 means the token was not accepted (session problem), not a scope decision';
  if (c.status >= 200 && c.status < 300) return ' — the backend ALLOWED it';
  return ` — ${message(c).slice(0, 200)}`;
};

/** Refused by permission or scope: 403, or 404 when the backend hides the record. Nothing else counts. */
export function expectDenied(c: Call, what: string): void {
  expect([403, 404], `${what}: ${c.method} ${c.path} answered ${c.status}, expected 403/404${hint(c)}`).toContain(c.status);
}

/** Refused (any client error the case accepts), never 2xx or 5xx. */
export function expectRejected(c: Call, what: string, accepted = [400, 403, 404, 409, 422]): void {
  expect(accepted, `${what}: ${c.method} ${c.path} answered ${c.status}, expected one of ${accepted.join('/')}${hint(c)}`).toContain(c.status);
}

/** Rejected by validation because of this field (message names it). */
export function expectValidation(c: Call, field: RegExp, what: string): void {
  expect(c.status, `${what}: ${c.method} ${c.path} answered ${c.status}, expected 400${hint(c)}`).toBe(400);
  expect(message(c), `${what}: the 400 must be about ${field}, not another field`).toMatch(field);
}

export function expectOk(c: Call, what: string): void {
  expect(c.status, `${what}: ${c.method} ${c.path} answered ${c.status}${hint(c)}`).toBeGreaterThanOrEqual(200);
  expect(c.status, `${what}: ${c.method} ${c.path} answered ${c.status}${hint(c)}`).toBeLessThan(300);
}

/** No id / name of the other context appears in the response. */
export function expectNoLeak(c: Call, foreign: Map<string, string>, what: string): void {
  const hits = mentions(c, foreign.keys()).map((id) => `${foreign.get(id)} (${id})`);
  expect(hits, `${what}: ${c.method} ${c.path} returned data of another context`).toEqual([]);
}

/** Either refused (403 / 404) or answered without any data of the other context. */
export function expectDeniedOrFiltered(c: Call, foreign: Map<string, string>, what: string): void {
  if ([403, 404].includes(c.status)) return;
  expectOk(c, what);
  expectNoLeak(c, foreign, what);
}

/**
 * Data of the own context only: none of `foreign` and at least one of `own` (so the check is not vacuous — a
 * response with nothing in it proves nothing and the case is BLOCKED instead).
 */
export function expectOwnContextOnly(c: Call, own: Map<string, string>, foreign: Map<string, string>, what: string): void {
  expectOk(c, what);
  expectNoLeak(c, foreign, what);
  const seen = mentions(c, own.keys());
  test.info().annotations.push({ type: 'checked', description: `${what}: ${seen.length} own record(s) in the response` });
  test.skip(seen.length === 0, `BLOCKED: ${what}: the response holds no record of the own context, nothing to compare (Dev data)`);
}

// ---------- evidence ----------

const pending = new Map<string, { task: string; name: string; clients: ApiClient[] }[]>();

/** Write every call of these clients to test-reports/<task>/attachments/<name> when the test ends (also on failure). */
export function record(task: string, name: string, ...clients: ApiClient[]): void {
  const id = test.info().testId;
  pending.set(id, [...(pending.get(id) ?? []), { task, name, clients }]);
}

const SECRET_KEY = /token|password|secret|authorization|otp/i;

function mask(value: Json): Json {
  if (Array.isArray(value)) return value.map(mask);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, SECRET_KEY.test(k) && v ? '***' : mask(v)]));
  }
  return value;
}

/** Called by the evidence fixture after each test. */
export function flushApiEvidence(testId: string): void {
  const accounts = Object.entries(process.env)
    .filter(([k, v]) => /^AQX_[A-Z0-9]+_EMAIL$/.test(k) && v)
    .map(([k, v]) => [v as string, `<${k.slice(4, -6)} email>`] as const);
  for (const { task, name, clients } of pending.get(testId) ?? []) {
    const calls = clients.flatMap((c) => c.calls).map((c) => ({
      as: c.as, request: { method: c.method, path: c.path, body: mask(c.sent) },
      response: { status: c.status, ms: c.ms, body: mask(typeof c.body === 'string' ? c.body.slice(0, 2000) : c.body) },
    }));
    let text = JSON.stringify({ calls }, null, 2).replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g, '***');
    for (const [email, label] of accounts) text = text.split(email).join(label);
    if (text.length > 400_000) text = text.slice(0, 400_000) + '\n… (cut)';
    fs.writeFileSync(attachment(task, name), text);
  }
  pending.delete(testId);
}

// ---------- clean-up of records a test creates ----------

/**
 * Undo list of one test (fixture `cleanup`): records a test creates, and changes a wrong backend let through, are
 * removed / restored after the test, newest first. A step that fails is reported, never hidden.
 */
export class Cleanup {
  private steps: { what: string; fn: () => Promise<unknown> }[] = [];

  add(what: string, fn: () => Promise<unknown>): void {
    this.steps.push({ what, fn });
  }

  async run(): Promise<void> {
    const failed: string[] = [];
    for (const { what, fn } of this.steps.reverse()) {
      try { await fn(); } catch (e) { failed.push(`${what}: ${(e as Error).message.split('\n')[0]}`); }
    }
    this.steps = [];
    for (const f of failed) {
      test.info().annotations.push({ type: 'cleanup failed', description: `${f} — remove it by hand (its name starts with QA-)` });
    }
  }
}

// ---------- time ----------

/** Wait on the clock (token expiry cases only; UI tests wait with expect instead). */
export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, Math.max(0, ms)));
}

/** exp of a JWT access token, in ms since epoch. */
export function tokenExpiry(token: string): number {
  const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));
  return payload.exp * 1000;
}

/** Today in Asia/Ho_Chi_Minh as yyyy-mm-dd (dates the backend validates against the farm's day). */
export function today(offsetDays = 0): string {
  const d = new Date(Date.now() + 7 * 3600_000 + offsetDays * 86400_000);
  return d.toISOString().slice(0, 10);
}
