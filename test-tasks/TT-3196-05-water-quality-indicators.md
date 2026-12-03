# TT-3196-05 — #3196 §4.5 Water quality indicators

| Item | Value |
|---|---|
| Test task | **TT-3196-05** · 16 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.5 Water quality indicators · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 12 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3196-05/` (Android: `test-reports/android/TT-3196-05/`) |
| Traceability | US-WM-002, US-WM-004 · AC-03 · FR-03-002, FR-03-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **water quality indicators** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3196-05/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **W1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **W2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-WATER-01 | Happy | P1 | 1. Open P1 with full W1. | Shows DO, pH, temperature, salinity, algae and alkalinity per the design/supported data source. | `screenshots/01-water-01-open-p1-with-full-w1.png` |
| 2 | TC-3196-WATER-02 | Happy | P1 | 1. Check DO's value/unit/threshold/status. | Shows the correct value, unit, reference threshold, status and timestamp. | `screenshots/02-water-02-check-do-s-value-unit.png` |
| 3 | TC-3196-WATER-03 | Happy | P1 | 1. Check pH, temperature and salinity. | Each metric has value/unit/threshold/status per the mapping. | `screenshots/03-water-03-check-ph-temperature-and-salinity.png` |
| 4 | TC-3196-WATER-04 | Happy | P1 | 1. Check algae and alkalinity when the source supports them. | Shows the correct value/unit/threshold/status, or a placeholder when the source does not support it. | `screenshots/04-water-04-check-algae-and-alkalinity-when.png` |
| 5 | TC-3196-WATER-05 | Happy | P1 | 1. Use a value within the threshold. | Shows normal; no warning because of a wrong mapping. | `screenshots/05-water-05-use-a-value-within-the.png` |
| 6 | TC-3196-WATER-06 | Happy | P1 | 1. Use a value above the warning threshold. | The warning visual treatment has the right colour/icon and related content. | `screenshots/06-water-06-use-a-value-above-the.png` |
| 7 | TC-3196-WATER-07 | Happy | P1 | 1. Use a value above the danger threshold. | The danger visual treatment follows the backend/design mapping, not relying only on inaccessible colour. | `screenshots/07-water-07-use-a-value-above-the.png` |
| 8 | TC-3196-WATER-08 | Edge | P1 | 1. Change the unit/threshold in the backend configuration. | The app uses the new config and does not hard-code the old threshold or unit. | `screenshots/08-water-08-change-the-unit-threshold-in.png` |
| 9 | TC-3196-WATER-09 | Edge | P1 | 1. Sensor W2 is offline or has no value. | Shows "Không có dữ liệu"/Offline accordingly, not 0 as a real measurement. | `screenshots/09-water-09-sensor-w2-is-offline-or.png` |
| 10 | TC-3196-WATER-10 | Edge | P1 | 1. A water value is stale beyond the monitoring rule. | Shows "Dữ liệu cũ" (stale) and the latest measurement timestamp; not treated as current. | `screenshots/10-water-10-a-water-value-is-stale.png` |
| 11 | TC-3196-WATER-11 | Negative | P1 | 1. The backend returns a malformed value, NaN, Infinity or a technically out-of-range value. | Marked invalid/unavailable; not used for new conclusions or shown as a valid value. | `screenshots/11-water-11-the-backend-returns-a-malformed.png` |
| 12 | TC-3196-WATER-12 | Happy | P1 | 1. Compare each metric's timestamp when sensors update at different times. | Each metric has its source timestamp; not merged into the page-load time. | `screenshots/12-water-12-compare-each-metric-s-timestamp.png` |
| 13 | TC-3196-WATER-13 | Negative | P0 | 1. The API returns P2's water data in P1's response. | The app does not render data with the wrong pond/sensor mapping. | `attachments/13-water-13-the-api-returns-p2-s.json` |
| 14 | TC-3196-WATER-14 | Edge | P2 | 1. One water API fails but crop/device/alert load successfully. | The water section shows a suitable error/empty state; other sections display independently. | `attachments/14-water-14-one-water-api-fails-but.json` |
| 15 | TC-3196-WATER-15 | Happy | P2 | 1. Retry the water API after an error. | Water data reloads for P1, without duplicates or overwriting another section. | `attachments/15-water-15-retry-the-water-api-after.json` |
| 16 | TC-3196-WATER-16 | Edge | P2 | 1. Refresh repeatedly while sensors update. | The final UI reflects the latest response; old out-of-order responses are not rendered. | `screenshots/16-water-16-refresh-repeatedly-while-sensors-update.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3196-WATER-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1 with full W1. | Shows DO, pH, temperature, salinity, algae and alkalinity per the design/supported data source. | V02 `screenshots/01-water-01-open-p1-with-full-w1.png` |

