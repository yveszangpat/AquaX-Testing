# Test Report — TT-3188-05: #3188 §4.5 Filter by time

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (10:49–10:51, machine time) · **Run:** 5
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768, vi-VN, timezone Asia/Ho_Chi_Minh (UTC for TIME-09); hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — TIME-01, 07, 09 FAIL (backend builds 'Hôm nay' and custom ranges on UTC dates, 7 h off Vietnam time: BUG-318805-01, BUG-318805-02); TIME-08 BLOCKED (no boundary data); 6 PASS (PASS 6 · FAIL 3 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as Admin | Admin is sent from /dashboard to /unauthorized (01b); the cases ran as O1, the only role that opens the owner Dashboard |
| Ranges | check the query range | read from the requests the page sent and the 'timeRange' the filters response echoes (captured in the browser, attachments/); no direct API call |
| Timezone (TIME-09) | change timezone | same O1 session opened in two browser contexts, timezone Asia/Ho_Chi_Minh and UTC (Playwright timezoneId); no per-user timezone setting found in the app |
| Login email / URL | no login email; address bar visible | account email blurred; URL badge bottom left |
| Smoke gate | TT-SMOKE passed | TT-SMOKE partial; tester switched to web only |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-TIME-01 | The range is from 00:00:00 to now in the agreed timezone. | 'Hôm nay' timeRange from 2026-12-17T00:00:00Z (07:00 VN) (screenshot 01-time-01-choose-hom-nay-today.png) | **FAIL** | [01](screenshots/01-time-01-choose-hom-nay-today.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-time-01-admin-dashboard-unauthorized.png) | BUG-318805-01 |
| 2 | TC-3188-TIME-02 | The query uses a sliding window from now back 24 hours. | '24 giờ qua': request ?timePreset=LAST_24H; timeRange 2026-12-14T03:49:10Z → 2026-12-15T03:49:10Z = now − 24 h → now | **PASS** | [02](screenshots/02-time-02-choose-24-gio-qua-last.png) [V01](screenshots/02a-V01-start.png) |  |
| 3 | TC-3188-TIME-03 | The query uses a sliding window from now back 7 days. | '7 ngày qua': ?timePreset=LAST_7D; timeRange 2026-12-08T03:49:22Z → 2026-12-15T03:49:22Z = now − 7 days → now | **PASS** | [03](screenshots/03-time-03-choose-7-ngay-qua-last.png) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3188-TIME-04 | "Từ ngày" (from) and "Đến ngày" (to) fields appear. | 'Tùy chọn' shows two date pickers 'Từ ngày' and 'Đến ngày'; no request sent yet | **PASS** | [04](screenshots/04-time-04-choose-tuy-chon-custom.png) [V01](screenshots/04a-V01-start.png) |  |
| 5 | TC-3188-TIME-05 | No query; validation shows at the missing field. | Only 'Từ ngày' 10/12/2026 set: both pickers marked red, message 'Vui lòng chọn đủ Từ ngày và Đến ngày.'; no dashboard request sent | **PASS** | [05](screenshots/05-time-05-leave-one-of-the-two.png) [V01](screenshots/05a-V01-start.png) |  |
| 6 | TC-3188-TIME-06 | No query; a date-range error is shown. | From 10/12/2026, To 05/12/2026: 'Từ ngày không được lớn hơn Đến ngày.'; no dashboard request sent | **PASS** | [06](screenshots/06-time-06-choose-a-from-date-later.png) [V01](screenshots/06a-V01-start.png) |  |
| 7 | TC-3188-TIME-07 | The whole start and end days are included in the timezone. | CUSTOM from=2026-12-09T17:00Z to=2026-12-15T16:59:59.999Z → backend timeRange 2026-12-09T00:00Z – 2026-12-15T23:59:59.999Z | **FAIL** | [07](screenshots/07-time-07-choose-a-multi-day-range.png) [V01](screenshots/07a-V01-start.png) | BUG-318805-02 |
| 8 | TC-3188-TIME-08 | Boundary records are included/excluded per the data contract. | BA 17/12 (Q11): both ends included, from <= t < end date + 1 day. Still no record at exactly 00:00 / 23:59:59 in Dev. | **BLOCKED** | `screenshots/08-time-08-check-activity-alerts-exactly-at.png` (missing) [V01](screenshots/08a-V01-start.png) |  |
| 9 | TC-3188-TIME-09 | Filters and timestamps are consistent with the system/user timezone. | Displayed times follow the browser timezone (VN: feeding '16:46 15/12/26', header '15:05 2/12/26'; UTC browser: '09:46', '08:05'), but the 'Hôm nay' query is the same (?timePreset=TODAY) and the backend cuts the day at 00:00 UTC — the filter and the shown times use different timezones | **FAIL** | [09](screenshots/09-time-09-change-timezone-or-check-dst.png) [V01](screenshots/09a-V01-start.png) [09b](screenshots/09b-time-09-timezone-vn.png) | BUG-318805-01 (repeat) |
| 10 | TC-3188-TIME-10 | Time-dependent alerts/activity/metrics update with AND logic with the current filters. | F1 + 'Ổn định' selected, time 'Hôm nay' → '7 ngày qua': requests carry farmId + status + timePreset together (…farmId=…&timePreset=LAST_7D&status=STABLE); cards stay Tổng hồ 1, Ổn định 1, others 0; activity only QA-Ao không vụ 01 | **PASS** | [10](screenshots/10-time-10-change-the-time-filter-while.png) [V01](screenshots/10a-V01-start.png) |  |

## Step results

### 1. TC-3188-TIME-01 · Happy · P1 → **FAIL**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Choose "Hôm nay" (today). | The range is from 00:00:00 to now in the agreed timezone. | 'Hôm nay' timeRange from 2026-12-17T00:00:00Z (07:00 VN) | **FAIL** | [01](screenshots/01-time-01-choose-hom-nay-today.png) |

### 2. TC-3188-TIME-02 · Happy · P1 → **PASS**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Choose "24 giờ qua" (last 24 hours). | The query uses a sliding window from now back 24 hours. | Sliding 24 h window | **PASS** | [02](screenshots/02-time-02-choose-24-gio-qua-last.png) |

### 3. TC-3188-TIME-03 · Happy · P1 → **PASS**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Choose "7 ngày qua" (last 7 days). | The query uses a sliding window from now back 7 days. | Sliding 7-day window | **PASS** | [03](screenshots/03-time-03-choose-7-ngay-qua-last.png) |

### 4. TC-3188-TIME-04 · Happy · P1 → **PASS**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Choose "Tùy chọn" (custom). | "Từ ngày" (from) and "Đến ngày" (to) fields appear. | From / To fields appear | **PASS** | [04](screenshots/04-time-04-choose-tuy-chon-custom.png) |

### 5. TC-3188-TIME-05 · Negative · P1 → **PASS**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Leave one of the two custom dates empty. | No query; validation shows at the missing field. | Validation at the missing field, no query | **PASS** (while invalid, the pond table shows '0 ao — Chưa có hồ nuôi trong phạm vi hoặc bộ lọc hiện tại' (misleading empty state)) | [05](screenshots/05-time-05-leave-one-of-the-two.png) |

### 6. TC-3188-TIME-06 · Negative · P1 → **PASS**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | Choose a From date later than the To date. | No query; a date-range error is shown. | Date-range error, no query | **PASS** | [06](screenshots/06-time-06-choose-a-from-date-later.png) |

### 7. TC-3188-TIME-07 · Happy · P1 → **FAIL**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | Choose a multi-day range including the start/end days. | The whole start and end days are included in the timezone. | CUSTOM from=2026-12-09T17:00Z to=2026-12-15T16:59:59.999Z → backend timeRange 2026-12-09T00:00Z – 2026-12-15T23:59:59.999Z | **FAIL** | [07](screenshots/07-time-07-choose-a-multi-day-range.png) |

### 8. TC-3188-TIME-08 · Edge · P1 → **BLOCKED**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | — | not recorded | [V01](screenshots/08a-V01-start.png) |
| 2 | Check activity/alerts exactly at the 00:00 and 23:59:59 boundaries. | Boundary records are included/excluded per the data contract. | — | not recorded | `screenshots/08-time-08-check-activity-alerts-exactly-at.png` (missing) |

### 9. TC-3188-TIME-09 · Edge · P1 → **FAIL**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/09a-V01-start.png) |
| 2 | Change timezone or check DST if the system supports it. | Filters and timestamps are consistent with the system/user timezone. | Timestamps change with the browser timezone; the day filter does not (attachments/09b) | **FAIL** (Vietnam has no DST; screenshot 09 = UTC browser, 09b = VN browser) | [09](screenshots/09-time-09-change-timezone-or-check-dst.png) |

### 10. TC-3188-TIME-10 · Edge · P1 → **PASS**

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/10a-V01-start.png) |
| 2 | Change the time filter while farm/status filters are selected. | Time-dependent alerts/activity/metrics update with AND logic with the current filters. | Time change applied together with farm and status (AND) | **PASS** (with this data the 7-day values equal today's) | [10](screenshots/10-time-10-change-the-time-filter-while.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: TIME-01, 07, 09 FAIL; TIME-08 BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: only O1's data; no crash or untranslated text |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-05/`. | **Not met**: 1 evidence file(s) missing |

- **Video:** [video/TT-3188-05.mp4](video/TT-3188-05.mp4) — 52.7 s, 1366×768, 15 fps — O1 Dashboard (VN timezone): Hôm nay, 24 giờ qua, 7 ngày qua, Tùy chọn with missing date, reversed dates and 10/12–15/12, then farm + status + time; URL badge; account email blurred. Admin check (01b) and the timezone comparison (09, 09b) are outside the video

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318805-01 | TC-3188-TIME-01 | Dashboard 'Hôm nay' starts at 00:00 UTC (07:00 Vietnam time) instead of local midnight | Medium | [01c json](attachments/01c-time-01-today-range.json) | not logged |
| BUG-318805-02 | TC-3188-TIME-07 | Custom date range is shifted by the backend: 10/12–15/12 is applied as 9/12 07:00 – 16/12 06:59 Vietnam time | Medium | [01b json](attachments/01b-time-requests-and-ranges.json) | not logged |
| BUG-318805-01 (repeat) | TC-3188-TIME-09 | Displayed times follow the browser timezone (VN: feeding '16:46 15/12/26', header '15:05 2/12/26'; UTC browser: '09:46', '08:05'), but the 'Hôm nay' query is the same (?timePreset=TODAY) and the backend cuts the day at 00:00 UTC — the filter and the shown times use different timezones | | [09](screenshots/09-time-09-change-timezone-or-check-dst.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Root cause seen across tasks: with the browser in UTC the feeding entered at 09:46 (Vietnam time, TT-SMOKE) shows as 09:46, so the app stores local time as if it were UTC; in Vietnam time it shows 16:46 (BUG-SMOKE-01). The day filters are cut in UTC too
- Steps name Admin, but Admin cannot open the owner Dashboard: ask BA
- BA 17/12: Q12 decision Asia/Ho_Chi_Minh → BUG-318805-01/02 stay open for BE; Q11 decision both ends included (from <= t < end+1 day); TIME-08 still needs records at 00:00 / 23:59:59
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
