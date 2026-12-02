# TT-3197-08 — #3197 §4.8 Loading, error, session and recovery

| | |
|---|---|
| Ticket | #3197 – Manual / automatic device control, sensor calibration |
| Section | §4.8 Loading, error, session and recovery |
| Verifies | US-IOT-006, US-NFR-006 · AC-05, AC-11 · FR-05-006, NFR-11 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 2 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3197-08/` |
| Status | pending |

## Goal

Prove that **loading, error, session and recovery** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-COMMON-01 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | Direct |
| TC-3197-COMMON-02 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | Direct |
| TC-3197-COMMON-03 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | Direct |
| TC-3197-COMMON-04 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | Direct |
| TC-3197-COMMON-05 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | Direct |
| TC-3197-COMMON-06 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | Direct |
| TC-3197-COMMON-07 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | Direct |
| TC-3197-COMMON-08 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | Direct |

Story and AC text:

- **US-IOT-006** — As an operator, I want timeout alerts when devices do not respond, so that failed commands are acted on.
- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-05** — Device control command lifecycle and immutable command log
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-COMMON-01 | Happy | P2 | 1. Open the pond detail while device/sensor data is loading. | A loading state is shown; control/calibration that are not ready cannot be submitted. | `screenshots/01-common-01-open-the-pond-detail-while.png` |
| 2 | TC-3197-COMMON-02 | Negative | P1 | 1. The device API returns timeout/5xx. | The device section shows an error state with Retry; no command is sent without a valid context. | `attachments/02-common-02-the-device-api-returns-timeout.json` |
| 3 | TC-3197-COMMON-03 | Negative | P1 | 1. The sensor/calibration API returns timeout/5xx. | The modal/section shows an error state; no fake value update; retry is allowed. | `attachments/03-common-03-the-sensor-calibration-api-returns.json` |
| 4 | TC-3197-COMMON-04 | Edge | P0 | 1. The session expires while the command/calibration modal is open. | The request is blocked and login is required; the old token is not used. | `screenshots/04-common-04-the-session-expires-while-the.png` |
| 5 | TC-3197-COMMON-05 | Edge | P0 | 1. Access to P1/device/sensor is revoked while the modal is open. | The backend rejects the request and the app shows that permission/context changed. | `screenshots/05-common-05-access-to-p1-device-sensor.png` |
| 6 | TC-3197-COMMON-06 | Negative | P0 | 1. The command succeeds but the UI gets no response; the user taps again. | The app checks command status/idempotency before retry; no duplicate command or fake success. | `screenshots/06-common-06-the-command-succeeds-but-the.png` |
| 7 | TC-3197-COMMON-07 | Edge | P2 | 1. The app goes to background/resumes while a command/calibration is Pending. | The app refreshes the status from the backend and does not arbitrarily reset locally to Success/Failed. | `screenshots/07-common-07-the-app-goes-to-background.png` |
| 8 | TC-3197-COMMON-08 | Happy | P2 | 1. Retry after the cause of the error was fixed. | Retry creates exactly one new request per policy and updates the UI and audit with the correct result. | `screenshots/08-common-08-retry-after-the-cause-of.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3197-08/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3197-08.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3197-08/video/TT-3197-08.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3197-COMMON-01 | A loading state is shown; control/calibration that are not ready cannot be submitted. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3197-COMMON-02 | The device section shows an error state with Retry; no command is sent without a valid context. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-COMMON-03 | The modal/section shows an error state; no fake value update; retry is allowed. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-COMMON-04 | The request is blocked and login is required; the old token is not used. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3197-COMMON-05 | The backend rejects the request and the app shows that permission/context changed. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3197-COMMON-06 | The app checks command status/idempotency before retry; no duplicate command or fake success. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3197-COMMON-07 | The app refreshes the status from the backend and does not arbitrarily reset locally to Success/Failed. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3197-COMMON-08 | Retry creates exactly one new request per policy and updates the UI and audit with the correct result. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3197-08/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3197-08.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-08/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
