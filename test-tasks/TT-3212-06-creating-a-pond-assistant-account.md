# TT-3212-06 — #3212 §4.6 Creating a pond assistant account

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.6 Creating a pond assistant account |
| Verifies | US-AU-004 · AC-02 · FR-01-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 7 · P1 5 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-06/` |
| Status | pending |

## Goal

Prove that **creating a pond assistant account** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-CREATE-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-11 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-CREATE-12 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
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

- C1: defined by ticket #3212 test data (Test plan Q-19)
- C2: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-CREATE-01 | Happy | P0 | 1. Enter name and phone C1, choose phone, select no pond, then tap Create. | An assistant-role account is created even without assignments. | `screenshots/01-create-01-enter-name-and-phone-c1.png` |
| 2 | TC-3212-CREATE-02 | Happy | P0 | 1. Enter valid data, select some ponds and the phone channel, then create. | The account is created with the right role and ponds, and a Zalo delivery status is returned. | `screenshots/02-create-02-enter-valid-data-select-some.png` |
| 3 | TC-3212-CREATE-03 | Happy | P0 | 1. Enter valid data, choose C2 as Email, then create. | The account is created with the right role and credentials are sent to C2. | `screenshots/03-create-03-enter-valid-data-choose-c2.png` |
| 4 | TC-3212-CREATE-04 | Happy/API | P0 | 1. Check the request/database after creation.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | Profile, assistant role, assignments, channel and delivery status are saved; no plaintext password in DB/logs. | `attachments/04-create-04-check-the-request-database-after.json`<br>`attachments/05-create-04-api-response.json` |
| 5 | TC-3212-CREATE-05 | Happy | P1 | 1. Check the button state while the create API is pending. | The Create button shows loading/disabled to prevent double submit. | `attachments/06-create-05-check-the-button-state-while.json` |
| 6 | TC-3212-CREATE-06 | Edge | P0 | 1. Double-tap Create, or retry after a timeout when the first request already succeeded. | Only one account is created; no duplicate credentials/assignments and no extra credential messages outside policy. | `attachments/07-create-06-double-tap-create-or-retry.json` |
| 7 | TC-3212-CREATE-07 | Negative | P0 | 1. The phone/email already belongs to another AquaX account per policy. | Create is blocked or handled by a clear policy; no duplicate account is created. | `screenshots/08-create-07-the-phone-email-already-belongs.png` |
| 8 | TC-3212-CREATE-08 | Negative | P1 | 1. The create API returns a validation/permission/server error. | The form keeps the user's input, shows a suitable error and creates no fake account/card. | `attachments/09-create-08-the-create-api-returns-a.json` |
| 9 | TC-3212-CREATE-09 | Happy | P1 | 1. After a successful create, check the member card/list. | The card shows "Hỗ trợ viên", account status, contact and pond count. With 0 ponds it shows "Chưa được phân công hồ nào". | `screenshots/10-create-09-after-a-successful-create-check.png` |
| 10 | TC-3212-CREATE-10 | Edge | P1 | 1. The account is created but Zalo/email delivery fails. | The UI distinguishes account-created from delivery-failed; retrying delivery does not create a second account. | `screenshots/11-create-10-the-account-is-created-but.png` |
| 11 | TC-3212-CREATE-11 | Happy | P1 | 1. Check the message sent via Zalo/email. | It contains the AquaX account notice, login identifier, new temporary password, an "Đăng nhập ngay" (log in now) link and password-change instructions. | `screenshots/12-create-11-check-the-message-sent-via.png` |
| 12 | TC-3212-CREATE-12 | Negative/Security | P0 | 1. Check responses, logs, analytics and the farm owner's UI after create. | The plaintext password is not exposed outside the permitted delivery channel and is not written to logs/DB. | `screenshots/13-create-12-check-responses-logs-analytics-and.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-06/video/TT-3212-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-CREATE-01 | An assistant-role account is created even without assignments. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3212-CREATE-02 | The account is created with the right role and ponds, and a Zalo delivery status is returned. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3212-CREATE-03 | The account is created with the right role and credentials are sent to C2. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3212-CREATE-04 | Profile, assistant role, assignments, channel and delivery status are saved; no plaintext password in DB/logs. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3212-CREATE-05 | The Create button shows loading/disabled to prevent double submit. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-CREATE-06 | Only one account is created; no duplicate credentials/assignments and no extra credential messages outside policy. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3212-CREATE-07 | Create is blocked or handled by a clear policy; no duplicate account is created. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3212-CREATE-08 | The form keeps the user's input, shows a suitable error and creates no fake account/card. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-CREATE-09 | The card shows "Hỗ trợ viên", account status, contact and pond count. With 0 ponds it shows "Chưa được phân công hồ nào". | P1 – main flow / key acceptance criterion |
| 10 | TC-3212-CREATE-10 | The UI distinguishes account-created from delivery-failed; retrying delivery does not create a second account. | P1 – main flow / key acceptance criterion |
| 11 | TC-3212-CREATE-11 | It contains the AquaX account notice, login identifier, new temporary password, an "Đăng nhập ngay" (log in now) link and password-change instructions. | P1 – main flow / key acceptance criterion |
| 12 | TC-3212-CREATE-12 | The plaintext password is not exposed outside the permitted delivery channel and is not written to logs/DB. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3212-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (13 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
