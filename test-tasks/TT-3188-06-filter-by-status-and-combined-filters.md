# TT-3188-06 — #3188 §4.6 Filter by status and combined filters

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.6 Filter by status and combined filters |
| Verifies | US-AL-003, US-WM-001 · AC-03, AC-04 · FR-03-001, FR-04-003 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 5 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 6 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-3188-06/` |
| Status | pending |

## Goal

Prove that **filter by status and combined filters** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-STATUSFILTER-01 | US-WM-001, US-AL-003 | AC-03, AC-04 | FR-03-001, FR-04-003 | Direct |
| TC-3188-STATUSFILTER-02 | US-WM-001, US-AL-003 | AC-03, AC-04 | FR-03-001, FR-04-003 | Direct |
| TC-3188-STATUSFILTER-03 | US-WM-001, US-AL-003 | AC-03, AC-04 | FR-03-001, FR-04-003 | Direct |
| TC-3188-STATUSFILTER-04 | US-WM-001, US-AL-003 | AC-03, AC-04 | FR-03-001, FR-04-003 | Direct |
| TC-3188-STATUSFILTER-05 | US-WM-001, US-AL-003 | AC-03, AC-04 | FR-03-001, FR-04-003 | Direct |
| TC-3188-STATUSFILTER-06 | US-WM-001, US-AL-003 | AC-03, AC-04 | FR-03-001, FR-04-003 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible |

## Test data

- F1: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-STATUSFILTER-01 | Happy | P1 | 1. Open the Status filter. | Options are "Tất cả", "Nguy cấp", "Cần chú ý", "Ổn định" (all, critical, attention, stable). | `screenshots/01-statusfilter-01-open-the-status-filter.png` |
| 2 | TC-3188-STATUSFILTER-02 | Happy | P1 | 1. Choose "Nguy cấp". | Only critical entities in the current scope/filter are shown. | `screenshots/02-statusfilter-02-choose-nguy-cap.png` |
| 3 | TC-3188-STATUSFILTER-03 | Happy | P1 | 1. Choose "Cần chú ý" or "Ổn định". | Results match each status without mixing others. | `screenshots/03-statusfilter-03-choose-can-chu-y-or.png` |
| 4 | TC-3188-STATUSFILTER-04 | Happy | P1 | 1. Choose "Tất cả". | All valid data is shown. | `screenshots/04-statusfilter-04-choose-tat-ca.png` |
| 5 | TC-3188-STATUSFILTER-05 | Happy | P1 | 1. Combine Farm=F1, Time=7 days, Status=critical. | Conditions apply with AND; only entities meeting all three are returned. | `screenshots/05-statusfilter-05-combine-farm-f1-time-7.png` |
| 6 | TC-3188-STATUSFILTER-06 | Edge | P2 | 1. A valid filter with no results. | A clear empty state, keeping the filter choices so the user can adjust them. | `screenshots/06-statusfilter-06-a-valid-filter-with-no.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-06/video/TT-3188-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-STATUSFILTER-01 | Options are "Tất cả", "Nguy cấp", "Cần chú ý", "Ổn định" (all, critical, attention, stable). | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-STATUSFILTER-02 | Only critical entities in the current scope/filter are shown. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-STATUSFILTER-03 | Results match each status without mixing others. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-STATUSFILTER-04 | All valid data is shown. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-STATUSFILTER-05 | Conditions apply with AND; only entities meeting all three are returned. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-STATUSFILTER-06 | A clear empty state, keeping the filter choices so the user can adjust them. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3188-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 6 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (6 files in total) |
| `video/TT-3188-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
