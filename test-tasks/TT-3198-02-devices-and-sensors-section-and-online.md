# TT-3198-02 — #3198 §4.2 Devices & Sensors section and online overview

| Item | Value |
|---|---|
| Test task | **TT-3198-02** · 14 cases |
| Source | Ticket #3198 – Fault report from a device, photo attachments · §4.2 Devices & Sensors section and online overview · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 9 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3198-02/` (Android: `test-reports/android/TT-3198-02/`) |
| Traceability | US-IOT-001, US-WM-005 · AC-03 · FR-03-005, FR-05-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **devices & sensors section and online overview** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3198-02/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **D1**: farm card with name, status, area, size and pond count per the data contract.
- **D2**: farm detail with the farm info and the pond list P1 / P2.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-SECTION-01 | Happy | P1 | 1. Open P1's section with 6 devices, 5 Online. | The "Thiết bị & Cảm biến" title is kept; the right corner shows "5/6 online" in the correct format. | `screenshots/01-section-01-open-p1-s-section-with.png` |
| 2 | TC-3198-SECTION-02 | Happy | P1 | 1. Use a dataset with all devices Online. | Shows x/y with x equal to y, e.g. "6/6 online". | `screenshots/02-section-02-use-a-dataset-with-all.png` |
| 3 | TC-3198-SECTION-03 | Happy | P1 | 1. Use a dataset with no Online devices but y devices. | Shows "0/y online"; not treated as an error if the list loaded successfully. | `screenshots/03-section-03-use-a-dataset-with-no.png` |
| 4 | TC-3198-SECTION-04 | Edge | P1 | 1. The pond has no devices assigned. | Shows "0/0 online" or an empty state per the confirmed design system. | `screenshots/04-section-04-the-pond-has-no-devices.png` |
| 5 | TC-3198-SECTION-05 | Happy | P0 | 1. Check the backend response and the UI count. | x is the number of devices with connection status Online; y is the total validly assigned devices per the backend, not mock data. | `screenshots/05-section-05-check-the-backend-response-and.png` |
| 6 | TC-3198-SECTION-06 | Negative | P0 | 1. D1 is powered ON but its connection is Offline/Error. | D1 is not counted as Online if the business rule is based on connection status. | `screenshots/06-section-06-d1-is-powered-on-but.png` |
| 7 | TC-3198-SECTION-07 | Edge | P1 | 1. The API returns a device with null/unknown/stale status. | The UI follows the fallback/stale policy; unknown is not counted as Online. | `attachments/07-section-07-the-api-returns-a-device.json` |
| 8 | TC-3198-SECTION-08 | Happy | P1 | 1. Check each device/sensor row. | Shows the correct name, type, Online/Offline and last update time. | `screenshots/08-section-08-check-each-device-sensor-row.png` |
| 9 | TC-3198-SECTION-09 | Happy | P1 | 1. Check the icons of D1 and D2. | The icon is in the right position; neutral visual state for normal devices and warning/red for Offline/problem devices if the design requires. | `screenshots/09-section-09-check-the-icons-of-d1.png` |
| 10 | TC-3198-SECTION-10 | Happy | P0 | 1. Tap D1's icon and close; then tap D2's icon. | Each time the modal preselects the tapped device, not keeping D1 when D2 is chosen. | `screenshots/10-section-10-tap-d1-s-icon-and.png` |
| 11 | TC-3198-SECTION-11 | Edge | P1 | 1. With many devices in the list, check the order after refresh. | Keeps the backend/current rule order; if Offline/warning is prioritised, it is applied consistently with no random reordering. | `screenshots/11-section-11-with-many-devices-in-the.png` |
| 12 | TC-3198-SECTION-12 | Negative | P1 | 1. The device list API returns timeout/5xx. | The section shows an error state; no undetermined x/y online or old list shown as new data. | `attachments/12-section-12-the-device-list-api-returns.json` |
| 13 | TC-3198-SECTION-13 | Happy | P2 | 1. Retry after the device list failed. | Reloads the correct scope, count and list; no duplicate devices appended. | `screenshots/13-section-13-retry-after-the-device-list.png` |
| 14 | TC-3198-SECTION-14 | Edge | P2 | 1. Device data updates between loads, with different timestamps. | The UI shows the latest source timestamp from the response, not the page-load time. | `screenshots/14-section-14-device-data-updates-between-loads.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3198-SECTION-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1's section with 6 devices, 5 Online. | The "Thiết bị & Cảm biến" title is kept; the right corner shows "5/6 online" in the correct format. | V02 `screenshots/01-section-01-open-p1-s-section-with.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/01b-V03-after-reload.png` |

#### 4.2 TC-3198-SECTION-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Use a dataset with all devices Online. | Shows x/y with x equal to y, e.g. "6/6 online". | V02 `screenshots/02-section-02-use-a-dataset-with-all.png` |

#### 4.3 TC-3198-SECTION-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Use a dataset with no Online devices but y devices. | Shows "0/y online"; not treated as an error if the list loaded successfully. | V02 `screenshots/03-section-03-use-a-dataset-with-no.png` |

#### 4.4 TC-3198-SECTION-04 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The pond has no devices assigned. | Shows "0/0 online" or an empty state per the confirmed design system. | V02 `screenshots/04-section-04-the-pond-has-no-devices.png` |

#### 4.5 TC-3198-SECTION-05 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Check the backend response and the UI count. | x is the number of devices with connection status Online; y is the total validly assigned devices per the backend, not mock data. | V02 `screenshots/05-section-05-check-the-backend-response-and.png` |

#### 4.6 TC-3198-SECTION-06 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | D1 is powered ON but its connection is Offline/Error. | D1 is not counted as Online if the business rule is based on connection status. | V02 `screenshots/06-section-06-d1-is-powered-on-but.png` |

#### 4.7 TC-3198-SECTION-07 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | The API returns a device with null/unknown/stale status. | The UI follows the fallback/stale policy; unknown is not counted as Online. | V02 `attachments/07-section-07-the-api-returns-a-device.json` |

#### 4.8 TC-3198-SECTION-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Check each device/sensor row. | Shows the correct name, type, Online/Offline and last update time. | V02 `screenshots/08-section-08-check-each-device-sensor-row.png` |

#### 4.9 TC-3198-SECTION-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Check the icons of D1 and D2. | The icon is in the right position; neutral visual state for normal devices and warning/red for Offline/problem devices if the design requires. | V02 `screenshots/09-section-09-check-the-icons-of-d1.png` |

#### 4.10 TC-3198-SECTION-10 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Tap D1's icon and close; then tap D2's icon. | Each time the modal preselects the tapped device, not keeping D1 when D2 is chosen. | V02 `screenshots/10-section-10-tap-d1-s-icon-and.png` |

#### 4.11 TC-3198-SECTION-11 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | With many devices in the list, check the order after refresh. | Keeps the backend/current rule order; if Offline/warning is prioritised, it is applied consistently with no random reordering. | V02 `screenshots/11-section-11-with-many-devices-in-the.png` |

#### 4.12 TC-3198-SECTION-12 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | The device list API returns timeout/5xx. | The section shows an error state; no undetermined x/y online or old list shown as new data. | V02 `attachments/12-section-12-the-device-list-api-returns.json` |

#### 4.13 TC-3198-SECTION-13 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Retry after the device list failed. | Reloads the correct scope, count and list; no duplicate devices appended. | V02 `screenshots/13-section-13-retry-after-the-device-list.png` |

#### 4.14 TC-3198-SECTION-14 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Device data updates between loads, with different timestamps. | The UI shows the latest source timestamp from the response, not the page-load time. | V02 `screenshots/14-section-14-device-data-updates-between-loads.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3198-SECTION-01 | The "Thiết bị & Cảm biến" title is kept; the right corner shows "5/6 online" in the correct format. | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-SECTION-02 | Shows x/y with x equal to y, e.g. "6/6 online". | P1 – main flow / key acceptance criterion |
| 3 | TC-3198-SECTION-03 | Shows "0/y online"; not treated as an error if the list loaded successfully. | P1 – main flow / key acceptance criterion |
| 4 | TC-3198-SECTION-04 | Shows "0/0 online" or an empty state per the confirmed design system. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-SECTION-05 | x is the number of devices with connection status Online; y is the total validly assigned devices per the backend, not mock data. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3198-SECTION-06 | D1 is not counted as Online if the business rule is based on connection status. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3198-SECTION-07 | The UI follows the fallback/stale policy; unknown is not counted as Online. | P1 – main flow / key acceptance criterion |
| 8 | TC-3198-SECTION-08 | Shows the correct name, type, Online/Offline and last update time. | P1 – main flow / key acceptance criterion |
| 9 | TC-3198-SECTION-09 | The icon is in the right position; neutral visual state for normal devices and warning/red for Offline/problem devices if the design requires. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-SECTION-10 | Each time the modal preselects the tapped device, not keeping D1 when D2 is chosen. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3198-SECTION-11 | Keeps the backend/current rule order; if Offline/warning is prioritised, it is applied consistently with no random reordering. | P1 – main flow / key acceptance criterion |
| 12 | TC-3198-SECTION-12 | The section shows an error state; no undetermined x/y online or old list shown as new data. | P1 – main flow / key acceptance criterion |
| 13 | TC-3198-SECTION-13 | Reloads the correct scope, count and list; no duplicate devices appended. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3198-SECTION-14 | The UI shows the latest source timestamp from the response, not the page-load time. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3198-02/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3198-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3198-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3198-02/
├── test-report.md
├── video/TT-3198-02.mp4
├── attachments/
│   ├── 07-section-07-the-api-returns-a-device.json
│   ├── 12-section-12-the-device-list-api-returns.json
└── screenshots/
    ├── 01-section-01-open-p1-s-section-with.png
    ├── 02-section-02-use-a-dataset-with-all.png
    ├── 03-section-03-use-a-dataset-with-no.png
    └── ...
```

Every file the task must produce (27 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 14 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (27 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3198-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-SECTION-01 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-02 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-03 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-04 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-05 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-06 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-07 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-08 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-09 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-10 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-11 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-12 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-13 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3198-SECTION-14 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-WM-005** — As a on-site technician, I want sensor status to show online/offline/error, so that I know whether readings are reliable.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3198-02/test-report.md`)

```markdown
# Test Report — TT-3198-02: #3198 §4.2 Devices & Sensors section and online overview

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 14)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3198-SECTION-01 | The "Thiết bị & Cảm biến" title is kept; the right corner shows "5/6 online" in the correct format. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-section-01-open-p1-s-section-with.png) | |

## Step results

### 1. TC-3198-SECTION-01 · Happy · P1 → …

Traces to: US-WM-005, US-IOT-001 · AC-03 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.2 Devices & Sensors section and online overview. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1's section with 6 devices, 5 Online. | The "Thiết bị & Cảm biến" title is kept; the right corner shows "5/6 online" in the correct format. | … | … | [01](screenshots/01-section-01-open-p1-s-section-with.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | … | … | [V03](screenshots/01b-V03-after-reload.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-02/`. | Met / Not met: … |

- **Video:** [video/TT-3198-02.mp4](video/TT-3198-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
