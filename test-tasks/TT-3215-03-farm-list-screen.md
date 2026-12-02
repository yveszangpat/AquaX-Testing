# TT-3215-03 — #3215 §4.3 Farm list screen

| | |
|---|---|
| Ticket | #3215 – Home, farm list and farm detail |
| Section | §4.3 Farm list screen |
| Verifies | US-FP-007 · AC-03 · FR-02-001, FR-03-001 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 7 · P2 4) |
| Depends on | TT-SMOKE |
| Cases | 15 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3215-03/` |
| Status | pending |

## Goal

Prove that **farm list screen** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-FARM-01 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-02 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-03 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-04 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-05 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-06 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-07 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-08 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-09 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-10 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-11 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-12 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-13 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-14 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-15 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |

Story and AC text:

- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- U1: Active pond assistant who can view the screens and is assigned P1, P2 of F1.
- F1: Farm in U1's scope, with P1 and P2 assigned.
- F3: Farm outside U1's assignment.
- P1: Pond of F1 assigned to U1.
- P2: Pond of F1 assigned to U1.
- U2: Active pond assistant assigned only some ponds of F1.
- F2: Existing farm with no pond assigned to U1.
- D1: Farm card with name, status, area, size and pond count per the data contract.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-FARM-01 | Happy | P1 | 1. U1 opens the Farm tab. | The screen shows layout, filters and farm cards per the current design. | `screenshots/01-farm-01-u1-opens-the-farm-tab.png` |
| 2 | TC-3215-FARM-02 | Happy | P0 | 1. Check the list when U1 is assigned P1/P2 of F1. | F1 appears. Farm cards do not show F3 or farms without a valid pond assignment per policy. | `screenshots/02-farm-02-check-the-list-when-u1.png` |
| 3 | TC-3215-FARM-03 | Edge | P1 | 1. Use U2, assigned to only some ponds of F1. | F1 is shown or hidden according to the confirmed policy; seeing the farm name does not imply access to all its ponds. | `screenshots/03-farm-03-use-u2-assigned-to-only.png` |
| 4 | TC-3215-FARM-04 | Negative | P0 | 1. Use U1 when F2 exists but has no pond assignment. | F2 does not appear if the policy is pond-based. If policy allows farm metadata, only permitted metadata is shown and pond access is not widened. | `screenshots/04-farm-04-use-u1-when-f2-exists.png` |
| 5 | TC-3215-FARM-05 | Happy | P1 | 1. Compare the farm card with D1. | Farm name, status, area, size and backend info display correctly. Missing fields are not filled with another farm's data. | `screenshots/05-farm-05-compare-the-farm-card-with.png` |
| 6 | TC-3215-FARM-06 | Edge | P1 | 1. Check the pond count on the farm card when U2 is assigned only some ponds. | The count follows the PO/Tech rule. The farm total is not shown if the UI does not explain it and it could mislead. | `screenshots/06-farm-06-check-the-pond-count-on.png` |
| 7 | TC-3215-FARM-07 | Happy | P1 | 1. Tap farm card F1. | Opens the farm detail of F1, not another farm via index/cache. | `screenshots/07-farm-07-tap-farm-card-f1.png` |
| 8 | TC-3215-FARM-08 | Negative | P0 | 1. Tap farm card F1 after F1's assignment was revoked but before the UI refreshed. | The app checks permission at request time and rejects if no assignment remains. F1 data is not opened with old permission. | `screenshots/08-farm-08-tap-farm-card-f1-after.png` |
| 9 | TC-3215-FARM-09 | Negative | P0 | 1. Change farmId in the deep link or navigation state to F3. | The deep link is blocked. The app shows a suitable error or returns to the farm list. | `screenshots/09-farm-09-change-farmid-in-the-deep.png` |
| 10 | TC-3215-FARM-10 | Negative | P1 | 1. Check the menu/card actions on the farm list. | No create, edit, delete farm or admin actions outside the assistant's scope. | `screenshots/10-farm-10-check-the-menu-card-actions.png` |
| 11 | TC-3215-FARM-11 | Happy | P2 | 1. Open/close the filter in both design states and apply a valid filter. | The filter expands/collapses correctly. Results remain within U1's scope. | `screenshots/11-farm-11-open-close-the-filter-in.png` |
| 12 | TC-3215-FARM-12 | Edge | P2 | 1. Apply a filter that returns 0 farms in scope. | The filter's empty state is shown, with no fallback to all farms in the system. | `screenshots/12-farm-12-apply-a-filter-that-returns.png` |
| 13 | TC-3215-FARM-13 | Happy | P2 | 1. Open the list while the API is pending. | A loading state is shown and cards without complete data cannot be tapped. | `attachments/13-farm-13-open-the-list-while-the.json` |
| 14 | TC-3215-FARM-14 | Negative | P1 | 1. Mock the farm list API returning timeout/4xx/5xx, then tap Retry. | A suitable error state. Retry reloads the correct scope without another account's data. | `attachments/14-farm-14-mock-the-farm-list-api.json` |
| 15 | TC-3215-FARM-15 | Edge | P2 | 1. Pull to refresh, go back from farm detail and return to the list after data changes. | List and counts/cards update correctly, with no duplicates, and back navigation is stable. | `screenshots/15-farm-15-pull-to-refresh-go-back.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3215-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3215-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3215-03/video/TT-3215-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3215-FARM-01 | The screen shows layout, filters and farm cards per the current design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3215-FARM-02 | F1 appears. Farm cards do not show F3 or farms without a valid pond assignment per policy. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3215-FARM-03 | F1 is shown or hidden according to the confirmed policy; seeing the farm name does not imply access to all its ponds. | P1 – main flow / key acceptance criterion |
| 4 | TC-3215-FARM-04 | F2 does not appear if the policy is pond-based. If policy allows farm metadata, only permitted metadata is shown and pond access is not widened. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3215-FARM-05 | Farm name, status, area, size and backend info display correctly. Missing fields are not filled with another farm's data. | P1 – main flow / key acceptance criterion |
| 6 | TC-3215-FARM-06 | The count follows the PO/Tech rule. The farm total is not shown if the UI does not explain it and it could mislead. | P1 – main flow / key acceptance criterion |
| 7 | TC-3215-FARM-07 | Opens the farm detail of F1, not another farm via index/cache. | P1 – main flow / key acceptance criterion |
| 8 | TC-3215-FARM-08 | The app checks permission at request time and rejects if no assignment remains. F1 data is not opened with old permission. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3215-FARM-09 | The deep link is blocked. The app shows a suitable error or returns to the farm list. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3215-FARM-10 | No create, edit, delete farm or admin actions outside the assistant's scope. | P1 – main flow / key acceptance criterion |
| 11 | TC-3215-FARM-11 | The filter expands/collapses correctly. Results remain within U1's scope. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3215-FARM-12 | The filter's empty state is shown, with no fallback to all farms in the system. | P2 – UI, recovery or minor behaviour |
| 13 | TC-3215-FARM-13 | A loading state is shown and cards without complete data cannot be tapped. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3215-FARM-14 | A suitable error state. Retry reloads the correct scope without another account's data. | P1 – main flow / key acceptance criterion |
| 15 | TC-3215-FARM-15 | List and counts/cards update correctly, with no duplicates, and back navigation is stable. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3215-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 15 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
