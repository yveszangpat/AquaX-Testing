# TT-3215-02 — #3215 §4.2 Home screen

| | |
|---|---|
| Ticket | #3215 – Home, farm list and farm detail |
| Section | §4.2 Home screen |
| Verifies | US-WM-001 · AC-03 · FR-03-001 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 6 · P1 4 · P2 5) |
| Depends on | TT-SMOKE |
| Cases | 15 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3215-02/` |
| Status | pending |

## Goal

Prove that **home screen** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-HOME-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-09 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-10 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-11 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-12 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-13 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-14 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-15 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- U1: Active pond assistant who can view the screens and is assigned P1, P2 of F1.
- F1: Farm in U1's scope, with P1 and P2 assigned.
- H1: Home with overview data, metrics, statuses and alerts of P1/P2.
- P1: Pond of F1 assigned to U1.
- P2: Pond of F1 assigned to U1.
- P3: Pond of F1 or another farm not assigned to U1.
- U3: Active pond assistant with no farm/pond assignment.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-HOME-01 | Happy | P1 | 1. Log in as U1 and open the Home tab. | Header, navigation and permitted sections display per the design inherited from the farm owner. | `screenshots/01-home-01-log-in-as-u1-and.png` |
| 2 | TC-3215-HOME-02 | Happy | P0 | 1. Compare metrics, statuses, alerts and the farm/pond summary with dataset H1. | All data shown belongs only to F1/P1/P2 in U1's assignment. | `screenshots/02-home-02-compare-metrics-statuses-alerts-and.png` |
| 3 | TC-3215-HOME-03 | Negative | P0 | 1. Check the whole Home screen, the accessibility tree, tab order and old entry points. | The **Thao tác nhanh** (quick actions) section does not appear. No odd gaps, placeholders, focus targets or hidden shortcuts. | `screenshots/03-home-03-check-the-whole-home-screen.png` |
| 4 | TC-3215-HOME-04 | Negative/API+UI | P0 | 1. Mock a config/API that returns the quick-actions section or farm-owner admin actions. | The UI applies the role-specific rule and does not render that section/action for the assistant. | `attachments/04-home-04-mock-a-config-api-that.json` |
| 5 | TC-3215-HOME-05 | Edge | P1 | 1. Use a dataset with F1 metrics for P1/P2 plus out-of-scope P3 data. | Metrics are recalculated on P1/P2 or removed if they cannot be calculated correctly. Whole-farm totals are not used in a misleading way. | `screenshots/05-home-05-use-a-dataset-with-f1.png` |
| 6 | TC-3215-HOME-06 | Happy | P1 | 1. Check the farm and pond cards/summary on Home. | Names, statuses, counts and alerts reflect only the permitted dataset. P3 is not mixed in. | `screenshots/06-home-06-check-the-farm-and-pond.png` |
| 7 | TC-3215-HOME-07 | Happy | P2 | 1. Tap the items/navigation still permitted from Home. | Navigation/header work per the current design. No quick-action shortcuts. | `screenshots/07-home-07-tap-the-items-navigation-still.png` |
| 8 | TC-3215-HOME-08 | Happy | P2 | 1. Pull to refresh when assignments and data are unchanged. | Data reloads successfully, without duplicates or jumping to another farm/pond. | `screenshots/08-home-08-pull-to-refresh-when-assignments.png` |
| 9 | TC-3215-HOME-09 | Edge | P0 | 1. After opening Home, revoke P1's assignment, then pull to refresh. | P1 is removed from the summary/list/metrics. Data matches the latest scope. | `screenshots/09-home-09-after-opening-home-revoke-p1.png` |
| 10 | TC-3215-HOME-10 | Edge | P0 | 1. On Home, deactivate the user, then resume the app from background. | The app rechecks the session, shows no new data after receiving the deactivated status, and handles the session appropriately. | `screenshots/10-home-10-on-home-deactivate-the-user.png` |
| 11 | TC-3215-HOME-11 | Happy | P2 | 1. Log in as U3 (no farm/pond assignment) and open Home. | A clear empty state is shown. No system-wide data or other users' data. | `screenshots/11-home-11-log-in-as-u3-no.png` |
| 12 | TC-3215-HOME-12 | Negative | P1 | 1. Mock the metrics/alerts API failing, then tap Retry. | An error state or placeholder per design; Retry calls the API again and does not substitute stale data without a clear timestamp. | `attachments/12-home-12-mock-the-metrics-alerts-api.json` |
| 13 | TC-3215-HOME-13 | Edge | P2 | 1. Mock the metrics API succeeding but with an old/stale timestamp. | The UI shows the stale timestamp/state per policy, or hides the metric if freshness cannot be determined. Old data is not presented as current. | `attachments/13-home-13-mock-the-metrics-api-succeeding.json` |
| 14 | TC-3215-HOME-14 | Negative | P0 | 1. Mock Home returning P3 cards/metrics/alerts in a valid response. | The client does not render out-of-scope objects. Counts, filters, search and navigation do not expose P3 either. | `screenshots/14-home-14-mock-home-returning-p3-cards.png` |
| 15 | TC-3215-HOME-15 | Edge | P2 | 1. Switch tabs rapidly or reopen Home while an old request is still running. | The old response does not overwrite the new context. Loading and data are tied to the current request. | `attachments/15-home-15-switch-tabs-rapidly-or-reopen.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3215-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3215-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3215-02/video/TT-3215-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3215-HOME-01 | Header, navigation and permitted sections display per the design inherited from the farm owner. | P1 – main flow / key acceptance criterion |
| 2 | TC-3215-HOME-02 | All data shown belongs only to F1/P1/P2 in U1's assignment. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3215-HOME-03 | The **Thao tác nhanh** (quick actions) section does not appear. No odd gaps, placeholders, focus targets or hidden shortcuts. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3215-HOME-04 | The UI applies the role-specific rule and does not render that section/action for the assistant. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3215-HOME-05 | Metrics are recalculated on P1/P2 or removed if they cannot be calculated correctly. Whole-farm totals are not used in a misleading way. | P1 – main flow / key acceptance criterion |
| 6 | TC-3215-HOME-06 | Names, statuses, counts and alerts reflect only the permitted dataset. P3 is not mixed in. | P1 – main flow / key acceptance criterion |
| 7 | TC-3215-HOME-07 | Navigation/header work per the current design. No quick-action shortcuts. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3215-HOME-08 | Data reloads successfully, without duplicates or jumping to another farm/pond. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3215-HOME-09 | P1 is removed from the summary/list/metrics. Data matches the latest scope. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3215-HOME-10 | The app rechecks the session, shows no new data after receiving the deactivated status, and handles the session appropriately. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3215-HOME-11 | A clear empty state is shown. No system-wide data or other users' data. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3215-HOME-12 | An error state or placeholder per design; Retry calls the API again and does not substitute stale data without a clear timestamp. | P1 – main flow / key acceptance criterion |
| 13 | TC-3215-HOME-13 | The UI shows the stale timestamp/state per policy, or hides the metric if freshness cannot be determined. Old data is not presented as current. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3215-HOME-14 | The client does not render out-of-scope objects. Counts, filters, search and navigation do not expose P3 either. | P0 – blocks access or exposes out-of-scope data |
| 15 | TC-3215-HOME-15 | The old response does not overwrite the new context. Loading and data are tied to the current request. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3215-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 15 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
