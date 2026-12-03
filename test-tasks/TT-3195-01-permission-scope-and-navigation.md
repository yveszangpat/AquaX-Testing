# TT-3195-01 — #3195 §4.1 Permission, scope and navigation

| Item | Value |
|---|---|
| Test task | **TT-3195-01** · 8 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.1 Permission, scope and navigation · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 8 · P1 0 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3195-01/` (Android: `test-reports/android/TT-3195-01/`) |
| Traceability | US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **permission, scope and navigation** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3195-01/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- **T2**: another pond technician · account `AQX_T2_EMAIL` / `AQX_T2_PASSWORD`, role TECHNICIAN · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **U1**: active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-ACCESS-01 | Happy | P0 | 1. T1 opens P1's detail from the "Ao nuôi" (ponds) list. | Loads the correct P1 data and P1's devices within T1's scope. | `screenshots/01-access-01-t1-opens-p1-s-detail.png` |
| 2 | TC-3195-ACCESS-02 | Negative | P0 | 1. U1/T2 use navigation/deep link to open P1 without permission. | App/backend block it; no farm, crop, water, device, alert or incident info is rendered. | `screenshots/02-access-02-u1-t2-use-navigation-deep.png` |
| 3 | TC-3195-ACCESS-03 | Negative | P0 | 1. T1 edits the route/deviceId/pondId to P2. | Backend/client block it; P2 data is not fetched or rendered. | `screenshots/03-access-03-t1-edits-the-route-deviceid.png` |
| 4 | TC-3195-ACCESS-04 | Negative | P0 | 1. Use cache/preload/back stack to view P2 after the assignment was revoked. | Cache does not bypass permission; out-of-scope data does not appear. | `screenshots/04-access-04-use-cache-preload-back-stack.png` |
| 5 | TC-3195-ACCESS-05 | Edge | P0 | 1. Revoke P1 while the detail or a device modal is open, then submit an action. | The request is rejected; the app shows that permission/context changed and does not fake an update. | `screenshots/05-access-05-revoke-p1-while-the-detail.png` |
| 6 | TC-3195-ACCESS-06 | Negative/API | P0 | 1. T1/U1 call the rename/add/delete device API directly with an out-of-scope pond/device. | The backend enforces permission/scope; mapping and device name are unchanged. | `attachments/06-access-06-t1-u1-call-the-rename.json` |
| 7 | TC-3195-ACCESS-07 | Negative | P0 | 1. The API returns P2's devices/sensors/alerts/incidents in P1's response. | The client removes wrong-context data; it is not counted, listed or linked. | `attachments/07-access-07-the-api-returns-p2-s.json` |
| 8 | TC-3195-ACCESS-08 | Edge | P0 | 1. The session expires or the role is revoked while on the detail. | The app asks to log in again/refresh; actions do not continue with the old token. | `screenshots/08-access-08-the-session-expires-or-the.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3195-ACCESS-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3195 §4.1 Permission, scope and navigation. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | T1 opens P1's detail from the "Ao nuôi" (ponds) list. | Loads the correct P1 data and P1's devices within T1's scope. | V02 `screenshots/01-access-01-t1-opens-p1-s-detail.png` |

#### 4.2 TC-3195-ACCESS-02 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.1 Permission, scope and navigation. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | U1/T2 use navigation/deep link to open P1 without permission. | App/backend block it; no farm, crop, water, device, alert or incident info is rendered. | V02 `screenshots/02-access-02-u1-t2-use-navigation-deep.png` |

#### 4.3 TC-3195-ACCESS-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3195 §4.1 Permission, scope and navigation. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | T1 edits the route/deviceId/pondId to P2. | Backend/client block it; P2 data is not fetched or rendered. | V02 `screenshots/03-access-03-t1-edits-the-route-deviceid.png` |

#### 4.4 TC-3195-ACCESS-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.1 Permission, scope and navigation. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Use cache/preload/back stack to view P2 after the assignment was revoked. | Cache does not bypass permission; out-of-scope data does not appear. | V02 `screenshots/04-access-04-use-cache-preload-back-stack.png` |

#### 4.5 TC-3195-ACCESS-05 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.1 Permission, scope and navigation. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Revoke P1 while the detail or a device modal is open, then submit an action. | The request is rejected; the app shows that permission/context changed and does not fake an update. | V02 `screenshots/05-access-05-revoke-p1-while-the-detail.png` |

#### 4.6 TC-3195-ACCESS-06 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **T1** (login API, or the session saved by `./tools/agent-login.sh web T1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | T1/U1 call the rename/add/delete device API directly with an out-of-scope pond/device. | The backend enforces permission/scope; mapping and device name are unchanged. | V01 `attachments/06-access-06-t1-u1-call-the-rename.json` |
| 3 | Send the matching read (GET) request again. | The response still matches the expected result above. | V02 `attachments/06a-V02-read-again.json` |

#### 4.7 TC-3195-ACCESS-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The API returns P2's devices/sensors/alerts/incidents in P1's response. | The client removes wrong-context data; it is not counted, listed or linked. | V01 `attachments/07-access-07-the-api-returns-p2-s.json` |

#### 4.8 TC-3195-ACCESS-08 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.1 Permission, scope and navigation. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The session expires or the role is revoked while on the detail. | The app asks to log in again/refresh; actions do not continue with the old token. | V02 `screenshots/08-access-08-the-session-expires-or-the.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-ACCESS-01 | Loads the correct P1 data and P1's devices within T1's scope. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3195-ACCESS-02 | App/backend block it; no farm, crop, water, device, alert or incident info is rendered. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3195-ACCESS-03 | Backend/client block it; P2 data is not fetched or rendered. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3195-ACCESS-04 | Cache does not bypass permission; out-of-scope data does not appear. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-ACCESS-05 | The request is rejected; the app shows that permission/context changed and does not fake an update. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3195-ACCESS-06 | The backend enforces permission/scope; mapping and device name are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3195-ACCESS-07 | The client removes wrong-context data; it is not counted, listed or linked. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3195-ACCESS-08 | The app asks to log in again/refresh; actions do not continue with the old token. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3195-01/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-01/
├── test-report.md
├── video/TT-3195-01.mp4
├── attachments/
│   ├── 06-access-06-t1-u1-call-the-rename.json
│   ├── 07-access-07-the-api-returns-p2-s.json
└── screenshots/
    ├── 01-access-01-t1-opens-p1-s-detail.png
    ├── 02-access-02-u1-t2-use-navigation-deep.png
    ├── 03-access-03-t1-edits-the-route-deviceid.png
    └── ...
```

Every file the task must produce (12 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-01/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-ACCESS-01 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-02 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-03 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-04 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-05 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-06 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-07 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-08 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3195-01/test-report.md`)

```markdown
# Test Report — TT-3195-01: #3195 §4.1 Permission, scope and navigation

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
| 1 | TC-3195-ACCESS-01 | Loads the correct P1 data and P1's devices within T1's scope. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-access-01-t1-opens-p1-s-detail.png) | |

## Step results

### 1. TC-3195-ACCESS-01 · Happy · P0 → …

Traces to: US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3195 §4.1 Permission, scope and navigation. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | T1 opens P1's detail from the "Ao nuôi" (ponds) list. | Loads the correct P1 data and P1's devices within T1's scope. | … | … | [01](screenshots/01-access-01-t1-opens-p1-s-detail.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-01/`. | Met / Not met: … |

- **Video:** [video/TT-3195-01.mp4](video/TT-3195-01.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