#### 4.2 TC-3196-WATER-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check DO's value/unit/threshold/status. | Shows the correct value, unit, reference threshold, status and timestamp. | V02 `screenshots/02-water-02-check-do-s-value-unit.png` |

#### 4.3 TC-3196-WATER-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check pH, temperature and salinity. | Each metric has value/unit/threshold/status per the mapping. | V02 `screenshots/03-water-03-check-ph-temperature-and-salinity.png` |

#### 4.4 TC-3196-WATER-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Check algae and alkalinity when the source supports them. | Shows the correct value/unit/threshold/status, or a placeholder when the source does not support it. | V02 `screenshots/04-water-04-check-algae-and-alkalinity-when.png` |

#### 4.5 TC-3196-WATER-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Use a value within the threshold. | Shows normal; no warning because of a wrong mapping. | V02 `screenshots/05-water-05-use-a-value-within-the.png` |

#### 4.6 TC-3196-WATER-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Use a value above the warning threshold. | The warning visual treatment has the right colour/icon and related content. | V02 `screenshots/06-water-06-use-a-value-above-the.png` |

#### 4.7 TC-3196-WATER-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Use a value above the danger threshold. | The danger visual treatment follows the backend/design mapping, not relying only on inaccessible colour. | V02 `screenshots/07-water-07-use-a-value-above-the.png` |

#### 4.8 TC-3196-WATER-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Change the unit/threshold in the backend configuration. | The app uses the new config and does not hard-code the old threshold or unit. | V02 `screenshots/08-water-08-change-the-unit-threshold-in.png` |

#### 4.9 TC-3196-WATER-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Sensor W2 is offline or has no value. | Shows "Không có dữ liệu"/Offline accordingly, not 0 as a real measurement. | V02 `screenshots/09-water-09-sensor-w2-is-offline-or.png` |

#### 4.10 TC-3196-WATER-10 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | A water value is stale beyond the monitoring rule. | Shows "Dữ liệu cũ" (stale) and the latest measurement timestamp; not treated as current. | V02 `screenshots/10-water-10-a-water-value-is-stale.png` |

#### 4.11 TC-3196-WATER-11 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | The backend returns a malformed value, NaN, Infinity or a technically out-of-range value. | Marked invalid/unavailable; not used for new conclusions or shown as a valid value. | V02 `screenshots/11-water-11-the-backend-returns-a-malformed.png` |

#### 4.12 TC-3196-WATER-12 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Compare each metric's timestamp when sensors update at different times. | Each metric has its source timestamp; not merged into the page-load time. | V02 `screenshots/12-water-12-compare-each-metric-s-timestamp.png` |

#### 4.13 TC-3196-WATER-13 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | The API returns P2's water data in P1's response. | The app does not render data with the wrong pond/sensor mapping. | V02 `attachments/13-water-13-the-api-returns-p2-s.json` |

#### 4.14 TC-3196-WATER-14 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | One water API fails but crop/device/alert load successfully. | The water section shows a suitable error/empty state; other sections display independently. | V02 `attachments/14-water-14-one-water-api-fails-but.json` |

#### 4.15 TC-3196-WATER-15 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Retry the water API after an error. | Water data reloads for P1, without duplicates or overwriting another section. | V02 `attachments/15-water-15-retry-the-water-api-after.json` |

