# TT-3212-09 — #3212 §4.9 Resending login details and password reset

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.9 Resending login details and password reset |
| Verifies | US-AU-003 · AC-01 · FR-01-003 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 5 · P1 7 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-09/` |
| Status | pending |

## Goal

Prove that **resending login details and password reset** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-RESEND-01 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-02 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-03 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-04 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-05 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-06 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-07 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-08 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-09 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-10 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-11 | US-AU-003 | AC-01 | FR-01-003 | Direct |
| TC-3212-RESEND-12 | US-AU-003 | AC-01 | FR-01-003 | Direct |

Story and AC text:

- **US-AU-003** — As a user, I want password recovery, so that I can regain access without admin intervention.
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

- C1: defined by ticket #3212 test data (Test plan Q-19)
- S1: defined by ticket #3212 test data (Test plan Q-19)
- C2: defined by ticket #3212 test data (Test plan Q-19)
- S2: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-RESEND-01 | Happy | P1 | 1. Open the "Gửi lại thông tin đăng nhập" (resend login details) section on the Edit form. | Shows the usable channels and the resend button. The current password is not shown. | `screenshots/01-resend-01-open-the-gui-lai-thong.png` |
| 2 | TC-3212-RESEND-02 | Happy | P1 | 1. Choose phone with saved number C1 and tap Resend. | The password of S1 is reset and the new password is sent to C1's Zalo. | `screenshots/02-resend-02-choose-phone-with-saved-number.png` |
| 3 | TC-3212-RESEND-03 | Happy | P1 | 1. Choose Email for S1 with email C2 and tap Resend. | The password of S1 is reset and the new password is sent to C2. | `screenshots/03-resend-03-choose-email-for-s1-with.png` |
| 4 | TC-3212-RESEND-04 | Negative | P1 | 1. Choose Email when S2 has no email. | The app asks for a valid email first; the password is not reset until the condition is met. | `screenshots/04-resend-04-choose-email-when-s2-has.png` |
| 5 | TC-3212-RESEND-05 | Negative | P1 | 1. Choose Email with an invalid email. | Sending is blocked; validation at Email and no reset/delivery call. | `screenshots/05-resend-05-choose-email-with-an-invalid.png` |
| 6 | TC-3212-RESEND-06 | Happy | P0 | 1. After a successful resend, check the new and old passwords. | The new password is random; the old one is disabled; the old password is never resent. | `screenshots/06-resend-06-after-a-successful-resend-check.png` |
| 7 | TC-3212-RESEND-07 | Happy | P1 | 1. After a successful resend, check the button. | The button changes to "Đã gửi" (sent) per design. This only means the delivery request succeeded/was accepted by the provider. | `screenshots/07-resend-07-after-a-successful-resend-check.png` |
| 8 | TC-3212-RESEND-08 | Negative | P0 | 1. The reset succeeds but Zalo/email delivery fails. | Shows "Không thể gửi mật khẩu. Vui lòng thử lại." (could not send the password, please retry) or equivalent; the old password is not restored automatically. | `screenshots/08-resend-08-the-reset-succeeds-but-zalo.png` |
| 9 | TC-3212-RESEND-09 | Edge | P0 | 1. Double-tap Resend or retry after a timeout. | The button shows loading/disabled; the password is not reset repeatedly outside policy and messages are not sent uncontrolled. | `screenshots/09-resend-09-double-tap-resend-or-retry.png` |
| 10 | TC-3212-RESEND-10 | Happy/API | P0 | 1. Check the audit after resend.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | Records member, actor, time, channel, reset event and delivery result. | `screenshots/10-resend-10-check-the-audit-after-resend.png`<br>`attachments/11-resend-10-api-response.json` |
| 11 | TC-3212-RESEND-11 | Negative/Security | P0 | 1. Check logs, responses and the database after resend. | No plaintext password stored; the old password is unusable after a successful reset. | `screenshots/12-resend-11-check-logs-responses-and-the.png` |
| 12 | TC-3212-RESEND-12 | Edge | P1 | 1. Switch the channel from Email to phone (or the reverse) before resend. | Only the last channel is used, with its target and validation. | `screenshots/13-resend-12-switch-the-channel-from-email.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-09/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-09.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-09/video/TT-3212-09.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-RESEND-01 | Shows the usable channels and the resend button. The current password is not shown. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-RESEND-02 | The password of S1 is reset and the new password is sent to C1's Zalo. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-RESEND-03 | The password of S1 is reset and the new password is sent to C2. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-RESEND-04 | The app asks for a valid email first; the password is not reset until the condition is met. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-RESEND-05 | Sending is blocked; validation at Email and no reset/delivery call. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-RESEND-06 | The new password is random; the old one is disabled; the old password is never resent. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3212-RESEND-07 | The button changes to "Đã gửi" (sent) per design. This only means the delivery request succeeded/was accepted by the provider. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-RESEND-08 | Shows "Không thể gửi mật khẩu. Vui lòng thử lại." (could not send the password, please retry) or equivalent; the old password is not restored automatically. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3212-RESEND-09 | The button shows loading/disabled; the password is not reset repeatedly outside policy and messages are not sent uncontrolled. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3212-RESEND-10 | Records member, actor, time, channel, reset event and delivery result. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3212-RESEND-11 | No plaintext password stored; the old password is unusable after a successful reset. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3212-RESEND-12 | Only the last channel is used, with its target and validation. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3212-09/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (13 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-09.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-09/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
