# TT-3215-01 — #3215 §4.1 Access, role and data scope

| Item | Value |
|---|---|
| Test task | **TT-3215-01** · 10 cases |
| Source | Ticket #3215 – Home, farm list and farm detail · §4.1 Access, role and data scope · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 9 · P1 1 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3215-01/` (Android: `test-reports/android/TT-3215-01/`) |
| Traceability | US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **access, role and data scope** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3215-01/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **F1**: Farm in U1's scope, with P1 and P2 assigned.
- **U1**: Active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **U4**: User who is not a pond assistant or lacks the needed permission · account `AQX_U4_EMAIL` / `AQX_U4_PASSWORD` · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **U5**: Pond assistant account deactivated or with an expired session · account `AQX_U5_EMAIL` / `AQX_U5_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **U2**: Active pond assistant assigned only some ponds of F1 · account `AQX_U2_EMAIL` / `AQX_U2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **F3**: Farm outside U1's assignment.
- **P3**: Pond of F1 or another farm not assigned to U1.
- **H2**: Dataset that also contains P3 data, to test data leakage.
- **P1**: Pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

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

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3215-AUTH-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3215 §4.1 Access, role and data scope. | The login screen shows with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Log in as U1 and open "Trang chủ" (Home), the farm list and the F1 detail. | The screens open. Data shown is within U1's scope. | V02 `screenshots/01-auth-01-log-in-as-u1-and.png` |

#### 4.2 TC-3215-AUTH-02 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3215 §4.1 Access, role and data scope. | The login screen shows with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Log in as U4 and try to open the three screens in the task. | The app blocks by role/permission. It does not grant access by default because of the farm-owner layout. | V02 `screenshots/02-auth-02-log-in-as-u4-and.png` |

#### 4.3 TC-3215-AUTH-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3215 §4.1 Access, role and data scope. | The login screen shows with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Log in as U5 or use an expired session to open the screens. | The app asks to log in again or redirects per the session policy. No new data is rendered. | V02 `screenshots/03-auth-03-log-in-as-u5-or.png` |

#### 4.4 TC-3215-AUTH-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3215 §4.1 Access, role and data scope. | The login screen shows with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Log in as U2, assigned to some of F1's ponds. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/04-auth-04-log-in-as-u2-assigned.png` |
| 3 | Open Home and the farm list. | Only data of U2's assigned ponds is shown per policy. Not all F1 data unless granted. | V03 `screenshots/05-auth-04-open-home-and-the-farm.png` |

#### 4.5 TC-3215-AUTH-05 — Negative/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.1 Access, role and data scope. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Use navigation to open F3 or P3 outside the assignment. | The app denies access with a suitable permission/not-found error and renders no data. | V02 `screenshots/06-auth-05-use-navigation-to-open-f3.png` |

#### 4.6 TC-3215-AUTH-06 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Send the farm list, farm detail or pond list API with U1's token but an out-of-scope farmId/pondId. | The backend enforces scope and returns an error or filtered data. Data cannot be obtained by editing the request. | V01 `attachments/07-auth-06-send-the-farm-list-farm.json` |

#### 4.7 TC-3215-AUTH-07 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Call the Home API without a scope filter or try to fetch H2 containing P3 data. | The backend returns no out-of-scope data. The client never gets to render data outside the assignment. | V01 `attachments/08-auth-07-call-the-home-api-without.json` |

#### 4.8 TC-3215-AUTH-08 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.1 Access, role and data scope. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Open F1 as U1. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/09-auth-08-open-f1-as-u1.png` |
| 3 | Revoke P1's assignment in the backend, then refresh the screen. | The new scope is reloaded. P1 is removed or the app reports a permission failure. P1 is not kept as valid data. | V03 `screenshots/10-auth-08-revoke-p1-s-assignment-in.png` |

#### 4.9 TC-3215-AUTH-09 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.1 Access, role and data scope. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Open F1 as U1, deactivate the account or revoke the role, then resume the app from background. | The app rechecks session/role and blocks further data/actions per policy. | V02 `screenshots/11-auth-09-open-f1-as-u1-deactivate.png` |

#### 4.10 TC-3215-AUTH-10 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.1 Access, role and data scope. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Use the offline cache or back stack to reopen F3/P3 after access was revoked. | Cache/deep link do not bypass authorization. The app renders no out-of-scope data and blocks unauthorised navigation. | V02 `screenshots/12-auth-10-use-the-offline-cache-or.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-01/`.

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

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3215-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3215-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3215-01/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3215-01/
├── test-report.md
├── video/TT-3215-01.mp4
├── attachments/
│   ├── 07-auth-06-send-the-farm-list-farm.json
│   ├── 08-auth-07-call-the-home-api-without.json
└── screenshots/
    ├── 01-auth-01-log-in-as-u1-and.png
    ├── 02-auth-02-log-in-as-u4-and.png
    ├── 03-auth-03-log-in-as-u5-or.png
    └── ...
```

Every file the task must produce (18 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (18 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3215-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-01/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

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

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3215-01/test-report.md`)

```markdown
# Test Report — TT-3215-01: #3215 §4.1 Access, role and data scope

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
| 1 | TC-3215-AUTH-01 | The screens open. Data shown is within U1's scope. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-auth-01-log-in-as-u1-and.png) | |

## Step results

### 1. TC-3215-AUTH-01 · Happy · P0 → …

Traces to: US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3215 §4.1 Access, role and data scope. | The login screen shows with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Log in as U1 and open "Trang chủ" (Home), the farm list and the F1 detail. | The screens open. Data shown is within U1's scope. | … | … | [01](screenshots/01-auth-01-log-in-as-u1-and.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-01/`. | Met / Not met: … |

- **Video:** [video/TT-3215-01.mp4](video/TT-3215-01.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
