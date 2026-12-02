# TT-3197-05 — #3197 §4.5 Sensor calibration modal

| | |
|---|---|
| Ticket | #3197 – Manual / automatic device control, sensor calibration |
| Section | §4.5 Sensor calibration modal |
| Verifies | US-IOT-001 · AC-05 · FR-05-001 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3197-05/` |
| Status | pending |

## Goal

Prove that **sensor calibration modal** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CALMODAL-01 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-02 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-03 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-04 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-05 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-06 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-07 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-08 | US-IOT-001 | AC-05 | FR-05-001 | Partial |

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
- T1: defined by ticket #3197 test data (Test plan Q-19)
- S2: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CALMODAL-01 | Happy | P1 | 1. T1 taps P1's sensor calibration section. | Opens the correct modal/bottom sheet per design. | `screenshots/01-calmodal-01-t1-taps-p1-s-sensor.png` |
| 2 | TC-3197-CALMODAL-02 | Happy | P1 | 1. Check the modal content. | Has a description for entering reference values and fields for DO, salinity, algae/ORP, alkalinity, pH. | `screenshots/02-calmodal-02-check-the-modal-content.png` |
| 3 | TC-3197-CALMODAL-03 | Happy | P1 | 1. Check each field's placeholder/range/unit. | DO 0.0–30.0 mg/L; salinity 0.0–50.0; ORP/algae 0.0–800.0; alkalinity 0.0–500.0 mg/L; pH 0.0–14.0 per config/design. | `screenshots/03-calmodal-03-check-each-field-s-placeholder.png` |
| 4 | TC-3197-CALMODAL-04 | Happy | P1 | 1. The backend has a current calibration value. | The modal preloads the current value without showing another sensor's data. | `screenshots/04-calmodal-04-the-backend-has-a-current.png` |
| 5 | TC-3197-CALMODAL-05 | Edge | P2 | 1. The backend has no current calibration value. | Shows the placeholder/range; no fake value or 0 is filled in when there is no data. | `screenshots/05-calmodal-05-the-backend-has-no-current.png` |
| 6 | TC-3197-CALMODAL-06 | Negative | P0 | 1. S2 is unmapped, Offline or Error. | Shows the sensor as unavailable and blocks calibration submit. | `screenshots/06-calmodal-06-s2-is-unmapped-offline-or.png` |
| 7 | TC-3197-CALMODAL-07 | Happy | P1 | 1. Tap "Hủy" without changes. | The modal closes, no calibration request is created and the current value is kept. | `screenshots/07-calmodal-07-tap-huy-without-changes.png` |
| 8 | TC-3197-CALMODAL-08 | Edge | P1 | 1. Enter a value, then tap "Hủy"/close. | Discard per design; on exit the backend calibration is unchanged and no request is created. | `screenshots/08-calmodal-08-enter-a-value-then-tap.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3197-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3197-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3197-05/video/TT-3197-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3197-CALMODAL-01 | Opens the correct modal/bottom sheet per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-CALMODAL-02 | Has a description for entering reference values and fields for DO, salinity, algae/ORP, alkalinity, pH. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CALMODAL-03 | DO 0.0–30.0 mg/L; salinity 0.0–50.0; ORP/algae 0.0–800.0; alkalinity 0.0–500.0 mg/L; pH 0.0–14.0 per config/design. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-CALMODAL-04 | The modal preloads the current value without showing another sensor's data. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-CALMODAL-05 | Shows the placeholder/range; no fake value or 0 is filled in when there is no data. | P2 – UI, recovery or minor behaviour |
| 6 | TC-3197-CALMODAL-06 | Shows the sensor as unavailable and blocks calibration submit. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3197-CALMODAL-07 | The modal closes, no calibration request is created and the current value is kept. | P1 – main flow / key acceptance criterion |
| 8 | TC-3197-CALMODAL-08 | Discard per design; on exit the backend calibration is unchanged and no request is created. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3197-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `video/TT-3197-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
