# TT-3197-04 — #3197 §4.4 Auto mode and manual override

| Item | Value |
|---|---|
| Test task | **TT-3197-04** · 6 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.4 Auto mode and manual override · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 4 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3197-04/` (Android: `test-reports/android/TT-3197-04/`) |
| Traceability | US-IOT-004, US-IOT-007 · AC-05 · FR-05-004, FR-05-007 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **auto mode and manual override** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3197-04/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **D4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-AUTO-01 | Happy | P1 | 1. Open D4 in Auto mode. | The UI clearly shows Auto mode if the backend provides it. | `screenshots/01-auto-01-open-d4-in-auto-mode.png` |
| 2 | TC-3197-AUTO-02 | Happy | P1 | 1. D4 is in Auto mode and policy allows manual commands. | The manual command is handled per policy; it is sent to the right target and automation does not override it for the configured Y minutes. | `screenshots/02-auto-02-d4-is-in-auto-mode.png` |
| 3 | TC-3197-AUTO-03 | Edge | P0 | 1. Check the value of Y from System Configuration and the mobile bundle. | Mobile reads Y from configuration; Y is not hard-coded in the app. | `screenshots/03-auto-03-check-the-value-of-y.png` |
| 4 | TC-3197-AUTO-04 | Negative | P0 | 1. D4 is in Auto mode and policy does not allow manual control. | The app blocks before opening the modal or after the permission check; a clear reason is shown and no command is sent. | `screenshots/04-auto-04-d4-is-in-auto-mode.png` |
| 5 | TC-3197-AUTO-05 | Edge | P1 | 1. Automation tries to override a manual command within the priority window. | Automation does not override the command within Y minutes if policy allows manual override. | `screenshots/05-auto-05-automation-tries-to-override-a.png` |
| 6 | TC-3197-AUTO-06 | Negative | P1 | 1. The user taps the switch to change Manual/Auto. | No mode-change flow outside the task; only on/off per current permission/policy. | `screenshots/06-auto-06-the-user-taps-the-switch.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3197-AUTO-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.4 Auto mode and manual override. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open D4 in Auto mode. | The UI clearly shows Auto mode if the backend provides it. | V02 `screenshots/01-auto-01-open-d4-in-auto-mode.png` |

#### 4.2 TC-3197-AUTO-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.4 Auto mode and manual override. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | D4 is in Auto mode and policy allows manual commands. | The manual command is handled per policy; it is sent to the right target and automation does not override it for the configured Y minutes. | V02 `screenshots/02-auto-02-d4-is-in-auto-mode.png` |

#### 4.3 TC-3197-AUTO-03 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.4 Auto mode and manual override. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check the value of Y from System Configuration and the mobile bundle. | Mobile reads Y from configuration; Y is not hard-coded in the app. | V02 `screenshots/03-auto-03-check-the-value-of-y.png` |

#### 4.4 TC-3197-AUTO-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.4 Auto mode and manual override. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | D4 is in Auto mode and policy does not allow manual control. | The app blocks before opening the modal or after the permission check; a clear reason is shown and no command is sent. | V02 `screenshots/04-auto-04-d4-is-in-auto-mode.png` |

#### 4.5 TC-3197-AUTO-05 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.4 Auto mode and manual override. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Automation tries to override a manual command within the priority window. | Automation does not override the command within Y minutes if policy allows manual override. | V02 `screenshots/05-auto-05-automation-tries-to-override-a.png` |

#### 4.6 TC-3197-AUTO-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.4 Auto mode and manual override. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The user taps the switch to change Manual/Auto. | No mode-change flow outside the task; only on/off per current permission/policy. | V02 `screenshots/06-auto-06-the-user-taps-the-switch.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-AUTO-01 | The UI clearly shows Auto mode if the backend provides it. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-AUTO-02 | The manual command is handled per policy; it is sent to the right target and automation does not override it for the configured Y minutes. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-AUTO-03 | Mobile reads Y from configuration; Y is not hard-coded in the app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3197-AUTO-04 | The app blocks before opening the modal or after the permission check; a clear reason is shown and no command is sent. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3197-AUTO-05 | Automation does not override the command within Y minutes if policy allows manual override. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-AUTO-06 | No mode-change flow outside the task; only on/off per current permission/policy. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-04/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3197-04/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-04/
├── test-report.md
├── video/TT-3197-04.mp4
└── screenshots/
    ├── 01-auto-01-open-d4-in-auto-mode.png
    ├── 02-auto-02-d4-is-in-auto-mode.png
    ├── 03-auto-03-check-the-value-of-y.png
    └── ...
```

Every file the task must produce (12 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 6 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (12 files in total) |
| `video/TT-3197-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-04/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-AUTO-01 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-02 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-03 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-04 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-05 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-06 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |

Story and AC text:

- **US-IOT-004** — As an authorized user, I want manual/auto device mode, so that automation behavior is clear.
- **US-IOT-007** — As a safety owner, I want auto mode conflict rules, so that automation does not override recent manual decisions unsafely.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3197-04/test-report.md`)

```markdown
# Test Report — TT-3197-04: #3197 §4.4 Auto mode and manual override

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 6)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3197-AUTO-01 | The UI clearly shows Auto mode if the backend provides it. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-auto-01-open-d4-in-auto-mode.png) | |

## Step results

### 1. TC-3197-AUTO-01 · Happy · P1 → …

Traces to: US-IOT-004, US-IOT-007 · AC-05 · FR-05-004, FR-05-007

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.4 Auto mode and manual override. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open D4 in Auto mode. | The UI clearly shows Auto mode if the backend provides it. | … | … | [01](screenshots/01-auto-01-open-d4-in-auto-mode.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-04/`. | Met / Not met: … |

- **Video:** [video/TT-3197-04.mp4](video/TT-3197-04.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
