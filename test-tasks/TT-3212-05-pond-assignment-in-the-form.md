# TT-3212-05 — #3212 §4.5 Pond assignment in the form

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.5 Pond assignment in the form |
| Verifies | US-AU-006, US-AU-007 · AC-01, AC-02 · FR-01-005, FR-02-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 10 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-05/` |
| Status | pending |

## Goal

Prove that **pond assignment in the form** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-ASSIGN-01 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-02 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-03 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-04 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-05 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-06 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-07 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-08 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-09 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-10 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-11 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-12 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- O1: defined by ticket #3212 test data (Test plan Q-19)
- F1: defined by ticket #3212 test data (Test plan Q-19)
- P3: defined by ticket #3212 test data (Test plan Q-19)
- P1: defined by ticket #3212 test data (Test plan Q-19)
- S1: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-ASSIGN-01 | Happy | P1 | 1. Open the "Phân công hồ nuôi" (pond assignment) section on the Add form. | Only farms/ponds in O1's scope are shown. No pond is selected by default. | `screenshots/01-assign-01-open-the-phan-cong-ho.png` |
| 2 | TC-3212-ASSIGN-02 | Happy | P1 | 1. Create an account with 0 ponds and valid required fields. | The section shows "Chưa chọn hồ" (no pond selected) or equivalent; submit is still allowed. | `screenshots/02-assign-02-create-an-account-with-0.png` |
| 3 | TC-3212-ASSIGN-03 | Happy | P0 | 1. After creating with no pond, use the assistant's session to request pond data. | The account exists but has no pond access until assigned. | `attachments/03-assign-03-after-creating-with-no-pond.json` |
| 4 | TC-3212-ASSIGN-04 | Happy | P1 | 1. Select ponds of F1 one by one. | Each pond becomes checked; the farm count and total pond count update correctly. | `screenshots/04-assign-04-select-ponds-of-f1-one.png` |
| 5 | TC-3212-ASSIGN-05 | Happy | P1 | 1. Tick the farm checkbox when no pond is selected. | All ponds in the farm are selected, the farm shows as fully selected and displays 4/4. | `screenshots/05-assign-05-tick-the-farm-checkbox-when.png` |
| 6 | TC-3212-ASSIGN-06 | Happy | P1 | 1. Select 1 or 2 of F1's 4 ponds. | The farm checkbox is indeterminate, shows 1/4 or 2/4, and the total is correct. | `screenshots/06-assign-06-select-1-or-2-of.png` |
| 7 | TC-3212-ASSIGN-07 | Happy | P1 | 1. Deselect all ponds in F1. | The farm returns to 0/4/unselected; the form can still be submitted if policy allows 0 ponds. | `screenshots/07-assign-07-deselect-all-ponds-in-f1.png` |
| 8 | TC-3212-ASSIGN-08 | Happy | P1 | 1. Select ponds from several farms in O1's scope. | Several farms can be selected; the total pond count is the sum over the farms. | `screenshots/08-assign-08-select-ponds-from-several-farms.png` |
| 9 | TC-3212-ASSIGN-09 | Negative | P0 | 1. The API returns, or the client tries to select, P3 outside scope. | P3 is not shown/cannot be selected; the backend rejects a modified request. | `attachments/09-assign-09-the-api-returns-or-the.json` |
| 10 | TC-3212-ASSIGN-10 | Edge | P1 | 1. P1 is deleted/revoked while the form is open, then submit. | The app removes P1 from the selection or asks to refresh; no non-existent/out-of-scope assignment is saved. | `screenshots/10-assign-10-p1-is-deleted-revoked-while.png` |
| 11 | TC-3212-ASSIGN-11 | Edge | P1 | 1. The Edit form of S1 preloads current assignments; then deselect some/all ponds. | The selection reflects the change; saving removes the corresponding access but keeps activity history. | `screenshots/11-assign-11-the-edit-form-of-s1.png` |
| 12 | TC-3212-ASSIGN-12 | Negative | P1 | 1. The assignment API returns an error/timeout on submit. | The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry. | `attachments/12-assign-12-the-assignment-api-returns-an.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-05/video/TT-3212-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-ASSIGN-01 | Only farms/ponds in O1's scope are shown. No pond is selected by default. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-ASSIGN-02 | The section shows "Chưa chọn hồ" (no pond selected) or equivalent; submit is still allowed. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-ASSIGN-03 | The account exists but has no pond access until assigned. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3212-ASSIGN-04 | Each pond becomes checked; the farm count and total pond count update correctly. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-ASSIGN-05 | All ponds in the farm are selected, the farm shows as fully selected and displays 4/4. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-ASSIGN-06 | The farm checkbox is indeterminate, shows 1/4 or 2/4, and the total is correct. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-ASSIGN-07 | The farm returns to 0/4/unselected; the form can still be submitted if policy allows 0 ponds. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-ASSIGN-08 | Several farms can be selected; the total pond count is the sum over the farms. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-ASSIGN-09 | P3 is not shown/cannot be selected; the backend rejects a modified request. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3212-ASSIGN-10 | The app removes P1 from the selection or asks to refresh; no non-existent/out-of-scope assignment is saved. | P1 – main flow / key acceptance criterion |
| 11 | TC-3212-ASSIGN-11 | The selection reflects the change; saving removes the corresponding access but keeps activity history. | P1 – main flow / key acceptance criterion |
| 12 | TC-3212-ASSIGN-12 | The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3212-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
