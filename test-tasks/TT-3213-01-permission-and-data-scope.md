# TT-3213-01 — #3213 §4.1 Permission and data scope

| | |
|---|---|
| Ticket | #3213 – Assign ponds, suspend, activate, delete pond assistant |
| Section | §4.1 Permission and data scope |
| Verifies | US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 7 · P1 1 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3213-01/` |
| Status | pending |

## Goal

Prove that **permission and data scope** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-AUTH-01 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-02 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-03 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-04 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-05 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-06 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-07 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-08 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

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
- O2: defined by ticket #3213 test data (Test plan Q-19)
- P3: defined by ticket #3213 test data (Test plan Q-19)
- S1: defined by ticket #3213 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-AUTH-01 | Happy | P0 | 1. Log in as O1, open the assistant list and perform the permitted actions. | "Gán hồ", "Tạm dừng" (suspend), "Kích hoạt" (activate) and "Xóa" open the correct flow for the member's status. | `screenshots/01-auth-01-log-in-as-o1-open.png` |
| 2 | TC-3213-AUTH-02 | Negative | P0 | 1. Log in as O2, open a member card and try the actions through the UI. | Actions are hidden/disabled or a permission error shows. Seeing the card does not imply permission. | `screenshots/02-auth-02-log-in-as-o2-open.png` |
| 3 | TC-3213-AUTH-03 | Negative/API | P0 | 1. Use O2's token to call the assign, deactivate, activate and delete APIs. | The backend rejects every unpermitted request. Assignments and statuses are unchanged. | `screenshots/03-auth-03-use-o2-s-token-to.png` |
| 4 | TC-3213-AUTH-04 | Negative | P0 | 1. O1 opens the assign-pond modal for a member but passes an out-of-scope farm/pond. | Out-of-scope ponds do not appear or cannot be selected. The backend also rejects a modified request. | `screenshots/04-auth-04-o1-opens-the-assign-pond.png` |
| 5 | TC-3213-AUTH-05 | Negative/API | P0 | 1. Call the API to assign P3 to S1 by editing pondId/farmId in the request. | The backend returns a scope/permission error. No out-of-scope assignment is created and the card is not falsely updated. | `attachments/05-auth-05-call-the-api-to-assign.json` |
| 6 | TC-3213-AUTH-06 | Edge | P0 | 1. Open the modal as O1, then change O1's management permission or farm scope before saving. | The backend checks the latest permission/scope. The request is rejected or only the still-valid part is saved per contract. | `screenshots/06-auth-06-open-the-modal-as-o1.png` |
| 7 | TC-3213-AUTH-07 | Negative | P0 | 1. Use a deep link/cache to open an action for a member outside O1's scope. | The app blocks access. Cache or deep link do not bypass permission. | `screenshots/07-auth-07-use-a-deep-link-cache.png` |
| 8 | TC-3213-AUTH-08 | Happy | P1 | 1. Check with O1 managing several farms and ponds. | The modal shows only the farms/ponds O1 may manage; assignments do not mix other farms' data. | `screenshots/08-auth-08-check-with-o1-managing-several.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3213-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3213-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3213-01/video/TT-3213-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3213-AUTH-01 | "Gán hồ", "Tạm dừng" (suspend), "Kích hoạt" (activate) and "Xóa" open the correct flow for the member's status. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3213-AUTH-02 | Actions are hidden/disabled or a permission error shows. Seeing the card does not imply permission. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3213-AUTH-03 | The backend rejects every unpermitted request. Assignments and statuses are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3213-AUTH-04 | Out-of-scope ponds do not appear or cannot be selected. The backend also rejects a modified request. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3213-AUTH-05 | The backend returns a scope/permission error. No out-of-scope assignment is created and the card is not falsely updated. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3213-AUTH-06 | The backend checks the latest permission/scope. The request is rejected or only the still-valid part is saved per contract. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3213-AUTH-07 | The app blocks access. Cache or deep link do not bypass permission. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3213-AUTH-08 | The modal shows only the farms/ponds O1 may manage; assignments do not mix other farms' data. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3213-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
