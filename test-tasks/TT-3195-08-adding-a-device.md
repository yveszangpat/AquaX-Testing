# TT-3195-08 — #3195 §4.8 Adding a device

| | |
|---|---|
| Ticket | #3195 – Pond detail: info, crop, water quality, devices |
| Section | §4.8 Adding a device |
| Verifies | US-FP-006 · AC-02 · FR-02-005 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 5 · P1 7 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3195-08/` |
| Status | pending |

## Goal

Prove that **adding a device** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-ADD-01 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-02 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-03 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-04 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-05 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-06 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-07 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-08 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-09 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-10 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-11 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-12 | US-FP-006 | AC-02 | FR-02-005 | Direct |

Story and AC text:

- **US-FP-006** — As an admin, I want to assign sensors and devices to ponds, so that monitoring and commands are linked to the right pond.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- T2: defined by ticket #3195 test data (Test plan Q-19)
- D4: defined by ticket #3195 test data (Test plan Q-19)
- P1: defined by ticket #3195 test data (Test plan Q-19)
- P2: defined by ticket #3195 test data (Test plan Q-19)
- C1: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-ADD-01 | Happy | P1 | 1. Check the end of the device list. | The "Thêm thiết bị" (add device) button shows per design if the user has permission. | `screenshots/01-add-01-check-the-end-of-the.png` |
| 2 | TC-3195-ADD-02 | Negative | P1 | 1. T2 without permission opens the section. | The button is hidden/disabled or the backend blocks the request. | `screenshots/02-add-02-t2-without-permission-opens-the.png` |
| 3 | TC-3195-ADD-03 | Happy | P1 | 1. Tap "Thêm thiết bị". | The add-device modal opens per the technical design. | `screenshots/03-add-03-tap-them-thiet-bi.png` |
| 4 | TC-3195-ADD-04 | Happy | P1 | 1. Check the modal fields. | Has the minimum fields needed to identify deviceId and its identity/type per the contract. | `screenshots/04-add-04-check-the-modal-fields.png` |
| 5 | TC-3195-ADD-05 | Negative | P1 | 1. Leave the device identifier/required fields empty and confirm. | Validation at the field; no mapping is created. | `screenshots/05-add-05-leave-the-device-identifier-required.png` |
| 6 | TC-3195-ADD-06 | Happy | P0 | 1. Enter a valid, existing, not-yet-assigned D4 and confirm. | D4 is assigned to P1, appears with the latest backend status, and the count refreshes. | `screenshots/06-add-06-enter-a-valid-existing-not.png` |
| 7 | TC-3195-ADD-07 | Negative | P0 | 1. Enter a device that does not exist, is locked or is not eligible. | The backend rejects it, an error shows, and no fake item is added. | `screenshots/07-add-07-enter-a-device-that-does.png` |
| 8 | TC-3195-ADD-08 | Negative | P0 | 1. Enter a device already assigned to P1. | No duplicate mapping is created; a suitable error is shown. | `screenshots/08-add-08-enter-a-device-already-assigned.png` |
| 9 | TC-3195-ADD-09 | Negative | P0 | 1. Enter a device belonging to P2/outside scope. | Backend/client block it; out-of-scope devices are not assigned. | `screenshots/09-add-09-enter-a-device-belonging-to.png` |
| 10 | TC-3195-ADD-10 | Happy | P1 | 1. Tap "Hủy"/close the modal after entering data. | The modal closes and no device–pond mapping is created. | `screenshots/10-add-10-tap-huy-close-the-modal.png` |
| 11 | TC-3195-ADD-11 | Negative | P1 | 1. The add-device API fails/times out. | The modal keeps the input and shows error/retry; the list has no fake item. | `attachments/11-add-11-the-add-device-api-fails.json` |
| 12 | TC-3195-ADD-12 | Edge | P0 | 1. The device is assigned by C1 while the modal is open. | The backend returns conflict/duplicate; the app does not overwrite and asks to refresh. | `screenshots/12-add-12-the-device-is-assigned-by.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3195-08/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3195-08.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3195-08/video/TT-3195-08.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3195-ADD-01 | The "Thêm thiết bị" (add device) button shows per design if the user has permission. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-ADD-02 | The button is hidden/disabled or the backend blocks the request. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-ADD-03 | The add-device modal opens per the technical design. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-ADD-04 | Has the minimum fields needed to identify deviceId and its identity/type per the contract. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-ADD-05 | Validation at the field; no mapping is created. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-ADD-06 | D4 is assigned to P1, appears with the latest backend status, and the count refreshes. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3195-ADD-07 | The backend rejects it, an error shows, and no fake item is added. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3195-ADD-08 | No duplicate mapping is created; a suitable error is shown. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3195-ADD-09 | Backend/client block it; out-of-scope devices are not assigned. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3195-ADD-10 | The modal closes and no device–pond mapping is created. | P1 – main flow / key acceptance criterion |
| 11 | TC-3195-ADD-11 | The modal keeps the input and shows error/retry; the list has no fake item. | P1 – main flow / key acceptance criterion |
| 12 | TC-3195-ADD-12 | The backend returns conflict/duplicate; the app does not overwrite and asks to refresh. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3195-08/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-08.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-08/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
