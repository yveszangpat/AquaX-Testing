# TT-3197-03 — #3197 §4.3 Confirmation modal and manual command

| | |
|---|---|
| Ticket | #3197 – Manual / automatic device control, sensor calibration |
| Section | §4.3 Confirmation modal and manual command |
| Verifies | US-IOT-002, US-IOT-003 · AC-05 · FR-05-002, FR-05-003 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 6 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3197-03/` |
| Status | pending |

## Goal

Prove that **confirmation modal and manual command** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CMD-01 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-02 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-03 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-04 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-05 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-06 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-07 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-08 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-09 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-10 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |

Story and AC text:

- **US-IOT-002** — As an authorized user, I want to turn devices on/off from web or mobile, so that I can respond to pond conditions.
- **US-IOT-003** — As an operations owner, I want complete command history, so that device actions are auditable.
- **AC-05** — Device control command lifecycle and immutable command log

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- D1: defined by ticket #3197 test data (Test plan Q-19)
- P1: defined by ticket #3197 test data (Test plan Q-19)
- T1: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CMD-01 | Happy | P1 | 1. From a device that is on, tap the switch to turn it off. | The confirm-turn-off modal opens with D1's name, a red power icon and red "Hủy"/"Xác nhận tắt" buttons. | `screenshots/01-cmd-01-from-a-device-that-is.png` |
| 2 | TC-3197-CMD-02 | Happy | P1 | 1. From a device that is off, tap the switch to turn it on. | The confirm-turn-on modal opens with D1's name, a green power icon and green "Hủy"/"Xác nhận bật" buttons. | `screenshots/02-cmd-02-from-a-device-that-is.png` |
| 3 | TC-3197-CMD-03 | Happy | P1 | 1. Tap "Hủy" in the off/on modal. | The modal closes, no command is sent, no command log is created and the actual state is unchanged. | `screenshots/03-cmd-03-tap-huy-in-the-off.png` |
| 4 | TC-3197-CMD-04 | Happy | P0 | 1. Confirm turn-off once for D1. | Exactly one command is sent: target OFF, deviceId D1, pond P1, requester T1. | `screenshots/04-cmd-04-confirm-turn-off-once-for.png` |
| 5 | TC-3197-CMD-05 | Happy | P0 | 1. Confirm turn-on once for D1. | Exactly one command is sent: target ON, deviceId D1, pond P1, requester T1. | `screenshots/05-cmd-05-confirm-turn-on-once-for.png` |
| 6 | TC-3197-CMD-06 | Happy | P1 | 1. Check the UI right after the command is accepted/pending. | Shows Pending/"Đang xử lý" (processing); does not show Success or flip the switch to success before the execution result. | `screenshots/06-cmd-06-check-the-ui-right-after.png` |
| 7 | TC-3197-CMD-07 | Negative | P0 | 1. Double-tap the confirm button or open several modals for the same device. | Only one command is created; the button is disabled/loading and duplicate modals/actions are blocked. | `screenshots/07-cmd-07-double-tap-the-confirm-button.png` |
| 8 | TC-3197-CMD-08 | Happy | P1 | 1. The backend/device returns Success. | Switch, status and execution time reflect the actual result; a success message is shown. | `screenshots/08-cmd-08-the-backend-device-returns-success.png` |
| 9 | TC-3197-CMD-09 | Negative | P1 | 1. The backend/device returns Failed. | The switch returns to the last actual state, an error is shown and retry is allowed if eligible. | `screenshots/09-cmd-09-the-backend-device-returns-failed.png` |
| 10 | TC-3197-CMD-10 | Edge | P0 | 1. The device does not respond until the timeout. | The command becomes Timeout/Failed per the contract, the UI shows no success, a device alert links to the command log, and retry follows the rule. | `screenshots/10-cmd-10-the-device-does-not-respond.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3197-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3197-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3197-03/video/TT-3197-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3197-CMD-01 | The confirm-turn-off modal opens with D1's name, a red power icon and red "Hủy"/"Xác nhận tắt" buttons. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-CMD-02 | The confirm-turn-on modal opens with D1's name, a green power icon and green "Hủy"/"Xác nhận bật" buttons. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CMD-03 | The modal closes, no command is sent, no command log is created and the actual state is unchanged. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-CMD-04 | Exactly one command is sent: target OFF, deviceId D1, pond P1, requester T1. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3197-CMD-05 | Exactly one command is sent: target ON, deviceId D1, pond P1, requester T1. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3197-CMD-06 | Shows Pending/"Đang xử lý" (processing); does not show Success or flip the switch to success before the execution result. | P1 – main flow / key acceptance criterion |
| 7 | TC-3197-CMD-07 | Only one command is created; the button is disabled/loading and duplicate modals/actions are blocked. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3197-CMD-08 | Switch, status and execution time reflect the actual result; a success message is shown. | P1 – main flow / key acceptance criterion |
| 9 | TC-3197-CMD-09 | The switch returns to the last actual state, an error is shown and retry is allowed if eligible. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-CMD-10 | The command becomes Timeout/Failed per the contract, the UI shows no success, a device alert links to the command log, and retry follows the rule. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3197-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `video/TT-3197-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
