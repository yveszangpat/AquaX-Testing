# TT-3197-06 — #3197 §4.6 Calibration value validation

| Item | Value |
|---|---|
| Test task | **TT-3197-06** · 15 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.6 Calibration value validation · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 13 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3197-06/` (Android: `test-reports/android/TT-3197-06/`) |
| Traceability | US-IOT-001 · AC-05 · FR-05-001 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **calibration value validation** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3197-06/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CALVAL-01 | Happy | P1 | 1. Enter DO 0.0, 30.0 and a valid mid-range value. | Values are accepted per precision/config. | `screenshots/01-calval-01-enter-do-0-0-30.png` |
| 2 | TC-3197-CALVAL-02 | Negative | P1 | 1. Enter DO below 0 or above 30.0. | The field shows an error with the valid range and submit is blocked. | `screenshots/02-calval-02-enter-do-below-0-or.png` |
| 3 | TC-3197-CALVAL-03 | Happy | P1 | 1. Enter salinity 0.0, 50.0 and a valid value. | Values are accepted per the confirmed unit/precision. | `screenshots/03-calval-03-enter-salinity-0-0-50.png` |
| 4 | TC-3197-CALVAL-04 | Negative | P1 | 1. Enter negative salinity or above 50.0. | Validation fails; no request is created. | `screenshots/04-calval-04-enter-negative-salinity-or-above.png` |
| 5 | TC-3197-CALVAL-05 | Happy | P1 | 1. Enter algae/ORP 0.0, 800.0 and a valid value. | Values are accepted per the data contract; the unit follows config. | `screenshots/05-calval-05-enter-algae-orp-0-0.png` |
| 6 | TC-3197-CALVAL-06 | Negative | P1 | 1. Enter negative algae/ORP or above 800.0. | The field shows an error and submit is blocked. | `screenshots/06-calval-06-enter-negative-algae-orp-or.png` |
| 7 | TC-3197-CALVAL-07 | Happy | P1 | 1. Enter alkalinity 0.0, 500.0 and a valid value. | Values are accepted per range/unit. | `screenshots/07-calval-07-enter-alkalinity-0-0-500.png` |
| 8 | TC-3197-CALVAL-08 | Negative | P1 | 1. Enter negative alkalinity or above 500.0. | Validation fails; no request is created. | `screenshots/08-calval-08-enter-negative-alkalinity-or-above.png` |
| 9 | TC-3197-CALVAL-09 | Happy | P1 | 1. Enter pH 0.0, 14.0 and a valid value. | Values are accepted; no wrong unit is shown. | `screenshots/09-calval-09-enter-ph-0-0-14.png` |
| 10 | TC-3197-CALVAL-10 | Negative | P1 | 1. Enter negative pH or above 14.0. | The field shows an error and submit is blocked. | `screenshots/10-calval-10-enter-negative-ph-or-above.png` |
| 11 | TC-3197-CALVAL-11 | Negative | P0 | 1. Enter letters, special characters, Infinity, NaN or an unsupported number format. | Input/submit is blocked or validation is shown; invalid data is not sent. | `screenshots/11-calval-11-enter-letters-special-characters-infinity.png` |
| 12 | TC-3197-CALVAL-12 | Edge | P1 | 1. Enter decimals at the allowed precision. | The app keeps the exact value, without wrong rounding or silent changes. | `screenshots/12-calval-12-enter-decimals-at-the-allowed.png` |
| 13 | TC-3197-CALVAL-13 | Edge | P1 | 1. Enter a decimal separator per the locale/app configuration. | Parsing/formatting is consistent; a comma is not mistaken for a thousands separator and the number is not altered. | `screenshots/13-calval-13-enter-a-decimal-separator-per.png` |
| 14 | TC-3197-CALVAL-14 | Happy | P1 | 1. Leave some fields empty, enter at least one valid field and submit. | Per the proposed policy, empty fields keep their old values; only valid fields change. | `screenshots/14-calval-14-leave-some-fields-empty-enter.png` |
| 15 | TC-3197-CALVAL-15 | Negative | P0 | 1. Leave all fields empty and tap "Xác nhận". | Submit is blocked; shows that at least one value is required, or validation per policy. | `screenshots/15-calval-15-leave-all-fields-empty-and.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3197-CALVAL-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Enter DO 0.0, 30.0 and a valid mid-range value. | Values are accepted per precision/config. | V02 `screenshots/01-calval-01-enter-do-0-0-30.png` |

#### 4.2 TC-3197-CALVAL-02 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Enter DO below 0 or above 30.0. | The field shows an error with the valid range and submit is blocked. | V02 `screenshots/02-calval-02-enter-do-below-0-or.png` |

#### 4.3 TC-3197-CALVAL-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Enter salinity 0.0, 50.0 and a valid value. | Values are accepted per the confirmed unit/precision. | V02 `screenshots/03-calval-03-enter-salinity-0-0-50.png` |

#### 4.4 TC-3197-CALVAL-04 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Enter negative salinity or above 50.0. | Validation fails; no request is created. | V02 `screenshots/04-calval-04-enter-negative-salinity-or-above.png` |

#### 4.5 TC-3197-CALVAL-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Enter algae/ORP 0.0, 800.0 and a valid value. | Values are accepted per the data contract; the unit follows config. | V02 `screenshots/05-calval-05-enter-algae-orp-0-0.png` |

