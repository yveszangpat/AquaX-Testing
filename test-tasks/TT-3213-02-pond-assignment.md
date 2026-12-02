# TT-3213-02 — #3213 §4.2 Pond assignment

| | |
|---|---|
| Ticket | #3213 – Assign ponds, suspend, activate, delete pond assistant |
| Section | §4.2 Pond assignment |
| Verifies | US-AU-006, US-AU-007 · AC-01, AC-02 · FR-01-005, FR-02-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 3 · P1 17 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 20 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3213-02/` |
| Status | pending |

## Goal

Prove that **pond assignment** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-ASSIGN-01 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-02 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-03 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-04 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-05 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-06 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-07 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-08 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-09 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-10 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-11 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-12 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-13 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-14 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-15 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-16 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-17 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-18 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-19 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-20 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- O1: defined by ticket #3213 test data (Test plan Q-19)
- S1: defined by ticket #3213 test data (Test plan Q-19)
- A1: defined by ticket #3213 test data (Test plan Q-19)
- F1: defined by ticket #3213 test data (Test plan Q-19)
- P2: defined by ticket #3213 test data (Test plan Q-19)
- C1: defined by ticket #3213 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-ASSIGN-01 | Happy | P1 | 1. O1 taps "Gán hồ" on card S1. | Opens the modal for the correct assistant, with the member's name and the title "Gán hồ nuôi" (assign ponds). | `screenshots/01-assign-01-o1-taps-gan-ho-on.png` |
| 2 | TC-3213-ASSIGN-02 | Happy | P1 | 1. Open the modal with F1 having 4 ponds and assignment A1. | All in-scope farms/ponds are listed. Assigned ponds are checked; others unchecked. | `screenshots/02-assign-02-open-the-modal-with-f1.png` |
| 3 | TC-3213-ASSIGN-03 | Happy | P1 | 1. Check farm names, pond names and related information in the modal. | Data is in the right context; no ponds outside O1 or deleted ponds are shown. | `screenshots/03-assign-03-check-farm-names-pond-names.png` |
| 4 | TC-3213-ASSIGN-04 | Happy | P1 | 1. Select an unchecked pond. | The pond becomes checked; the farm count and total selected increase by exactly 1. | `screenshots/04-assign-04-select-an-unchecked-pond.png` |
| 5 | TC-3213-ASSIGN-05 | Happy | P1 | 1. Deselect a checked pond. | The pond becomes unchecked; the farm count and total decrease by exactly 1. | `screenshots/05-assign-05-deselect-a-checked-pond.png` |
| 6 | TC-3213-ASSIGN-06 | Happy | P1 | 1. Tap the farm-level checkbox when no pond is selected. | All ponds in the farm are selected; the farm shows fully selected with the full count, e.g. 4/4. | `screenshots/06-assign-06-tap-the-farm-level-checkbox.png` |
| 7 | TC-3213-ASSIGN-07 | Happy | P1 | 1. Tap the farm-level checkbox when all ponds are selected. | All ponds in the farm are deselected; the farm shows unselected and 0/4. | `screenshots/07-assign-07-tap-the-farm-level-checkbox.png` |
| 8 | TC-3213-ASSIGN-08 | Happy | P1 | 1. Select some ponds of F1, e.g. 2/4. | The farm checkbox is indeterminate, shows 2/4 and does not look fully selected. | `screenshots/08-assign-08-select-some-ponds-of-f1.png` |
| 9 | TC-3213-ASSIGN-09 | Edge | P1 | 1. Select ponds one by one from 0/4 → 1/4 → 2/4 → 4/4. | Farm state and count update correctly after each change. | `screenshots/09-assign-09-select-ponds-one-by-one.png` |
| 10 | TC-3213-ASSIGN-10 | Edge | P1 | 1. Deselect ponds one by one from 4/4 → 3/4 → 0/4. | The state moves correctly from full to partial to unselected. | `screenshots/10-assign-10-deselect-ponds-one-by-one.png` |
| 11 | TC-3213-ASSIGN-11 | Happy | P1 | 1. Select ponds in several farms. | Each farm shows its selected count; the modal total equals the sum of the farms. | `screenshots/11-assign-11-select-ponds-in-several-farms.png` |
| 12 | TC-3213-ASSIGN-12 | Happy | P1 | 1. Deselect all ponds to create a 0-pond assignment, where policy allows. | The Save button works; the system treats it as a valid empty assignment, not as deleting the member. | `screenshots/12-assign-12-deselect-all-ponds-to-create.png` |
| 13 | TC-3213-ASSIGN-13 | Negative | P1 | 1. Deselect all ponds when policy does not allow 0 ponds or the member has a mandatory constraint. | Saving is blocked or a clear reason is shown. The old assignment is unchanged. | `screenshots/13-assign-13-deselect-all-ponds-when-policy.png` |
| 14 | TC-3213-ASSIGN-14 | Happy | P1 | 1. Tap "Hủy" (cancel) after changing several checkboxes. | The modal closes. The backend assignment and member card still show A1. | `screenshots/14-assign-14-tap-huy-cancel-after-changing.png` |
| 15 | TC-3213-ASSIGN-15 | Happy | P1 | 1. Close the modal with close/back after changing checkboxes. | Same as Cancel; no mutation is sent and the assignment is unchanged. | `screenshots/15-assign-15-close-the-modal-with-close.png` |
| 16 | TC-3213-ASSIGN-16 | Happy | P1 | 1. Choose a valid assignment and tap "Lưu phân công" (save assignment) once. | The backend saves the correct pond list, the modal closes and the card shows the new assignment and total. | `screenshots/16-assign-16-choose-a-valid-assignment-and.png` |
| 17 | TC-3213-ASSIGN-17 | Happy/API | P0 | 1. Select ponds in several farms, then check the request/database after saving.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | All ponds are saved, with no duplicate assignments, correct farmId/pondId/memberId, and no item lost by ordering. | `attachments/17-assign-17-select-ponds-in-several-farms.json`<br>`attachments/18-assign-17-api-response.json` |
| 18 | TC-3213-ASSIGN-18 | Negative | P0 | 1. While the modal is open, P2 is deleted or removed from scope; tap Save. | The app removes the invalid pond or asks to refresh. No assignment pointing to a non-existent/out-of-scope pond is saved. | `screenshots/19-assign-18-while-the-modal-is-open.png` |
| 19 | TC-3213-ASSIGN-19 | Negative | P1 | 1. The save-assignment API returns 4xx/5xx/timeout. | The modal keeps the current selection, shows an error and allows retry. The card does not show a fake success. | `attachments/20-assign-19-the-save-assignment-api-returns.json` |
| 20 | TC-3213-ASSIGN-20 | Edge | P0 | 1. C1 updates S1's assignment while O1 is editing the modal; then O1 taps Save. | The backend returns a conflict or applies optimistic concurrency per contract. C1's change is not blindly overwritten. | `screenshots/21-assign-20-c1-updates-s1-s-assignment.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3213-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3213-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3213-02/video/TT-3213-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3213-ASSIGN-01 | Opens the modal for the correct assistant, with the member's name and the title "Gán hồ nuôi" (assign ponds). | P1 – main flow / key acceptance criterion |
| 2 | TC-3213-ASSIGN-02 | All in-scope farms/ponds are listed. Assigned ponds are checked; others unchecked. | P1 – main flow / key acceptance criterion |
| 3 | TC-3213-ASSIGN-03 | Data is in the right context; no ponds outside O1 or deleted ponds are shown. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-ASSIGN-04 | The pond becomes checked; the farm count and total selected increase by exactly 1. | P1 – main flow / key acceptance criterion |
| 5 | TC-3213-ASSIGN-05 | The pond becomes unchecked; the farm count and total decrease by exactly 1. | P1 – main flow / key acceptance criterion |
| 6 | TC-3213-ASSIGN-06 | All ponds in the farm are selected; the farm shows fully selected with the full count, e.g. 4/4. | P1 – main flow / key acceptance criterion |
| 7 | TC-3213-ASSIGN-07 | All ponds in the farm are deselected; the farm shows unselected and 0/4. | P1 – main flow / key acceptance criterion |
| 8 | TC-3213-ASSIGN-08 | The farm checkbox is indeterminate, shows 2/4 and does not look fully selected. | P1 – main flow / key acceptance criterion |
| 9 | TC-3213-ASSIGN-09 | Farm state and count update correctly after each change. | P1 – main flow / key acceptance criterion |
| 10 | TC-3213-ASSIGN-10 | The state moves correctly from full to partial to unselected. | P1 – main flow / key acceptance criterion |
| 11 | TC-3213-ASSIGN-11 | Each farm shows its selected count; the modal total equals the sum of the farms. | P1 – main flow / key acceptance criterion |
| 12 | TC-3213-ASSIGN-12 | The Save button works; the system treats it as a valid empty assignment, not as deleting the member. | P1 – main flow / key acceptance criterion |
| 13 | TC-3213-ASSIGN-13 | Saving is blocked or a clear reason is shown. The old assignment is unchanged. | P1 – main flow / key acceptance criterion |
| 14 | TC-3213-ASSIGN-14 | The modal closes. The backend assignment and member card still show A1. | P1 – main flow / key acceptance criterion |
| 15 | TC-3213-ASSIGN-15 | Same as Cancel; no mutation is sent and the assignment is unchanged. | P1 – main flow / key acceptance criterion |
| 16 | TC-3213-ASSIGN-16 | The backend saves the correct pond list, the modal closes and the card shows the new assignment and total. | P1 – main flow / key acceptance criterion |
| 17 | TC-3213-ASSIGN-17 | All ponds are saved, with no duplicate assignments, correct farmId/pondId/memberId, and no item lost by ordering. | P0 – blocks access or exposes out-of-scope data |
| 18 | TC-3213-ASSIGN-18 | The app removes the invalid pond or asks to refresh. No assignment pointing to a non-existent/out-of-scope pond is saved. | P0 – blocks access or exposes out-of-scope data |
| 19 | TC-3213-ASSIGN-19 | The modal keeps the current selection, shows an error and allows retry. The card does not show a fake success. | P1 – main flow / key acceptance criterion |
| 20 | TC-3213-ASSIGN-20 | The backend returns a conflict or applies optimistic concurrency per contract. C1's change is not blindly overwritten. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3213-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 20 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (21 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
