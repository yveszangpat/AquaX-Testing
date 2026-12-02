# TT-3196-02 — #3196 §4.2 Navigation and header

| | |
|---|---|
| Ticket | #3196 – Pond detail for on-site technicians, data scope |
| Section | §4.2 Navigation and header |
| Verifies | US-FP-007 · AC-03 · FR-02-006 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 3 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3196-02/` |
| Status | pending |

## Goal

Prove that **navigation and header** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-NAV-01 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-02 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-03 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-04 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-05 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-06 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-07 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-08 | US-FP-007 | AC-03 | FR-02-006 | Direct |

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

- P1: defined by ticket #3196 test data (Test plan Q-19)
- T1: defined by ticket #3196 test data (Test plan Q-19)
- P3: defined by ticket #3196 test data (Test plan Q-19)
- P4: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-NAV-01 | Happy | P0 | 1. T1 taps pond card P1. | The app opens P1's detail screen. | `screenshots/01-nav-01-t1-taps-pond-card-p1.png` |
| 2 | TC-3196-NAV-02 | Edge | P0 | 1. Tap pond cards P3/P4 with the same display name. | The app uses a stable identifier and opens the chosen pond, not by name. | `screenshots/02-nav-02-tap-pond-cards-p3-p4.png` |
| 3 | TC-3196-NAV-03 | Negative | P0 | 1. The pond is revoked just before tapping the card or during navigation. | The app blocks loading the detail and reports that the pond is no longer assigned. | `screenshots/03-nav-03-the-pond-is-revoked-just.png` |
| 4 | TC-3196-NAV-04 | Happy | P1 | 1. Tap the back button in the header. | Returns to the pond list per current navigation. | `screenshots/04-nav-04-tap-the-back-button-in.png` |
| 5 | TC-3196-NAV-05 | Happy | P1 | 1. Use the mobile OS back button. | Same as header back, without opening the wrong pond or exiting the app unexpectedly. | `screenshots/05-nav-05-use-the-mobile-os-back.png` |
| 6 | TC-3196-NAV-06 | Edge | P2 | 1. Search/filter the list before opening P1, then go back. | Search/filter state is kept if the navigation stack supports it and the data is still valid. | `screenshots/06-nav-06-search-filter-the-list-before.png` |
| 7 | TC-3196-NAV-07 | Edge | P2 | 1. P1's status changes while viewing the detail, then go back to the list. | The list may refresh to update status/last updated per the backend. | `screenshots/07-nav-07-p1-s-status-changes-while.png` |
| 8 | TC-3196-NAV-08 | Negative | P1 | 1. Navigation from the detail to calibration/alert/incident detail fails. | P1's detail screen stays and the error shows in the related flow; context is not lost. | `screenshots/08-nav-08-navigation-from-the-detail-to.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3196-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3196-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3196-02/video/TT-3196-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3196-NAV-01 | The app opens P1's detail screen. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3196-NAV-02 | The app uses a stable identifier and opens the chosen pond, not by name. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3196-NAV-03 | The app blocks loading the detail and reports that the pond is no longer assigned. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3196-NAV-04 | Returns to the pond list per current navigation. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-NAV-05 | Same as header back, without opening the wrong pond or exiting the app unexpectedly. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-NAV-06 | Search/filter state is kept if the navigation stack supports it and the data is still valid. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3196-NAV-07 | The list may refresh to update status/last updated per the backend. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-NAV-08 | P1's detail screen stays and the error shows in the related flow; context is not lost. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3196-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `video/TT-3196-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
