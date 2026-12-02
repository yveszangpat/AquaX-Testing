# TT-3198-01 — #3198 §4.1 Scope, data loading and screen preserved

| | |
|---|---|
| Ticket | #3198 – Fault report from a device, photo attachments |
| Section | §4.1 Scope, data loading and screen preserved |
| Verifies | US-AU-006, US-NFR-001 · AC-01 · NFR-05 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 6 · P1 2 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3198-01/` |
| Status | pending |

## Goal

Prove that **scope, data loading and screen preserved** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-SCOPE-01 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-02 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-03 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-04 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-05 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-06 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-07 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-08 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3198 test data (Test plan Q-19)
- U1: defined by ticket #3198 test data (Test plan Q-19)
- D3: defined by ticket #3198 test data (Test plan Q-19)
- P2: defined by ticket #3198 test data (Test plan Q-19)
- U2: defined by ticket #3198 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-SCOPE-01 | Happy | P0 | 1. U1 opens P1's detail. | The "Thiết bị & Cảm biến" (devices & sensors) section shows only devices/sensors assigned to P1 and within U1's scope. | `screenshots/01-scope-01-u1-opens-p1-s-detail.png` |
| 2 | TC-3198-SCOPE-02 | Negative | P0 | 1. Use a deep link/request changing pondId to P2 or device D3. | Backend/client block access; out-of-scope devices or a wrong-context ticket modal are not rendered. | `attachments/02-scope-02-use-a-deep-link-request.json` |
| 3 | TC-3198-SCOPE-03 | Negative | P0 | 1. Mock the API returning D3 in P1's list. | The client does not render D3; the wrong-scope data is logged per the monitoring policy if any. | `attachments/03-scope-03-mock-the-api-returning-d3.json` |
| 4 | TC-3198-SCOPE-04 | Happy | P1 | 1. Open P1's detail and check the sections other than devices & sensors. | Other sections keep their layout, data and behaviour; only the changes needed for the task. | `screenshots/04-scope-04-open-p1-s-detail-and.png` |
| 5 | TC-3198-SCOPE-05 | Negative | P0 | 1. U2 without ticket-creation permission taps a device icon or calls the create API. | The icon/action is hidden/disabled or the backend rejects it; no ticket is created. | `attachments/05-scope-05-u2-without-ticket-creation-permission.json` |
| 6 | TC-3198-SCOPE-06 | Edge | P0 | 1. D3 is deleted/revoked after the section loaded but before the modal opens. | The app does not open the submit form for D3, or shows the device is no longer available. | `screenshots/06-scope-06-d3-is-deleted-revoked-after.png` |
| 7 | TC-3198-SCOPE-07 | Edge | P1 | 1. P1's assignment changes while the modal/request is being processed. | The request checks the latest scope; no ticket is created for a context no longer permitted. | `attachments/07-scope-07-p1-s-assignment-changes-while.json` |
| 8 | TC-3198-SCOPE-08 | Negative | P0 | 1. The user tries to pass a different requester in the create-ticket request. | The backend ignores/rejects the fake requester; the requester must be the logged-in U1. | `attachments/08-scope-08-the-user-tries-to-pass.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3198-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3198-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3198-01/video/TT-3198-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3198-SCOPE-01 | The "Thiết bị & Cảm biến" (devices & sensors) section shows only devices/sensors assigned to P1 and within U1's scope. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3198-SCOPE-02 | Backend/client block access; out-of-scope devices or a wrong-context ticket modal are not rendered. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3198-SCOPE-03 | The client does not render D3; the wrong-scope data is logged per the monitoring policy if any. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3198-SCOPE-04 | Other sections keep their layout, data and behaviour; only the changes needed for the task. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-SCOPE-05 | The icon/action is hidden/disabled or the backend rejects it; no ticket is created. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3198-SCOPE-06 | The app does not open the submit form for D3, or shows the device is no longer available. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3198-SCOPE-07 | The request checks the latest scope; no ticket is created for a context no longer permitted. | P1 – main flow / key acceptance criterion |
| 8 | TC-3198-SCOPE-08 | The backend ignores/rejects the fake requester; the requester must be the logged-in U1. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3198-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
