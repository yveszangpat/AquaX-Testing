# TT-3215-03 — #3215 §4.3 Farm list screen

| Item | Value |
|---|---|
| Test task | **TT-3215-03** · 15 cases |
| Source | Ticket #3215 – Home, farm list and farm detail · §4.3 Farm list screen · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 7 · P2 4) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3215-03/` (Android: `test-reports/android/TT-3215-03/`) |
| Traceability | US-FP-007 · AC-03 · FR-02-001, FR-03-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **farm list screen** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3215-03/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **U1**: Active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **F1**: Farm in U1's scope, with P1 and P2 assigned.
- **F3**: Farm outside U1's assignment.
- **P1**: Pond of F1 assigned to U1.
- **P2**: Pond of F1 assigned to U1.
- **U2**: Active pond assistant assigned only some ponds of F1 · account `AQX_U2_EMAIL` / `AQX_U2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **F2**: Existing farm with no pond assigned to U1.
- **D1**: Farm card with name, status, area, size and pond count per the data contract.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-FARM-01 | Happy | P1 | 1. U1 opens the Farm tab. | The screen shows layout, filters and farm cards per the current design. | `screenshots/01-farm-01-u1-opens-the-farm-tab.png` |
| 2 | TC-3215-FARM-02 | Happy | P0 | 1. Check the list when U1 is assigned P1/P2 of F1. | F1 appears. Farm cards do not show F3 or farms without a valid pond assignment per policy. | `screenshots/02-farm-02-check-the-list-when-u1.png` |
| 3 | TC-3215-FARM-03 | Edge | P1 | 1. Use U2, assigned to only some ponds of F1. | F1 is shown or hidden according to the confirmed policy; seeing the farm name does not imply access to all its ponds. | `screenshots/03-farm-03-use-u2-assigned-to-only.png` |
| 4 | TC-3215-FARM-04 | Negative | P0 | 1. Use U1 when F2 exists but has no pond assignment. | F2 does not appear if the policy is pond-based. If policy allows farm metadata, only permitted metadata is shown and pond access is not widened. | `screenshots/04-farm-04-use-u1-when-f2-exists.png` |
| 5 | TC-3215-FARM-05 | Happy | P1 | 1. Compare the farm card with D1. | Farm name, status, area, size and backend info display correctly. Missing fields are not filled with another farm's data. | `screenshots/05-farm-05-compare-the-farm-card-with.png` |
| 6 | TC-3215-FARM-06 | Edge | P1 | 1. Check the pond count on the farm card when U2 is assigned only some ponds. | The count follows the PO/Tech rule. The farm total is not shown if the UI does not explain it and it could mislead. | `screenshots/06-farm-06-check-the-pond-count-on.png` |
| 7 | TC-3215-FARM-07 | Happy | P1 | 1. Tap farm card F1. | Opens the farm detail of F1, not another farm via index/cache. | `screenshots/07-farm-07-tap-farm-card-f1.png` |
| 8 | TC-3215-FARM-08 | Negative | P0 | 1. Tap farm card F1 after F1's assignment was revoked but before the UI refreshed. | The app checks permission at request time and rejects if no assignment remains. F1 data is not opened with old permission. | `screenshots/08-farm-08-tap-farm-card-f1-after.png` |
| 9 | TC-3215-FARM-09 | Negative | P0 | 1. Change farmId in the deep link or navigation state to F3. | The deep link is blocked. The app shows a suitable error or returns to the farm list. | `screenshots/09-farm-09-change-farmid-in-the-deep.png` |
| 10 | TC-3215-FARM-10 | Negative | P1 | 1. Check the menu/card actions on the farm list. | No create, edit, delete farm or admin actions outside the assistant's scope. | `screenshots/10-farm-10-check-the-menu-card-actions.png` |
| 11 | TC-3215-FARM-11 | Happy | P2 | 1. Open/close the filter in both design states and apply a valid filter. | The filter expands/collapses correctly. Results remain within U1's scope. | `screenshots/11-farm-11-open-close-the-filter-in.png` |
| 12 | TC-3215-FARM-12 | Edge | P2 | 1. Apply a filter that returns 0 farms in scope. | The filter's empty state is shown, with no fallback to all farms in the system. | `screenshots/12-farm-12-apply-a-filter-that-returns.png` |
| 13 | TC-3215-FARM-13 | Happy | P2 | 1. Open the list while the API is pending. | A loading state is shown and cards without complete data cannot be tapped. | `attachments/13-farm-13-open-the-list-while-the.json` |
| 14 | TC-3215-FARM-14 | Negative | P1 | 1. Mock the farm list API returning timeout/4xx/5xx, then tap Retry. | A suitable error state. Retry reloads the correct scope without another account's data. | `attachments/14-farm-14-mock-the-farm-list-api.json` |
| 15 | TC-3215-FARM-15 | Edge | P2 | 1. Pull to refresh, go back from farm detail and return to the list after data changes. | List and counts/cards update correctly, with no duplicates, and back navigation is stable. | `screenshots/15-farm-15-pull-to-refresh-go-back.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3215-FARM-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | U1 opens the Farm tab. | The screen shows layout, filters and farm cards per the current design. | V02 `screenshots/01-farm-01-u1-opens-the-farm-tab.png` |

