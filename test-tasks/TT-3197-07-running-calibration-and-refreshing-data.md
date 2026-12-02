# TT-3197-07 — #3197 §4.7 Running calibration and refreshing data

| | |
|---|---|
| Ticket | #3197 – Manual / automatic device control, sensor calibration |
| Section | §4.7 Running calibration and refreshing data |
| Verifies | US-IOT-001, US-IOT-003 · AC-05, AC-12 · FR-05-001, FR-05-003 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 7 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3197-07/` |
| Status | pending |

## Goal

Prove that **running calibration and refreshing data** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CAL-01 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-02 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-03 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-04 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-05 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-06 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-07 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-08 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-09 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-10 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-11 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-12 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-IOT-003** — As an operations owner, I want complete command history, so that device actions are auditable.
- **AC-05** — Device control command lifecycle and immutable command log
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3197 test data (Test plan Q-19)
- S1: defined by ticket #3197 test data (Test plan Q-19)
- T1: defined by ticket #3197 test data (Test plan Q-19)
- S2: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CAL-01 | Happy | P0 | 1. Enter one or more valid values and tap "Xác nhận". | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | `screenshots/01-cal-01-enter-one-or-more-valid.png` |
| 2 | TC-3197-CAL-02 | Happy | P1 | 1. Watch the UI right after submitting calibration. | Shows Pending/"Đang xử lý" and blocks repeat submits. | `screenshots/02-cal-02-watch-the-ui-right-after.png` |
| 3 | TC-3197-CAL-03 | Negative | P0 | 1. Double-tap "Xác nhận" or retry while the request is pending. | Only one calibration request is processed; no duplicate calibration event. | `attachments/03-cal-03-double-tap-xac-nhan-or.json` |
| 4 | TC-3197-CAL-04 | Happy | P1 | 1. The backend/device returns calibration Success. | Shows success, updates the calibration value/timestamp and refreshes the sensor after backend confirmation. | `screenshots/04-cal-04-the-backend-device-returns-calibration.png` |
| 5 | TC-3197-CAL-05 | Edge | P1 | 1. Calibration succeeds but the new sensor value is not yet available. | The UI shows applied/last refresh time; it does not show an assumed new value. | `screenshots/05-cal-05-calibration-succeeds-but-the-new.png` |
| 6 | TC-3197-CAL-06 | Negative | P1 | 1. The backend returns Failed because the sensor is Offline/Error. | The user's input is kept, the sensor shows unavailable/error, and nothing is updated as success. | `screenshots/06-cal-06-the-backend-returns-failed-because.png` |
| 7 | TC-3197-CAL-07 | Negative | P1 | 1. The backend returns a permission/mapping/version-conflict error. | The modal keeps the input, shows a suitable reason and does not fake a calibration update. | `screenshots/07-cal-07-the-backend-returns-a-permission.png` |
| 8 | TC-3197-CAL-08 | Edge | P0 | 1. The sensor version changes on another device before submit. | The backend detects the stale version/conflict; a newer calibration is not overwritten. | `screenshots/08-cal-08-the-sensor-version-changes-on.png` |
| 9 | TC-3197-CAL-09 | Happy | P1 | 1. Check the calibration history/audit after success. | Records actor, time, pond, sensor, before/after values and result if the backend supports it. | `screenshots/09-cal-09-check-the-calibration-history-audit.png` |
| 10 | TC-3197-CAL-10 | Negative | P0 | 1. The client sends a parameter outside the fields/data contract or changes sensorId to S2. | The backend rejects it; calibration is not applied to the wrong sensor/field. | `screenshots/10-cal-10-the-client-sends-a-parameter.png` |
| 11 | TC-3197-CAL-11 | Edge | P1 | 1. The network drops after the backend received the request but before the response. | The app shows pending/unknown or a needs-check state; it does not blindly retry and create duplicates. | `attachments/11-cal-11-the-network-drops-after-the.json` |
| 12 | TC-3197-CAL-12 | Happy | P2 | 1. Refresh/reopen the detail after calibration success. | Sensor data, calibration timestamp and status reload from the backend; old measurement history is not overwritten. | `screenshots/12-cal-12-refresh-reopen-the-detail-after.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3197-07/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3197-07.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3197-07/video/TT-3197-07.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3197-CAL-01 | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3197-CAL-02 | Shows Pending/"Đang xử lý" and blocks repeat submits. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CAL-03 | Only one calibration request is processed; no duplicate calibration event. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3197-CAL-04 | Shows success, updates the calibration value/timestamp and refreshes the sensor after backend confirmation. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-CAL-05 | The UI shows applied/last refresh time; it does not show an assumed new value. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-CAL-06 | The user's input is kept, the sensor shows unavailable/error, and nothing is updated as success. | P1 – main flow / key acceptance criterion |
| 7 | TC-3197-CAL-07 | The modal keeps the input, shows a suitable reason and does not fake a calibration update. | P1 – main flow / key acceptance criterion |
| 8 | TC-3197-CAL-08 | The backend detects the stale version/conflict; a newer calibration is not overwritten. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3197-CAL-09 | Records actor, time, pond, sensor, before/after values and result if the backend supports it. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-CAL-10 | The backend rejects it; calibration is not applied to the wrong sensor/field. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3197-CAL-11 | The app shows pending/unknown or a needs-check state; it does not blindly retry and create duplicates. | P1 – main flow / key acceptance criterion |
| 12 | TC-3197-CAL-12 | Sensor data, calibration timestamp and status reload from the backend; old measurement history is not overwritten. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3197-07/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3197-07.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
