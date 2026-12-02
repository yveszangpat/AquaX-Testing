# TT-3188-02 — #3188 §4.2 Layout, header and sections

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.2 Layout, header and sections |
| Verifies | US-WM-001 · AC-03 · FR-03-001 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 6 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-3188-02/` |
| Status | pending |

## Goal

Prove that **layout, header and sections** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-LAYOUT-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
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
| 1 | TC-3188-LAYOUT-01 | Happy | P1 | 1. Open the Dashboard. | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | `screenshots/01-layout-01-open-the-dashboard.png` |
| 2 | TC-3188-LAYOUT-02 | Happy | P1 | 1. Check the account header. | Shows the farm owner's account info and profile/logout actions per design. | `screenshots/02-layout-02-check-the-account-header.png` |
| 3 | TC-3188-LAYOUT-03 | Happy | P1 | 1. Check the filter area. | The Farm, Time and Status filters are in the right positions. | `screenshots/03-layout-03-check-the-filter-area.png` |
| 4 | TC-3188-LAYOUT-04 | Happy | P1 | 1. Check the main sections. | Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present. | `screenshots/04-layout-04-check-the-main-sections.png` |
| 5 | TC-3188-LAYOUT-05 | Edge | P2 | 1. Resize to desktop/tablet or zoom the browser. | The layout does not break, cards do not overlap, and filters remain usable. | `screenshots/05-layout-05-resize-to-desktop-tablet-or.png` |
| 6 | TC-3188-LAYOUT-06 | Happy | P1 | 1. Open the Dashboard for the first time. | Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design. | `screenshots/06-layout-06-open-the-dashboard-for-the.png` |
| 7 | TC-3188-LAYOUT-07 | Edge | P2 | 1. Refresh the browser or reopen the tab. | Filters are kept or reset per policy; no out-of-scope data is shown. | `screenshots/07-layout-07-refresh-the-browser-or-reopen.png` |
| 8 | TC-3188-LAYOUT-08 | Negative | P1 | 1. The backend omits a section/config. | The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash. | `screenshots/08-layout-08-the-backend-omits-a-section.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-02/video/TT-3188-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-LAYOUT-01 | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-LAYOUT-02 | Shows the farm owner's account info and profile/logout actions per design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-LAYOUT-03 | The Farm, Time and Status filters are in the right positions. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-LAYOUT-04 | Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-LAYOUT-05 | The layout does not break, cards do not overlap, and filters remain usable. | P2 – UI, recovery or minor behaviour |
| 6 | TC-3188-LAYOUT-06 | Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-LAYOUT-07 | Filters are kept or reset per policy; no out-of-scope data is shown. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-LAYOUT-08 | The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3188-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `video/TT-3188-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
