# TT-3216-05 — #3216 §4.5 Profile screen

| | |
|---|---|
| Ticket | #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile |
| Section | §4.5 Profile screen |
| Verifies | US-AU-002 · AC-01 · FR-01-002 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 4 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 6 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-3216-05/` |
| Status | pending |

## Goal

Prove that **profile screen** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-PROF-01 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-02 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-03 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-04 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-05 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-06 | US-AU-002 | AC-01 | FR-01-002 | Partial |

Story and AC text:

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

- U1: defined by ticket #3216 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-PROF-01 | Happy/UI | P1 | 1. Log in as U1 and open "Cá nhân" (profile). | The role label reads exactly **Hỗ trợ viên**. | `screenshots/01-prof-01-log-in-as-u1-and.png` |
| 2 | TC-3216-PROF-02 | Negative/UI | P1 | 1. Look for the label across the whole profile screen and the in-scope profile areas. | The label **Chủ trang trại** (farm owner) is not shown for U1. | `screenshots/02-prof-02-look-for-the-label-across.png` |
| 3 | TC-3216-PROF-03 | Happy/UI | P1 | 1. Compare name, email, phone and account info with U1's account. | The info belongs to the current account, not mixed with another user's data. | `screenshots/03-prof-03-compare-name-email-phone-and.png` |
| 4 | TC-3216-PROF-04 | Happy/UI | P2 | 1. Try change password, notification settings, help and logout per the current behaviour. | Actions work per the current design and follow the permission/session policy. Logout ends the session correctly. | `screenshots/04-prof-04-try-change-password-notification-settings.png` |
| 5 | TC-3216-PROF-05 | Happy/UI | P2 | 1. Check the role label from other profile entry points in the task scope, if any. | The "Hỗ trợ viên" label is consistent; nowhere shows "Chủ trang trại" or the old label. | `screenshots/05-prof-05-check-the-role-label-from.png` |
| 6 | TC-3216-PROF-06 | Edge/E2E | P1 | 1. On the profile screen, deactivate the account or expire the session, then perform the next action. | The action is blocked and the app asks to refresh/log in again per the session policy. | `screenshots/06-prof-06-on-the-profile-screen-deactivate.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3216-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3216-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3216-05/video/TT-3216-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3216-PROF-01 | The role label reads exactly **Hỗ trợ viên**. | P1 – main flow / key acceptance criterion |
| 2 | TC-3216-PROF-02 | The label **Chủ trang trại** (farm owner) is not shown for U1. | P1 – main flow / key acceptance criterion |
| 3 | TC-3216-PROF-03 | The info belongs to the current account, not mixed with another user's data. | P1 – main flow / key acceptance criterion |
| 4 | TC-3216-PROF-04 | Actions work per the current design and follow the permission/session policy. Logout ends the session correctly. | P2 – UI, recovery or minor behaviour |
| 5 | TC-3216-PROF-05 | The "Hỗ trợ viên" label is consistent; nowhere shows "Chủ trang trại" or the old label. | P2 – UI, recovery or minor behaviour |
| 6 | TC-3216-PROF-06 | The action is blocked and the app asks to refresh/log in again per the session policy. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3216-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 6 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (6 files in total) |
| `video/TT-3216-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
