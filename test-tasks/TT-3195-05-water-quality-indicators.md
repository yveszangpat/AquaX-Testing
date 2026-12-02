# TT-3195-05 — #3195 §4.5 Water quality indicators

| | |
|---|---|
| Ticket | #3195 – Pond detail: info, crop, water quality, devices |
| Section | §4.5 Water quality indicators |
| Verifies | US-WM-002, US-WM-004 · AC-03 · FR-03-002, FR-03-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 12 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 16 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3195-05/` |
| Status | pending |

## Goal

Prove that **water quality indicators** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-WATER-01 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-02 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-03 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-04 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-05 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-06 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-07 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-08 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-09 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-10 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-11 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-12 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-13 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-14 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-15 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3195-WATER-16 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |

Story and AC text:

- **US-WM-002** — As an operator, I want to view pH, DO, salinity, algae/ORP, alkalinity and temperature, so that I can assess pond conditions.
- **US-WM-004** — As an operator, I want threshold bands and breach markers, so that I can understand risk quickly.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3195 test data (Test plan Q-19)
- P2: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-WATER-01 | Happy | P1 | 1. Open P1 with full sensor data. | Shows DO, pH, temperature, salinity, algae and alkalinity as supported by the data source. | `screenshots/01-water-01-open-p1-with-full-sensor.png` |
| 2 | TC-3195-WATER-02 | Happy | P1 | 1. Check DO's value/unit/threshold/status. | Shows the correct value, unit, threshold, status and timestamp. | `screenshots/02-water-02-check-do-s-value-unit.png` |
| 3 | TC-3195-WATER-03 | Happy | P1 | 1. Check pH, temperature and salinity. | Each metric maps value/unit/status correctly. | `screenshots/03-water-03-check-ph-temperature-and-salinity.png` |
| 4 | TC-3195-WATER-04 | Happy | P1 | 1. Check algae and alkalinity when the source supports them. | Shown correctly, or a placeholder if the source does not support them. | `screenshots/04-water-04-check-algae-and-alkalinity-when.png` |
| 5 | TC-3195-WATER-05 | Happy | P1 | 1. Use a value within the threshold. | Shows "Bình thường" (normal), with no false warning. | `screenshots/05-water-05-use-a-value-within-the.png` |
| 6 | TC-3195-WATER-06 | Happy | P1 | 1. Use a value above the warning threshold. | Shows the correct warning visual treatment. | `screenshots/06-water-06-use-a-value-above-the.png` |
| 7 | TC-3195-WATER-07 | Happy | P1 | 1. Use a value at the danger level. | Shows the danger visual treatment per the mapping. | `screenshots/07-water-07-use-a-value-at-the.png` |
| 8 | TC-3195-WATER-08 | Edge | P1 | 1. The backend changes the threshold/unit config. | The app uses the new config and does not hard-code old values. | `screenshots/08-water-08-the-backend-changes-the-threshold.png` |
| 9 | TC-3195-WATER-09 | Edge | P1 | 1. A sensor is offline/has no value. | Shows "Không có dữ liệu" (no data)/Offline, not a fake 0. | `screenshots/09-water-09-a-sensor-is-offline-has.png` |
| 10 | TC-3195-WATER-10 | Edge | P1 | 1. Data is too old per the monitoring rule. | Shows "Dữ liệu cũ" (stale data) and the latest timestamp. | `screenshots/10-water-10-data-is-too-old-per.png` |
| 11 | TC-3195-WATER-11 | Negative | P1 | 1. The backend returns NaN/Infinity/wrong format/out-of-range values. | Marked invalid/unavailable and not used for new conclusions. | `screenshots/11-water-11-the-backend-returns-nan-infinity.png` |
| 12 | TC-3195-WATER-12 | Happy | P1 | 1. Sensors update at different times. | Each metric's timestamp comes from its source, not merged into the page-load time. | `screenshots/12-water-12-sensors-update-at-different-times.png` |
| 13 | TC-3195-WATER-13 | Negative | P0 | 1. P2's water data is returned in P1's response. | Data with the wrong pond/sensor mapping is not rendered. | `screenshots/13-water-13-p2-s-water-data-is.png` |
| 14 | TC-3195-WATER-14 | Edge | P2 | 1. The water API fails but device/alert/crop succeed. | The water section shows error/retry; other sections still display. | `attachments/14-water-14-the-water-api-fails-but.json` |
| 15 | TC-3195-WATER-15 | Happy | P2 | 1. Retry of the water API succeeds. | Water data is for P1, without duplicates or overwriting other sections. | `attachments/15-water-15-retry-of-the-water-api.json` |
| 16 | TC-3195-WATER-16 | Edge | P2 | 1. Refresh repeatedly while sensors update. | The latest response wins; old out-of-order data is not rendered. | `screenshots/16-water-16-refresh-repeatedly-while-sensors-update.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3195-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3195-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3195-05/video/TT-3195-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3195-WATER-01 | Shows DO, pH, temperature, salinity, algae and alkalinity as supported by the data source. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-WATER-02 | Shows the correct value, unit, threshold, status and timestamp. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-WATER-03 | Each metric maps value/unit/status correctly. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-WATER-04 | Shown correctly, or a placeholder if the source does not support them. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-WATER-05 | Shows "Bình thường" (normal), with no false warning. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-WATER-06 | Shows the correct warning visual treatment. | P1 – main flow / key acceptance criterion |
| 7 | TC-3195-WATER-07 | Shows the danger visual treatment per the mapping. | P1 – main flow / key acceptance criterion |
| 8 | TC-3195-WATER-08 | The app uses the new config and does not hard-code old values. | P1 – main flow / key acceptance criterion |
| 9 | TC-3195-WATER-09 | Shows "Không có dữ liệu" (no data)/Offline, not a fake 0. | P1 – main flow / key acceptance criterion |
| 10 | TC-3195-WATER-10 | Shows "Dữ liệu cũ" (stale data) and the latest timestamp. | P1 – main flow / key acceptance criterion |
| 11 | TC-3195-WATER-11 | Marked invalid/unavailable and not used for new conclusions. | P1 – main flow / key acceptance criterion |
| 12 | TC-3195-WATER-12 | Each metric's timestamp comes from its source, not merged into the page-load time. | P1 – main flow / key acceptance criterion |
| 13 | TC-3195-WATER-13 | Data with the wrong pond/sensor mapping is not rendered. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3195-WATER-14 | The water section shows error/retry; other sections still display. | P2 – UI, recovery or minor behaviour |
| 15 | TC-3195-WATER-15 | Water data is for P1, without duplicates or overwriting other sections. | P2 – UI, recovery or minor behaviour |
| 16 | TC-3195-WATER-16 | The latest response wins; old out-of-order data is not rendered. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3195-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 16 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (16 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