#### 4.2 TC-3215-FARM-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the list when U1 is assigned P1/P2 of F1. | F1 appears. Farm cards do not show F3 or farms without a valid pond assignment per policy. | V02 `screenshots/02-farm-02-check-the-list-when-u1.png` |

#### 4.3 TC-3215-FARM-03 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U2** (`./tools/agent-login.sh app U2`; skip if already logged in as U2) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Use U2, assigned to only some ponds of F1. | F1 is shown or hidden according to the confirmed policy; seeing the farm name does not imply access to all its ponds. | V02 `screenshots/03-farm-03-use-u2-assigned-to-only.png` |

#### 4.4 TC-3215-FARM-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Use U1 when F2 exists but has no pond assignment. | F2 does not appear if the policy is pond-based. If policy allows farm metadata, only permitted metadata is shown and pond access is not widened. | V02 `screenshots/04-farm-04-use-u1-when-f2-exists.png` |

#### 4.5 TC-3215-FARM-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Compare the farm card with D1. | Farm name, status, area, size and backend info display correctly. Missing fields are not filled with another farm's data. | V02 `screenshots/05-farm-05-compare-the-farm-card-with.png` |

#### 4.6 TC-3215-FARM-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U2** (`./tools/agent-login.sh app U2`; skip if already logged in as U2) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Check the pond count on the farm card when U2 is assigned only some ponds. | The count follows the PO/Tech rule. The farm total is not shown if the UI does not explain it and it could mislead. | V02 `screenshots/06-farm-06-check-the-pond-count-on.png` |

#### 4.7 TC-3215-FARM-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Tap farm card F1. | Opens the farm detail of F1, not another farm via index/cache. | V02 `screenshots/07-farm-07-tap-farm-card-f1.png` |

#### 4.8 TC-3215-FARM-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Tap farm card F1 after F1's assignment was revoked but before the UI refreshed. | The app checks permission at request time and rejects if no assignment remains. F1 data is not opened with old permission. | V02 `screenshots/08-farm-08-tap-farm-card-f1-after.png` |

#### 4.9 TC-3215-FARM-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Change farmId in the deep link or navigation state to F3. | The deep link is blocked. The app shows a suitable error or returns to the farm list. | V02 `screenshots/09-farm-09-change-farmid-in-the-deep.png` |

#### 4.10 TC-3215-FARM-10 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Check the menu/card actions on the farm list. | No create, edit, delete farm or admin actions outside the assistant's scope. | V02 `screenshots/10-farm-10-check-the-menu-card-actions.png` |

#### 4.11 TC-3215-FARM-11 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Open/close the filter in both design states and apply a valid filter. | The filter expands/collapses correctly. Results remain within U1's scope. | V02 `screenshots/11-farm-11-open-close-the-filter-in.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/11b-V03-after-reload.png` |

#### 4.12 TC-3215-FARM-12 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Apply a filter that returns 0 farms in scope. | The filter's empty state is shown, with no fallback to all farms in the system. | V02 `screenshots/12-farm-12-apply-a-filter-that-returns.png` |

