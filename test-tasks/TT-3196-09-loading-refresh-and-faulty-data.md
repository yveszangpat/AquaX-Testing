# TT-3196-09 — #3196 §4.9 Loading, refresh and faulty data

| Item | Value |
|---|---|
| Test task | **TT-3196-09** · 10 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.9 Loading, refresh and faulty data · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 5 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3196-09/` (Android: `test-reports/android/TT-3196-09/`) |
| Traceability | US-NFR-006, US-WM-005 · AC-03, AC-11 · FR-03-005, NFR-11 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, refresh and faulty data** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3196-09/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-COMMON-01 | Happy | P2 | 1. Open P1's detail while APIs are pending. | Shows a loading state; undetermined data is not rendered as current values. | `screenshots/01-common-01-open-p1-s-detail-while.png` |
| 2 | TC-3196-COMMON-02 | Happy | P2 | 1. One group of APIs succeeds before the others. | Loaded groups display independently; the screen does not go fully blank. | `screenshots/02-common-02-one-group-of-apis-succeeds.png` |
| 3 | TC-3196-COMMON-03 | Negative | P0 | 1. All detail APIs fail. | Shows an overall error state with Retry; no fallback to mock data/another pond. | `screenshots/03-common-03-all-detail-apis-fail.png` |
| 4 | TC-3196-COMMON-04 | Edge | P1 | 1. The water API fails but crop/device/alert/incident succeed. | Only the water section reports an error; other sections remain usable. | `attachments/04-common-04-the-water-api-fails-but.json` |
| 5 | TC-3196-COMMON-05 | Edge | P1 | 1. Refresh the detail when data has different timestamps. | Shows each group's timestamp or the matching backend timestamp, not merged incorrectly. | `screenshots/05-common-05-refresh-the-detail-when-data.png` |
| 6 | TC-3196-COMMON-06 | Edge | P0 | 1. The app resumes after an assignment/session change. | Permission/scope are rechecked and data no longer permitted is removed. | `screenshots/06-common-06-the-app-resumes-after-an.png` |
| 7 | TC-3196-COMMON-07 | Negative | P1 | 1. Retry several times after API errors. | No duplicate requests/results outside policy; on success the data is in the correct scope. | `attachments/07-common-07-retry-several-times-after-api.json` |
| 8 | TC-3196-COMMON-08 | Edge | P2 | 1. Scroll for a long time, go back, then reopen the same P1. | No section is lost, no card/item is duplicated and no other pond's response is rendered. | `screenshots/08-common-08-scroll-for-a-long-time.png` |
| 9 | TC-3196-COMMON-09 | Edge | P1 | 1. New sensor/device/alert/incident data arrives out of order. | The UI uses the latest response/version; new data is not overwritten by an old response. | `screenshots/09-common-09-new-sensor-device-alert-incident.png` |
| 10 | TC-3196-COMMON-10 | Negative | P1 | 1. Navigation to a section detail fails or the backend returns not found. | The current screen stays, a local error shows, and retry/back is allowed. | `screenshots/10-common-10-navigation-to-a-section-detail.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3196-COMMON-01 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1's detail while APIs are pending. | Shows a loading state; undetermined data is not rendered as current values. | V02 `screenshots/01-common-01-open-p1-s-detail-while.png` |

#### 4.2 TC-3196-COMMON-02 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | One group of APIs succeeds before the others. | Loaded groups display independently; the screen does not go fully blank. | V02 `screenshots/02-common-02-one-group-of-apis-succeeds.png` |

#### 4.3 TC-3196-COMMON-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | All detail APIs fail. | Shows an overall error state with Retry; no fallback to mock data/another pond. | V02 `screenshots/03-common-03-all-detail-apis-fail.png` |

#### 4.4 TC-3196-COMMON-04 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The water API fails but crop/device/alert/incident succeed. | Only the water section reports an error; other sections remain usable. | V02 `attachments/04-common-04-the-water-api-fails-but.json` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/04b-V03-after-reload.png` |

