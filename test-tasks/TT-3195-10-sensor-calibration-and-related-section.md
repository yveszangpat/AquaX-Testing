# TT-3195-10 — #3195 §4.10 Sensor calibration and related section

| Item | Value |
|---|---|
| Test task | **TT-3195-10** · 5 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.10 Sensor calibration and related section · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 4 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3195-10/` (Android: `test-reports/android/TT-3195-10/`) |
| Traceability | US-IOT-001 · AC-05 · FR-05-001 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **sensor calibration and related section** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3195-10/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- **T2**: another pond technician · account `AQX_T2_EMAIL` / `AQX_T2_PASSWORD`, role TECHNICIAN · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-CAL-01 | Happy | P1 | 1. Check the "Hiệu chỉnh cảm biến" (sensor calibration) section. | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | `screenshots/01-cal-01-check-the-hieu-chinh-cam.png` |
| 2 | TC-3195-CAL-02 | Happy | P1 | 1. T1 taps the section with permission, and the calibration module is deployed. | Navigates to the correct calibration screen/modal. | `screenshots/02-cal-02-t1-taps-the-section-with.png` |
| 3 | TC-3195-CAL-03 | Negative | P1 | 1. T2 with view-only permission taps the section. | Opens read-only or shows no permission; no parameter changes. | `screenshots/03-cal-03-t2-with-view-only-permission.png` |
| 4 | TC-3195-CAL-04 | Negative | P0 | 1. The user edits data directly in the card/detail without going through the calibration flow. | No hidden mutation; calibration values are unchanged. | `screenshots/04-cal-04-the-user-edits-data-directly.png` |
| 5 | TC-3195-CAL-05 | Edge | P1 | 1. The sensor is unmapped/offline or the calibration module fails. | Shows an unavailable/error state; no fake success. | `screenshots/05-cal-05-the-sensor-is-unmapped-offline.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3195-CAL-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3195 §4.10 Sensor calibration and related section. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Check the "Hiệu chỉnh cảm biến" (sensor calibration) section. | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | V02 `screenshots/01-cal-01-check-the-hieu-chinh-cam.png` |

#### 4.2 TC-3195-CAL-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3195 §4.10 Sensor calibration and related section. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | T1 taps the section with permission, and the calibration module is deployed. | Navigates to the correct calibration screen/modal. | V02 `screenshots/02-cal-02-t1-taps-the-section-with.png` |

#### 4.3 TC-3195-CAL-03 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.10 Sensor calibration and related section. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | T2 with view-only permission taps the section. | Opens read-only or shows no permission; no parameter changes. | V02 `screenshots/03-cal-03-t2-with-view-only-permission.png` |

#### 4.4 TC-3195-CAL-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3195 §4.10 Sensor calibration and related section. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The user edits data directly in the card/detail without going through the calibration flow. | No hidden mutation; calibration values are unchanged. | V02 `screenshots/04-cal-04-the-user-edits-data-directly.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/04b-V03-after-reload.png` |

#### 4.5 TC-3195-CAL-05 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3195 §4.10 Sensor calibration and related section. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | The sensor is unmapped/offline or the calibration module fails. | Shows an unavailable/error state; no fake success. | V02 `screenshots/05-cal-05-the-sensor-is-unmapped-offline.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-10/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-CAL-01 | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-CAL-02 | Navigates to the correct calibration screen/modal. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-CAL-03 | Opens read-only or shows no permission; no parameter changes. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-CAL-04 | No hidden mutation; calibration values are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-CAL-05 | Shows an unavailable/error state; no fake success. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-10/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-10.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3195-10/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-10/
├── test-report.md
├── video/TT-3195-10.mp4
└── screenshots/
    ├── 01-cal-01-check-the-hieu-chinh-cam.png
    ├── 02-cal-02-t1-taps-the-section-with.png
    ├── 03-cal-03-t2-with-view-only-permission.png
    └── ...
```

Every file the task must produce (11 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 5 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (11 files in total) |
| `video/TT-3195-10.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-10/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-10/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-CAL-01 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-02 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-03 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-04 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-05 | US-IOT-001 | AC-05 | FR-05-001 | Partial |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3195-10/test-report.md`)

```markdown
# Test Report — TT-3195-10: #3195 §4.10 Sensor calibration and related section

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 5)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3195-CAL-01 | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-cal-01-check-the-hieu-chinh-cam.png) | |

## Step results

### 1. TC-3195-CAL-01 · Happy · P1 → …

Traces to: US-IOT-001 · AC-05 · FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3195 §4.10 Sensor calibration and related section. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Check the "Hiệu chỉnh cảm biến" (sensor calibration) section. | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | … | … | [01](screenshots/01-cal-01-check-the-hieu-chinh-cam.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-10/`. | Met / Not met: … |

- **Video:** [video/TT-3195-10.mp4](video/TT-3195-10.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
