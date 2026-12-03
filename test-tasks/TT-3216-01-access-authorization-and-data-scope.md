# TT-3216-01 — #3216 §4.1 Access, authorization and data scope

| Item | Value |
|---|---|
| Test task | **TT-3216-01** · 10 cases |
| Source | Ticket #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile · §4.1 Access, authorization and data scope · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 10 · P1 0 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3216-01/` (Android: `test-reports/android/TT-3216-01/`) |
| Traceability | US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **access, authorization and data scope** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3216-01/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **U1**: active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **U3**: active pond assistant with no farm / pond assignment · account `AQX_U3_EMAIL` / `AQX_U3_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **P2**: pond of F1 assigned to U1.
- **P3**: pond of F1 or another farm, not assigned to U1.
- **U2**: active pond assistant assigned only some ponds of F1 · account `AQX_U2_EMAIL` / `AQX_U2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-AUTH-01 | Happy/UI | P0 | 1. Log in as U1.<br>2. Open P1 and go in turn to Alerts, Feeding, Incidents, Profile. | The screens open. Only data and actions within U1's permissions are shown. | `screenshots/01-auth-01-log-in-as-u1.png`<br>`screenshots/02-auth-01-open-p1-and-go-in.png` |
| 2 | TC-3216-AUTH-02 | Negative/UI | P0 | 1. Log in as U3, or use U3's session after the account was deactivated. | The task's modules cannot be accessed. The app shows a suitable session/permission state and asks to log in again or refresh per the session policy. | `screenshots/03-auth-02-log-in-as-u3-or.png` |
| 3 | TC-3216-AUTH-03 | Negative/UI | P0 | 1. Use an Active user without the assistant role to open the screens. | The app blocks access or applies the actual role's permissions. Owner permissions are not inherited by default. | `screenshots/04-auth-03-use-an-active-user-without.png` |
| 4 | TC-3216-AUTH-04 | Negative/UI | P0 | 1. U1 opens P2, an unassigned pond, from the pond list or a deep link. | The app blocks access. P2's data is not loaded or rendered. | `screenshots/05-auth-04-u1-opens-p2-an-unassigned.png` |
| 5 | TC-3216-AUTH-05 | Negative/UI+API | P0 | 1. Send a deep link to P3's detail screen or call the API for P3 data with U1's token. | The backend returns a permission/not-found error per the security policy. No out-of-scope data is returned and the client does not decide permissions itself. | `attachments/06-auth-05-send-a-deep-link-to.json` |
| 6 | TC-3216-AUTH-06 | Negative/API | P0 | 1. Call the alerts, feeding history and incidents list APIs without the scope filter or with P2/P3's pondId. | The backend returns only assigned data or an error. Editing the request cannot obtain out-of-scope data. | `screenshots/07-auth-06-call-the-alerts-feeding-history.png` |
| 7 | TC-3216-AUTH-07 | Negative/API | P0 | 1. Use U1 to call the APIs to create feeding, create an incident, create a fault report or close an incident for an out-of-scope pond. | The mutation is rejected. No record or ticket is created, no status changes and no fake success is audited. | `screenshots/08-auth-07-use-u1-to-call-the.png` |
| 8 | TC-3216-AUTH-08 | Edge/E2E | P0 | 1. Open P1 as U1.<br>2. While the screen is open, revoke P1's assignment.<br>3. Try to refresh data and perform an action. | The next request is blocked. The UI updates permission/scope or asks to refresh. Data cannot be created/edited with the old assignment. | `screenshots/09-auth-08-open-p1-as-u1.png`<br>`screenshots/10-auth-08-while-the-screen-is-open.png`<br>`screenshots/11-auth-08-try-to-refresh-data-and.png` |
| 9 | TC-3216-AUTH-09 | Edge/E2E | P0 | 1. Open the feeding or incident form as U1.<br>2. Deactivate the account before submitting. | Submit is rejected. No record/ticket is created. The app shows a suitable session state. | `screenshots/12-auth-09-open-the-feeding-or-incident.png`<br>`screenshots/13-auth-09-deactivate-the-account-before-submitting.png` |
| 10 | TC-3216-AUTH-10 | Negative/UI+API | P0 | 1. Use U2 to open an action without permission, then call the matching endpoint directly.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The action is hidden or disabled in the UI. The backend also rejects the direct request with a permission error. | `screenshots/14-auth-10-use-u2-to-open-an.png`<br>`attachments/15-auth-10-api-response.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3216-AUTH-01 — Happy/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3216 §4.1 Access, authorization and data scope. | The login screen shows with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Log in as U1. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/01-auth-01-log-in-as-u1.png` |
| 3 | Open P1 and go in turn to Alerts, Feeding, Incidents, Profile. | The screens open. Only data and actions within U1's permissions are shown. | V03 `screenshots/02-auth-01-open-p1-and-go-in.png` |

#### 4.2 TC-3216-AUTH-02 — Negative/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3216 §4.1 Access, authorization and data scope. | The login screen shows with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Log in as U3, or use U3's session after the account was deactivated. | The task's modules cannot be accessed. The app shows a suitable session/permission state and asks to log in again or refresh per the session policy. | V02 `screenshots/03-auth-02-log-in-as-u3-or.png` |

#### 4.3 TC-3216-AUTH-03 — Negative/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.1 Access, authorization and data scope. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Use an Active user without the assistant role to open the screens. | The app blocks access or applies the actual role's permissions. Owner permissions are not inherited by default. | V02 `screenshots/04-auth-03-use-an-active-user-without.png` |

