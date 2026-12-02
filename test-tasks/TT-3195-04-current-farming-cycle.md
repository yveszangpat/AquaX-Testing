# TT-3195-04 — #3195 §4.4 Current farming cycle

| | |
|---|---|
| Ticket | #3195 – Pond detail: info, crop, water quality, devices |
| Section | §4.4 Current farming cycle |
| Verifies | US-FP-003, US-FP-004 · AC-02 · FR-02-003, FR-03-007 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 6 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3195-04/` |
| Status | pending |

## Goal

Prove that **current farming cycle** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-CROP-01 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-02 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-03 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-04 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-05 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-06 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-07 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-08 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-09 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |
| TC-3195-CROP-10 | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | Direct |

Story and AC text:

- **US-FP-003** — As an operator, I want pond detail to show current crop context, so that daily decisions use the active crop.
- **US-FP-004** — As an admin, I want to manage crop cycles per pond, so that each production cycle is traceable.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- C1: defined by ticket #3195 test data (Test plan Q-19)
- P1: defined by ticket #3195 test data (Test plan Q-19)
- P2: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-CROP-01 | Happy | P1 | 1. Open P1 with active crop C1. | Shows crop code/year, shrimp type, start date and days of farming. | `screenshots/01-crop-01-open-p1-with-active-crop.png` |
| 2 | TC-3195-CROP-02 | Happy | P1 | 1. Check density, expected biomass and expected harvest date. | Fields with data display per the contract. | `screenshots/02-crop-02-check-density-expected-biomass-and.png` |
| 3 | TC-3195-CROP-03 | Edge | P1 | 1. Check days of farming across a timezone/date boundary. | Days of farming match the data source without timezone drift. | `screenshots/03-crop-03-check-days-of-farming-across.png` |
| 4 | TC-3195-CROP-04 | Negative | P0 | 1. The backend returns two active crops for P1. | Two crops are not shown at once; the inconsistency is handled per policy. | `screenshots/04-crop-04-the-backend-returns-two-active.png` |
| 5 | TC-3195-CROP-05 | Happy | P1 | 1. P1 has no active crop. | Shows "Chưa có vụ nuôi hiện tại" (no current crop); a closed crop is not used as current. | `screenshots/05-crop-05-p1-has-no-active-crop.png` |
| 6 | TC-3195-CROP-06 | Happy | P1 | 1. P1 has only closed crops. | Shows read-only data or an empty current crop per the business rule. | `screenshots/06-crop-06-p1-has-only-closed-crops.png` |
| 7 | TC-3195-CROP-07 | Edge | P2 | 1. Some crop fields are null. | Placeholder/hidden optional fields; the section stays usable. | `screenshots/07-crop-07-some-crop-fields-are-null.png` |
| 8 | TC-3195-CROP-08 | Negative | P0 | 1. The crop response belongs to P2. | A wrong-context crop is not rendered. | `screenshots/08-crop-08-the-crop-response-belongs-to.png` |
| 9 | TC-3195-CROP-09 | Edge | P1 | 1. The crop status changes while the detail is open. | Refresh/resume shows the new status, with no fake update. | `screenshots/09-crop-09-the-crop-status-changes-while.png` |
| 10 | TC-3195-CROP-10 | Happy | P2 | 1. Back/reopen after the crop loaded successfully. | Crop data is not duplicated or lost and still belongs to P1. | `screenshots/10-crop-10-back-reopen-after-the-crop.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3195-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3195-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3195-04/video/TT-3195-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3195-CROP-01 | Shows crop code/year, shrimp type, start date and days of farming. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-CROP-02 | Fields with data display per the contract. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-CROP-03 | Days of farming match the data source without timezone drift. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-CROP-04 | Two crops are not shown at once; the inconsistency is handled per policy. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-CROP-05 | Shows "Chưa có vụ nuôi hiện tại" (no current crop); a closed crop is not used as current. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-CROP-06 | Shows read-only data or an empty current crop per the business rule. | P1 – main flow / key acceptance criterion |
| 7 | TC-3195-CROP-07 | Placeholder/hidden optional fields; the section stays usable. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3195-CROP-08 | A wrong-context crop is not rendered. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3195-CROP-09 | Refresh/resume shows the new status, with no fake update. | P1 – main flow / key acceptance criterion |
| 10 | TC-3195-CROP-10 | Crop data is not duplicated or lost and still belongs to P1. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3195-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `video/TT-3195-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