#### 4.6 TC-3197-CALVAL-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Enter negative algae/ORP or above 800.0. | The field shows an error and submit is blocked. | V02 `screenshots/06-calval-06-enter-negative-algae-orp-or.png` |

#### 4.7 TC-3197-CALVAL-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Enter alkalinity 0.0, 500.0 and a valid value. | Values are accepted per range/unit. | V02 `screenshots/07-calval-07-enter-alkalinity-0-0-500.png` |

#### 4.8 TC-3197-CALVAL-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Enter negative alkalinity or above 500.0. | Validation fails; no request is created. | V02 `screenshots/08-calval-08-enter-negative-alkalinity-or-above.png` |

#### 4.9 TC-3197-CALVAL-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Enter pH 0.0, 14.0 and a valid value. | Values are accepted; no wrong unit is shown. | V02 `screenshots/09-calval-09-enter-ph-0-0-14.png` |

#### 4.10 TC-3197-CALVAL-10 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Enter negative pH or above 14.0. | The field shows an error and submit is blocked. | V02 `screenshots/10-calval-10-enter-negative-ph-or-above.png` |

#### 4.11 TC-3197-CALVAL-11 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Enter letters, special characters, Infinity, NaN or an unsupported number format. | Input/submit is blocked or validation is shown; invalid data is not sent. | V02 `screenshots/11-calval-11-enter-letters-special-characters-infinity.png` |

#### 4.12 TC-3197-CALVAL-12 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Enter decimals at the allowed precision. | The app keeps the exact value, without wrong rounding or silent changes. | V02 `screenshots/12-calval-12-enter-decimals-at-the-allowed.png` |

#### 4.13 TC-3197-CALVAL-13 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Enter a decimal separator per the locale/app configuration. | Parsing/formatting is consistent; a comma is not mistaken for a thousands separator and the number is not altered. | V02 `screenshots/13-calval-13-enter-a-decimal-separator-per.png` |

#### 4.14 TC-3197-CALVAL-14 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Leave some fields empty, enter at least one valid field and submit. | Per the proposed policy, empty fields keep their old values; only valid fields change. | V02 `screenshots/14-calval-14-leave-some-fields-empty-enter.png` |

#### 4.15 TC-3197-CALVAL-15 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Leave all fields empty and tap "Xác nhận". | Submit is blocked; shows that at least one value is required, or validation per policy. | V02 `screenshots/15-calval-15-leave-all-fields-empty-and.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-CALVAL-01 | Values are accepted per precision/config. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-CALVAL-02 | The field shows an error with the valid range and submit is blocked. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CALVAL-03 | Values are accepted per the confirmed unit/precision. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-CALVAL-04 | Validation fails; no request is created. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-CALVAL-05 | Values are accepted per the data contract; the unit follows config. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-CALVAL-06 | The field shows an error and submit is blocked. | P1 – main flow / key acceptance criterion |
| 7 | TC-3197-CALVAL-07 | Values are accepted per range/unit. | P1 – main flow / key acceptance criterion |
| 8 | TC-3197-CALVAL-08 | Validation fails; no request is created. | P1 – main flow / key acceptance criterion |
| 9 | TC-3197-CALVAL-09 | Values are accepted; no wrong unit is shown. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-CALVAL-10 | The field shows an error and submit is blocked. | P1 – main flow / key acceptance criterion |
| 11 | TC-3197-CALVAL-11 | Input/submit is blocked or validation is shown; invalid data is not sent. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3197-CALVAL-12 | The app keeps the exact value, without wrong rounding or silent changes. | P1 – main flow / key acceptance criterion |
| 13 | TC-3197-CALVAL-13 | Parsing/formatting is consistent; a comma is not mistaken for a thousands separator and the number is not altered. | P1 – main flow / key acceptance criterion |
| 14 | TC-3197-CALVAL-14 | Per the proposed policy, empty fields keep their old values; only valid fields change. | P1 – main flow / key acceptance criterion |
| 15 | TC-3197-CALVAL-15 | Submit is blocked; shows that at least one value is required, or validation per policy. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-06/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3197-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-06/
├── test-report.md
├── video/TT-3197-06.mp4
└── screenshots/
    ├── 01-calval-01-enter-do-0-0-30.png
    ├── 02-calval-02-enter-do-below-0-or.png
    ├── 03-calval-03-enter-salinity-0-0-50.png
    └── ...
```

Every file the task must produce (30 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 15 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (30 files in total) |
| `video/TT-3197-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CALVAL-01 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-02 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-03 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-04 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-05 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-06 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-07 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-08 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-09 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-10 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-11 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-12 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-13 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-14 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-15 | US-IOT-001 | AC-05 | FR-05-001 | Partial |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3197-06/test-report.md`)

```markdown
# Test Report — TT-3197-06: #3197 §4.6 Calibration value validation

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 15)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CALVAL-01 | Values are accepted per precision/config. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-calval-01-enter-do-0-0-30.png) | |

## Step results

### 1. TC-3197-CALVAL-01 · Happy · P1 → …

Traces to: US-IOT-001 · AC-05 · FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3197 §4.6 Calibration value validation. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Enter DO 0.0, 30.0 and a valid mid-range value. | Values are accepted per precision/config. | … | … | [01](screenshots/01-calval-01-enter-do-0-0-30.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-06/`. | Met / Not met: … |

- **Video:** [video/TT-3197-06.mp4](video/TT-3197-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
