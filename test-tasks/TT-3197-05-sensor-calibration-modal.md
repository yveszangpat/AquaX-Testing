# TT-3197-05 — #3197 §4.5 Sensor calibration modal

| Item | Value |
|---|---|
| Test task | **TT-3197-05** · 8 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.5 Sensor calibration modal · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3197-05/` (Android: `test-reports/android/TT-3197-05/`) |
| Traceability | US-IOT-001 · AC-05 · FR-05-001 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **sensor calibration modal** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3197-05/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- **S2**: another pond assistant · account `AQX_S2_EMAIL` / `AQX_S2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CALMODAL-01 | Happy | P1 | 1. T1 taps P1's sensor calibration section. | Opens the correct modal/bottom sheet per design. | `screenshots/01-calmodal-01-t1-taps-p1-s-sensor.png` |
| 2 | TC-3197-CALMODAL-02 | Happy | P1 | 1. Check the modal content. | Has a description for entering reference values and fields for DO, salinity, algae/ORP, alkalinity, pH. | `screenshots/02-calmodal-02-check-the-modal-content.png` |
| 3 | TC-3197-CALMODAL-03 | Happy | P1 | 1. Check each field's placeholder/range/unit. | DO 0.0–30.0 mg/L; salinity 0.0–50.0; ORP/algae 0.0–800.0; alkalinity 0.0–500.0 mg/L; pH 0.0–14.0 per config/design. | `screenshots/03-calmodal-03-check-each-field-s-placeholder.png` |
| 4 | TC-3197-CALMODAL-04 | Happy | P1 | 1. The backend has a current calibration value. | The modal preloads the current value without showing another sensor's data. | `screenshots/04-calmodal-04-the-backend-has-a-current.png` |
| 5 | TC-3197-CALMODAL-05 | Edge | P2 | 1. The backend has no current calibration value. | Shows the placeholder/range; no fake value or 0 is filled in when there is no data. | `screenshots/05-calmodal-05-the-backend-has-no-current.png` |
| 6 | TC-3197-CALMODAL-06 | Negative | P0 | 1. S2 is unmapped, Offline or Error. | Shows the sensor as unavailable and blocks calibration submit. | `screenshots/06-calmodal-06-s2-is-unmapped-offline-or.png` |
| 7 | TC-3197-CALMODAL-07 | Happy | P1 | 1. Tap "Hủy" without changes. | The modal closes, no calibration request is created and the current value is kept. | `screenshots/07-calmodal-07-tap-huy-without-changes.png` |
| 8 | TC-3197-CALMODAL-08 | Edge | P1 | 1. Enter a value, then tap "Hủy"/close. | Discard per design; on exit the backend calibration is unchanged and no request is created. | `screenshots/08-calmodal-08-enter-a-value-then-tap.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3197-CALMODAL-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | T1 taps P1's sensor calibration section. | Opens the correct modal/bottom sheet per design. | V02 `screenshots/01-calmodal-01-t1-taps-p1-s-sensor.png` |

#### 4.2 TC-3197-CALMODAL-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the modal content. | Has a description for entering reference values and fields for DO, salinity, algae/ORP, alkalinity, pH. | V02 `screenshots/02-calmodal-02-check-the-modal-content.png` |

#### 4.3 TC-3197-CALMODAL-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check each field's placeholder/range/unit. | DO 0.0–30.0 mg/L; salinity 0.0–50.0; ORP/algae 0.0–800.0; alkalinity 0.0–500.0 mg/L; pH 0.0–14.0 per config/design. | V02 `screenshots/03-calmodal-03-check-each-field-s-placeholder.png` |

#### 4.4 TC-3197-CALMODAL-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The backend has a current calibration value. | The modal preloads the current value without showing another sensor's data. | V02 `screenshots/04-calmodal-04-the-backend-has-a-current.png` |

#### 4.5 TC-3197-CALMODAL-05 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | The backend has no current calibration value. | Shows the placeholder/range; no fake value or 0 is filled in when there is no data. | V02 `screenshots/05-calmodal-05-the-backend-has-no-current.png` |

#### 4.6 TC-3197-CALMODAL-06 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S2** (`./tools/agent-login.sh app S2`; skip if already logged in as S2) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | S2 is unmapped, Offline or Error. | Shows the sensor as unavailable and blocks calibration submit. | V02 `screenshots/06-calmodal-06-s2-is-unmapped-offline-or.png` |

#### 4.7 TC-3197-CALMODAL-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Tap "Hủy" without changes. | The modal closes, no calibration request is created and the current value is kept. | V02 `screenshots/07-calmodal-07-tap-huy-without-changes.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/07b-V03-after-reload.png` |

#### 4.8 TC-3197-CALMODAL-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Enter a value, then tap "Hủy"/close. | Discard per design; on exit the backend calibration is unchanged and no request is created. | V02 `screenshots/08-calmodal-08-enter-a-value-then-tap.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/08b-V03-after-reload.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-CALMODAL-01 | Opens the correct modal/bottom sheet per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-CALMODAL-02 | Has a description for entering reference values and fields for DO, salinity, algae/ORP, alkalinity, pH. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CALMODAL-03 | DO 0.0–30.0 mg/L; salinity 0.0–50.0; ORP/algae 0.0–800.0; alkalinity 0.0–500.0 mg/L; pH 0.0–14.0 per config/design. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-CALMODAL-04 | The modal preloads the current value without showing another sensor's data. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-CALMODAL-05 | Shows the placeholder/range; no fake value or 0 is filled in when there is no data. | P2 – UI, recovery or minor behaviour |
| 6 | TC-3197-CALMODAL-06 | Shows the sensor as unavailable and blocks calibration submit. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3197-CALMODAL-07 | The modal closes, no calibration request is created and the current value is kept. | P1 – main flow / key acceptance criterion |
| 8 | TC-3197-CALMODAL-08 | Discard per design; on exit the backend calibration is unchanged and no request is created. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-05/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3197-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-05/
├── test-report.md
├── video/TT-3197-05.mp4
└── screenshots/
    ├── 01-calmodal-01-t1-taps-p1-s-sensor.png
    ├── 02-calmodal-02-check-the-modal-content.png
    ├── 03-calmodal-03-check-each-field-s-placeholder.png
    └── ...
```

Every file the task must produce (18 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (18 files in total) |
| `video/TT-3197-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CALMODAL-01 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-02 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-03 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-04 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-05 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-06 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-07 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALMODAL-08 | US-IOT-001 | AC-05 | FR-05-001 | Partial |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3197-05/test-report.md`)

```markdown
# Test Report — TT-3197-05: #3197 §4.5 Sensor calibration modal

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 8)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CALMODAL-01 | Opens the correct modal/bottom sheet per design. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-calmodal-01-t1-taps-p1-s-sensor.png) | |

## Step results

### 1. TC-3197-CALMODAL-01 · Happy · P1 → …

Traces to: US-IOT-001 · AC-05 · FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3197 §4.5 Sensor calibration modal. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | T1 taps P1's sensor calibration section. | Opens the correct modal/bottom sheet per design. | … | … | [01](screenshots/01-calmodal-01-t1-taps-p1-s-sensor.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-05/`. | Met / Not met: … |

- **Video:** [video/TT-3197-05.mp4](video/TT-3197-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