#### 4.16 TC-3196-WATER-16 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | Refresh repeatedly while sensors update. | The final UI reflects the latest response; old out-of-order responses are not rendered. | V02 `screenshots/16-water-16-refresh-repeatedly-while-sensors-update.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-WATER-01 | Shows DO, pH, temperature, salinity, algae and alkalinity per the design/supported data source. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-WATER-02 | Shows the correct value, unit, reference threshold, status and timestamp. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-WATER-03 | Each metric has value/unit/threshold/status per the mapping. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-WATER-04 | Shows the correct value/unit/threshold/status, or a placeholder when the source does not support it. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-WATER-05 | Shows normal; no warning because of a wrong mapping. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-WATER-06 | The warning visual treatment has the right colour/icon and related content. | P1 – main flow / key acceptance criterion |
| 7 | TC-3196-WATER-07 | The danger visual treatment follows the backend/design mapping, not relying only on inaccessible colour. | P1 – main flow / key acceptance criterion |
| 8 | TC-3196-WATER-08 | The app uses the new config and does not hard-code the old threshold or unit. | P1 – main flow / key acceptance criterion |
| 9 | TC-3196-WATER-09 | Shows "Không có dữ liệu"/Offline accordingly, not 0 as a real measurement. | P1 – main flow / key acceptance criterion |
| 10 | TC-3196-WATER-10 | Shows "Dữ liệu cũ" (stale) and the latest measurement timestamp; not treated as current. | P1 – main flow / key acceptance criterion |
| 11 | TC-3196-WATER-11 | Marked invalid/unavailable; not used for new conclusions or shown as a valid value. | P1 – main flow / key acceptance criterion |
| 12 | TC-3196-WATER-12 | Each metric has its source timestamp; not merged into the page-load time. | P1 – main flow / key acceptance criterion |
| 13 | TC-3196-WATER-13 | The app does not render data with the wrong pond/sensor mapping. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3196-WATER-14 | The water section shows a suitable error/empty state; other sections display independently. | P2 – UI, recovery or minor behaviour |
| 15 | TC-3196-WATER-15 | Water data reloads for P1, without duplicates or overwriting another section. | P2 – UI, recovery or minor behaviour |
| 16 | TC-3196-WATER-16 | The final UI reflects the latest response; old out-of-order responses are not rendered. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3196-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-05/
├── test-report.md
├── video/TT-3196-05.mp4
├── attachments/
│   ├── 13-water-13-the-api-returns-p2-s.json
│   ├── 14-water-14-one-water-api-fails-but.json
│   ├── 15-water-15-retry-the-water-api-after.json
└── screenshots/
    ├── 01-water-01-open-p1-with-full-w1.png
    ├── 02-water-02-check-do-s-value-unit.png
    ├── 03-water-03-check-ph-temperature-and-salinity.png
    └── ...
```

Every file the task must produce (29 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 16 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (29 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-WATER-01 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-02 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-03 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-04 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-05 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-06 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-07 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-08 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-09 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-10 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-11 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-12 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-13 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-14 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-15 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |
| TC-3196-WATER-16 | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | Direct |

Story and AC text:

- **US-WM-002** — As an operator, I want to view pH, DO, salinity, algae/ORP, alkalinity and temperature, so that I can assess pond conditions.
- **US-WM-004** — As an operator, I want threshold bands and breach markers, so that I can understand risk quickly.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3196-05/test-report.md`)

```markdown
# Test Report — TT-3196-05: #3196 §4.5 Water quality indicators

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
| 1 | TC-3196-WATER-01 | Shows DO, pH, temperature, salinity, algae and alkalinity per the design/supported data source. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-water-01-open-p1-with-full-w1.png) | |

## Step results

### 1. TC-3196-WATER-01 · Happy · P1 → …

Traces to: US-WM-002, US-WM-004 · AC-03 · FR-03-002, FR-03-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.5 Water quality indicators. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1 with full W1. | Shows DO, pH, temperature, salinity, algae and alkalinity per the design/supported data source. | … | … | [01](screenshots/01-water-01-open-p1-with-full-w1.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-05/`. | Met / Not met: … |

- **Video:** [video/TT-3196-05.mp4](video/TT-3196-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
