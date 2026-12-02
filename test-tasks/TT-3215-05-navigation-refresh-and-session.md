# TT-3215-05 — #3215 §4.5 Navigation, refresh and session

| | |
|---|---|
| Ticket | #3215 – Home, farm list and farm detail |
| Section | §4.5 Navigation, refresh and session |
| Verifies | US-AU-001, US-AU-002 · AC-01 · FR-01-007 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 5 · P1 2 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3215-05/` |
| Status | pending |

## Goal

Prove that **navigation, refresh and session** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-NAV-01 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-02 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-03 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-04 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-05 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-06 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-07 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-08 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-09 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-10 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |

Story and AC text:

- **US-AU-001** — As a user, I want to log in with email and password, so that I can access role-appropriate AquaX features.
- **US-AU-002** — As a user, I want to log out safely, so that my session cannot be reused on the device.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- F1: Farm in U1's scope, with P1 and P2 assigned.
- P1: Pond of F1 assigned to U1.
- U1: Active pond assistant who can view the screens and is assigned P1, P2 of F1.
- F3: Farm outside U1's assignment.
- P3: Pond of F1 or another farm not assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-NAV-01 | Happy | P1 | 1. From F1's detail, tap Back. | Returns to the farm list, keeping the current navigation behaviour. | `screenshots/01-nav-01-from-f1-s-detail-tap.png` |
| 2 | TC-3215-NAV-02 | Happy | P2 | 1. From the farm list, tap Back. | Returns to the previous screen per current navigation, without exiting the app or opening the wrong tab. | `screenshots/02-nav-02-from-the-farm-list-tap.png` |
| 3 | TC-3215-NAV-03 | Happy | P1 | 1. Home → farm entry point → F1 → P1. | Each step keeps the correct farm/pond context and U1's permissions. | `screenshots/03-nav-03-home-farm-entry-point-f1.png` |
| 4 | TC-3215-NAV-04 | Negative | P0 | 1. Open a deep link directly to F3. | Blocked before sensitive data renders; a suitable error or redirect is shown. | `screenshots/04-nav-04-open-a-deep-link-directly.png` |
| 5 | TC-3215-NAV-05 | Negative | P0 | 1. Open a deep link to P3 under F1. | Blocked by backend and client. Knowing the farmId does not grant pond access. | `screenshots/05-nav-05-open-a-deep-link-to.png` |
| 6 | TC-3215-NAV-06 | Edge | P0 | 1. Open the screen, background the app, change the assignment/role, resume the app. | The app rechecks the session and scope, then updates or blocks data per the new state. | `screenshots/06-nav-06-open-the-screen-background-the.png` |
| 7 | TC-3215-NAV-07 | Edge | P0 | 1. Open the screen, revoke the assignment, then tap Back or reopen from recent screens. | The old screen cannot be used to view data no longer permitted. Cache/navigation state is invalidated per policy. | `screenshots/07-nav-07-open-the-screen-revoke-the.png` |
| 8 | TC-3215-NAV-08 | Edge | P2 | 1. The network drops when the app resumes or on pull-to-refresh. | A connection error/retry is shown. Old data is not substituted if timestamp/freshness is unclear. | `screenshots/08-nav-08-the-network-drops-when-the.png` |
| 9 | TC-3215-NAV-09 | Negative | P0 | 1. The session expires while the list is loading and the response arrives afterwards. | The response is not rendered as valid data. The app asks to log in again or follows the session policy. | `screenshots/09-nav-09-the-session-expires-while-the.png` |
| 10 | TC-3215-NAV-10 | Edge | P2 | 1. Switch tabs rapidly while Home and farm list requests run at the same time. | Each response is tied to the right screen/context, with no cross-overwriting and no duplicate requests/results outside policy. | `attachments/10-nav-10-switch-tabs-rapidly-while-home.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3215-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3215-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3215-05/video/TT-3215-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3215-NAV-01 | Returns to the farm list, keeping the current navigation behaviour. | P1 – main flow / key acceptance criterion |
| 2 | TC-3215-NAV-02 | Returns to the previous screen per current navigation, without exiting the app or opening the wrong tab. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3215-NAV-03 | Each step keeps the correct farm/pond context and U1's permissions. | P1 – main flow / key acceptance criterion |
| 4 | TC-3215-NAV-04 | Blocked before sensitive data renders; a suitable error or redirect is shown. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3215-NAV-05 | Blocked by backend and client. Knowing the farmId does not grant pond access. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3215-NAV-06 | The app rechecks the session and scope, then updates or blocks data per the new state. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3215-NAV-07 | The old screen cannot be used to view data no longer permitted. Cache/navigation state is invalidated per policy. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3215-NAV-08 | A connection error/retry is shown. Old data is not substituted if timestamp/freshness is unclear. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3215-NAV-09 | The response is not rendered as valid data. The app asks to log in again or follows the session policy. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3215-NAV-10 | Each response is tied to the right screen/context, with no cross-overwriting and no duplicate requests/results outside policy. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3215-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
