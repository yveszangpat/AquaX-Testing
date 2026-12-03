# TT-3197-07 — #3197 §4.7 Running calibration and refreshing data

| Item | Value |
|---|---|
| Test task | **TT-3197-07** · 12 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.7 Running calibration and refreshing data · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 7 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3197-07/` (Android: `test-reports/android/TT-3197-07/`) |
| Traceability | US-IOT-001, US-IOT-003 · AC-05, AC-12 · FR-05-001, FR-05-003 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **running calibration and refreshing data** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3197-07/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- **S2**: another pond assistant · account `AQX_S2_EMAIL` / `AQX_S2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CAL-01 | Happy | P0 | 1. Enter one or more valid values and tap "Xác nhận". | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | `screenshots/01-cal-01-enter-one-or-more-valid.png` |
| 2 | TC-3197-CAL-02 | Happy | P1 | 1. Watch the UI right after submitting calibration. | Shows Pending/"Đang xử lý" and blocks repeat submits. | `screenshots/02-cal-02-watch-the-ui-right-after.png` |
| 3 | TC-3197-CAL-03 | Negative | P0 | 1. Double-tap "Xác nhận" or retry while the request is pending. | Only one calibration request is processed; no duplicate calibration event. | `attachments/03-cal-03-double-tap-xac-nhan-or.json` |
| 4 | TC-3197-CAL-04 | Happy | P1 | 1. The backend/device returns calibration Success. | Shows success, updates the calibration value/timestamp and refreshes the sensor after backend confirmation. | `screenshots/04-cal-04-the-backend-device-returns-calibration.png` |
| 5 | TC-3197-CAL-05 | Edge | P1 | 1. Calibration succeeds but the new sensor value is not yet available. | The UI shows applied/last refresh time; it does not show an assumed new value. | `screenshots/05-cal-05-calibration-succeeds-but-the-new.png` |
| 6 | TC-3197-CAL-06 | Negative | P1 | 1. The backend returns Failed because the sensor is Offline/Error. | The user's input is kept, the sensor shows unavailable/error, and nothing is updated as success. | `screenshots/06-cal-06-the-backend-returns-failed-because.png` |
| 7 | TC-3197-CAL-07 | Negative | P1 | 1. The backend returns a permission/mapping/version-conflict error. | The modal keeps the input, shows a suitable reason and does not fake a calibration update. | `screenshots/07-cal-07-the-backend-returns-a-permission.png` |
| 8 | TC-3197-CAL-08 | Edge | P0 | 1. The sensor version changes on another device before submit. | The backend detects the stale version/conflict; a newer calibration is not overwritten. | `screenshots/08-cal-08-the-sensor-version-changes-on.png` |
| 9 | TC-3197-CAL-09 | Happy | P1 | 1. Check the calibration history/audit after success. | Records actor, time, pond, sensor, before/after values and result if the backend supports it. | `screenshots/09-cal-09-check-the-calibration-history-audit.png` |
| 10 | TC-3197-CAL-10 | Negative | P0 | 1. The client sends a parameter outside the fields/data contract or changes sensorId to S2. | The backend rejects it; calibration is not applied to the wrong sensor/field. | `screenshots/10-cal-10-the-client-sends-a-parameter.png` |
| 11 | TC-3197-CAL-11 | Edge | P1 | 1. The network drops after the backend received the request but before the response. | The app shows pending/unknown or a needs-check state; it does not blindly retry and create duplicates. | `attachments/11-cal-11-the-network-drops-after-the.json` |
| 12 | TC-3197-CAL-12 | Happy | P2 | 1. Refresh/reopen the detail after calibration success. | Sensor data, calibration timestamp and status reload from the backend; old measurement history is not overwritten. | `screenshots/12-cal-12-refresh-reopen-the-detail-after.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3197-CAL-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Enter one or more valid values and tap "Xác nhận". | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | V02 `screenshots/01-cal-01-enter-one-or-more-valid.png` |

#### 4.2 TC-3197-CAL-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Watch the UI right after submitting calibration. | Shows Pending/"Đang xử lý" and blocks repeat submits. | V02 `screenshots/02-cal-02-watch-the-ui-right-after.png` |

#### 4.3 TC-3197-CAL-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Double-tap "Xác nhận" or retry while the request is pending. | Only one calibration request is processed; no duplicate calibration event. | V02 `attachments/03-cal-03-double-tap-xac-nhan-or.json` |

#### 4.4 TC-3197-CAL-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The backend/device returns calibration Success. | Shows success, updates the calibration value/timestamp and refreshes the sensor after backend confirmation. | V02 `screenshots/04-cal-04-the-backend-device-returns-calibration.png` |

#### 4.5 TC-3197-CAL-05 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Calibration succeeds but the new sensor value is not yet available. | The UI shows applied/last refresh time; it does not show an assumed new value. | V02 `screenshots/05-cal-05-calibration-succeeds-but-the-new.png` |

#### 4.6 TC-3197-CAL-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The backend returns Failed because the sensor is Offline/Error. | The user's input is kept, the sensor shows unavailable/error, and nothing is updated as success. | V02 `screenshots/06-cal-06-the-backend-returns-failed-because.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/06b-V03-after-reload.png` |

#### 4.7 TC-3197-CAL-07 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | The backend returns a permission/mapping/version-conflict error. | The modal keeps the input, shows a suitable reason and does not fake a calibration update. | V02 `screenshots/07-cal-07-the-backend-returns-a-permission.png` |

#### 4.8 TC-3197-CAL-08 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The sensor version changes on another device before submit. | The backend detects the stale version/conflict; a newer calibration is not overwritten. | V02 `screenshots/08-cal-08-the-sensor-version-changes-on.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/08b-V03-after-reload.png` |

#### 4.9 TC-3197-CAL-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Check the calibration history/audit after success. | Records actor, time, pond, sensor, before/after values and result if the backend supports it. | V02 `screenshots/09-cal-09-check-the-calibration-history-audit.png` |

#### 4.10 TC-3197-CAL-10 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S2** (`./tools/agent-login.sh app S2`; skip if already logged in as S2) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The client sends a parameter outside the fields/data contract or changes sensorId to S2. | The backend rejects it; calibration is not applied to the wrong sensor/field. | V02 `screenshots/10-cal-10-the-client-sends-a-parameter.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/10b-V03-after-reload.png` |

#### 4.11 TC-3197-CAL-11 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | The network drops after the backend received the request but before the response. | The app shows pending/unknown or a needs-check state; it does not blindly retry and create duplicates. | V02 `attachments/11-cal-11-the-network-drops-after-the.json` |

#### 4.12 TC-3197-CAL-12 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Refresh/reopen the detail after calibration success. | Sensor data, calibration timestamp and status reload from the backend; old measurement history is not overwritten. | V02 `screenshots/12-cal-12-refresh-reopen-the-detail-after.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-CAL-01 | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3197-CAL-02 | Shows Pending/"Đang xử lý" and blocks repeat submits. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CAL-03 | Only one calibration request is processed; no duplicate calibration event. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3197-CAL-04 | Shows success, updates the calibration value/timestamp and refreshes the sensor after backend confirmation. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-CAL-05 | The UI shows applied/last refresh time; it does not show an assumed new value. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-CAL-06 | The user's input is kept, the sensor shows unavailable/error, and nothing is updated as success. | P1 – main flow / key acceptance criterion |
| 7 | TC-3197-CAL-07 | The modal keeps the input, shows a suitable reason and does not fake a calibration update. | P1 – main flow / key acceptance criterion |
| 8 | TC-3197-CAL-08 | The backend detects the stale version/conflict; a newer calibration is not overwritten. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3197-CAL-09 | Records actor, time, pond, sensor, before/after values and result if the backend supports it. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-CAL-10 | The backend rejects it; calibration is not applied to the wrong sensor/field. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3197-CAL-11 | The app shows pending/unknown or a needs-check state; it does not blindly retry and create duplicates. | P1 – main flow / key acceptance criterion |
| 12 | TC-3197-CAL-12 | Sensor data, calibration timestamp and status reload from the backend; old measurement history is not overwritten. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3197-07/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-07/
├── test-report.md
├── video/TT-3197-07.mp4
├── attachments/
│   ├── 03-cal-03-double-tap-xac-nhan-or.json
│   ├── 11-cal-11-the-network-drops-after-the.json
└── screenshots/
    ├── 01-cal-01-enter-one-or-more-valid.png
    ├── 02-cal-02-watch-the-ui-right-after.png
    ├── 04-cal-04-the-backend-device-returns-calibration.png
    └── ...
```

Every file the task must produce (25 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (25 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3197-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-07/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CAL-01 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-02 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-03 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-04 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-05 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-06 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-07 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-08 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-09 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-10 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-11 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-12 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-IOT-003** — As an operations owner, I want complete command history, so that device actions are auditable.
- **AC-05** — Device control command lifecycle and immutable command log
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3197-07/test-report.md`)

```markdown
# Test Report — TT-3197-07: #3197 §4.7 Running calibration and refreshing data

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 12)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CAL-01 | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-cal-01-enter-one-or-more-valid.png) | |

## Step results

### 1. TC-3197-CAL-01 · Happy · P0 → …

Traces to: US-IOT-001, US-IOT-003 · AC-05, AC-12 · FR-05-001, FR-05-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.7 Running calibration and refreshing data. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Enter one or more valid values and tap "Xác nhận". | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | … | … | [01](screenshots/01-cal-01-enter-one-or-more-valid.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-07/`. | Met / Not met: … |

- **Video:** [video/TT-3197-07.mp4](video/TT-3197-07.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
