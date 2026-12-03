# TT-3215-02 — #3215 §4.2 Home screen

| Item | Value |
|---|---|
| Test task | **TT-3215-02** · 15 cases |
| Source | Ticket #3215 – Home, farm list and farm detail · §4.2 Home screen · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 6 · P1 4 · P2 5) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3215-02/` (Android: `test-reports/android/TT-3215-02/`) |
| Traceability | US-WM-001 · AC-03 · FR-03-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **home screen** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3215-02/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **U1**: Active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **F1**: Farm in U1's scope, with P1 and P2 assigned.
- **H1**: Home with overview data, metrics, statuses and alerts of P1/P2.
- **P1**: Pond of F1 assigned to U1.
- **P2**: Pond of F1 assigned to U1.
- **P3**: Pond of F1 or another farm not assigned to U1.
- **U3**: Active pond assistant with no farm/pond assignment · account `AQX_U3_EMAIL` / `AQX_U3_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-HOME-01 | Happy | P1 | 1. Log in as U1 and open the Home tab. | Header, navigation and permitted sections display per the design inherited from the farm owner. | `screenshots/01-home-01-log-in-as-u1-and.png` |
| 2 | TC-3215-HOME-02 | Happy | P0 | 1. Compare metrics, statuses, alerts and the farm/pond summary with dataset H1. | All data shown belongs only to F1/P1/P2 in U1's assignment. | `screenshots/02-home-02-compare-metrics-statuses-alerts-and.png` |
| 3 | TC-3215-HOME-03 | Negative | P0 | 1. Check the whole Home screen, the accessibility tree, tab order and old entry points. | The **Thao tác nhanh** (quick actions) section does not appear. No odd gaps, placeholders, focus targets or hidden shortcuts. | `screenshots/03-home-03-check-the-whole-home-screen.png` |
| 4 | TC-3215-HOME-04 | Negative/API+UI | P0 | 1. Mock a config/API that returns the quick-actions section or farm-owner admin actions. | The UI applies the role-specific rule and does not render that section/action for the assistant. | `attachments/04-home-04-mock-a-config-api-that.json` |
| 5 | TC-3215-HOME-05 | Edge | P1 | 1. Use a dataset with F1 metrics for P1/P2 plus out-of-scope P3 data. | Metrics are recalculated on P1/P2 or removed if they cannot be calculated correctly. Whole-farm totals are not used in a misleading way. | `screenshots/05-home-05-use-a-dataset-with-f1.png` |
| 6 | TC-3215-HOME-06 | Happy | P1 | 1. Check the farm and pond cards/summary on Home. | Names, statuses, counts and alerts reflect only the permitted dataset. P3 is not mixed in. | `screenshots/06-home-06-check-the-farm-and-pond.png` |
| 7 | TC-3215-HOME-07 | Happy | P2 | 1. Tap the items/navigation still permitted from Home. | Navigation/header work per the current design. No quick-action shortcuts. | `screenshots/07-home-07-tap-the-items-navigation-still.png` |
| 8 | TC-3215-HOME-08 | Happy | P2 | 1. Pull to refresh when assignments and data are unchanged. | Data reloads successfully, without duplicates or jumping to another farm/pond. | `screenshots/08-home-08-pull-to-refresh-when-assignments.png` |
| 9 | TC-3215-HOME-09 | Edge | P0 | 1. After opening Home, revoke P1's assignment, then pull to refresh. | P1 is removed from the summary/list/metrics. Data matches the latest scope. | `screenshots/09-home-09-after-opening-home-revoke-p1.png` |
| 10 | TC-3215-HOME-10 | Edge | P0 | 1. On Home, deactivate the user, then resume the app from background. | The app rechecks the session, shows no new data after receiving the deactivated status, and handles the session appropriately. | `screenshots/10-home-10-on-home-deactivate-the-user.png` |
| 11 | TC-3215-HOME-11 | Happy | P2 | 1. Log in as U3 (no farm/pond assignment) and open Home. | A clear empty state is shown. No system-wide data or other users' data. | `screenshots/11-home-11-log-in-as-u3-no.png` |
| 12 | TC-3215-HOME-12 | Negative | P1 | 1. Mock the metrics/alerts API failing, then tap Retry. | An error state or placeholder per design; Retry calls the API again and does not substitute stale data without a clear timestamp. | `attachments/12-home-12-mock-the-metrics-alerts-api.json` |
| 13 | TC-3215-HOME-13 | Edge | P2 | 1. Mock the metrics API succeeding but with an old/stale timestamp. | The UI shows the stale timestamp/state per policy, or hides the metric if freshness cannot be determined. Old data is not presented as current. | `attachments/13-home-13-mock-the-metrics-api-succeeding.json` |
| 14 | TC-3215-HOME-14 | Negative | P0 | 1. Mock Home returning P3 cards/metrics/alerts in a valid response. | The client does not render out-of-scope objects. Counts, filters, search and navigation do not expose P3 either. | `screenshots/14-home-14-mock-home-returning-p3-cards.png` |
| 15 | TC-3215-HOME-15 | Edge | P2 | 1. Switch tabs rapidly or reopen Home while an old request is still running. | The old response does not overwrite the new context. Loading and data are tied to the current request. | `attachments/15-home-15-switch-tabs-rapidly-or-reopen.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3215-HOME-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3215 §4.2 Home screen. | The login screen shows with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Log in as U1 and open the Home tab. | Header, navigation and permitted sections display per the design inherited from the farm owner. | V02 `screenshots/01-home-01-log-in-as-u1-and.png` |

