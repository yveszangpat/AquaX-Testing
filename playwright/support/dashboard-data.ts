import { Page, Response } from '@playwright/test';
import { openPage } from './locators';
import { DashboardPage, TIME_PRESETS } from '../pages/DashboardPage';

/**
 * The owner Dashboard's own API responses, read while the page loads (the page's normal traffic, nothing extra is
 * called, so Q-18 does not apply). Data scope belongs to the backend: these helpers let a test check that what the
 * backend sends O1 stays inside O1's farms, and that the page shows those values. Shapes seen on Dev 2026-12-02.
 */
export type Farm = { id: string; name: string };
export type DashboardData = {
  filters: { farms: Farm[] };
  summary: { summary: Record<'totalFarms' | 'totalPonds' | 'stablePonds' | 'attentionPonds' | 'criticalPonds' | 'activeAlerts' | 'offlineDevices', number> };
  ponds: { id: string; name: string; farmId: string; farmName: string }[];
  farmHealth: { id: string; name: string; pondCount: number; deviceOnline: number; deviceWarning: number; deviceOffline: number }[];
  devices: { online: number; warning: number; offline: number; items: { id: string; name: string; pondId: string; farmId: string }[] };
};

const SECTIONS = { filters: 'filters', summary: 'summary', ponds: 'ponds', farmHealth: 'farm-health', devices: 'devices' } as const;

/** Open /dashboard and return the data of each section as the backend sent it. */
export async function openDashboardWithData(page: Page): Promise<DashboardData> {
  const waits = Object.entries(SECTIONS).map(([key, section]) =>
    page
      .waitForResponse((r: Response) => new RegExp(`/api/dashboard/owner/${section}(\\?|$)`).test(r.url()) && r.request().method() === 'GET')
      .then(async (r) => [key, (await r.json()).data] as const));
  await openPage(page, 'dashboard');
  return Object.fromEntries(await Promise.all(waits)) as unknown as DashboardData;
}

/**
 * O1's farms: from AQX_DATA_FARM_NAME when the env file has it (independent of the backend), otherwise the farm
 * list the backend itself gives the filter. Returns the IDs and where they came from, for the report.
 */
export function ownerScope(data: DashboardData): { ids: Set<string>; source: string } {
  const expected = (process.env.AQX_DATA_FARM_NAME ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const farms = expected.length ? data.filters.farms.filter((f) => expected.includes(f.name)) : data.filters.farms;
  return { ids: new Set(farms.map((f) => f.id)), source: expected.length ? 'AQX_DATA_FARM_NAME' : 'the farm filter list (/filters)' };
}

/** Sections the owner Dashboard loads on open and after every filter change. */
export const OWNER_SECTIONS = ['filters', 'summary', 'farm-health', 'ponds', 'ponds-to-handle', 'alerts', 'devices', 'activities'] as const;
export type Section = (typeof OWNER_SECTIONS)[number];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Loaded = Record<Section, { data: any; query: Record<string, string> }>;

const sectionOf = (url: string): string | undefined => url.match(/\/api\/dashboard\/owner\/([a-z-]+)(\?|$)/)?.[1];

/**
 * Run an action (open the page, change a filter, refresh) and return what the backend sent each section for it:
 * the response data and the query the page used (farmId, timePreset, status, from, to).
 */
export async function loadSections(page: Page, action: () => Promise<unknown>, sections: readonly Section[] = OWNER_SECTIONS): Promise<Loaded> {
  const waits = sections.map((s) =>
    page
      .waitForResponse((r: Response) => sectionOf(r.url()) === s && r.request().method() === 'GET')
      .then(async (r) => [s, { data: (await r.json()).data, query: Object.fromEntries(new URL(r.url()).searchParams) }] as const));
  await action();
  return Object.fromEntries(await Promise.all(waits)) as unknown as Loaded;
}

/** Open /dashboard (already logged in) and return every section. */
export function openDashboard(page: Page): Promise<Loaded> {
  return loadSections(page, () => openPage(page, 'dashboard'));
}

/** True when the page sent no Dashboard section request during the action and the next `ms` milliseconds. */
export async function sendsNoQuery(page: Page, action: () => Promise<unknown>, ms = 3000): Promise<boolean> {
  const sent = page.waitForRequest((r) => !!sectionOf(r.url()), { timeout: ms }).then(() => true, () => false);
  await action();
  return !(await sent);
}

/** One detail drawer response (/api/dashboard/owner/<kind>/<id>) after an action. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function loadDetail(page: Page, kind: 'farms' | 'ponds' | 'devices' | 'alerts', action: () => Promise<unknown>): Promise<{ status: number; data: any; id: string }> {
  const wait = page.waitForResponse((r) => new RegExp(`/api/dashboard/owner/${kind}/[0-9a-f-]{36}(\\?|$)`).test(r.url()));
  await action();
  const r = await wait;
  let data = null;
  try { data = (await r.json()).data; } catch { /* not JSON */ }
  return { status: r.status(), data, id: r.url().match(/[0-9a-f-]{36}/)![0] };
}

/** Time as the web shows it in Vietnam time, e.g. "12:45 29/10/26" (HH:mm d/M/yy). */
export function vnTime(iso: string): string {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', year: '2-digit', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${p.hour}:${p.minute} ${p.day}/${p.month}/${p.year}`;
}

/** Day in Vietnam time as yyyy-mm-dd, offset in days from today. */
export function vnDay(offsetDays = 0, from = new Date()): string {
  return new Date(from.getTime() + offsetDays * 86_400_000 + 7 * 3_600_000).toISOString().slice(0, 10);
}

/** Start of a Vietnam day (yyyy-mm-dd) as an instant. */
export function vnMidnight(day: string): number {
  return Date.parse(`${day}T00:00:00+07:00`);
}

/**
 * Make one Dashboard call fail with HTTP 500 in the browser (nothing reaches the server): a section, or every detail
 * call of the drawers. For UI-behaviour cases only, never for data scope (CLAUDE.md). Returns a function that lets
 * the calls through again.
 */
export async function failSection(page: Page, section: Section | 'detail'): Promise<() => Promise<void>> {
  const re = section === 'detail'
    ? /\/api\/dashboard\/owner\/(farms|ponds|devices|alerts)\/[0-9a-f-]{36}(\?|$)/
    : new RegExp(`/api/dashboard/owner/${section}(\\?|$)`);
  await page.route(re, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'QA simulated error' }) }));
  return () => page.unroute(re);
}

/** Let the browser render what it received (two animation frames), instead of a fixed wait. */
export function settled(page: Page): Promise<void> {
  return page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
}

/** F1 of the task files: the farm named in AQX_DATA_FARM_NAME when the filter has it, otherwise O1's first farm. */
export function farmF1(d: Loaded): Farm {
  const wanted = (process.env.AQX_DATA_FARM_NAME ?? '').split(',')[0]?.trim();
  const farms: Farm[] = d.filters.data?.farms ?? [];
  return farms.find((f) => f.name === wanted) ?? farms[0];
}

/** Choose "Tùy chọn" and a day range (yyyy-mm-dd); returns the sections loaded for it. */
export async function chooseRange(page: Page, dash: DashboardPage, from: string, to: string, current: string = TIME_PRESETS.TODAY): Promise<Loaded> {
  await dash.choose(current, TIME_PRESETS.CUSTOM);
  await dash.pickDay(dash.fromDate(), from);
  return loadSections(page, () => dash.pickDay(dash.toDate(), to));
}
