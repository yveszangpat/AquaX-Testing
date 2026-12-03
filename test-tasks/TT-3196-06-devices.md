# TT-3196-06 — #3196 §4.6 Devices

| Item | Value |
|---|---|
| Test task | **TT-3196-06** · 10 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.6 Devices · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3196-06/` (Android: `test-reports/android/TT-3196-06/`) |
| Traceability | US-IOT-001, US-WM-005 · AC-03 · FR-03-005, FR-05-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **devices** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3196-06/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **D1**: farm card with name, status, area, size and pond count per the data contract.
- **D2**: farm detail with the farm info and the pond list P1 / P2.
- **P1**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-DEVICE-01 | Happy | P1 | 1. Open P1 with D1/D2. | The list shows name, type, status and latest heartbeat/update time. | `screenshots/01-device-01-open-p1-with-d1-d2.png` |
| 2 | TC-3196-DEVICE-02 | Happy | P1 | 1. Check D1 Online and D2 Offline/Error. | Statuses are clearly distinguished per the backend. | `screenshots/02-device-02-check-d1-online-and-d2.png` |
| 3 | TC-3196-DEVICE-03 | Edge | P1 | 1. A device is powered OFF but its connection is Online, or the reverse. | Power status is not merged with connection status; each field shows correctly if present. | `screenshots/03-device-03-a-device-is-powered-off.png` |
| 4 | TC-3196-DEVICE-04 | Edge | P1 | 1. A device does not respond past the timeout and the backend creates a device alert. | The item shows the corresponding status/error and latest timestamp. | `screenshots/04-device-04-a-device-does-not-respond.png` |
| 5 | TC-3196-DEVICE-05 | Happy | P1 | 1. The UI has a device switch but this task has no control permission. | The switch is read-only/disabled and not treated as a control action. | `screenshots/05-device-05-the-ui-has-a-device.png` |
| 6 | TC-3196-DEVICE-06 | Happy | P1 | 1. The user has permission and the Device Control module is integrated. | Switch behaviour follows the Device Control task; logic is not duplicated in the view-detail task. | `screenshots/06-device-06-the-user-has-permission-and.png` |
| 7 | TC-3196-DEVICE-07 | Negative | P0 | 1. The API returns a device outside P1 or an unassigned device. | The device is not shown in the section. | `attachments/07-device-07-the-api-returns-a-device.json` |
| 8 | TC-3196-DEVICE-08 | Happy | P2 | 1. P1 has no devices. | A suitable empty state is shown; the section is not left blank without explanation. | `screenshots/08-device-08-p1-has-no-devices.png` |
| 9 | TC-3196-DEVICE-09 | Edge | P2 | 1. The device list API fails but water/alerts/crop succeed. | The device section shows error/retry; other sections still display. | `attachments/09-device-09-the-device-list-api-fails.json` |
| 10 | TC-3196-DEVICE-10 | Edge | P2 | 1. Device status/timestamp update after refresh. | The card updates per the backend; the page-load time does not replace the heartbeat. | `screenshots/10-device-10-device-status-timestamp-update-after.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3196-DEVICE-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1 with D1/D2. | The list shows name, type, status and latest heartbeat/update time. | V02 `screenshots/01-device-01-open-p1-with-d1-d2.png` |

#### 4.2 TC-3196-DEVICE-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check D1 Online and D2 Offline/Error. | Statuses are clearly distinguished per the backend. | V02 `screenshots/02-device-02-check-d1-online-and-d2.png` |

#### 4.3 TC-3196-DEVICE-03 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | A device is powered OFF but its connection is Online, or the reverse. | Power status is not merged with connection status; each field shows correctly if present. | V02 `screenshots/03-device-03-a-device-is-powered-off.png` |

#### 4.4 TC-3196-DEVICE-04 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | A device does not respond past the timeout and the backend creates a device alert. | The item shows the corresponding status/error and latest timestamp. | V02 `screenshots/04-device-04-a-device-does-not-respond.png` |

#### 4.5 TC-3196-DEVICE-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | The UI has a device switch but this task has no control permission. | The switch is read-only/disabled and not treated as a control action. | V02 `screenshots/05-device-05-the-ui-has-a-device.png` |

#### 4.6 TC-3196-DEVICE-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The user has permission and the Device Control module is integrated. | Switch behaviour follows the Device Control task; logic is not duplicated in the view-detail task. | V02 `screenshots/06-device-06-the-user-has-permission-and.png` |

#### 4.7 TC-3196-DEVICE-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | The API returns a device outside P1 or an unassigned device. | The device is not shown in the section. | V02 `attachments/07-device-07-the-api-returns-a-device.json` |

#### 4.8 TC-3196-DEVICE-08 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | P1 has no devices. | A suitable empty state is shown; the section is not left blank without explanation. | V02 `screenshots/08-device-08-p1-has-no-devices.png` |

#### 4.9 TC-3196-DEVICE-09 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The device list API fails but water/alerts/crop succeed. | The device section shows error/retry; other sections still display. | V02 `attachments/09-device-09-the-device-list-api-fails.json` |

#### 4.10 TC-3196-DEVICE-10 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Device status/timestamp update after refresh. | The card updates per the backend; the page-load time does not replace the heartbeat. | V02 `screenshots/10-device-10-device-status-timestamp-update-after.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-DEVICE-01 | The list shows name, type, status and latest heartbeat/update time. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-DEVICE-02 | Statuses are clearly distinguished per the backend. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-DEVICE-03 | Power status is not merged with connection status; each field shows correctly if present. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-DEVICE-04 | The item shows the corresponding status/error and latest timestamp. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-DEVICE-05 | The switch is read-only/disabled and not treated as a control action. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-DEVICE-06 | Switch behaviour follows the Device Control task; logic is not duplicated in the view-detail task. | P1 – main flow / key acceptance criterion |
| 7 | TC-3196-DEVICE-07 | The device is not shown in the section. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3196-DEVICE-08 | A suitable empty state is shown; the section is not left blank without explanation. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3196-DEVICE-09 | The device section shows error/retry; other sections still display. | P2 – UI, recovery or minor behaviour |
| 10 | TC-3196-DEVICE-10 | The card updates per the backend; the page-load time does not replace the heartbeat. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3196-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-06/
├── test-report.md
├── video/TT-3196-06.mp4
├── attachments/
│   ├── 07-device-07-the-api-returns-a-device.json
│   ├── 09-device-09-the-device-list-api-fails.json
└── screenshots/
    ├── 01-device-01-open-p1-with-d1-d2.png
    ├── 02-device-02-check-d1-online-and-d2.png
    ├── 03-device-03-a-device-is-powered-off.png
    └── ...
```

Every file the task must produce (18 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (18 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-DEVICE-01 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-02 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-03 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-04 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-05 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-06 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-07 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-08 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-09 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-10 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-WM-005** — As a on-site technician, I want sensor status to show online/offline/error, so that I know whether readings are reliable.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3196-06/test-report.md`)

```markdown
# Test Report — TT-3196-06: #3196 §4.6 Devices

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
| 1 | TC-3196-DEVICE-01 | The list shows name, type, status and latest heartbeat/update time. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-device-01-open-p1-with-d1-d2.png) | |

## Step results

### 1. TC-3196-DEVICE-01 · Happy · P1 → …

Traces to: US-WM-005, US-IOT-001 · AC-03 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.6 Devices. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1 with D1/D2. | The list shows name, type, status and latest heartbeat/update time. | … | … | [01](screenshots/01-device-01-open-p1-with-d1-d2.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-06/`. | Met / Not met: … |

- **Video:** [video/TT-3196-06.mp4](video/TT-3196-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
