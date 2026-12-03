# TT-3197-02 — #3197 §4.2 Device display and control status

| Item | Value |
|---|---|
| Test task | **TT-3197-02** · 16 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.2 Device display and control status · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 8 · P2 4) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3197-02/` (Android: `test-reports/android/TT-3197-02/`) |
| Traceability | US-IOT-001 · AC-05 · FR-05-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **device display and control status** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3197-02/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **D1**: farm card with name, status, area, size and pond count per the data contract.
- **D2**: farm detail with the farm info and the pond list P1 / P2.
- **D3**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-DEVICE-01 | Happy | P1 | 1. Open P1's devices section. | Each device shows name, current status, last update time and a switch per design. | `screenshots/01-device-01-open-p1-s-devices-section.png` |
| 2 | TC-3197-DEVICE-02 | Happy | P1 | 1. Check D1 Online and D2 Offline/Error. | Each device's status matches the backend; devices and connection statuses are not confused. | `screenshots/02-device-02-check-d1-online-and-d2.png` |
| 3 | TC-3197-DEVICE-03 | Happy | P1 | 1. Check power/operating status, connection status, mode and command status if present. | Statuses are distinguished; Power ON is not merged into connection Online, nor Pending into Success. | `screenshots/03-device-03-check-power-operating-status-connection.png` |
| 4 | TC-3197-DEVICE-04 | Happy | P1 | 1. D1's switch is on. | The switch shows on; turning it off opens the "Xác nhận tắt thiết bị" (confirm turn off) modal. | `screenshots/04-device-04-d1-s-switch-is-on.png` |
| 5 | TC-3197-DEVICE-05 | Happy | P1 | 1. A device's switch is off. | Turning it on opens the "Xác nhận bật thiết bị" (confirm turn on) modal. | `screenshots/05-device-05-a-device-s-switch-is.png` |
| 6 | TC-3197-DEVICE-06 | Edge | P2 | 1. A device has an old/stale timestamp. | The UI shows the stale timestamp/state per policy; it is not treated as current until refreshed. | `screenshots/06-device-06-a-device-has-an-old.png` |
| 7 | TC-3197-DEVICE-07 | Negative | P0 | 1. D3 has a Pending command. | The switch/control is locked or new actions are blocked; no second command is sent for the same device. | `screenshots/07-device-07-d3-has-a-pending-command.png` |
| 8 | TC-3197-DEVICE-08 | Negative | P0 | 1. D2 is Offline/Error and the user taps the switch. | The command flow does not open or is blocked before submit; a clear reason is shown. | `screenshots/08-device-08-d2-is-offline-error-and.png` |
| 9 | TC-3197-DEVICE-09 | Edge | P1 | 1. The device goes Offline after the UI loaded but before confirming. | The backend rechecks; no command is sent if the device is no longer eligible. | `screenshots/09-device-09-the-device-goes-offline-after.png` |
| 10 | TC-3197-DEVICE-10 | Happy | P1 | 1. The device comes back Online after Offline and the user tries again. | Control reopens per the new response; the old error state is not used after a successful refresh. | `screenshots/10-device-10-the-device-comes-back-online.png` |
| 11 | TC-3197-DEVICE-11 | Negative | P0 | 1. The API returns a P2 device in P1's response. | The client removes the wrong-scope device and does not allow opening/control/calibration. | `attachments/11-device-11-the-api-returns-a-p2.json` |
| 12 | TC-3197-DEVICE-12 | Happy | P2 | 1. Refresh P1's detail after the device state changed in the backend. | Switch, status and timestamp update per the backend; old local state is not kept. | `screenshots/12-device-12-refresh-p1-s-detail-after.png` |
| 13 | TC-3197-DEVICE-13 | Edge | P2 | 1. Switch tabs/back/resume while the device list is loading. | The response is tied to the correct pond context; the previous pond's devices are not rendered. | `screenshots/13-device-13-switch-tabs-back-resume-while.png` |
| 14 | TC-3197-DEVICE-14 | Negative | P1 | 1. The device list API fails. | An error state is shown; devices without context cannot be controlled; retry is allowed. | `attachments/14-device-14-the-device-list-api-fails.json` |
| 15 | TC-3197-DEVICE-15 | Happy | P2 | 1. Retry of the device list succeeds. | List and controls load correctly, with no duplicate items or listeners. | `screenshots/15-device-15-retry-of-the-device-list.png` |
| 16 | TC-3197-DEVICE-16 | Negative | P0 | 1. The client tries to change the device identifier, pondId or target state in the request. | The backend validates mapping/scope/target state and rejects invalid requests. | `attachments/16-device-16-the-client-tries-to-change.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3197-DEVICE-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1's devices section. | Each device shows name, current status, last update time and a switch per design. | V02 `screenshots/01-device-01-open-p1-s-devices-section.png` |

