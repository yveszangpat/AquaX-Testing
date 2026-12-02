# TT-3196-06 — #3196 §4.6 Devices

| | |
|---|---|
| Ticket | #3196 – Pond detail for on-site technicians, data scope |
| Section | §4.6 Devices |
| Verifies | US-IOT-001, US-WM-005 · AC-03 · FR-03-005, FR-05-001 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3196-06/` |
| Status | pending |

## Goal

Prove that **devices** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-DEVICE-01 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-02 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-03 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-04 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-05 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-06 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-07 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-08 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-09 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-10 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-WM-005** — As a on-site technician, I want sensor status to show online/offline/error, so that I know whether readings are reliable.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- D1: defined by ticket #3196 test data (Test plan Q-19)
- D2: defined by ticket #3196 test data (Test plan Q-19)
- P1: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-DEVICE-01 | Happy | P1 | 1. Open P1 with D1/D2. | The list shows name, type, status and latest heartbeat/update time. | `screenshots/01-device-01-open-p1-with-d1-d2.png` |
| 2 | TC-3196-DEVICE-02 | Happy | P1 | 1. Check D1 Online and D2 Offline/Error. | Statuses are clearly distinguished per the backend. | `screenshots/02-device-02-check-d1-online-and-d2.png` |
| 3 | TC-3196-DEVICE-03 | Edge | P1 | 1. A device is powered OFF but its connection is Online, or the reverse. | Power status is not merged with connection status; each field shows correctly if present. | `screenshots/03-device-03-a-device-is-powered-off.png` |
| 4 | TC-3196-DEVICE-04 | Edge | P1 | 1. A device does not respond past the timeout and the backend creates a device alert. | The item shows the corresponding status/error and latest timestamp. | `screenshots/04-device-04-a-device-does-not-respond.png` |
| 5 | TC-3196-DEVICE-05 | Happy | P1 | 1. The UI has a device switch but this task has no control permission. | The switch is read-only/disabled and not treated as a control action. | `screenshots/05-device-05-the-ui-has-a-device.png` |
| 6 | TC-3196-DEVICE-06 | Happy | P1 | 1. The user has permission and the Device Control module is integrated. | Switch behaviour follows the Device Control task; logic is not duplicated in the view-detail task. | `screenshots/06-device-06-the-user-has-permission-and.png` |
| 7 | TC-3196-DEVICE-07 | Negative | P0 | 1. The API returns a device outside P1 or an unassigned device. | The device is not shown in the section. | `attachments/07-device-07-the-api-returns-a-device.json` |
| 8 | TC-3196-DEVICE-08 | Happy | P2 | 1. P1 has no devices. | A suitable empty state is shown; the section is not left blank without explanation. | `screenshots/08-device-08-p1-has-no-devices.png` |
| 9 | TC-3196-DEVICE-09 | Edge | P2 | 1. The device list API fails but water/alerts/crop succeed. | The device section shows error/retry; other sections still display. | `attachments/09-device-09-the-device-list-api-fails.json` |
| 10 | TC-3196-DEVICE-10 | Edge | P2 | 1. Device status/timestamp update after refresh. | The card updates per the backend; the page-load time does not replace the heartbeat. | `screenshots/10-device-10-device-status-timestamp-update-after.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3196-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3196-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3196-06/video/TT-3196-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3196-DEVICE-01 | The list shows name, type, status and latest heartbeat/update time. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-DEVICE-02 | Statuses are clearly distinguished per the backend. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-DEVICE-03 | Power status is not merged with connection status; each field shows correctly if present. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-DEVICE-04 | The item shows the corresponding status/error and latest timestamp. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-DEVICE-05 | The switch is read-only/disabled and not treated as a control action. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-DEVICE-06 | Switch behaviour follows the Device Control task; logic is not duplicated in the view-detail task. | P1 – main flow / key acceptance criterion |
| 7 | TC-3196-DEVICE-07 | The device is not shown in the section. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3196-DEVICE-08 | A suitable empty state is shown; the section is not left blank without explanation. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3196-DEVICE-09 | The device section shows error/retry; other sections still display. | P2 – UI, recovery or minor behaviour |
| 10 | TC-3196-DEVICE-10 | The card updates per the backend; the page-load time does not replace the heartbeat. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3196-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
