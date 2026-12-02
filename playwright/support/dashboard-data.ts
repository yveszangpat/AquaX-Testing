import { Page, Response } from '@playwright/test';
import { openPage } from './locators';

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
