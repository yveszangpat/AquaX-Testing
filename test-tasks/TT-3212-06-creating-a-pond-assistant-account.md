# TT-3212-06 — #3212 §4.6 Creating a pond assistant account

| Item | Value |
|---|---|
| Test task | **TT-3212-06** · 12 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.6 Creating a pond assistant account · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 7 · P1 5 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3212-06/` (Android: `test-reports/android/TT-3212-06/`) |
| Traceability | US-AU-004 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **creating a pond assistant account** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-06/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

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

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-CREATE-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Enter name and phone C1, choose phone, select no pond, then tap Create. | An assistant-role account is created even without assignments. | V02 `screenshots/01-create-01-enter-name-and-phone-c1.png` |

#### 4.2 TC-3212-CREATE-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Enter valid data, select some ponds and the phone channel, then create. | The account is created with the right role and ponds, and a Zalo delivery status is returned. | V02 `screenshots/02-create-02-enter-valid-data-select-some.png` |

#### 4.3 TC-3212-CREATE-03 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Enter valid data, choose C2 as Email, then create. | The account is created with the right role and credentials are sent to C2. | V02 `screenshots/03-create-03-enter-valid-data-choose-c2.png` |

#### 4.4 TC-3212-CREATE-04 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Check the request/database after creation. | Request done; request and response saved (status + body, token masked). | V02 `attachments/04-create-04-check-the-request-database-after.json` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | Profile, assistant role, assignments, channel and delivery status are saved; no plaintext password in DB/logs. | V03 `attachments/05-create-04-api-response.json` |
| 4 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V04 `screenshots/04b-V04-after-reload.png` |

#### 4.5 TC-3212-CREATE-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for the account the case names (section 3) (login API, or the session saved by `./tools/agent-login.sh web <code>`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Check the button state while the create API is pending. | The Create button shows loading/disabled to prevent double submit. | V01 `attachments/06-create-05-check-the-button-state-while.json` |

#### 4.6 TC-3212-CREATE-06 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Double-tap Create, or retry after a timeout when the first request already succeeded. | Only one account is created; no duplicate credentials/assignments and no extra credential messages outside policy. | V02 `attachments/07-create-06-double-tap-create-or-retry.json` |

#### 4.7 TC-3212-CREATE-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The phone/email already belongs to another AquaX account per policy. | Create is blocked or handled by a clear policy; no duplicate account is created. | V02 `screenshots/08-create-07-the-phone-email-already-belongs.png` |

#### 4.8 TC-3212-CREATE-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for the account the case names (section 3) (login API, or the session saved by `./tools/agent-login.sh web <code>`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The create API returns a validation/permission/server error. | The form keeps the user's input, shows a suitable error and creates no fake account/card. | V01 `attachments/09-create-08-the-create-api-returns-a.json` |

#### 4.9 TC-3212-CREATE-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | After a successful create, check the member card/list. | The card shows "Hỗ trợ viên", account status, contact and pond count. With 0 ponds it shows "Chưa được phân công hồ nào". | V02 `screenshots/10-create-09-after-a-successful-create-check.png` |

#### 4.10 TC-3212-CREATE-10 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | The account is created but Zalo/email delivery fails. | The UI distinguishes account-created from delivery-failed; retrying delivery does not create a second account. | V02 `screenshots/11-create-10-the-account-is-created-but.png` |

#### 4.11 TC-3212-CREATE-11 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Check the message sent via Zalo/email. | It contains the AquaX account notice, login identifier, new temporary password, an "Đăng nhập ngay" (log in now) link and password-change instructions. | V02 `screenshots/12-create-11-check-the-message-sent-via.png` |

#### 4.12 TC-3212-CREATE-12 — Negative/Security · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Check responses, logs, analytics and the farm owner's UI after create. | The plaintext password is not exposed outside the permitted delivery channel and is not written to logs/DB. | V02 `screenshots/13-create-12-check-responses-logs-analytics-and.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-06/`.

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

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-06/
├── test-report.md
├── video/TT-3212-06.mp4
├── attachments/
│   ├── 04-create-04-check-the-request-database-after.json
│   ├── 05-create-04-api-response.json
│   ├── 06-create-05-check-the-button-state-while.json
│   └── ...
└── screenshots/
    ├── 01-create-01-enter-name-and-phone-c1.png
    ├── 02-create-02-enter-valid-data-select-some.png
    ├── 03-create-03-enter-valid-data-choose-c2.png
    └── ...
```

Every file the task must produce (19 screenshots, 5 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (19 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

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

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-06/test-report.md`)

```markdown
# Test Report — TT-3212-06: #3212 §4.6 Creating a pond assistant account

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
| 1 | TC-3212-CREATE-01 | An assistant-role account is created even without assignments. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-create-01-enter-name-and-phone-c1.png) | |

## Step results

### 1. TC-3212-CREATE-01 · Happy · P0 → …

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.6 Creating a pond assistant account. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Enter name and phone C1, choose phone, select no pond, then tap Create. | An assistant-role account is created even without assignments. | … | … | [01](screenshots/01-create-01-enter-name-and-phone-c1.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-06/`. | Met / Not met: … |

- **Video:** [video/TT-3212-06.mp4](video/TT-3212-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