#### 4.5 TC-3196-COMMON-05 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Refresh the detail when data has different timestamps. | Shows each group's timestamp or the matching backend timestamp, not merged incorrectly. | V02 `screenshots/05-common-05-refresh-the-detail-when-data.png` |

#### 4.6 TC-3196-COMMON-06 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The app resumes after an assignment/session change. | Permission/scope are rechecked and data no longer permitted is removed. | V02 `screenshots/06-common-06-the-app-resumes-after-an.png` |

#### 4.7 TC-3196-COMMON-07 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Retry several times after API errors. | No duplicate requests/results outside policy; on success the data is in the correct scope. | V02 `attachments/07-common-07-retry-several-times-after-api.json` |

#### 4.8 TC-3196-COMMON-08 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Scroll for a long time, go back, then reopen the same P1. | No section is lost, no card/item is duplicated and no other pond's response is rendered. | V02 `screenshots/08-common-08-scroll-for-a-long-time.png` |

#### 4.9 TC-3196-COMMON-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | New sensor/device/alert/incident data arrives out of order. | The UI uses the latest response/version; new data is not overwritten by an old response. | V02 `screenshots/09-common-09-new-sensor-device-alert-incident.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/09b-V03-after-reload.png` |

#### 4.10 TC-3196-COMMON-10 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Navigation to a section detail fails or the backend returns not found. | The current screen stays, a local error shows, and retry/back is allowed. | V02 `screenshots/10-common-10-navigation-to-a-section-detail.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-09/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-COMMON-01 | Shows a loading state; undetermined data is not rendered as current values. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3196-COMMON-02 | Loaded groups display independently; the screen does not go fully blank. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3196-COMMON-03 | Shows an overall error state with Retry; no fallback to mock data/another pond. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3196-COMMON-04 | Only the water section reports an error; other sections remain usable. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-COMMON-05 | Shows each group's timestamp or the matching backend timestamp, not merged incorrectly. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-COMMON-06 | Permission/scope are rechecked and data no longer permitted is removed. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3196-COMMON-07 | No duplicate requests/results outside policy; on success the data is in the correct scope. | P1 – main flow / key acceptance criterion |
| 8 | TC-3196-COMMON-08 | No section is lost, no card/item is duplicated and no other pond's response is rendered. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3196-COMMON-09 | The UI uses the latest response/version; new data is not overwritten by an old response. | P1 – main flow / key acceptance criterion |
| 10 | TC-3196-COMMON-10 | The current screen stays, a local error shows, and retry/back is allowed. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-09/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-09.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3196-09/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-09/
├── test-report.md
├── video/TT-3196-09.mp4
├── attachments/
│   ├── 04-common-04-the-water-api-fails-but.json
│   ├── 07-common-07-retry-several-times-after-api.json
└── screenshots/
    ├── 01-common-01-open-p1-s-detail-while.png
    ├── 02-common-02-one-group-of-apis-succeeds.png
    ├── 03-common-03-all-detail-apis-fail.png
    └── ...
```

Every file the task must produce (20 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (20 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-09.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-09/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-09/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-COMMON-01 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-02 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-03 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-04 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-05 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-06 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-07 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-08 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-09 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-10 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |

Story and AC text:

- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **US-WM-005** — As a on-site technician, I want sensor status to show online/offline/error, so that I know whether readings are reliable.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3196-09/test-report.md`)

```markdown
# Test Report — TT-3196-09: #3196 §4.9 Loading, refresh and faulty data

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
| 1 | TC-3196-COMMON-01 | Shows a loading state; undetermined data is not rendered as current values. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-common-01-open-p1-s-detail-while.png) | |

## Step results

### 1. TC-3196-COMMON-01 · Happy · P2 → …

Traces to: US-WM-005, US-NFR-006 · AC-03, AC-11 · FR-03-005, NFR-11

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.9 Loading, refresh and faulty data. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1's detail while APIs are pending. | Shows a loading state; undetermined data is not rendered as current values. | … | … | [01](screenshots/01-common-01-open-p1-s-detail-while.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-09/`. | Met / Not met: … |

- **Video:** [video/TT-3196-09.mp4](video/TT-3196-09.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
