# TT-3188-01 — #3188 §4.1 Login, role and data scope

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.1 Login, role and data scope |
| Verifies | US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/** (login), **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 7 · P1 0 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-01/` |
| Status | pending |

## Goal

Prove that **login, role and data scope** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-AUTH-01 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-02 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-03 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-04 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-05 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-06 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-07 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-08 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-001** — As a user, I want to log in with email and password, so that I can access role-appropriate AquaX features.
- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible |

## Test data

- O1: defined by ticket #3188 test data (Test plan Q-19)
- O2: defined by ticket #3188 test data (Test plan Q-19)
- F1: defined by ticket #3188 test data (Test plan Q-19)
- F2: defined by ticket #3188 test data (Test plan Q-19)
- F3: defined by ticket #3188 test data (Test plan Q-19)
- P4: defined by ticket #3188 test data (Test plan Q-19)
- P1: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-AUTH-01 | Happy | P0 | 1. Log in to the website as O1. | Login succeeds and the user lands on the Dashboard. | `screenshots/01-auth-01-log-in-to-the-website.png` |
| 2 | TC-3188-AUTH-02 | Negative | P0 | 1. Log in as O2, who is not a farm owner. | The farm-owner Dashboard is not accessible; a suitable error/redirect is shown. | `screenshots/02-auth-02-log-in-as-o2-who.png` |
| 3 | TC-3188-AUTH-03 | Negative | P0 | 1. O2 changes the URL/query to open the Dashboard. | Backend/UI block access; no Dashboard data is rendered. | `screenshots/03-auth-03-o2-changes-the-url-query.png` |
| 4 | TC-3188-AUTH-04 | Happy | P0 | 1. O1 opens the Dashboard with F1/F2. | Only farms, ponds, devices, alerts and activity in O1's scope are shown. | `screenshots/04-auth-04-o1-opens-the-dashboard-with.png` |
| 5 | TC-3188-AUTH-05 | Negative | P0 | 1. Modify the filter/query/API request to fetch F3/P4. | The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers. | `attachments/05-auth-05-modify-the-filter-query-api.json` |
| 6 | TC-3188-AUTH-06 | Edge | P0 | 1. Revoke access to F1 or P1, then reload the Dashboard. | Data no longer permitted is removed on the next load; filters/lists/counts follow the new scope. | `screenshots/06-auth-06-revoke-access-to-f1-or.png` |
| 7 | TC-3188-AUTH-07 | Negative | P0 | 1. The session expires while viewing the Dashboard. | Asks to log in again; no other user's cache or old data outside policy is shown. | `screenshots/07-auth-07-the-session-expires-while-viewing.png` |
| 8 | TC-3188-AUTH-08 | Happy | P2 | 1. O1 has no assigned farm/pond. | The Dashboard shows a suitable empty state, without mock data or another account's data. | `screenshots/08-auth-08-o1-has-no-assigned-farm.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-01/video/TT-3188-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-AUTH-01 | Login succeeds and the user lands on the Dashboard. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3188-AUTH-02 | The farm-owner Dashboard is not accessible; a suitable error/redirect is shown. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3188-AUTH-03 | Backend/UI block access; no Dashboard data is rendered. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3188-AUTH-04 | Only farms, ponds, devices, alerts and activity in O1's scope are shown. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3188-AUTH-05 | The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3188-AUTH-06 | Data no longer permitted is removed on the next load; filters/lists/counts follow the new scope. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3188-AUTH-07 | Asks to log in again; no other user's cache or old data outside policy is shown. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3188-AUTH-08 | The Dashboard shows a suitable empty state, without mock data or another account's data. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3188-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
