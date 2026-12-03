# TT-3212-09 — #3212 §4.9 Resending login details and password reset

| Item | Value |
|---|---|
| Test task | **TT-3212-09** · 12 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.9 Resending login details and password reset · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 5 · P1 7 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3212-09/` (Android: `test-reports/android/TT-3212-09/`) |
| Traceability | US-AU-003 · AC-01 · FR-01-003 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **resending login details and password reset** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-09/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **C2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **S2**: another pond assistant · account `AQX_S2_EMAIL` / `AQX_S2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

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

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-RESEND-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3212 §4.9 Resending login details and password reset. | The login screen shows with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the "Gửi lại thông tin đăng nhập" (resend login details) section on the Edit form. | Shows the usable channels and the resend button. The current password is not shown. | V02 `screenshots/01-resend-01-open-the-gui-lai-thong.png` |

#### 4.2 TC-3212-RESEND-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Choose phone with saved number C1 and tap Resend. | The password of S1 is reset and the new password is sent to C1's Zalo. | V02 `screenshots/02-resend-02-choose-phone-with-saved-number.png` |

#### 4.3 TC-3212-RESEND-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Choose Email for S1 with email C2 and tap Resend. | The password of S1 is reset and the new password is sent to C2. | V02 `screenshots/03-resend-03-choose-email-for-s1-with.png` |

#### 4.4 TC-3212-RESEND-04 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S2** (`./tools/agent-login.sh app S2`; skip if already logged in as S2) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Choose Email when S2 has no email. | The app asks for a valid email first; the password is not reset until the condition is met. | V02 `screenshots/04-resend-04-choose-email-when-s2-has.png` |

#### 4.5 TC-3212-RESEND-05 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Choose Email with an invalid email. | Sending is blocked; validation at Email and no reset/delivery call. | V02 `screenshots/05-resend-05-choose-email-with-an-invalid.png` |

#### 4.6 TC-3212-RESEND-06 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | After a successful resend, check the new and old passwords. | The new password is random; the old one is disabled; the old password is never resent. | V02 `screenshots/06-resend-06-after-a-successful-resend-check.png` |

#### 4.7 TC-3212-RESEND-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | After a successful resend, check the button. | The button changes to "Đã gửi" (sent) per design. This only means the delivery request succeeded/was accepted by the provider. | V02 `screenshots/07-resend-07-after-a-successful-resend-check.png` |

#### 4.8 TC-3212-RESEND-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The reset succeeds but Zalo/email delivery fails. | Shows "Không thể gửi mật khẩu. Vui lòng thử lại." (could not send the password, please retry) or equivalent; the old password is not restored automatically. | V02 `screenshots/08-resend-08-the-reset-succeeds-but-zalo.png` |

#### 4.9 TC-3212-RESEND-09 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Double-tap Resend or retry after a timeout. | The button shows loading/disabled; the password is not reset repeatedly outside policy and messages are not sent uncontrolled. | V02 `screenshots/09-resend-09-double-tap-resend-or-retry.png` |

#### 4.10 TC-3212-RESEND-10 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Check the audit after resend. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/10-resend-10-check-the-audit-after-resend.png` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | Records member, actor, time, channel, reset event and delivery result. | V03 `attachments/11-resend-10-api-response.json` |

#### 4.11 TC-3212-RESEND-11 — Negative/Security · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Check logs, responses and the database after resend. | No plaintext password stored; the old password is unusable after a successful reset. | V02 `screenshots/12-resend-11-check-logs-responses-and-the.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/12b-V03-after-reload.png` |

#### 4.12 TC-3212-RESEND-12 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.9 Resending login details and password reset. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Switch the channel from Email to phone (or the reverse) before resend. | Only the last channel is used, with its target and validation. | V02 `screenshots/13-resend-12-switch-the-channel-from-email.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-09/`.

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

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-09/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-09.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-09/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-09/
├── test-report.md
├── video/TT-3212-09.mp4
├── attachments/
│   ├── 11-resend-10-api-response.json
└── screenshots/
    ├── 01-resend-01-open-the-gui-lai-thong.png
    ├── 02-resend-02-choose-phone-with-saved-number.png
    ├── 03-resend-03-choose-email-for-s1-with.png
    └── ...
```

Every file the task must produce (25 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (25 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-09.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-09/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-09/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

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

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-09/test-report.md`)

```markdown
# Test Report — TT-3212-09: #3212 §4.9 Resending login details and password reset

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 12)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3212-RESEND-01 | Shows the usable channels and the resend button. The current password is not shown. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-resend-01-open-the-gui-lai-thong.png) | |

## Step results

### 1. TC-3212-RESEND-01 · Happy · P1 → …

Traces to: US-AU-003 · AC-01 · FR-01-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3212 §4.9 Resending login details and password reset. | The login screen shows with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the "Gửi lại thông tin đăng nhập" (resend login details) section on the Edit form. | Shows the usable channels and the resend button. The current password is not shown. | … | … | [01](screenshots/01-resend-01-open-the-gui-lai-thong.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-09/`. | Met / Not met: … |

- **Video:** [video/TT-3212-09.mp4](video/TT-3212-09.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
