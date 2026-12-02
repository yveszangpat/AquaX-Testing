# TT-3197-02 — #3197 §4.2 Device display and control status

| | |
|---|---|
| Ticket | #3197 – Manual / automatic device control, sensor calibration |
| Section | §4.2 Device display and control status |
| Verifies | US-IOT-001 · AC-05 · FR-05-001 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 8 · P2 4) |
| Depends on | TT-SMOKE |
| Cases | 16 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3197-02/` |
| Status | pending |

## Goal

Prove that **device display and control status** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-DEVICE-01 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-02 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-03 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-04 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-05 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-06 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-07 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-08 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-09 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-10 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-11 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-12 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-13 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-14 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-15 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-16 | US-IOT-001 | AC-05 | FR-05-001 | Direct |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **AC-05** — Device control command lifecycle and immutable command log

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3197 test data (Test plan Q-19)
- D1: defined by ticket #3197 test data (Test plan Q-19)
- D2: defined by ticket #3197 test data (Test plan Q-19)
- D3: defined by ticket #3197 test data (Test plan Q-19)
- P2: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-DEVICE-01 | Happy | P1 | 1. Open P1's devices section. | Each device shows name, current status, last update time and a switch per design. | `screenshots/01-device-01-open-p1-s-devices-section.png` |
| 2 | TC-3197-DEVICE-02 | Happy | P1 | 1. Check D1 Online and D2 Offline/Error. | Each device's status matches the backend; devices and connection statuses are not confused. | `screenshots/02-device-02-check-d1-online-and-d2.png` |
| 3 | TC-3197-DEVICE-03 | Happy | P1 | 1. Check power/operating status, connection status, mode and command status if present. | Statuses are distinguished; Power ON is not merged into connection Online, nor Pending into Success. | `screenshots/03-device-03-check-power-operating-status-connection.png` |
| 4 | TC-3197-DEVICE-04 | Happy | P1 | 1. D1's switch is on. | The switch shows on; turning it off opens the "Xác nhận tắt thiết bị" (confirm turn off) modal. | `screenshots/04-device-04-d1-s-switch-is-on.png` |
| 5 | TC-3197-DEVICE-05 | Happy | P1 | 1. A device's switch is off. | Turning it on opens the "Xác nhận bật thiết bị" (confirm turn on) modal. | `screenshots/05-device-05-a-device-s-switch-is.png` |
| 6 | TC-3197-DEVICE-06 | Edge | P2 | 1. A device has an old/stale timestamp. | The UI shows the stale timestamp/state per policy; it is not treated as current until refreshed. | `screenshots/06-device-06-a-device-has-an-old.png` |
| 7 | TC-3197-DEVICE-07 | Negative | P0 | 1. D3 has a Pending command. | The switch/control is locked or new actions are blocked; no second command is sent for the same device. | `screenshots/07-device-07-d3-has-a-pending-command.png` |
| 8 | TC-3197-DEVICE-08 | Negative | P0 | 1. D2 is Offline/Error and the user taps the switch. | The command flow does not open or is blocked before submit; a clear reason is shown. | `screenshots/08-device-08-d2-is-offline-error-and.png` |
| 9 | TC-3197-DEVICE-09 | Edge | P1 | 1. The device goes Offline after the UI loaded but before confirming. | The backend rechecks; no command is sent if the device is no longer eligible. | `screenshots/09-device-09-the-device-goes-offline-after.png` |
| 10 | TC-3197-DEVICE-10 | Happy | P1 | 1. The device comes back Online after Offline and the user tries again. | Control reopens per the new response; the old error state is not used after a successful refresh. | `screenshots/10-device-10-the-device-comes-back-online.png` |
| 11 | TC-3197-DEVICE-11 | Negative | P0 | 1. The API returns a P2 device in P1's response. | The client removes the wrong-scope device and does not allow opening/control/calibration. | `attachments/11-device-11-the-api-returns-a-p2.json` |
| 12 | TC-3197-DEVICE-12 | Happy | P2 | 1. Refresh P1's detail after the device state changed in the backend. | Switch, status and timestamp update per the backend; old local state is not kept. | `screenshots/12-device-12-refresh-p1-s-detail-after.png` |
| 13 | TC-3197-DEVICE-13 | Edge | P2 | 1. Switch tabs/back/resume while the device list is loading. | The response is tied to the correct pond context; the previous pond's devices are not rendered. | `screenshots/13-device-13-switch-tabs-back-resume-while.png` |
| 14 | TC-3197-DEVICE-14 | Negative | P1 | 1. The device list API fails. | An error state is shown; devices without context cannot be controlled; retry is allowed. | `attachments/14-device-14-the-device-list-api-fails.json` |
| 15 | TC-3197-DEVICE-15 | Happy | P2 | 1. Retry of the device list succeeds. | List and controls load correctly, with no duplicate items or listeners. | `screenshots/15-device-15-retry-of-the-device-list.png` |
| 16 | TC-3197-DEVICE-16 | Negative | P0 | 1. The client tries to change the device identifier, pondId or target state in the request. | The backend validates mapping/scope/target state and rejects invalid requests. | `attachments/16-device-16-the-client-tries-to-change.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3197-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3197-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3197-02/video/TT-3197-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3197-DEVICE-01 | Each device shows name, current status, last update time and a switch per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-DEVICE-02 | Each device's status matches the backend; devices and connection statuses are not confused. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-DEVICE-03 | Statuses are distinguished; Power ON is not merged into connection Online, nor Pending into Success. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-DEVICE-04 | The switch shows on; turning it off opens the "Xác nhận tắt thiết bị" (confirm turn off) modal. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-DEVICE-05 | Turning it on opens the "Xác nhận bật thiết bị" (confirm turn on) modal. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-DEVICE-06 | The UI shows the stale timestamp/state per policy; it is not treated as current until refreshed. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3197-DEVICE-07 | The switch/control is locked or new actions are blocked; no second command is sent for the same device. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3197-DEVICE-08 | The command flow does not open or is blocked before submit; a clear reason is shown. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3197-DEVICE-09 | The backend rechecks; no command is sent if the device is no longer eligible. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-DEVICE-10 | Control reopens per the new response; the old error state is not used after a successful refresh. | P1 – main flow / key acceptance criterion |
| 11 | TC-3197-DEVICE-11 | The client removes the wrong-scope device and does not allow opening/control/calibration. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3197-DEVICE-12 | Switch, status and timestamp update per the backend; old local state is not kept. | P2 – UI, recovery or minor behaviour |
| 13 | TC-3197-DEVICE-13 | The response is tied to the correct pond context; the previous pond's devices are not rendered. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3197-DEVICE-14 | An error state is shown; devices without context cannot be controlled; retry is allowed. | P1 – main flow / key acceptance criterion |
| 15 | TC-3197-DEVICE-15 | List and controls load correctly, with no duplicate items or listeners. | P2 – UI, recovery or minor behaviour |
| 16 | TC-3197-DEVICE-16 | The backend validates mapping/scope/target state and rejects invalid requests. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3197-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 16 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (16 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3197-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
