# TT-3197-03 — #3197 §4.3 Confirmation modal and manual command

| Item | Value |
|---|---|
| Test task | **TT-3197-03** · 10 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.3 Confirmation modal and manual command · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 6 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3197-03/` (Android: `test-reports/android/TT-3197-03/`) |
| Traceability | US-IOT-002, US-IOT-003 · AC-05 · FR-05-002, FR-05-003 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **confirmation modal and manual command** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3197-03/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **D1**: farm card with name, status, area, size and pond count per the data contract.
- **P1**: pond of F1 assigned to U1.
- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CMD-01 | Happy | P1 | 1. From a device that is on, tap the switch to turn it off. | The confirm-turn-off modal opens with D1's name, a red power icon and red "Hủy"/"Xác nhận tắt" buttons. | `screenshots/01-cmd-01-from-a-device-that-is.png` |
| 2 | TC-3197-CMD-02 | Happy | P1 | 1. From a device that is off, tap the switch to turn it on. | The confirm-turn-on modal opens with D1's name, a green power icon and green "Hủy"/"Xác nhận bật" buttons. | `screenshots/02-cmd-02-from-a-device-that-is.png` |
| 3 | TC-3197-CMD-03 | Happy | P1 | 1. Tap "Hủy" in the off/on modal. | The modal closes, no command is sent, no command log is created and the actual state is unchanged. | `screenshots/03-cmd-03-tap-huy-in-the-off.png` |
| 4 | TC-3197-CMD-04 | Happy | P0 | 1. Confirm turn-off once for D1. | Exactly one command is sent: target OFF, deviceId D1, pond P1, requester T1. | `screenshots/04-cmd-04-confirm-turn-off-once-for.png` |
| 5 | TC-3197-CMD-05 | Happy | P0 | 1. Confirm turn-on once for D1. | Exactly one command is sent: target ON, deviceId D1, pond P1, requester T1. | `screenshots/05-cmd-05-confirm-turn-on-once-for.png` |
| 6 | TC-3197-CMD-06 | Happy | P1 | 1. Check the UI right after the command is accepted/pending. | Shows Pending/"Đang xử lý" (processing); does not show Success or flip the switch to success before the execution result. | `screenshots/06-cmd-06-check-the-ui-right-after.png` |
| 7 | TC-3197-CMD-07 | Negative | P0 | 1. Double-tap the confirm button or open several modals for the same device. | Only one command is created; the button is disabled/loading and duplicate modals/actions are blocked. | `screenshots/07-cmd-07-double-tap-the-confirm-button.png` |
| 8 | TC-3197-CMD-08 | Happy | P1 | 1. The backend/device returns Success. | Switch, status and execution time reflect the actual result; a success message is shown. | `screenshots/08-cmd-08-the-backend-device-returns-success.png` |
| 9 | TC-3197-CMD-09 | Negative | P1 | 1. The backend/device returns Failed. | The switch returns to the last actual state, an error is shown and retry is allowed if eligible. | `screenshots/09-cmd-09-the-backend-device-returns-failed.png` |
| 10 | TC-3197-CMD-10 | Edge | P0 | 1. The device does not respond until the timeout. | The command becomes Timeout/Failed per the contract, the UI shows no success, a device alert links to the command log, and retry follows the rule. | `screenshots/10-cmd-10-the-device-does-not-respond.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3197-CMD-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | From a device that is on, tap the switch to turn it off. | The confirm-turn-off modal opens with D1's name, a red power icon and red "Hủy"/"Xác nhận tắt" buttons. | V02 `screenshots/01-cmd-01-from-a-device-that-is.png` |

#### 4.2 TC-3197-CMD-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | From a device that is off, tap the switch to turn it on. | The confirm-turn-on modal opens with D1's name, a green power icon and green "Hủy"/"Xác nhận bật" buttons. | V02 `screenshots/02-cmd-02-from-a-device-that-is.png` |

#### 4.3 TC-3197-CMD-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Tap "Hủy" in the off/on modal. | The modal closes, no command is sent, no command log is created and the actual state is unchanged. | V02 `screenshots/03-cmd-03-tap-huy-in-the-off.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/03b-V03-after-reload.png` |

#### 4.4 TC-3197-CMD-04 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Confirm turn-off once for D1. | Exactly one command is sent: target OFF, deviceId D1, pond P1, requester T1. | V02 `screenshots/04-cmd-04-confirm-turn-off-once-for.png` |

