# TT-3211-01 — #3211 §4.1 Access rights and data scope

| | |
|---|---|
| Ticket | #3211 – Pond assistant & technician list |
| Section | §4.1 Access rights and data scope |
| Verifies | US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 8 · P1 0 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3211-01/` |
| Status | pending |

## Goal

Prove that **access rights and data scope** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-AUTH-01 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3211-AUTH-02 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3211-AUTH-03 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3211-AUTH-04 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3211-AUTH-05 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3211-AUTH-06 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3211-AUTH-07 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3211-AUTH-08 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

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

- O1: defined by ticket #3211 test data (Test plan Q-19)
- O2: defined by ticket #3211 test data (Test plan Q-19)
- A1: defined by ticket #3211 test data (Test plan Q-19)
- A2: defined by ticket #3211 test data (Test plan Q-19)
- T1: defined by ticket #3211 test data (Test plan Q-19)
- T2: defined by ticket #3211 test data (Test plan Q-19)
- X1: defined by ticket #3211 test data (Test plan Q-19)
- P3: defined by ticket #3211 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-AUTH-01 | Happy | P0 | 1. O1 logs in and opens the "Hỗ trợ & Kỹ thuật" (Support & Technical) area. | The screen opens and loads the member list within O1's scope. | `screenshots/01-auth-01-o1-logs-in-and-opens.png` |
| 2 | TC-3211-AUTH-02 | Negative | P0 | 1. O2 tries to open the area through navigation. | The app blocks access, hides the module or shows a permission error per policy. | `screenshots/02-auth-02-o2-tries-to-open-the.png` |
| 3 | TC-3211-AUTH-03 | Negative/API | P0 | 1. O2 calls the member list API directly. | The backend rejects the request. The data cannot be obtained by bypassing the mobile app. | `attachments/03-auth-03-o2-calls-the-member-list.json` |
| 4 | TC-3211-AUTH-04 | Happy | P0 | 1. O1 opens the list when A1/A2/T1/T2 and X1 exist. | Only members of O1's farms/ponds appear; X1 does not. | `screenshots/04-auth-04-o1-opens-the-list-when.png` |
| 5 | TC-3211-AUTH-05 | Negative | P0 | 1. Modify the request/deep link to fetch X1 or members related to P3. | The backend blocks or filters; the client does not render out-of-scope members/contacts/assignments. | `attachments/05-auth-05-modify-the-request-deep-link.json` |
| 6 | TC-3211-AUTH-06 | Negative | P0 | 1. Search by X1's name or phone. | X1 is not returned and nothing leaks through suggestions, counts, cache or rendered responses. | `screenshots/06-auth-06-search-by-x1-s-name.png` |
| 7 | TC-3211-AUTH-07 | Edge | P0 | 1. Revoke O1's permission or a member's assignment while the screen is open, then refresh. | The new scope is reloaded; members/data no longer permitted are removed from the list. | `screenshots/07-auth-07-revoke-o1-s-permission-or.png` |
| 8 | TC-3211-AUTH-08 | Negative | P0 | 1. O1's session expires, then reopen the screen or use the cache. | The app asks to log in again and does not show another account's cache or data no longer permitted. | `screenshots/08-auth-08-o1-s-session-expires-then.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3211-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3211-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3211-01/video/TT-3211-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3211-AUTH-01 | The screen opens and loads the member list within O1's scope. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3211-AUTH-02 | The app blocks access, hides the module or shows a permission error per policy. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3211-AUTH-03 | The backend rejects the request. The data cannot be obtained by bypassing the mobile app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3211-AUTH-04 | Only members of O1's farms/ponds appear; X1 does not. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3211-AUTH-05 | The backend blocks or filters; the client does not render out-of-scope members/contacts/assignments. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3211-AUTH-06 | X1 is not returned and nothing leaks through suggestions, counts, cache or rendered responses. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3211-AUTH-07 | The new scope is reloaded; members/data no longer permitted are removed from the list. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3211-AUTH-08 | The app asks to log in again and does not show another account's cache or data no longer permitted. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3211-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
