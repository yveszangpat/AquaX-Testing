# TT-3196-02 — #3196 §4.2 Navigation and header

| Item | Value |
|---|---|
| Test task | **TT-3196-02** · 8 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.2 Navigation and header · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 3 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3196-02/` (Android: `test-reports/android/TT-3196-02/`) |
| Traceability | US-FP-007 · AC-03 · FR-02-006 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **navigation and header** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3196-02/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- **P3**: pond of F1 or another farm, not assigned to U1.
- **P4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-NAV-01 | Happy | P0 | 1. T1 taps pond card P1. | The app opens P1's detail screen. | `screenshots/01-nav-01-t1-taps-pond-card-p1.png` |
| 2 | TC-3196-NAV-02 | Edge | P0 | 1. Tap pond cards P3/P4 with the same display name. | The app uses a stable identifier and opens the chosen pond, not by name. | `screenshots/02-nav-02-tap-pond-cards-p3-p4.png` |
| 3 | TC-3196-NAV-03 | Negative | P0 | 1. The pond is revoked just before tapping the card or during navigation. | The app blocks loading the detail and reports that the pond is no longer assigned. | `screenshots/03-nav-03-the-pond-is-revoked-just.png` |
| 4 | TC-3196-NAV-04 | Happy | P1 | 1. Tap the back button in the header. | Returns to the pond list per current navigation. | `screenshots/04-nav-04-tap-the-back-button-in.png` |
| 5 | TC-3196-NAV-05 | Happy | P1 | 1. Use the mobile OS back button. | Same as header back, without opening the wrong pond or exiting the app unexpectedly. | `screenshots/05-nav-05-use-the-mobile-os-back.png` |
| 6 | TC-3196-NAV-06 | Edge | P2 | 1. Search/filter the list before opening P1, then go back. | Search/filter state is kept if the navigation stack supports it and the data is still valid. | `screenshots/06-nav-06-search-filter-the-list-before.png` |
| 7 | TC-3196-NAV-07 | Edge | P2 | 1. P1's status changes while viewing the detail, then go back to the list. | The list may refresh to update status/last updated per the backend. | `screenshots/07-nav-07-p1-s-status-changes-while.png` |
| 8 | TC-3196-NAV-08 | Negative | P1 | 1. Navigation from the detail to calibration/alert/incident detail fails. | P1's detail screen stays and the error shows in the related flow; context is not lost. | `screenshots/08-nav-08-navigation-from-the-detail-to.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3196-NAV-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | T1 taps pond card P1. | The app opens P1's detail screen. | V02 `screenshots/01-nav-01-t1-taps-pond-card-p1.png` |

#### 4.2 TC-3196-NAV-02 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Tap pond cards P3/P4 with the same display name. | The app uses a stable identifier and opens the chosen pond, not by name. | V02 `screenshots/02-nav-02-tap-pond-cards-p3-p4.png` |

#### 4.3 TC-3196-NAV-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | The pond is revoked just before tapping the card or during navigation. | The app blocks loading the detail and reports that the pond is no longer assigned. | V02 `screenshots/03-nav-03-the-pond-is-revoked-just.png` |

#### 4.4 TC-3196-NAV-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Tap the back button in the header. | Returns to the pond list per current navigation. | V02 `screenshots/04-nav-04-tap-the-back-button-in.png` |

#### 4.5 TC-3196-NAV-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Use the mobile OS back button. | Same as header back, without opening the wrong pond or exiting the app unexpectedly. | V02 `screenshots/05-nav-05-use-the-mobile-os-back.png` |

#### 4.6 TC-3196-NAV-06 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Search/filter the list before opening P1, then go back. | Search/filter state is kept if the navigation stack supports it and the data is still valid. | V02 `screenshots/06-nav-06-search-filter-the-list-before.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/06b-V03-after-reload.png` |

#### 4.7 TC-3196-NAV-07 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | P1's status changes while viewing the detail, then go back to the list. | The list may refresh to update status/last updated per the backend. | V02 `screenshots/07-nav-07-p1-s-status-changes-while.png` |

#### 4.8 TC-3196-NAV-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Navigation from the detail to calibration/alert/incident detail fails. | P1's detail screen stays and the error shows in the related flow; context is not lost. | V02 `screenshots/08-nav-08-navigation-from-the-detail-to.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-NAV-01 | The app opens P1's detail screen. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3196-NAV-02 | The app uses a stable identifier and opens the chosen pond, not by name. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3196-NAV-03 | The app blocks loading the detail and reports that the pond is no longer assigned. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3196-NAV-04 | Returns to the pond list per current navigation. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-NAV-05 | Same as header back, without opening the wrong pond or exiting the app unexpectedly. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-NAV-06 | Search/filter state is kept if the navigation stack supports it and the data is still valid. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3196-NAV-07 | The list may refresh to update status/last updated per the backend. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-NAV-08 | P1's detail screen stays and the error shows in the related flow; context is not lost. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-02/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3196-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-02/
├── test-report.md
├── video/TT-3196-02.mp4
└── screenshots/
    ├── 01-nav-01-t1-taps-pond-card-p1.png
    ├── 02-nav-02-tap-pond-cards-p3-p4.png
    ├── 03-nav-03-the-pond-is-revoked-just.png
    └── ...
```

Every file the task must produce (17 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (17 files in total) |
| `video/TT-3196-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-NAV-01 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-02 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-03 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-04 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-05 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-06 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-07 | US-FP-007 | AC-03 | FR-02-006 | Direct |
| TC-3196-NAV-08 | US-FP-007 | AC-03 | FR-02-006 | Direct |

Story and AC text:

- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3196-02/test-report.md`)

```markdown
# Test Report — TT-3196-02: #3196 §4.2 Navigation and header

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
| 1 | TC-3196-NAV-01 | The app opens P1's detail screen. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-nav-01-t1-taps-pond-card-p1.png) | |

## Step results

### 1. TC-3196-NAV-01 · Happy · P0 → …

Traces to: US-FP-007 · AC-03 · FR-02-006

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3196 §4.2 Navigation and header. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | T1 taps pond card P1. | The app opens P1's detail screen. | … | … | [01](screenshots/01-nav-01-t1-taps-pond-card-p1.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-02/`. | Met / Not met: … |

- **Video:** [video/TT-3196-02.mp4](video/TT-3196-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
