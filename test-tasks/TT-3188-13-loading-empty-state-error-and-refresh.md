# TT-3188-13 — #3188 §4.13 Loading, empty state, error and refresh

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.13 Loading, empty state, error and refresh |
| Verifies | US-NFR-003, US-WM-001 · AC-03 · FR-03-001, NFR-01 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 4 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-13/` |
| Status | pending |

## Goal

Prove that **loading, empty state, error and refresh** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-COMMON-01 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-02 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-03 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-04 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-05 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-06 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-07 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-08 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |

Story and AC text:

- **US-NFR-003** — As a product owner, I want dashboard performance targets, so that users can work during daily operations.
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
| 1 | TC-3188-COMMON-01 | Happy | P2 | 1. Open the Dashboard while APIs are pending. | A loading state is shown; old numbers are not shown as new data when freshness is missing. | `screenshots/01-common-01-open-the-dashboard-while-apis.png` |
| 2 | TC-3188-COMMON-02 | Happy | P2 | 1. One section finishes loading before others. | Successful sections display independently; the whole Dashboard does not go blank. | `screenshots/02-common-02-one-section-finishes-loading-before.png` |
| 3 | TC-3188-COMMON-03 | Negative | P0 | 1. All APIs fail. | An overall error state with Retry; no fallback to mock/another account. | `screenshots/03-common-03-all-apis-fail.png` |
| 4 | TC-3188-COMMON-04 | Edge | P1 | 1. The water/activity/alert API fails on its own. | Only the failing section shows an error; successful metrics/sections remain usable. | `attachments/04-common-04-the-water-activity-alert-api.json` |
| 5 | TC-3188-COMMON-05 | Happy | P1 | 1. Retry of the failed section succeeds. | Data is in the correct scope/filter, without duplicates and without losing filter choices. | `screenshots/05-common-05-retry-of-the-failed-section.png` |
| 6 | TC-3188-COMMON-06 | Edge | P1 | 1. Refresh after the backend updated data. | Metrics/lists/activity/status update with the new data; valid filters are kept. | `screenshots/06-common-06-refresh-after-the-backend-updated.png` |
| 7 | TC-3188-COMMON-07 | Edge | P0 | 1. API responses arrive out of order or stale. | The Dashboard uses the latest version/timestamp; old responses do not overwrite new data. | `attachments/07-common-07-api-responses-arrive-out-of.json` |
| 8 | TC-3188-COMMON-08 | Negative | P1 | 1. A null/invalid value in one metric/card. | A suitable placeholder; other metrics are not affected and the UI does not crash. | `screenshots/08-common-08-a-null-invalid-value-in.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-13/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-13.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-13/video/TT-3188-13.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-COMMON-01 | A loading state is shown; old numbers are not shown as new data when freshness is missing. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3188-COMMON-02 | Successful sections display independently; the whole Dashboard does not go blank. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3188-COMMON-03 | An overall error state with Retry; no fallback to mock/another account. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3188-COMMON-04 | Only the failing section shows an error; successful metrics/sections remain usable. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-COMMON-05 | Data is in the correct scope/filter, without duplicates and without losing filter choices. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-COMMON-06 | Metrics/lists/activity/status update with the new data; valid filters are kept. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-COMMON-07 | The Dashboard uses the latest version/timestamp; old responses do not overwrite new data. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3188-COMMON-08 | A suitable placeholder; other metrics are not affected and the UI does not crash. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3188-13/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-13.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-13/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