#### 4.2 TC-3215-HOME-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Compare metrics, statuses, alerts and the farm/pond summary with dataset H1. | All data shown belongs only to F1/P1/P2 in U1's assignment. | V02 `screenshots/02-home-02-compare-metrics-statuses-alerts-and.png` |

#### 4.3 TC-3215-HOME-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check the whole Home screen, the accessibility tree, tab order and old entry points. | The **Thao tác nhanh** (quick actions) section does not appear. No odd gaps, placeholders, focus targets or hidden shortcuts. | V02 `screenshots/03-home-03-check-the-whole-home-screen.png` |

#### 4.4 TC-3215-HOME-04 — Negative/API+UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Mock a config/API that returns the quick-actions section or farm-owner admin actions. | The UI applies the role-specific rule and does not render that section/action for the assistant. | V01 `attachments/04-home-04-mock-a-config-api-that.json` |

#### 4.5 TC-3215-HOME-05 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Use a dataset with F1 metrics for P1/P2 plus out-of-scope P3 data. | Metrics are recalculated on P1/P2 or removed if they cannot be calculated correctly. Whole-farm totals are not used in a misleading way. | V02 `screenshots/05-home-05-use-a-dataset-with-f1.png` |

#### 4.6 TC-3215-HOME-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Check the farm and pond cards/summary on Home. | Names, statuses, counts and alerts reflect only the permitted dataset. P3 is not mixed in. | V02 `screenshots/06-home-06-check-the-farm-and-pond.png` |

#### 4.7 TC-3215-HOME-07 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Tap the items/navigation still permitted from Home. | Navigation/header work per the current design. No quick-action shortcuts. | V02 `screenshots/07-home-07-tap-the-items-navigation-still.png` |

#### 4.8 TC-3215-HOME-08 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Pull to refresh when assignments and data are unchanged. | Data reloads successfully, without duplicates or jumping to another farm/pond. | V02 `screenshots/08-home-08-pull-to-refresh-when-assignments.png` |

#### 4.9 TC-3215-HOME-09 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | After opening Home, revoke P1's assignment, then pull to refresh. | P1 is removed from the summary/list/metrics. Data matches the latest scope. | V02 `screenshots/09-home-09-after-opening-home-revoke-p1.png` |

#### 4.10 TC-3215-HOME-10 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | On Home, deactivate the user, then resume the app from background. | The app rechecks the session, shows no new data after receiving the deactivated status, and handles the session appropriately. | V02 `screenshots/10-home-10-on-home-deactivate-the-user.png` |

#### 4.11 TC-3215-HOME-11 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3215 §4.2 Home screen. | The login screen shows with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Log in as U3 (no farm/pond assignment) and open Home. | A clear empty state is shown. No system-wide data or other users' data. | V02 `screenshots/11-home-11-log-in-as-u3-no.png` |

#### 4.12 TC-3215-HOME-12 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Mock the metrics/alerts API failing, then tap Retry. | An error state or placeholder per design; Retry calls the API again and does not substitute stale data without a clear timestamp. | V01 `attachments/12-home-12-mock-the-metrics-alerts-api.json` |