#### 4.13 TC-3215-FARM-13 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Open the list while the API is pending. | A loading state is shown and cards without complete data cannot be tapped. | V02 `attachments/13-farm-13-open-the-list-while-the.json` |

#### 4.14 TC-3215-FARM-14 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Mock the farm list API returning timeout/4xx/5xx, then tap Retry. | A suitable error state. Retry reloads the correct scope without another account's data. | V02 `attachments/14-farm-14-mock-the-farm-list-api.json` |

#### 4.15 TC-3215-FARM-15 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Pull to refresh, go back from farm detail and return to the list after data changes. | List and counts/cards update correctly, with no duplicates, and back navigation is stable. | V02 `screenshots/15-farm-15-pull-to-refresh-go-back.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3215-FARM-01 | The screen shows layout, filters and farm cards per the current design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3215-FARM-02 | F1 appears. Farm cards do not show F3 or farms without a valid pond assignment per policy. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3215-FARM-03 | F1 is shown or hidden according to the confirmed policy; seeing the farm name does not imply access to all its ponds. | P1 – main flow / key acceptance criterion |
| 4 | TC-3215-FARM-04 | F2 does not appear if the policy is pond-based. If policy allows farm metadata, only permitted metadata is shown and pond access is not widened. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3215-FARM-05 | Farm name, status, area, size and backend info display correctly. Missing fields are not filled with another farm's data. | P1 – main flow / key acceptance criterion |
| 6 | TC-3215-FARM-06 | The count follows the PO/Tech rule. The farm total is not shown if the UI does not explain it and it could mislead. | P1 – main flow / key acceptance criterion |
| 7 | TC-3215-FARM-07 | Opens the farm detail of F1, not another farm via index/cache. | P1 – main flow / key acceptance criterion |
| 8 | TC-3215-FARM-08 | The app checks permission at request time and rejects if no assignment remains. F1 data is not opened with old permission. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3215-FARM-09 | The deep link is blocked. The app shows a suitable error or returns to the farm list. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3215-FARM-10 | No create, edit, delete farm or admin actions outside the assistant's scope. | P1 – main flow / key acceptance criterion |
| 11 | TC-3215-FARM-11 | The filter expands/collapses correctly. Results remain within U1's scope. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3215-FARM-12 | The filter's empty state is shown, with no fallback to all farms in the system. | P2 – UI, recovery or minor behaviour |
| 13 | TC-3215-FARM-13 | A loading state is shown and cards without complete data cannot be tapped. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3215-FARM-14 | A suitable error state. Retry reloads the correct scope without another account's data. | P1 – main flow / key acceptance criterion |
| 15 | TC-3215-FARM-15 | List and counts/cards update correctly, with no duplicates, and back navigation is stable. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3215-03/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3215-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3215-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3215-03/
├── test-report.md
├── video/TT-3215-03.mp4
├── attachments/
│   ├── 13-farm-13-open-the-list-while-the.json
│   ├── 14-farm-14-mock-the-farm-list-api.json
└── screenshots/
    ├── 01-farm-01-u1-opens-the-farm-tab.png
    ├── 02-farm-02-check-the-list-when-u1.png
    ├── 03-farm-03-use-u2-assigned-to-only.png
    └── ...
```

Every file the task must produce (29 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 15 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (29 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3215-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-FARM-01 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-02 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-03 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-04 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-05 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-06 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-07 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-08 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-09 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-10 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-11 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-12 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-13 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-14 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |
| TC-3215-FARM-15 | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | Direct |

Story and AC text:

- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3215-03/test-report.md`)

```markdown
# Test Report — TT-3215-03: #3215 §4.3 Farm list screen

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
| 1 | TC-3215-FARM-01 | The screen shows layout, filters and farm cards per the current design. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-farm-01-u1-opens-the-farm-tab.png) | |

## Step results

### 1. TC-3215-FARM-01 · Happy · P1 → …

Traces to: US-FP-007 · AC-03 · FR-02-001, FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.3 Farm list screen. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | U1 opens the Farm tab. | The screen shows layout, filters and farm cards per the current design. | … | … | [01](screenshots/01-farm-01-u1-opens-the-farm-tab.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-03/`. | Met / Not met: … |

- **Video:** [video/TT-3215-03.mp4](video/TT-3215-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
