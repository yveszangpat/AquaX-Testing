# TT-3188-07 — #3188 §4.7 Farm health

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.7 Farm health |
| Verifies | US-WM-001 · AC-03 · FR-03-001 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 5 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-07/` |
| Status | pending |

## Goal

Prove that **farm health** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-FARM-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |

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
- F3: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-FARM-01 | Happy | P1 | 1. Open the farm health section with F1/F2. | Each farm in scope/filter has one card. | `screenshots/01-farm-01-open-the-farm-health-section.png` |
| 2 | TC-3188-FARM-02 | Happy | P1 | 1. Check card F1. | Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status. | `screenshots/02-farm-02-check-card-f1.png` |
| 3 | TC-3188-FARM-03 | Happy | P1 | 1. A farm has critical and attention ponds. | The farm status summary follows the confirmed rule and does not contradict pond statuses. | `screenshots/03-farm-03-a-farm-has-critical-and.png` |
| 4 | TC-3188-FARM-04 | Negative | P0 | 1. Card F1 contains pond/device figures belonging to F3. | Data outside the farm is not shown/counted. | `screenshots/04-farm-04-card-f1-contains-pond-device.png` |
| 5 | TC-3188-FARM-05 | Happy | P1 | 1. Click card F1. | Opens the farm detail drawer for F1. | `screenshots/05-farm-05-click-card-f1.png` |
| 6 | TC-3188-FARM-06 | Edge | P1 | 1. F1 has no ponds matching the status/time filter. | Card/counts reflect the filter; no old figures of unclear state. | `screenshots/06-farm-06-f1-has-no-ponds-matching.png` |
| 7 | TC-3188-FARM-07 | Edge | P2 | 1. The farm card API fails for one farm. | That card shows error/retry; other farm cards are not affected. | `attachments/07-farm-07-the-farm-card-api-fails.json` |
| 8 | TC-3188-FARM-08 | Happy | P2 | 1. No farm in scope or filter. | The section shows a clear empty state, not mock cards. | `screenshots/08-farm-08-no-farm-in-scope-or.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-07/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-07.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-07/video/TT-3188-07.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-FARM-01 | Each farm in scope/filter has one card. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-FARM-02 | Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-FARM-03 | The farm status summary follows the confirmed rule and does not contradict pond statuses. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-FARM-04 | Data outside the farm is not shown/counted. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3188-FARM-05 | Opens the farm detail drawer for F1. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-FARM-06 | Card/counts reflect the filter; no old figures of unclear state. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-FARM-07 | That card shows error/retry; other farm cards are not affected. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-FARM-08 | The section shows a clear empty state, not mock cards. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3188-07/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-07.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