#### 4.2 TC-3197-DEVICE-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check D1 Online and D2 Offline/Error. | Each device's status matches the backend; devices and connection statuses are not confused. | V02 `screenshots/02-device-02-check-d1-online-and-d2.png` |

#### 4.3 TC-3197-DEVICE-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check power/operating status, connection status, mode and command status if present. | Statuses are distinguished; Power ON is not merged into connection Online, nor Pending into Success. | V02 `screenshots/03-device-03-check-power-operating-status-connection.png` |

#### 4.4 TC-3197-DEVICE-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | D1's switch is on. | The switch shows on; turning it off opens the "Xác nhận tắt thiết bị" (confirm turn off) modal. | V02 `screenshots/04-device-04-d1-s-switch-is-on.png` |

#### 4.5 TC-3197-DEVICE-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | A device's switch is off. | Turning it on opens the "Xác nhận bật thiết bị" (confirm turn on) modal. | V02 `screenshots/05-device-05-a-device-s-switch-is.png` |

#### 4.6 TC-3197-DEVICE-06 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | A device has an old/stale timestamp. | The UI shows the stale timestamp/state per policy; it is not treated as current until refreshed. | V02 `screenshots/06-device-06-a-device-has-an-old.png` |

#### 4.7 TC-3197-DEVICE-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | D3 has a Pending command. | The switch/control is locked or new actions are blocked; no second command is sent for the same device. | V02 `screenshots/07-device-07-d3-has-a-pending-command.png` |

#### 4.8 TC-3197-DEVICE-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | D2 is Offline/Error and the user taps the switch. | The command flow does not open or is blocked before submit; a clear reason is shown. | V02 `screenshots/08-device-08-d2-is-offline-error-and.png` |

#### 4.9 TC-3197-DEVICE-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The device goes Offline after the UI loaded but before confirming. | The backend rechecks; no command is sent if the device is no longer eligible. | V02 `screenshots/09-device-09-the-device-goes-offline-after.png` |

#### 4.10 TC-3197-DEVICE-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The device comes back Online after Offline and the user tries again. | Control reopens per the new response; the old error state is not used after a successful refresh. | V02 `screenshots/10-device-10-the-device-comes-back-online.png` |

#### 4.11 TC-3197-DEVICE-11 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | The API returns a P2 device in P1's response. | The client removes the wrong-scope device and does not allow opening/control/calibration. | V02 `attachments/11-device-11-the-api-returns-a-p2.json` |

#### 4.12 TC-3197-DEVICE-12 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Refresh P1's detail after the device state changed in the backend. | Switch, status and timestamp update per the backend; old local state is not kept. | V02 `screenshots/12-device-12-refresh-p1-s-detail-after.png` |

#### 4.13 TC-3197-DEVICE-13 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Switch tabs/back/resume while the device list is loading. | The response is tied to the correct pond context; the previous pond's devices are not rendered. | V02 `screenshots/13-device-13-switch-tabs-back-resume-while.png` |

#### 4.14 TC-3197-DEVICE-14 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | The device list API fails. | An error state is shown; devices without context cannot be controlled; retry is allowed. | V02 `attachments/14-device-14-the-device-list-api-fails.json` |