#### 4.4 TC-3216-AUTH-04 — Negative/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.1 Access, authorization and data scope. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | U1 opens P2, an unassigned pond, from the pond list or a deep link. | The app blocks access. P2's data is not loaded or rendered. | V02 `screenshots/05-auth-04-u1-opens-p2-an-unassigned.png` |

#### 4.5 TC-3216-AUTH-05 — Negative/UI+API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Send a deep link to P3's detail screen or call the API for P3 data with U1's token. | The backend returns a permission/not-found error per the security policy. No out-of-scope data is returned and the client does not decide permissions itself. | V01 `attachments/06-auth-05-send-a-deep-link-to.json` |

#### 4.6 TC-3216-AUTH-06 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.1 Access, authorization and data scope. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Call the alerts, feeding history and incidents list APIs without the scope filter or with P2/P3's pondId. | The backend returns only assigned data or an error. Editing the request cannot obtain out-of-scope data. | V02 `screenshots/07-auth-06-call-the-alerts-feeding-history.png` |

#### 4.7 TC-3216-AUTH-07 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.1 Access, authorization and data scope. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Use U1 to call the APIs to create feeding, create an incident, create a fault report or close an incident for an out-of-scope pond. | The mutation is rejected. No record or ticket is created, no status changes and no fake success is audited. | V02 `screenshots/08-auth-07-use-u1-to-call-the.png` |

#### 4.8 TC-3216-AUTH-08 — Edge/E2E · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.1 Access, authorization and data scope. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Open P1 as U1. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/09-auth-08-open-p1-as-u1.png` |
| 3 | While the screen is open, revoke P1's assignment. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/10-auth-08-while-the-screen-is-open.png` |
| 4 | Try to refresh data and perform an action. | The next request is blocked. The UI updates permission/scope or asks to refresh. Data cannot be created/edited with the old assignment. | V04 `screenshots/11-auth-08-try-to-refresh-data-and.png` |

#### 4.9 TC-3216-AUTH-09 — Edge/E2E · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.1 Access, authorization and data scope. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Open the feeding or incident form as U1. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/12-auth-09-open-the-feeding-or-incident.png` |
| 3 | Deactivate the account before submitting. | Submit is rejected. No record/ticket is created. The app shows a suitable session state. | V03 `screenshots/13-auth-09-deactivate-the-account-before-submitting.png` |

#### 4.10 TC-3216-AUTH-10 — Negative/UI+API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U2** (login API, or the session saved by `./tools/agent-login.sh web U2`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Use U2 to open an action without permission, then call the matching endpoint directly. | Request done; request and response saved (status + body, token masked). | V01 `screenshots/14-auth-10-use-u2-to-open-an.png` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The action is hidden or disabled in the UI. The backend also rejects the direct request with a permission error. | V02 `attachments/15-auth-10-api-response.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3216-AUTH-01 | The screens open. Only data and actions within U1's permissions are shown. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3216-AUTH-02 | The task's modules cannot be accessed. The app shows a suitable session/permission state and asks to log in again or refresh per the session policy. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3216-AUTH-03 | The app blocks access or applies the actual role's permissions. Owner permissions are not inherited by default. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3216-AUTH-04 | The app blocks access. P2's data is not loaded or rendered. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3216-AUTH-05 | The backend returns a permission/not-found error per the security policy. No out-of-scope data is returned and the client does not decide permissions itself. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3216-AUTH-06 | The backend returns only assigned data or an error. Editing the request cannot obtain out-of-scope data. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3216-AUTH-07 | The mutation is rejected. No record or ticket is created, no status changes and no fake success is audited. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3216-AUTH-08 | The next request is blocked. The UI updates permission/scope or asks to refresh. Data cannot be created/edited with the old assignment. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3216-AUTH-09 | Submit is rejected. No record/ticket is created. The app shows a suitable session state. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3216-AUTH-10 | The action is hidden or disabled in the UI. The backend also rejects the direct request with a permission error. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3216-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3216-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3216-01/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3216-01/
├── test-report.md
├── video/TT-3216-01.mp4
├── attachments/
│   ├── 06-auth-05-send-a-deep-link-to.json
│   ├── 15-auth-10-api-response.json
└── screenshots/
    ├── 01-auth-01-log-in-as-u1.png
    ├── 02-auth-01-open-p1-and-go-in.png
    ├── 03-auth-02-log-in-as-u3-or.png
    └── ...
```

Every file the task must produce (21 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (21 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3216-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3216-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-01/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-AUTH-01 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-02 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-03 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-04 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-05 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-06 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-07 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-08 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-09 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3216-AUTH-10 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3216-01/test-report.md`)

```markdown
# Test Report — TT-3216-01: #3216 §4.1 Access, authorization and data scope

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3216-AUTH-01 | The screens open. Only data and actions within U1's permissions are shown. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-auth-01-log-in-as-u1.png) [02](screenshots/02-auth-01-open-p1-and-go-in.png) | |

## Step results

### 1. TC-3216-AUTH-01 · Happy/UI · P0 → …

Traces to: US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3216 §4.1 Access, authorization and data scope. | The login screen shows with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Log in as U1. | Done with no error message; the screen shows the result of this action. | … | … | [01](screenshots/01-auth-01-log-in-as-u1.png) |
| 3 | Open P1 and go in turn to Alerts, Feeding, Incidents, Profile. | The screens open. Only data and actions within U1's permissions are shown. | … | … | [02](screenshots/02-auth-01-open-p1-and-go-in.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-01/`. | Met / Not met: … |

- **Video:** [video/TT-3216-01.mp4](video/TT-3216-01.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
