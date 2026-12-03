# TT-3212-01 — #3212 §4.1 Permission, opening the form, fixed role

| Item | Value |
|---|---|
| Test task | **TT-3212-01** · 8 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.1 Permission, opening the form, fixed role · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 6 · P1 2 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3212-01/` (Android: `test-reports/android/TT-3212-01/`) |
| Traceability | US-AU-004, US-NFR-001 · AC-01, AC-02 · FR-01-004, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **permission, opening the form, fixed role** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-01/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **O2**: second farm owner: another farm, no permission on O1's farm · account `AQX_O2_EMAIL` / `AQX_O2_PASSWORD`, role OWNER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- O1, an Admin account; synthetic name/phone/email (no real data).
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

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

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-AUTH-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.1 Permission, opening the form, fixed role. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | O1 opens the assistant list and taps "Thêm mới". | Opens the "Thêm hỗ trợ viên mới" (add new assistant) form with the personal info, login and pond assignment sections. | V02 `screenshots/01-auth-01-o1-opens-the-assistant-list.png` |

#### 4.2 TC-3212-AUTH-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.1 Permission, opening the form, fixed role. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | O1 taps "Sửa" on card S1. | Opens the edit form of S1, not another member. | V02 `screenshots/02-auth-02-o1-taps-sua-on-card.png` |

#### 4.3 TC-3212-AUTH-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O2** (`./tools/agent-login.sh app O2`; skip if already logged in as O2) and go to the screen of #3212 §4.1 Permission, opening the form, fixed role. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | O2 tries to open Add or Edit through the UI. | The action is hidden/disabled or the backend returns a permission error. No account is created/updated. | V02 `screenshots/03-auth-03-o2-tries-to-open-add.png` |

#### 4.4 TC-3212-AUTH-04 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **O2** (login API, or the session saved by `./tools/agent-login.sh web O2`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | O2 calls the create/update assistant API directly. | The backend rejects the request. No account is created; profile and assignments are unchanged. | V01 `attachments/04-auth-04-o2-calls-the-create-update.json` |
| 3 | Send the matching read (GET) request again. | The response still matches the expected result above. | V02 `attachments/04a-V02-read-again.json` |

#### 4.5 TC-3212-AUTH-05 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.1 Permission, opening the form, fixed role. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | O1 tries to edit a member outside their permission via deep link/cache. | The app/backend blocks access. Out-of-scope member data is not preloaded or rendered. | V02 `screenshots/05-auth-05-o1-tries-to-edit-a.png` |

#### 4.6 TC-3212-AUTH-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.1 Permission, opening the form, fixed role. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Check the "Vai trò" (role) field on the Add and Edit forms. | The role is fixed as "Hỗ trợ viên". There is no dropdown to change to another role. | V02 `screenshots/06-auth-06-check-the-vai-tro-role.png` |

#### 4.7 TC-3212-AUTH-07 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.1 Permission, opening the form, fixed role. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Modify the request to send another role or a role key other than assistant. | Request done; request and response saved (status + body, token masked). | V02 `attachments/07-auth-07-modify-the-request-to-send.json` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects it or forces the correct role per contract. No out-of-scope role is created. | V03 `attachments/08-auth-07-api-response.json` |

#### 4.8 TC-3212-AUTH-08 — Boundary · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.1 Permission, opening the form, fixed role. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | O1 opens the add-assistant form and enters valid data (does not save yet). | Done with no error message; the screen shows the result of this action. | V02 `screenshots/09-auth-08-o1-opens-the-add-assistant.png` |
| 3 | On the web, the Admin revokes O1's permission to manage assistants. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/10-auth-08-on-the-web-the-admin.png` |
| 4 | O1 taps Save. | Done with no error message; the screen shows the result of this action. | V04 `screenshots/11-auth-08-o1-taps-save.png` |
| 5 | Check the assistant list and the list API. | Permission is checked at submit time, not only when the form opens. | V05 `attachments/12-auth-08-check-the-assistant-list-and.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-01/`.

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

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-01/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-01/
├── test-report.md
├── video/TT-3212-01.mp4
├── attachments/
│   ├── 04-auth-04-o2-calls-the-create-update.json
│   ├── 07-auth-07-modify-the-request-to-send.json
│   ├── 08-auth-07-api-response.json
│   └── ...
└── screenshots/
    ├── 01-auth-01-o1-opens-the-assistant-list.png
    ├── 02-auth-02-o1-taps-sua-on-card.png
    ├── 03-auth-03-o2-tries-to-open-add.png
    └── ...
```

Every file the task must produce (15 screenshots, 5 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-01/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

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

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-01/test-report.md`)

```markdown
# Test Report — TT-3212-01: #3212 §4.1 Permission, opening the form, fixed role

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 8)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3212-AUTH-01 | Opens the "Thêm hỗ trợ viên mới" (add new assistant) form with the personal info, login and pond assignment sections. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-auth-01-o1-opens-the-assistant-list.png) | |

## Step results

### 1. TC-3212-AUTH-01 · Happy · P0 → …

Traces to: US-AU-004, US-NFR-001 · AC-01, AC-02 · FR-01-004, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.1 Permission, opening the form, fixed role. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | O1 opens the assistant list and taps "Thêm mới". | Opens the "Thêm hỗ trợ viên mới" (add new assistant) form with the personal info, login and pond assignment sections. | … | … | [01](screenshots/01-auth-01-o1-opens-the-assistant-list.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-01/`. | Met / Not met: … |

- **Video:** [video/TT-3212-01.mp4](video/TT-3212-01.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