#### 4.5 TC-3197-CMD-05 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Confirm turn-on once for D1. | Exactly one command is sent: target ON, deviceId D1, pond P1, requester T1. | V02 `screenshots/05-cmd-05-confirm-turn-on-once-for.png` |

#### 4.6 TC-3197-CMD-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Check the UI right after the command is accepted/pending. | Shows Pending/"Đang xử lý" (processing); does not show Success or flip the switch to success before the execution result. | V02 `screenshots/06-cmd-06-check-the-ui-right-after.png` |

#### 4.7 TC-3197-CMD-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Double-tap the confirm button or open several modals for the same device. | Only one command is created; the button is disabled/loading and duplicate modals/actions are blocked. | V02 `screenshots/07-cmd-07-double-tap-the-confirm-button.png` |

#### 4.8 TC-3197-CMD-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The backend/device returns Success. | Switch, status and execution time reflect the actual result; a success message is shown. | V02 `screenshots/08-cmd-08-the-backend-device-returns-success.png` |

#### 4.9 TC-3197-CMD-09 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The backend/device returns Failed. | The switch returns to the last actual state, an error is shown and retry is allowed if eligible. | V02 `screenshots/09-cmd-09-the-backend-device-returns-failed.png` |

#### 4.10 TC-3197-CMD-10 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The device does not respond until the timeout. | The command becomes Timeout/Failed per the contract, the UI shows no success, a device alert links to the command log, and retry follows the rule. | V02 `screenshots/10-cmd-10-the-device-does-not-respond.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-CMD-01 | The confirm-turn-off modal opens with D1's name, a red power icon and red "Hủy"/"Xác nhận tắt" buttons. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-CMD-02 | The confirm-turn-on modal opens with D1's name, a green power icon and green "Hủy"/"Xác nhận bật" buttons. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CMD-03 | The modal closes, no command is sent, no command log is created and the actual state is unchanged. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-CMD-04 | Exactly one command is sent: target OFF, deviceId D1, pond P1, requester T1. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3197-CMD-05 | Exactly one command is sent: target ON, deviceId D1, pond P1, requester T1. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3197-CMD-06 | Shows Pending/"Đang xử lý" (processing); does not show Success or flip the switch to success before the execution result. | P1 – main flow / key acceptance criterion |
| 7 | TC-3197-CMD-07 | Only one command is created; the button is disabled/loading and duplicate modals/actions are blocked. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3197-CMD-08 | Switch, status and execution time reflect the actual result; a success message is shown. | P1 – main flow / key acceptance criterion |
| 9 | TC-3197-CMD-09 | The switch returns to the last actual state, an error is shown and retry is allowed if eligible. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-CMD-10 | The command becomes Timeout/Failed per the contract, the UI shows no success, a device alert links to the command log, and retry follows the rule. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-03/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3197-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-03/
├── test-report.md
├── video/TT-3197-03.mp4
└── screenshots/
    ├── 01-cmd-01-from-a-device-that-is.png
    ├── 02-cmd-02-from-a-device-that-is.png
    ├── 03-cmd-03-tap-huy-in-the-off.png
    └── ...
```

Every file the task must produce (21 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (21 files in total) |
| `video/TT-3197-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CMD-01 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-02 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-03 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-04 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-05 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-06 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-07 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-08 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-09 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |
| TC-3197-CMD-10 | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | Direct |

Story and AC text:

- **US-IOT-002** — As an authorized user, I want to turn devices on/off from web or mobile, so that I can respond to pond conditions.
- **US-IOT-003** — As an operations owner, I want complete command history, so that device actions are auditable.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3197-03/test-report.md`)

```markdown
# Test Report — TT-3197-03: #3197 §4.3 Confirmation modal and manual command

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CMD-01 | The confirm-turn-off modal opens with D1's name, a red power icon and red "Hủy"/"Xác nhận tắt" buttons. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-cmd-01-from-a-device-that-is.png) | |

## Step results

### 1. TC-3197-CMD-01 · Happy · P1 → …

Traces to: US-IOT-002, US-IOT-003 · AC-05 · FR-05-002, FR-05-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.3 Confirmation modal and manual command. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | From a device that is on, tap the switch to turn it off. | The confirm-turn-off modal opens with D1's name, a red power icon and red "Hủy"/"Xác nhận tắt" buttons. | … | … | [01](screenshots/01-cmd-01-from-a-device-that-is.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-03/`. | Met / Not met: … |

- **Video:** [video/TT-3197-03.mp4](video/TT-3197-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
