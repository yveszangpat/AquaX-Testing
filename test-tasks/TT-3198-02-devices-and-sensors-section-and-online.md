# TT-3198-02 — #3198 §4.2 Devices & Sensors section and online overview

| | |
|---|---|
| Ticket | #3198 – Fault report from a device, photo attachments |
| Section | §4.2 Devices & Sensors section and online overview |
| Verifies | US-IOT-001, US-WM-005 · AC-03 · FR-03-005, FR-05-001 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 9 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 14 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3198-02/` |
| Status | pending |

## Goal

Prove that **devices & sensors section and online overview** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-SECTION-01 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-02 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-03 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-04 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-05 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-06 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-07 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-08 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-09 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-10 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-11 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-12 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-13 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-14 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |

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

- P1: defined by ticket #3198 test data (Test plan Q-19)
- D1: defined by ticket #3198 test data (Test plan Q-19)
- D2: defined by ticket #3198 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-SECTION-01 | Happy | P1 | 1. Open P1's section with 6 devices, 5 Online. | The "Thiết bị & Cảm biến" title is kept; the right corner shows "5/6 online" in the correct format. | `screenshots/01-section-01-open-p1-s-section-with.png` |
| 2 | TC-3198-SECTION-02 | Happy | P1 | 1. Use a dataset with all devices Online. | Shows x/y with x equal to y, e.g. "6/6 online". | `screenshots/02-section-02-use-a-dataset-with-all.png` |
| 3 | TC-3198-SECTION-03 | Happy | P1 | 1. Use a dataset with no Online devices but y devices. | Shows "0/y online"; not treated as an error if the list loaded successfully. | `screenshots/03-section-03-use-a-dataset-with-no.png` |
| 4 | TC-3198-SECTION-04 | Edge | P1 | 1. The pond has no devices assigned. | Shows "0/0 online" or an empty state per the confirmed design system. | `screenshots/04-section-04-the-pond-has-no-devices.png` |
| 5 | TC-3198-SECTION-05 | Happy | P0 | 1. Check the backend response and the UI count. | x is the number of devices with connection status Online; y is the total validly assigned devices per the backend, not mock data. | `screenshots/05-section-05-check-the-backend-response-and.png` |
| 6 | TC-3198-SECTION-06 | Negative | P0 | 1. D1 is powered ON but its connection is Offline/Error. | D1 is not counted as Online if the business rule is based on connection status. | `screenshots/06-section-06-d1-is-powered-on-but.png` |
| 7 | TC-3198-SECTION-07 | Edge | P1 | 1. The API returns a device with null/unknown/stale status. | The UI follows the fallback/stale policy; unknown is not counted as Online. | `attachments/07-section-07-the-api-returns-a-device.json` |
| 8 | TC-3198-SECTION-08 | Happy | P1 | 1. Check each device/sensor row. | Shows the correct name, type, Online/Offline and last update time. | `screenshots/08-section-08-check-each-device-sensor-row.png` |
| 9 | TC-3198-SECTION-09 | Happy | P1 | 1. Check the icons of D1 and D2. | The icon is in the right position; neutral visual state for normal devices and warning/red for Offline/problem devices if the design requires. | `screenshots/09-section-09-check-the-icons-of-d1.png` |
| 10 | TC-3198-SECTION-10 | Happy | P0 | 1. Tap D1's icon and close; then tap D2's icon. | Each time the modal preselects the tapped device, not keeping D1 when D2 is chosen. | `screenshots/10-section-10-tap-d1-s-icon-and.png` |
| 11 | TC-3198-SECTION-11 | Edge | P1 | 1. With many devices in the list, check the order after refresh. | Keeps the backend/current rule order; if Offline/warning is prioritised, it is applied consistently with no random reordering. | `screenshots/11-section-11-with-many-devices-in-the.png` |
| 12 | TC-3198-SECTION-12 | Negative | P1 | 1. The device list API returns timeout/5xx. | The section shows an error state; no undetermined x/y online or old list shown as new data. | `attachments/12-section-12-the-device-list-api-returns.json` |
| 13 | TC-3198-SECTION-13 | Happy | P2 | 1. Retry after the device list failed. | Reloads the correct scope, count and list; no duplicate devices appended. | `screenshots/13-section-13-retry-after-the-device-list.png` |
| 14 | TC-3198-SECTION-14 | Edge | P2 | 1. Device data updates between loads, with different timestamps. | The UI shows the latest source timestamp from the response, not the page-load time. | `screenshots/14-section-14-device-data-updates-between-loads.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3198-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3198-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3198-02/video/TT-3198-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3198-SECTION-01 | The "Thiết bị & Cảm biến" title is kept; the right corner shows "5/6 online" in the correct format. | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-SECTION-02 | Shows x/y with x equal to y, e.g. "6/6 online". | P1 – main flow / key acceptance criterion |
| 3 | TC-3198-SECTION-03 | Shows "0/y online"; not treated as an error if the list loaded successfully. | P1 – main flow / key acceptance criterion |
| 4 | TC-3198-SECTION-04 | Shows "0/0 online" or an empty state per the confirmed design system. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-SECTION-05 | x is the number of devices with connection status Online; y is the total validly assigned devices per the backend, not mock data. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3198-SECTION-06 | D1 is not counted as Online if the business rule is based on connection status. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3198-SECTION-07 | The UI follows the fallback/stale policy; unknown is not counted as Online. | P1 – main flow / key acceptance criterion |
| 8 | TC-3198-SECTION-08 | Shows the correct name, type, Online/Offline and last update time. | P1 – main flow / key acceptance criterion |
| 9 | TC-3198-SECTION-09 | The icon is in the right position; neutral visual state for normal devices and warning/red for Offline/problem devices if the design requires. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-SECTION-10 | Each time the modal preselects the tapped device, not keeping D1 when D2 is chosen. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3198-SECTION-11 | Keeps the backend/current rule order; if Offline/warning is prioritised, it is applied consistently with no random reordering. | P1 – main flow / key acceptance criterion |
| 12 | TC-3198-SECTION-12 | The section shows an error state; no undetermined x/y online or old list shown as new data. | P1 – main flow / key acceptance criterion |
| 13 | TC-3198-SECTION-13 | Reloads the correct scope, count and list; no duplicate devices appended. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3198-SECTION-14 | The UI shows the latest source timestamp from the response, not the page-load time. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3198-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 14 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (14 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
