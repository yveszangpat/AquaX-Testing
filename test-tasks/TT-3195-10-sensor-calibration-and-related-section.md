# TT-3195-10 — #3195 §4.10 Sensor calibration and related section

| | |
|---|---|
| Ticket | #3195 – Pond detail: info, crop, water quality, devices |
| Section | §4.10 Sensor calibration and related section |
| Verifies | US-IOT-001 · AC-05 · FR-05-001 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 4 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 5 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3195-10/` |
| Status | pending |

## Goal

Prove that **sensor calibration and related section** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-CAL-01 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-02 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-03 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-04 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-05 | US-IOT-001 | AC-05 | FR-05-001 | Partial |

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

- T1: defined by ticket #3195 test data (Test plan Q-19)
- T2: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-CAL-01 | Happy | P1 | 1. Check the "Hiệu chỉnh cảm biến" (sensor calibration) section. | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | `screenshots/01-cal-01-check-the-hieu-chinh-cam.png` |
| 2 | TC-3195-CAL-02 | Happy | P1 | 1. T1 taps the section with permission, and the calibration module is deployed. | Navigates to the correct calibration screen/modal. | `screenshots/02-cal-02-t1-taps-the-section-with.png` |
| 3 | TC-3195-CAL-03 | Negative | P1 | 1. T2 with view-only permission taps the section. | Opens read-only or shows no permission; no parameter changes. | `screenshots/03-cal-03-t2-with-view-only-permission.png` |
| 4 | TC-3195-CAL-04 | Negative | P0 | 1. The user edits data directly in the card/detail without going through the calibration flow. | No hidden mutation; calibration values are unchanged. | `screenshots/04-cal-04-the-user-edits-data-directly.png` |
| 5 | TC-3195-CAL-05 | Edge | P1 | 1. The sensor is unmapped/offline or the calibration module fails. | Shows an unavailable/error state; no fake success. | `screenshots/05-cal-05-the-sensor-is-unmapped-offline.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3195-10/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3195-10.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3195-10/video/TT-3195-10.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3195-CAL-01 | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-CAL-02 | Navigates to the correct calibration screen/modal. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-CAL-03 | Opens read-only or shows no permission; no parameter changes. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-CAL-04 | No hidden mutation; calibration values are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-CAL-05 | Shows an unavailable/error state; no fake success. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3195-10/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 5 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (5 files in total) |
| `video/TT-3195-10.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-10/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
