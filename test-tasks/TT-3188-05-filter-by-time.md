# TT-3188-05 — #3188 §4.5 Filter by time

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.5 Filter by time |
| Verifies | US-WM-003 · AC-03 · FR-03-003 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 |
| Priority | P1 (cases: P0 0 · P1 10 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-3188-05/` |
| Status | pending |

## Goal

Prove that **filter by time** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-TIME-01 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-02 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-03 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-04 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-05 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-06 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-07 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-08 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-09 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-10 | US-WM-003 | AC-03 | FR-03-003 | Direct |

Story and AC text:

- **US-WM-003** — As an operator, I want historical charts by 24h, 7d, 30d and custom range, so that I can spot trends.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible |

## Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-TIME-01 | Happy | P1 | 1. Choose "Hôm nay" (today). | The range is from 00:00:00 to now in the agreed timezone. | `screenshots/01-time-01-choose-hom-nay-today.png` |
| 2 | TC-3188-TIME-02 | Happy | P1 | 1. Choose "24 giờ qua" (last 24 hours). | The query uses a sliding window from now back 24 hours. | `screenshots/02-time-02-choose-24-gio-qua-last.png` |
| 3 | TC-3188-TIME-03 | Happy | P1 | 1. Choose "7 ngày qua" (last 7 days). | The query uses a sliding window from now back 7 days. | `screenshots/03-time-03-choose-7-ngay-qua-last.png` |
| 4 | TC-3188-TIME-04 | Happy | P1 | 1. Choose "Tùy chọn" (custom). | "Từ ngày" (from) and "Đến ngày" (to) fields appear. | `screenshots/04-time-04-choose-tuy-chon-custom.png` |
| 5 | TC-3188-TIME-05 | Negative | P1 | 1. Leave one of the two custom dates empty. | No query; validation shows at the missing field. | `screenshots/05-time-05-leave-one-of-the-two.png` |
| 6 | TC-3188-TIME-06 | Negative | P1 | 1. Choose a From date later than the To date. | No query; a date-range error is shown. | `screenshots/06-time-06-choose-a-from-date-later.png` |
| 7 | TC-3188-TIME-07 | Happy | P1 | 1. Choose a multi-day range including the start/end days. | The whole start and end days are included in the timezone. | `screenshots/07-time-07-choose-a-multi-day-range.png` |
| 8 | TC-3188-TIME-08 | Edge | P1 | 1. Check activity/alerts exactly at the 00:00 and 23:59:59 boundaries. | Boundary records are included/excluded per the data contract. | `screenshots/08-time-08-check-activity-alerts-exactly-at.png` |
| 9 | TC-3188-TIME-09 | Edge | P1 | 1. Change timezone or check DST if the system supports it. | Filters and timestamps are consistent with the system/user timezone. | `screenshots/09-time-09-change-timezone-or-check-dst.png` |
| 10 | TC-3188-TIME-10 | Edge | P1 | 1. Change the time filter while farm/status filters are selected. | Time-dependent alerts/activity/metrics update with AND logic with the current filters. | `screenshots/10-time-10-change-the-time-filter-while.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-05/video/TT-3188-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
4. For each row in **Cases**, in order: log in / switch to the account the case names, perform the numbered steps, then save the evidence file named in the row at the moment the expected result is (or is not) visible.
   - Screenshots show the whole screen (web: URL bar visible).
   - API steps: save request and response (status + body, token masked) as the `.json` in `attachments/`.
   - A step that cannot run (missing data, open BA question, blocking bug) → mark the case **BLOCKED** with the reason; continue with the next case.
5. Stop the recording after the last case; the video ends on the summary of results.
6. Write `test-report.md` from the template in `test-reports/README.md`: one row per case, embedded screenshots, video link, bug table.
7. For each FAIL: log the bug in the team Bugs List and write its ID in the report row; update the case result in the RTM (test plan §17) via the report. **Never change application code or data to make a case pass.**

## Expected results

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-TIME-01 | The range is from 00:00:00 to now in the agreed timezone. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-TIME-02 | The query uses a sliding window from now back 24 hours. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-TIME-03 | The query uses a sliding window from now back 7 days. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-TIME-04 | "Từ ngày" (from) and "Đến ngày" (to) fields appear. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-TIME-05 | No query; validation shows at the missing field. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-TIME-06 | No query; a date-range error is shown. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-TIME-07 | The whole start and end days are included in the timezone. | P1 – main flow / key acceptance criterion |
| 8 | TC-3188-TIME-08 | Boundary records are included/excluded per the data contract. | P1 – main flow / key acceptance criterion |
| 9 | TC-3188-TIME-09 | Filters and timestamps are consistent with the system/user timezone. | P1 – main flow / key acceptance criterion |
| 10 | TC-3188-TIME-10 | Time-dependent alerts/activity/metrics update with AND logic with the current filters. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3188-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `video/TT-3188-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
