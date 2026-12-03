# TT-3195-08 — #3195 §4.8 Adding a device

| Item | Value |
|---|---|
| Test task | **TT-3195-08** · 12 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.8 Adding a device · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 5 · P1 7 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3195-08/` (Android: `test-reports/android/TT-3195-08/`) |
| Traceability | US-FP-006 · AC-02 · FR-02-005 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **adding a device** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3195-08/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **T2**: another pond technician · account `AQX_T2_EMAIL` / `AQX_T2_PASSWORD`, role TECHNICIAN · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **D4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-ADD-01 | Happy | P1 | 1. Check the end of the device list. | The "Thêm thiết bị" (add device) button shows per design if the user has permission. | `screenshots/01-add-01-check-the-end-of-the.png` |
| 2 | TC-3195-ADD-02 | Negative | P1 | 1. T2 without permission opens the section. | The button is hidden/disabled or the backend blocks the request. | `screenshots/02-add-02-t2-without-permission-opens-the.png` |
| 3 | TC-3195-ADD-03 | Happy | P1 | 1. Tap "Thêm thiết bị". | The add-device modal opens per the technical design. | `screenshots/03-add-03-tap-them-thiet-bi.png` |
| 4 | TC-3195-ADD-04 | Happy | P1 | 1. Check the modal fields. | Has the minimum fields needed to identify deviceId and its identity/type per the contract. | `screenshots/04-add-04-check-the-modal-fields.png` |
| 5 | TC-3195-ADD-05 | Negative | P1 | 1. Leave the device identifier/required fields empty and confirm. | Validation at the field; no mapping is created. | `screenshots/05-add-05-leave-the-device-identifier-required.png` |
| 6 | TC-3195-ADD-06 | Happy | P0 | 1. Enter a valid, existing, not-yet-assigned D4 and confirm. | D4 is assigned to P1, appears with the latest backend status, and the count refreshes. | `screenshots/06-add-06-enter-a-valid-existing-not.png` |
| 7 | TC-3195-ADD-07 | Negative | P0 | 1. Enter a device that does not exist, is locked or is not eligible. | The backend rejects it, an error shows, and no fake item is added. | `screenshots/07-add-07-enter-a-device-that-does.png` |
| 8 | TC-3195-ADD-08 | Negative | P0 | 1. Enter a device already assigned to P1. | No duplicate mapping is created; a suitable error is shown. | `screenshots/08-add-08-enter-a-device-already-assigned.png` |
| 9 | TC-3195-ADD-09 | Negative | P0 | 1. Enter a device belonging to P2/outside scope. | Backend/client block it; out-of-scope devices are not assigned. | `screenshots/09-add-09-enter-a-device-belonging-to.png` |
| 10 | TC-3195-ADD-10 | Happy | P1 | 1. Tap "Hủy"/close the modal after entering data. | The modal closes and no device–pond mapping is created. | `screenshots/10-add-10-tap-huy-close-the-modal.png` |
| 11 | TC-3195-ADD-11 | Negative | P1 | 1. The add-device API fails/times out. | The modal keeps the input and shows error/retry; the list has no fake item. | `attachments/11-add-11-the-add-device-api-fails.json` |
| 12 | TC-3195-ADD-12 | Edge | P0 | 1. The device is assigned by C1 while the modal is open. | The backend returns conflict/duplicate; the app does not overwrite and asks to refresh. | `screenshots/12-add-12-the-device-is-assigned-by.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3195-ADD-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Check the end of the device list. | The "Thêm thiết bị" (add device) button shows per design if the user has permission. | V02 `screenshots/01-add-01-check-the-end-of-the.png` |

#### 4.2 TC-3195-ADD-02 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | T2 without permission opens the section. | The button is hidden/disabled or the backend blocks the request. | V02 `screenshots/02-add-02-t2-without-permission-opens-the.png` |

#### 4.3 TC-3195-ADD-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Tap "Thêm thiết bị". | The add-device modal opens per the technical design. | V02 `screenshots/03-add-03-tap-them-thiet-bi.png` |

#### 4.4 TC-3195-ADD-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Check the modal fields. | Has the minimum fields needed to identify deviceId and its identity/type per the contract. | V02 `screenshots/04-add-04-check-the-modal-fields.png` |

#### 4.5 TC-3195-ADD-05 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Leave the device identifier/required fields empty and confirm. | Validation at the field; no mapping is created. | V02 `screenshots/05-add-05-leave-the-device-identifier-required.png` |

