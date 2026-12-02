import { Locator, Page, Response } from '@playwright/test';
import { openPage, row } from '../support/locators';

/**
 * Owner Dashboard (/dashboard, O1). Hooks seen on dev-admin-portal on 2026-12-02 (read-only snapshots as O1):
 * page title heading, table rows (data-row-key), farm cards (role=button + heading), pond-to-handle cards and device
 * items (role=button whose name starts with the pond / device name), detail drawer = dialog "Chi tiết" with a
 * two-column table (rowheader → cell). Section titles have no heading role: they are found by their visible text.
 * The Farm / Time / Status filters have no label, id or testID: no locator here (TESTID-REQUEST dashboard-filter-*).
 * Locators and actions only, no expect (playwright-automation-guide).
 */
export const DASHBOARD_SECTIONS = ['Điều phối ao nuôi', 'Hồ cần xử lý', 'Tình trạng thiết bị', 'Sức khỏe trang trại', 'Cảnh báo', 'Hoạt động gần đây'] as const;

/** Summary metric labels as the page shows them, with the field of /api/dashboard/owner/summary they display. */
export const SUMMARY_METRICS = {
  totalFarms: 'Tổng trang trại',
  totalPonds: 'Tổng hồ',
  stablePonds: 'Hồ ổn định',
  attentionPonds: 'Hồ cần chú ý',
  criticalPonds: 'Hồ nguy cấp',
  activeAlerts: 'Cảnh báo hoạt động',
  offlineDevices: 'Thiết bị offline',
} as const;
export type SummaryField = keyof typeof SUMMARY_METRICS;

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class DashboardPage {
  readonly main: Locator;
  readonly title: Locator;
  readonly logo: Locator;
  readonly drawer: Locator;
  readonly drawerClose: Locator;
  readonly refresh: Locator;
  readonly loadingIcon: Locator;
  readonly errors: Locator;

  constructor(readonly page: Page) {
    this.main = page.getByRole('main');
    this.title = page.getByRole('heading', { name: 'Tổng quan giám sát', level: 1 });
    this.logo = page.getByRole('img', { name: 'AquaX Logo' });
    this.drawer = page.getByRole('dialog', { name: 'Chi tiết' });
    this.drawerClose = this.drawer.getByRole('button', { name: 'Đóng' });
    this.refresh = page.getByRole('button', { name: /Làm mới/ });
    this.loadingIcon = page.getByRole('img', { name: 'loading' });
    this.errors = page.getByRole('alert');
  }

  /** Wait for the page's own GET /api/dashboard/owner/<section> call (exact section) and return its JSON. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data(section: string): Promise<any> {
    return this.page
      .waitForResponse((r: Response) => new RegExp(`/api/dashboard/owner/${section}(\\?|$)`).test(r.url()) && r.request().method() === 'GET')
      .then((r) => r.json());
  }

  async open(): Promise<void> {
    await openPage(this.page, 'dashboard');
  }

  /** Text of a section title (no heading role on the page). */
  section(title: string): Locator {
    return this.main.getByText(title, { exact: true }).first();
  }

  /** The summary block shows "<label> <value>", e.g. "Tổng hồ 1". */
  metricText(field: SummaryField, value: number | string): RegExp {
    return new RegExp(`${esc(SUMMARY_METRICS[field])}\\s*${esc(String(value))}(\\D|$)`);
  }

  /** Pond row of the "Điều phối ao nuôi" table. */
  pondRow(name: string): Locator {
    return row(this.page, name);
  }

  /**
   * Farm card of "Sức khỏe trang trại": a button whose name starts with the farm name (no heading inside; seen in
   * the first run on Dev, 2026-12-02).
   */
  farmCard(name: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^${esc(name)}(\\s|$)`) });
  }

  /** Card of "Hồ cần xử lý": a button whose name starts with the pond name followed by more text. */
  pondToHandle(name: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^${esc(name)}\\s+\\S`) });
  }

  /** Device item of "Tình trạng thiết bị": a button whose name starts with the device name. */
  device(name: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^${esc(name)}(\\s|$)`) });
  }

  /** A value in the open detail drawer by its row header, e.g. drawerValue('Trạng thái'). */
  drawerValue(header: string): Locator {
    return this.drawer.getByRole('row', { name: new RegExp(`^${esc(header)}\\b`) }).getByRole('cell');
  }

  /** A heading inside the open drawer (water metrics, alerts, devices are headings in lists). */
  drawerHeading(name: string | RegExp): Locator {
    return this.drawer.getByRole('heading', { name });
  }
}