#### 4.15 TC-3197-DEVICE-15 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Retry of the device list succeeds. | List and controls load correctly, with no duplicate items or listeners. | V02 `screenshots/15-device-15-retry-of-the-device-list.png` |

#### 4.16 TC-3197-DEVICE-16 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | The client tries to change the device identifier, pondId or target state in the request. | The backend validates mapping/scope/target state and rejects invalid requests. | V02 `attachments/16-device-16-the-client-tries-to-change.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-DEVICE-01 | Each device shows name, current status, last update time and a switch per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-DEVICE-02 | Each device's status matches the backend; devices and connection statuses are not confused. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-DEVICE-03 | Statuses are distinguished; Power ON is not merged into connection Online, nor Pending into Success. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-DEVICE-04 | The switch shows on; turning it off opens the "Xác nhận tắt thiết bị" (confirm turn off) modal. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-DEVICE-05 | Turning it on opens the "Xác nhận bật thiết bị" (confirm turn on) modal. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-DEVICE-06 | The UI shows the stale timestamp/state per policy; it is not treated as current until refreshed. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3197-DEVICE-07 | The switch/control is locked or new actions are blocked; no second command is sent for the same device. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3197-DEVICE-08 | The command flow does not open or is blocked before submit; a clear reason is shown. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3197-DEVICE-09 | The backend rechecks; no command is sent if the device is no longer eligible. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-DEVICE-10 | Control reopens per the new response; the old error state is not used after a successful refresh. | P1 – main flow / key acceptance criterion |
| 11 | TC-3197-DEVICE-11 | The client removes the wrong-scope device and does not allow opening/control/calibration. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3197-DEVICE-12 | Switch, status and timestamp update per the backend; old local state is not kept. | P2 – UI, recovery or minor behaviour |
| 13 | TC-3197-DEVICE-13 | The response is tied to the correct pond context; the previous pond's devices are not rendered. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3197-DEVICE-14 | An error state is shown; devices without context cannot be controlled; retry is allowed. | P1 – main flow / key acceptance criterion |
| 15 | TC-3197-DEVICE-15 | List and controls load correctly, with no duplicate items or listeners. | P2 – UI, recovery or minor behaviour |
| 16 | TC-3197-DEVICE-16 | The backend validates mapping/scope/target state and rejects invalid requests. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-02/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3197-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-02/
├── test-report.md
├── video/TT-3197-02.mp4
├── attachments/
│   ├── 11-device-11-the-api-returns-a-p2.json
│   ├── 14-device-14-the-device-list-api-fails.json
│   ├── 16-device-16-the-client-tries-to-change.json
└── screenshots/
    ├── 01-device-01-open-p1-s-devices-section.png
    ├── 02-device-02-check-d1-online-and-d2.png
    ├── 03-device-03-check-power-operating-status-connection.png
    └── ...
```

Every file the task must produce (29 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 16 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (29 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3197-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-DEVICE-01 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-02 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-03 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-04 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-05 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-06 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-07 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-08 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-09 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-10 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-11 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-12 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-13 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-14 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-15 | US-IOT-001 | AC-05 | FR-05-001 | Direct |
| TC-3197-DEVICE-16 | US-IOT-001 | AC-05 | FR-05-001 | Direct |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3197-02/test-report.md`)

```markdown
# Test Report — TT-3197-02: #3197 §4.2 Device display and control status

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 16)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3197-DEVICE-01 | Each device shows name, current status, last update time and a switch per design. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-device-01-open-p1-s-devices-section.png) | |

## Step results

### 1. TC-3197-DEVICE-01 · Happy · P1 → …

Traces to: US-IOT-001 · AC-05 · FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.2 Device display and control status. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1's devices section. | Each device shows name, current status, last update time and a switch per design. | … | … | [01](screenshots/01-device-01-open-p1-s-devices-section.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-02/`. | Met / Not met: … |

- **Video:** [video/TT-3197-02.mp4](video/TT-3197-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
