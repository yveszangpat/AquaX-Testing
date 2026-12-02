# TT-3196-01 — #3196 §4.1 Permission and data scope

| | |
|---|---|
| Ticket | #3196 – Pond detail for on-site technicians, data scope |
| Section | §4.1 Permission and data scope |
| Verifies | US-AU-006, US-AU-007, US-NFR-001 · AC-01 · FR-01-005, NFR-05 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 8 · P1 0 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3196-01/` |
| Status | pending |

## Goal

Prove that **permission and data scope** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-ACCESS-01 | US-AU-007, US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3196-ACCESS-02 | US-AU-007, US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3196-ACCESS-03 | US-AU-007, US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3196-ACCESS-04 | US-AU-007, US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3196-ACCESS-05 | US-AU-007, US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3196-ACCESS-06 | US-AU-007, US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3196-ACCESS-07 | US-AU-007, US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3196-ACCESS-08 | US-AU-007, US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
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

- P1: defined by ticket #3196 test data (Test plan Q-19)
- T1: defined by ticket #3196 test data (Test plan Q-19)
- T2: defined by ticket #3196 test data (Test plan Q-19)
- P2: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-ACCESS-01 | Happy | P0 | 1. T1 opens P1's detail from "Ao nuôi của tôi" (my ponds). | Loads the correct P1 data within T1's scope. | `screenshots/01-access-01-t1-opens-p1-s-detail.png` |
| 2 | TC-3196-ACCESS-02 | Negative | P0 | 1. T2 uses navigation/deep link to open P1. | The app blocks access or shows a permission error; P1 data is not rendered. | `screenshots/02-access-02-t2-uses-navigation-deep-link.png` |
| 3 | TC-3196-ACCESS-03 | Negative | P0 | 1. T1 edits the route/deep link from P1 to P2. | Backend/client block it; P2's header, crop, water, devices, alerts or incidents are not returned/rendered. | `screenshots/03-access-03-t1-edits-the-route-deep.png` |
| 4 | TC-3196-ACCESS-04 | Negative | P0 | 1. T1 calls P2's detail API directly or changes pondId in the request. | The backend enforces the assignment and returns an error/not found per policy. | `attachments/04-access-04-t1-calls-p2-s-detail.json` |
| 5 | TC-3196-ACCESS-05 | Negative | P0 | 1. Use cache/preload/back stack to view P2 after the assignment was revoked. | Cache does not bypass permission; P2 data is not shown. | `screenshots/05-access-05-use-cache-preload-back-stack.png` |
| 6 | TC-3196-ACCESS-06 | Edge | P0 | 1. T1 is on P1's detail, the assignment is revoked, then refresh/resume. | The app updates to the new scope, blocks the detail data and shows that the pond is no longer in scope. | `screenshots/06-access-06-t1-is-on-p1-s.png` |
| 7 | TC-3196-ACCESS-07 | Edge | P0 | 1. P1's assignment changes while some section APIs are pending. | Old responses are not rendered if the scope is no longer valid; P1/P2 data are not mixed. | `screenshots/07-access-07-p1-s-assignment-changes-while.png` |
| 8 | TC-3196-ACCESS-08 | Negative | P0 | 1. T1's session expires on the detail screen. | The app asks to log in again; the old token or another user's cache is not used. | `screenshots/08-access-08-t1-s-session-expires-on.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3196-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3196-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3196-01/video/TT-3196-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3196-ACCESS-01 | Loads the correct P1 data within T1's scope. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3196-ACCESS-02 | The app blocks access or shows a permission error; P1 data is not rendered. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3196-ACCESS-03 | Backend/client block it; P2's header, crop, water, devices, alerts or incidents are not returned/rendered. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3196-ACCESS-04 | The backend enforces the assignment and returns an error/not found per policy. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3196-ACCESS-05 | Cache does not bypass permission; P2 data is not shown. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3196-ACCESS-06 | The app updates to the new scope, blocks the detail data and shows that the pond is no longer in scope. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3196-ACCESS-07 | Old responses are not rendered if the scope is no longer valid; P1/P2 data are not mixed. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3196-ACCESS-08 | The app asks to log in again; the old token or another user's cache is not used. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3196-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
