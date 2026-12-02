# TT-3215-01 — #3215 §4.1 Access, role and data scope

| | |
|---|---|
| Ticket | #3215 – Home, farm list and farm detail |
| Section | §4.1 Access, role and data scope |
| Verifies | US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera); API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 9 · P1 1 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3215-01/` |
| Status | pending |

## Goal

Prove that **access, role and data scope** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-AUTH-01 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-02 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-03 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-04 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-05 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-06 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-07 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-08 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-09 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3215-AUTH-10 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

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

- F1: Farm in U1's scope, with P1 and P2 assigned.
- U1: Active pond assistant who can view the screens and is assigned P1, P2 of F1.
- U4: User who is not a pond assistant or lacks the needed permission.
- U5: Pond assistant account deactivated or with an expired session.
- U2: Active pond assistant assigned only some ponds of F1.
- F3: Farm outside U1's assignment.
- P3: Pond of F1 or another farm not assigned to U1.
- H2: Dataset that also contains P3 data, to test data leakage.
- P1: Pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-AUTH-01 | Happy | P0 | 1. Log in as U1 and open "Trang chủ" (Home), the farm list and the F1 detail. | The screens open. Data shown is within U1's scope. | `screenshots/01-auth-01-log-in-as-u1-and.png` |
| 2 | TC-3215-AUTH-02 | Negative | P0 | 1. Log in as U4 and try to open the three screens in the task. | The app blocks by role/permission. It does not grant access by default because of the farm-owner layout. | `screenshots/02-auth-02-log-in-as-u4-and.png` |
| 3 | TC-3215-AUTH-03 | Negative | P0 | 1. Log in as U5 or use an expired session to open the screens. | The app asks to log in again or redirects per the session policy. No new data is rendered. | `screenshots/03-auth-03-log-in-as-u5-or.png` |
| 4 | TC-3215-AUTH-04 | Happy | P1 | 1. Log in as U2, assigned to some of F1's ponds.<br>2. Open Home and the farm list. | Only data of U2's assigned ponds is shown per policy. Not all F1 data unless granted. | `screenshots/04-auth-04-log-in-as-u2-assigned.png`<br>`screenshots/05-auth-04-open-home-and-the-farm.png` |
| 5 | TC-3215-AUTH-05 | Negative/UI | P0 | 1. Use navigation to open F3 or P3 outside the assignment. | The app denies access with a suitable permission/not-found error and renders no data. | `screenshots/06-auth-05-use-navigation-to-open-f3.png` |
| 6 | TC-3215-AUTH-06 | Negative/API | P0 | 1. Send the farm list, farm detail or pond list API with U1's token but an out-of-scope farmId/pondId. | The backend enforces scope and returns an error or filtered data. Data cannot be obtained by editing the request. | `attachments/07-auth-06-send-the-farm-list-farm.json` |
| 7 | TC-3215-AUTH-07 | Negative/API | P0 | 1. Call the Home API without a scope filter or try to fetch H2 containing P3 data. | The backend returns no out-of-scope data. The client never gets to render data outside the assignment. | `attachments/08-auth-07-call-the-home-api-without.json` |
| 8 | TC-3215-AUTH-08 | Edge | P0 | 1. Open F1 as U1.<br>2. Revoke P1's assignment in the backend, then refresh the screen. | The new scope is reloaded. P1 is removed or the app reports a permission failure. P1 is not kept as valid data. | `screenshots/09-auth-08-open-f1-as-u1.png`<br>`screenshots/10-auth-08-revoke-p1-s-assignment-in.png` |
| 9 | TC-3215-AUTH-09 | Edge | P0 | 1. Open F1 as U1, deactivate the account or revoke the role, then resume the app from background. | The app rechecks session/role and blocks further data/actions per policy. | `screenshots/11-auth-09-open-f1-as-u1-deactivate.png` |
| 10 | TC-3215-AUTH-10 | Negative | P0 | 1. Use the offline cache or back stack to reopen F3/P3 after access was revoked. | Cache/deep link do not bypass authorization. The app renders no out-of-scope data and blocks unauthorised navigation. | `screenshots/12-auth-10-use-the-offline-cache-or.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3215-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3215-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3215-01/video/TT-3215-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3215-AUTH-01 | The screens open. Data shown is within U1's scope. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3215-AUTH-02 | The app blocks by role/permission. It does not grant access by default because of the farm-owner layout. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3215-AUTH-03 | The app asks to log in again or redirects per the session policy. No new data is rendered. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3215-AUTH-04 | Only data of U2's assigned ponds is shown per policy. Not all F1 data unless granted. | P1 – main flow / key acceptance criterion |
| 5 | TC-3215-AUTH-05 | The app denies access with a suitable permission/not-found error and renders no data. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3215-AUTH-06 | The backend enforces scope and returns an error or filtered data. Data cannot be obtained by editing the request. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3215-AUTH-07 | The backend returns no out-of-scope data. The client never gets to render data outside the assignment. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3215-AUTH-08 | The new scope is reloaded. P1 is removed or the app reports a permission failure. P1 is not kept as valid data. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3215-AUTH-09 | The app rechecks session/role and blocks further data/actions per policy. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3215-AUTH-10 | Cache/deep link do not bypass authorization. The app renders no out-of-scope data and blocks unauthorised navigation. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3215-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
