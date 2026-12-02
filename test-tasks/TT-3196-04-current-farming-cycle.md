# TT-3196-04 — #3196 §4.4 Current farming cycle

| | |
|---|---|
| Ticket | #3196 – Pond detail for on-site technicians, data scope |
| Section | §4.4 Current farming cycle |
| Verifies | US-FP-003 · AC-03 · FR-02-003, FR-03-007 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3196-04/` |
| Status | pending |

## Goal

Prove that **current farming cycle** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-CROP-01 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-02 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-03 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-04 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-05 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-06 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-07 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-08 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-09 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-10 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |

Story and AC text:

- **US-FP-003** — As an operator, I want pond detail to show current crop context, so that daily decisions use the active crop.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- C1: defined by ticket #3196 test data (Test plan Q-19)
- P1: defined by ticket #3196 test data (Test plan Q-19)
- C2: defined by ticket #3196 test data (Test plan Q-19)
- C3: defined by ticket #3196 test data (Test plan Q-19)
- P2: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-CROP-01 | Happy | P1 | 1. Open P1 with active crop C1. | The section shows crop code/year, shrimp type, start date and current days of farming. | `screenshots/01-crop-01-open-p1-with-active-crop.png` |
| 2 | TC-3196-CROP-02 | Happy | P1 | 1. Check C1's density, expected biomass and expected harvest date. | Fields with data display per the contract. | `screenshots/02-crop-02-check-c1-s-density-expected.png` |
| 3 | TC-3196-CROP-03 | Happy | P1 | 1. Compare days of farming with the start date, timezone and backend. | Days of farming match the data source, with no timezone drift or double counting. | `screenshots/03-crop-03-compare-days-of-farming-with.png` |
| 4 | TC-3196-CROP-04 | Edge | P1 | 1. The backend returns two active crops for the same P1. | The app does not show two crops at once; it follows the contract/error policy and logs the inconsistency if applicable. | `screenshots/04-crop-04-the-backend-returns-two-active.png` |
| 5 | TC-3196-CROP-05 | Happy | P1 | 1. Open P1 with no active crop, like C2. | Shows "Chưa có vụ nuôi hiện tại"/empty state; a closed crop is not used as the current crop. | `screenshots/05-crop-05-open-p1-with-no-active.png` |
| 6 | TC-3196-CROP-06 | Happy | P1 | 1. Open P1 with only closed crop C3. | Data is shown read-only or the current crop is empty per the business rule; C3 is not treated as active. | `screenshots/06-crop-06-open-p1-with-only-closed.png` |
| 7 | TC-3196-CROP-07 | Edge | P2 | 1. Some crop fields are null. | Optional fields use placeholders/are hidden; the section still shows the other fields. | `screenshots/07-crop-07-some-crop-fields-are-null.png` |
| 8 | TC-3196-CROP-08 | Negative | P0 | 1. The crop API returns a crop of P2/another pond. | The app does not render a wrong-context crop. | `attachments/08-crop-08-the-crop-api-returns-a.json` |
| 9 | TC-3196-CROP-09 | Edge | P1 | 1. The crop status changes while the detail is open. | Refresh/resume shows the new status; no fake update before the backend. | `screenshots/09-crop-09-the-crop-status-changes-while.png` |
| 10 | TC-3196-CROP-10 | Happy | P2 | 1. Back/refresh after crop data loaded successfully. | The crop section is not duplicated, loses no data and stays on P1. | `screenshots/10-crop-10-back-refresh-after-crop-data.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3196-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3196-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3196-04/video/TT-3196-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3196-CROP-01 | The section shows crop code/year, shrimp type, start date and current days of farming. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-CROP-02 | Fields with data display per the contract. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-CROP-03 | Days of farming match the data source, with no timezone drift or double counting. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-CROP-04 | The app does not show two crops at once; it follows the contract/error policy and logs the inconsistency if applicable. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-CROP-05 | Shows "Chưa có vụ nuôi hiện tại"/empty state; a closed crop is not used as the current crop. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-CROP-06 | Data is shown read-only or the current crop is empty per the business rule; C3 is not treated as active. | P1 – main flow / key acceptance criterion |
| 7 | TC-3196-CROP-07 | Optional fields use placeholders/are hidden; the section still shows the other fields. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-CROP-08 | The app does not render a wrong-context crop. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3196-CROP-09 | Refresh/resume shows the new status; no fake update before the backend. | P1 – main flow / key acceptance criterion |
| 10 | TC-3196-CROP-10 | The crop section is not duplicated, loses no data and stays on P1. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3196-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