#### 4.13 TC-3215-HOME-13 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Mock the metrics API succeeding but with an old/stale timestamp. | The UI shows the stale timestamp/state per policy, or hides the metric if freshness cannot be determined. Old data is not presented as current. | V01 `attachments/13-home-13-mock-the-metrics-api-succeeding.json` |

#### 4.14 TC-3215-HOME-14 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Mock Home returning P3 cards/metrics/alerts in a valid response. | The client does not render out-of-scope objects. Counts, filters, search and navigation do not expose P3 either. | V02 `screenshots/14-home-14-mock-home-returning-p3-cards.png` |

#### 4.15 TC-3215-HOME-15 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.2 Home screen. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Switch tabs rapidly or reopen Home while an old request is still running. | The old response does not overwrite the new context. Loading and data are tied to the current request. | V02 `attachments/15-home-15-switch-tabs-rapidly-or-reopen.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3215-HOME-01 | Header, navigation and permitted sections display per the design inherited from the farm owner. | P1 – main flow / key acceptance criterion |
| 2 | TC-3215-HOME-02 | All data shown belongs only to F1/P1/P2 in U1's assignment. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3215-HOME-03 | The **Thao tác nhanh** (quick actions) section does not appear. No odd gaps, placeholders, focus targets or hidden shortcuts. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3215-HOME-04 | The UI applies the role-specific rule and does not render that section/action for the assistant. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3215-HOME-05 | Metrics are recalculated on P1/P2 or removed if they cannot be calculated correctly. Whole-farm totals are not used in a misleading way. | P1 – main flow / key acceptance criterion |
| 6 | TC-3215-HOME-06 | Names, statuses, counts and alerts reflect only the permitted dataset. P3 is not mixed in. | P1 – main flow / key acceptance criterion |
| 7 | TC-3215-HOME-07 | Navigation/header work per the current design. No quick-action shortcuts. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3215-HOME-08 | Data reloads successfully, without duplicates or jumping to another farm/pond. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3215-HOME-09 | P1 is removed from the summary/list/metrics. Data matches the latest scope. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3215-HOME-10 | The app rechecks the session, shows no new data after receiving the deactivated status, and handles the session appropriately. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3215-HOME-11 | A clear empty state is shown. No system-wide data or other users' data. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3215-HOME-12 | An error state or placeholder per design; Retry calls the API again and does not substitute stale data without a clear timestamp. | P1 – main flow / key acceptance criterion |
| 13 | TC-3215-HOME-13 | The UI shows the stale timestamp/state per policy, or hides the metric if freshness cannot be determined. Old data is not presented as current. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3215-HOME-14 | The client does not render out-of-scope objects. Counts, filters, search and navigation do not expose P3 either. | P0 – blocks access or exposes out-of-scope data |
| 15 | TC-3215-HOME-15 | The old response does not overwrite the new context. Loading and data are tied to the current request. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3215-02/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3215-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3215-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3215-02/
├── test-report.md
├── video/TT-3215-02.mp4
├── attachments/
│   ├── 04-home-04-mock-a-config-api-that.json
│   ├── 12-home-12-mock-the-metrics-alerts-api.json
│   ├── 13-home-13-mock-the-metrics-api-succeeding.json
│   └── ...
└── screenshots/
    ├── 01-home-01-log-in-as-u1-and.png
    ├── 02-home-02-compare-metrics-statuses-alerts-and.png
    ├── 03-home-03-check-the-whole-home-screen.png
    └── ...
```

Every file the task must produce (23 screenshots, 4 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 15 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (23 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3215-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-HOME-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-09 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-10 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-11 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-12 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-13 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-14 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3215-HOME-15 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3215-02/test-report.md`)

```markdown
# Test Report — TT-3215-02: #3215 §4.2 Home screen

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 15)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3215-HOME-01 | Header, navigation and permitted sections display per the design inherited from the farm owner. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-home-01-log-in-as-u1-and.png) | |

## Step results

### 1. TC-3215-HOME-01 · Happy · P1 → …

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3215 §4.2 Home screen. | The login screen shows with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Log in as U1 and open the Home tab. | Header, navigation and permitted sections display per the design inherited from the farm owner. | … | … | [01](screenshots/01-home-01-log-in-as-u1-and.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-02/`. | Met / Not met: … |

- **Video:** [video/TT-3215-02.mp4](video/TT-3215-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
