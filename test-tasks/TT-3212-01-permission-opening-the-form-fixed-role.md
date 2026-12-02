# TT-3212-01 — #3212 §4.1 Permission, opening the form, fixed role

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.1 Permission, opening the form, fixed role |
| Verifies | US-AU-004, US-NFR-001 · AC-01, AC-02 · FR-01-004, NFR-05 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 6 · P1 2 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-01/` |
| Status | pending |

## Goal

Prove that **permission, opening the form, fixed role** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-AUTH-01 | US-AU-004, US-NFR-001 | AC-01, AC-02 | FR-01-004, NFR-05 | Direct |
| TC-3212-AUTH-02 | US-AU-004, US-NFR-001 | AC-01, AC-02 | FR-01-004, NFR-05 | Direct |
| TC-3212-AUTH-03 | US-AU-004, US-NFR-001 | AC-01, AC-02 | FR-01-004, NFR-05 | Direct |
| TC-3212-AUTH-04 | US-AU-004, US-NFR-001 | AC-01, AC-02 | FR-01-004, NFR-05 | Direct |
| TC-3212-AUTH-05 | US-AU-004, US-NFR-001 | AC-01, AC-02 | FR-01-004, NFR-05 | Direct |
| TC-3212-AUTH-06 | US-AU-004, US-NFR-001 | AC-01, AC-02 | FR-01-004, NFR-05 | Direct |
| TC-3212-AUTH-07 | US-AU-004, US-NFR-001 | AC-01, AC-02 | FR-01-004, NFR-05 | Direct |
| TC-3212-AUTH-08 | US-AU-004, US-NFR-001 | AC-01 | FR-01-004, NFR-05 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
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

- O1: defined by ticket #3212 test data (Test plan Q-19)
- S1: defined by ticket #3212 test data (Test plan Q-19)
- O2: defined by ticket #3212 test data (Test plan Q-19)
- O1, an Admin account; synthetic name/phone/email (no real data).
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-AUTH-01 | Happy | P0 | 1. O1 opens the assistant list and taps "Thêm mới". | Opens the "Thêm hỗ trợ viên mới" (add new assistant) form with the personal info, login and pond assignment sections. | `screenshots/01-auth-01-o1-opens-the-assistant-list.png` |
| 2 | TC-3212-AUTH-02 | Happy | P1 | 1. O1 taps "Sửa" on card S1. | Opens the edit form of S1, not another member. | `screenshots/02-auth-02-o1-taps-sua-on-card.png` |
| 3 | TC-3212-AUTH-03 | Negative | P0 | 1. O2 tries to open Add or Edit through the UI. | The action is hidden/disabled or the backend returns a permission error. No account is created/updated. | `screenshots/03-auth-03-o2-tries-to-open-add.png` |
| 4 | TC-3212-AUTH-04 | Negative/API | P0 | 1. O2 calls the create/update assistant API directly. | The backend rejects the request. No account is created; profile and assignments are unchanged. | `attachments/04-auth-04-o2-calls-the-create-update.json` |
| 5 | TC-3212-AUTH-05 | Negative | P0 | 1. O1 tries to edit a member outside their permission via deep link/cache. | The app/backend blocks access. Out-of-scope member data is not preloaded or rendered. | `screenshots/05-auth-05-o1-tries-to-edit-a.png` |
| 6 | TC-3212-AUTH-06 | Happy | P1 | 1. Check the "Vai trò" (role) field on the Add and Edit forms. | The role is fixed as "Hỗ trợ viên". There is no dropdown to change to another role. | `screenshots/06-auth-06-check-the-vai-tro-role.png` |
| 7 | TC-3212-AUTH-07 | Negative/API | P0 | 1. Modify the request to send another role or a role key other than assistant.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects it or forces the correct role per contract. No out-of-scope role is created. | `attachments/07-auth-07-modify-the-request-to-send.json`<br>`attachments/08-auth-07-api-response.json` |
| 8 | TC-3212-AUTH-08 | Boundary | P0 | 1. O1 opens the add-assistant form and enters valid data (does not save yet).<br>2. On the web, the Admin revokes O1's permission to manage assistants.<br>3. O1 taps Save.<br>4. Check the assistant list and the list API. | Permission is checked at submit time, not only when the form opens. | `screenshots/09-auth-08-o1-opens-the-add-assistant.png`<br>`screenshots/10-auth-08-on-the-web-the-admin.png`<br>`screenshots/11-auth-08-o1-taps-save.png`<br>`attachments/12-auth-08-check-the-assistant-list-and.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-01/video/TT-3212-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-AUTH-01 | Opens the "Thêm hỗ trợ viên mới" (add new assistant) form with the personal info, login and pond assignment sections. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3212-AUTH-02 | Opens the edit form of S1, not another member. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-AUTH-03 | The action is hidden/disabled or the backend returns a permission error. No account is created/updated. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3212-AUTH-04 | The backend rejects the request. No account is created; profile and assignments are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3212-AUTH-05 | The app/backend blocks access. Out-of-scope member data is not preloaded or rendered. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3212-AUTH-06 | The role is fixed as "Hỗ trợ viên". There is no dropdown to change to another role. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-AUTH-07 | The backend rejects it or forces the correct role per contract. No out-of-scope role is created. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3212-AUTH-08 | Permission is checked at submit time, not only when the form opens. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3212-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
