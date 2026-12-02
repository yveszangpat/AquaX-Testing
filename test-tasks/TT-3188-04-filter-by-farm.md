# TT-3188-04 — #3188 §4.4 Filter by farm

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.4 Filter by farm |
| Verifies | US-WM-001 · AC-03 · FR-03-001 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 5 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-04/` |
| Status | pending |

## Goal

Prove that **filter by farm** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-FARMFILTER-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |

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

- F1: defined by ticket #3188 test data (Test plan Q-19)
- F2: defined by ticket #3188 test data (Test plan Q-19)
- O1: defined by ticket #3188 test data (Test plan Q-19)
- F3: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-FARMFILTER-01 | Happy | P1 | 1. Open the Farm dropdown. | Only F1/F2 in O1's scope appear, plus "Tất cả trang trại". | `screenshots/01-farmfilter-01-open-the-farm-dropdown.png` |
| 2 | TC-3188-FARMFILTER-02 | Negative | P0 | 1. Try to select F3 via the query or by editing the DOM/request. | Cannot be selected/the backend rejects it; the Dashboard does not expose F3. | `attachments/02-farmfilter-02-try-to-select-f3-via.json` |
| 3 | TC-3188-FARMFILTER-03 | Happy | P1 | 1. Select F1. | Metrics, farm cards, pond list, alerts, devices and activity belong only to F1. | `screenshots/03-farmfilter-03-select-f1.png` |
| 4 | TC-3188-FARMFILTER-04 | Happy | P1 | 1. Select "Tất cả trang trại" again. | The Dashboard restores F1+F2 data within O1's scope. | `screenshots/04-farmfilter-04-select-tat-ca-trang-trai.png` |
| 5 | TC-3188-FARMFILTER-05 | Edge | P0 | 1. F1 is revoked/deleted/locked while selected. | The filter clears the invalid selection, reloads options and shows a suitable message. | `screenshots/05-farmfilter-05-f1-is-revoked-deleted-locked.png` |
| 6 | TC-3188-FARMFILTER-06 | Edge | P1 | 1. Combine the F1 filter with time/status. | Results apply AND logic without exposing other farms' data. | `screenshots/06-farmfilter-06-combine-the-f1-filter-with.png` |
| 7 | TC-3188-FARMFILTER-07 | Edge | P2 | 1. Open/close a drawer while F1 is selected. | The F1 filter is kept after closing the drawer. | `screenshots/07-farmfilter-07-open-close-a-drawer-while.png` |
| 8 | TC-3188-FARMFILTER-08 | Negative | P1 | 1. The farm list API fails. | The filter shows error/retry; it does not fall back to all farms in the system. | `attachments/08-farmfilter-08-the-farm-list-api-fails.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-04/video/TT-3188-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-FARMFILTER-01 | Only F1/F2 in O1's scope appear, plus "Tất cả trang trại". | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-FARMFILTER-02 | Cannot be selected/the backend rejects it; the Dashboard does not expose F3. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3188-FARMFILTER-03 | Metrics, farm cards, pond list, alerts, devices and activity belong only to F1. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-FARMFILTER-04 | The Dashboard restores F1+F2 data within O1's scope. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-FARMFILTER-05 | The filter clears the invalid selection, reloads options and shows a suitable message. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3188-FARMFILTER-06 | Results apply AND logic without exposing other farms' data. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-FARMFILTER-07 | The F1 filter is kept after closing the drawer. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-FARMFILTER-08 | The filter shows error/retry; it does not fall back to all farms in the system. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3188-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
