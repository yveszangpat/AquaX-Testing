# TT-3197-04 — #3197 §4.4 Auto mode and manual override

| | |
|---|---|
| Ticket | #3197 – Manual / automatic device control, sensor calibration |
| Section | §4.4 Auto mode and manual override |
| Verifies | US-IOT-004, US-IOT-007 · AC-05 · FR-05-004, FR-05-007 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 4 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 6 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3197-04/` |
| Status | pending |

## Goal

Prove that **auto mode and manual override** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-AUTO-01 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-02 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-03 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-04 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-05 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-06 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |

Story and AC text:

- **US-IOT-004** — As an authorized user, I want manual/auto device mode, so that automation behavior is clear.
- **US-IOT-007** — As a safety owner, I want auto mode conflict rules, so that automation does not override recent manual decisions unsafely.
- **AC-05** — Device control command lifecycle and immutable command log

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- D4: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-AUTO-01 | Happy | P1 | 1. Open D4 in Auto mode. | The UI clearly shows Auto mode if the backend provides it. | `screenshots/01-auto-01-open-d4-in-auto-mode.png` |
| 2 | TC-3197-AUTO-02 | Happy | P1 | 1. D4 is in Auto mode and policy allows manual commands. | The manual command is handled per policy; it is sent to the right target and automation does not override it for the configured Y minutes. | `screenshots/02-auto-02-d4-is-in-auto-mode.png` |
| 3 | TC-3197-AUTO-03 | Edge | P0 | 1. Check the value of Y from System Configuration and the mobile bundle. | Mobile reads Y from configuration; Y is not hard-coded in the app. | `screenshots/03-auto-03-check-the-value-of-y.png` |
| 4 | TC-3197-AUTO-04 | Negative | P0 | 1. D4 is in Auto mode and policy does not allow manual control. | The app blocks before opening the modal or after the permission check; a clear reason is shown and no command is sent. | `screenshots/04-auto-04-d4-is-in-auto-mode.png` |
| 5 | TC-3197-AUTO-05 | Edge | P1 | 1. Automation tries to override a manual command within the priority window. | Automation does not override the command within Y minutes if policy allows manual override. | `screenshots/05-auto-05-automation-tries-to-override-a.png` |
| 6 | TC-3197-AUTO-06 | Negative | P1 | 1. The user taps the switch to change Manual/Auto. | No mode-change flow outside the task; only on/off per current permission/policy. | `screenshots/06-auto-06-the-user-taps-the-switch.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3197-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3197-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3197-04/video/TT-3197-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3197-AUTO-01 | The UI clearly shows Auto mode if the backend provides it. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-AUTO-02 | The manual command is handled per policy; it is sent to the right target and automation does not override it for the configured Y minutes. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-AUTO-03 | Mobile reads Y from configuration; Y is not hard-coded in the app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3197-AUTO-04 | The app blocks before opening the modal or after the permission check; a clear reason is shown and no command is sent. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3197-AUTO-05 | Automation does not override the command within Y minutes if policy allows manual override. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-AUTO-06 | No mode-change flow outside the task; only on/off per current permission/policy. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3197-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 6 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (6 files in total) |
| `video/TT-3197-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
