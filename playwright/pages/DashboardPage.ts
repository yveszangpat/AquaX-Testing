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

/**
 * Filter option labels with the value the page sends to the API (seen on Dev 2026-12-02). The three filters have no
 * label, id or testID; the element that shows the chosen option carries it as its title attribute, which is the hook.
 */
export const ALL_FARMS = 'Tất cả trang trại';
export const TIME_PRESETS = { TODAY: 'Hôm nay', LAST_24H: '24 giờ qua', LAST_7D: '7 ngày qua', CUSTOM: 'Tùy chọn' } as const;
export const STATUSES = { ALL: 'Tất cả', CRITICAL: 'Nguy cấp', ATTENTION: 'Cần chú ý', STABLE: 'Ổn định' } as const;
export type TimePreset = keyof typeof TIME_PRESETS;
export type StatusValue = keyof typeof STATUSES;

/** Empty-state text of each section (seen on Dev 2026-12-02). */
export const EMPTY_TEXT = {
  pondsToHandle: 'Không có sự cố đang mở',
  devices: 'Không có thiết bị cần chú ý',
  farmHealth: 'Không có trang trại phù hợp với bộ lọc',
  alerts: 'Không có cảnh báo trong khoảng thời gian đã chọn',
  activities: 'Không có hoạt động gần đây',
} as const;

/** Messages of the custom date range. */
export const RANGE_TEXT = {
  incomplete: 'Vui lòng chọn đủ Từ ngày và Đến ngày.',
  fromAfterTo: 'Từ ngày không được lớn hơn Đến ngày.',
} as const;

/**
 * Error state of a part that failed to load (seen on Dev 2026-12-02 with the call failed in the browser): role
 * "alert" with this text, the server's message and a "Thử lại" button, in place of the part's content.
 */
export const ERROR_TEXT = {
  section: 'Không tải được khu vực này',
  filters: 'Không tải được bộ lọc',
  detail: 'Không tải được chi tiết',
} as const;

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

  /** The element that shows a filter's chosen option (title attribute = option label). */
  filterShowing(label: string): Locator {
    return this.main.getByTitle(label, { exact: true });
  }

  /**
   * An option of the open filter dropdown. The dropdown is rendered at the end of <body>, after the page, so when the
   * chosen option has the same title as the option in the list, last() is the list entry.
   */
  option(label: string): Locator {
    return this.page.getByTitle(label, { exact: true }).last();
  }

  /** Change a filter: open the one that shows `current`, pick `next`. */
  async choose(current: string, next: string): Promise<void> {
    await this.filterShowing(current).click();
    await this.option(next).click();
  }

  readonly accountMenu = (): Locator => this.page.getByRole('button', { name: 'Mở menu tài khoản' });
  readonly search = (): Locator => this.page.getByRole('textbox', { name: 'Tìm hồ nuôi' });
  readonly fromDate = (): Locator => this.page.getByRole('textbox', { name: 'Từ ngày' });
  readonly toDate = (): Locator => this.page.getByRole('textbox', { name: 'Đến ngày' });

  /**
   * Pick a day (yyyy-mm-dd) in the date picker of a "Từ ngày" / "Đến ngày" box: opens it, moves month by month with
   * the picker's own buttons ("Tháng trước" / "Tháng sau"), clicks the day cell (its description is the date).
   */
  async pickDay(box: Locator, iso: string): Promise<void> {
    await box.click();
    // the "Từ ngày" calendar can stay in the page while "Đến ngày" is open: the newest calendar is the last one
    const day = this.page.getByRole('cell', { description: iso }).filter({ visible: true }).last();
    for (let i = 0; i < 24 && !(await day.count()); i++) {
      const shown = await this.page.getByRole('cell').filter({ visible: true }).evaluateAll(
        (cells) => cells.map((c) => c.getAttribute('title')).filter(Boolean).sort());
      const back = shown.length > 0 && iso < (shown[0] as string);
      await this.page.getByRole('button', { name: back ? /^Tháng trước/ : /^Tháng sau/ }).filter({ visible: true }).click();
    }
    await day.click();
  }

  /**
   * Item of the "Cảnh báo" section: a button named "<title> <pond> · <time> <description> <SEVERITY>" (seen on Dev
   * 2026-12-02). `shownTime` is the time as the page shows it (vnTime(a.createdAt)).
   */
  alertItem(a: { title: string; pondName?: string | null; description?: string | null }, shownTime: string): Locator {
    const pond = a.pondName ? `${esc(a.pondName)} · ` : '.*';
    const tail = a.description ? `.*${esc(a.description.slice(0, 40))}` : '';
    return this.main.getByRole('button', { name: new RegExp(`^${esc(a.title)}\\s+${pond}${esc(shownTime)}${tail}`) });
  }

  /** Empty state of a section. */
  empty(section: keyof typeof EMPTY_TEXT): Locator {
    return this.main.getByText(EMPTY_TEXT[section], { exact: true });
  }

  /** A row of the open drawer by its header. */
  drawerRow(header: string): Locator {
    return this.drawer.getByRole('row', { name: new RegExp(`^${esc(header)}(\\s|$)`) });
  }

  /** Error state of a section, the filters or the drawer detail (ERROR_TEXT). */
  error(kind: keyof typeof ERROR_TEXT): Locator {
    return this.page.getByRole('alert').filter({ hasText: ERROR_TEXT[kind] });
  }

  /** "Thử lại" (retry) inside an error state. */
  retry(error: Locator): Locator {
    return error.getByRole('button', { name: 'Thử lại' });
  }

  /** "Cập nhật <time>" under the title: when the data was last loaded. */
  readonly updated = (): Locator => this.main.getByText(/^Cập nhật \d{1,2}:\d{2} /);

  /**
   * For each error state on the page, the section it stands in: the last section title before it in the page
   * ('top' when it is above every section title, e.g. the metrics or the filters).
   */
  errorPlaces(): Promise<string[]> {
    return this.main.evaluate((root, titles) => {
      const out: string[] = [];
      let current = 'top';
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
      for (let n = walker.nextNode() as Element | null; n; n = walker.nextNode() as Element | null) {
        if (n.getAttribute('role') === 'alert') out.push(current);
        else if (!n.children.length && titles.includes((n.textContent ?? '').trim())) current = (n.textContent ?? '').trim();
      }
      return out;
    }, [...DASHBOARD_SECTIONS] as string[]);
  }

  /** A heading inside the open drawer (water metrics, alerts, devices are headings in lists). */
  drawerHeading(name: string | RegExp): Locator {
    return this.drawer.getByRole('heading', { name });
  }
}