#### 4.6 TC-3195-ADD-06 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Enter a valid, existing, not-yet-assigned D4 and confirm. | D4 is assigned to P1, appears with the latest backend status, and the count refreshes. | V02 `screenshots/06-add-06-enter-a-valid-existing-not.png` |

#### 4.7 TC-3195-ADD-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Enter a device that does not exist, is locked or is not eligible. | The backend rejects it, an error shows, and no fake item is added. | V02 `screenshots/07-add-07-enter-a-device-that-does.png` |

#### 4.8 TC-3195-ADD-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Enter a device already assigned to P1. | No duplicate mapping is created; a suitable error is shown. | V02 `screenshots/08-add-08-enter-a-device-already-assigned.png` |

#### 4.9 TC-3195-ADD-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Enter a device belonging to P2/outside scope. | Backend/client block it; out-of-scope devices are not assigned. | V02 `screenshots/09-add-09-enter-a-device-belonging-to.png` |

#### 4.10 TC-3195-ADD-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Tap "Hủy"/close the modal after entering data. | The modal closes and no device–pond mapping is created. | V02 `screenshots/10-add-10-tap-huy-close-the-modal.png` |

#### 4.11 TC-3195-ADD-11 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | The add-device API fails/times out. | The modal keeps the input and shows error/retry; the list has no fake item. | V02 `attachments/11-add-11-the-add-device-api-fails.json` |

#### 4.12 TC-3195-ADD-12 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | The device is assigned by C1 while the modal is open. | The backend returns conflict/duplicate; the app does not overwrite and asks to refresh. | V02 `screenshots/12-add-12-the-device-is-assigned-by.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-08/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-ADD-01 | The "Thêm thiết bị" (add device) button shows per design if the user has permission. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-ADD-02 | The button is hidden/disabled or the backend blocks the request. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-ADD-03 | The add-device modal opens per the technical design. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-ADD-04 | Has the minimum fields needed to identify deviceId and its identity/type per the contract. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-ADD-05 | Validation at the field; no mapping is created. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-ADD-06 | D4 is assigned to P1, appears with the latest backend status, and the count refreshes. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3195-ADD-07 | The backend rejects it, an error shows, and no fake item is added. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3195-ADD-08 | No duplicate mapping is created; a suitable error is shown. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3195-ADD-09 | Backend/client block it; out-of-scope devices are not assigned. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3195-ADD-10 | The modal closes and no device–pond mapping is created. | P1 – main flow / key acceptance criterion |
| 11 | TC-3195-ADD-11 | The modal keeps the input and shows error/retry; the list has no fake item. | P1 – main flow / key acceptance criterion |
| 12 | TC-3195-ADD-12 | The backend returns conflict/duplicate; the app does not overwrite and asks to refresh. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-08/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-08.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3195-08/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-08/
├── test-report.md
├── video/TT-3195-08.mp4
├── attachments/
│   ├── 11-add-11-the-add-device-api-fails.json
└── screenshots/
    ├── 01-add-01-check-the-end-of-the.png
    ├── 02-add-02-t2-without-permission-opens-the.png
    ├── 03-add-03-tap-them-thiet-bi.png
    └── ...
```

Every file the task must produce (23 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (23 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-08.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-08/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-08/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-ADD-01 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-02 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-03 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-04 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-05 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-06 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-07 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-08 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-09 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-10 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-11 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-ADD-12 | US-FP-006 | AC-02 | FR-02-005 | Direct |

Story and AC text:

- **US-FP-006** — As an admin, I want to assign sensors and devices to ponds, so that monitoring and commands are linked to the right pond.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3195-08/test-report.md`)

```markdown
# Test Report — TT-3195-08: #3195 §4.8 Adding a device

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
| 1 | TC-3195-ADD-01 | The "Thêm thiết bị" (add device) button shows per design if the user has permission. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-add-01-check-the-end-of-the.png) | |

## Step results

### 1. TC-3195-ADD-01 · Happy · P1 → …

Traces to: US-FP-006 · AC-02 · FR-02-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3195 §4.8 Adding a device. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Check the end of the device list. | The "Thêm thiết bị" (add device) button shows per design if the user has permission. | … | … | [01](screenshots/01-add-01-check-the-end-of-the.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-08/`. | Met / Not met: … |

- **Video:** [video/TT-3195-08.mp4](video/TT-3195-08.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
