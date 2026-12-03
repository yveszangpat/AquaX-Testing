# TT-3215-05 — #3215 §4.5 Navigation, refresh and session

| Item | Value |
|---|---|
| Test task | **TT-3215-05** · 10 cases |
| Source | Ticket #3215 – Home, farm list and farm detail · §4.5 Navigation, refresh and session · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 5 · P1 2 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3215-05/` (Android: `test-reports/android/TT-3215-05/`) |
| Traceability | US-AU-001, US-AU-002 · AC-01 · FR-01-007 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **navigation, refresh and session** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3215-05/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **F1**: Farm in U1's scope, with P1 and P2 assigned.
- **P1**: Pond of F1 assigned to U1.
- **U1**: Active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **F3**: Farm outside U1's assignment.
- **P3**: Pond of F1 or another farm not assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-NAV-01 | Happy | P1 | 1. From F1's detail, tap Back. | Returns to the farm list, keeping the current navigation behaviour. | `screenshots/01-nav-01-from-f1-s-detail-tap.png` |
| 2 | TC-3215-NAV-02 | Happy | P2 | 1. From the farm list, tap Back. | Returns to the previous screen per current navigation, without exiting the app or opening the wrong tab. | `screenshots/02-nav-02-from-the-farm-list-tap.png` |
| 3 | TC-3215-NAV-03 | Happy | P1 | 1. Home → farm entry point → F1 → P1. | Each step keeps the correct farm/pond context and U1's permissions. | `screenshots/03-nav-03-home-farm-entry-point-f1.png` |
| 4 | TC-3215-NAV-04 | Negative | P0 | 1. Open a deep link directly to F3. | Blocked before sensitive data renders; a suitable error or redirect is shown. | `screenshots/04-nav-04-open-a-deep-link-directly.png` |
| 5 | TC-3215-NAV-05 | Negative | P0 | 1. Open a deep link to P3 under F1. | Blocked by backend and client. Knowing the farmId does not grant pond access. | `screenshots/05-nav-05-open-a-deep-link-to.png` |
| 6 | TC-3215-NAV-06 | Edge | P0 | 1. Open the screen, background the app, change the assignment/role, resume the app. | The app rechecks the session and scope, then updates or blocks data per the new state. | `screenshots/06-nav-06-open-the-screen-background-the.png` |
| 7 | TC-3215-NAV-07 | Edge | P0 | 1. Open the screen, revoke the assignment, then tap Back or reopen from recent screens. | The old screen cannot be used to view data no longer permitted. Cache/navigation state is invalidated per policy. | `screenshots/07-nav-07-open-the-screen-revoke-the.png` |
| 8 | TC-3215-NAV-08 | Edge | P2 | 1. The network drops when the app resumes or on pull-to-refresh. | A connection error/retry is shown. Old data is not substituted if timestamp/freshness is unclear. | `screenshots/08-nav-08-the-network-drops-when-the.png` |
| 9 | TC-3215-NAV-09 | Negative | P0 | 1. The session expires while the list is loading and the response arrives afterwards. | The response is not rendered as valid data. The app asks to log in again or follows the session policy. | `screenshots/09-nav-09-the-session-expires-while-the.png` |
| 10 | TC-3215-NAV-10 | Edge | P2 | 1. Switch tabs rapidly while Home and farm list requests run at the same time. | Each response is tied to the right screen/context, with no cross-overwriting and no duplicate requests/results outside policy. | `attachments/10-nav-10-switch-tabs-rapidly-while-home.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3215-NAV-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | From F1's detail, tap Back. | Returns to the farm list, keeping the current navigation behaviour. | V02 `screenshots/01-nav-01-from-f1-s-detail-tap.png` |

#### 4.2 TC-3215-NAV-02 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | From the farm list, tap Back. | Returns to the previous screen per current navigation, without exiting the app or opening the wrong tab. | V02 `screenshots/02-nav-02-from-the-farm-list-tap.png` |

#### 4.3 TC-3215-NAV-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Home → farm entry point → F1 → P1. | Each step keeps the correct farm/pond context and U1's permissions. | V02 `screenshots/03-nav-03-home-farm-entry-point-f1.png` |

#### 4.4 TC-3215-NAV-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Open a deep link directly to F3. | Blocked before sensitive data renders; a suitable error or redirect is shown. | V02 `screenshots/04-nav-04-open-a-deep-link-directly.png` |

#### 4.5 TC-3215-NAV-05 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Open a deep link to P3 under F1. | Blocked by backend and client. Knowing the farmId does not grant pond access. | V02 `screenshots/05-nav-05-open-a-deep-link-to.png` |

#### 4.6 TC-3215-NAV-06 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Open the screen, background the app, change the assignment/role, resume the app. | The app rechecks the session and scope, then updates or blocks data per the new state. | V02 `screenshots/06-nav-06-open-the-screen-background-the.png` |

#### 4.7 TC-3215-NAV-07 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Open the screen, revoke the assignment, then tap Back or reopen from recent screens. | The old screen cannot be used to view data no longer permitted. Cache/navigation state is invalidated per policy. | V02 `screenshots/07-nav-07-open-the-screen-revoke-the.png` |

#### 4.8 TC-3215-NAV-08 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The network drops when the app resumes or on pull-to-refresh. | A connection error/retry is shown. Old data is not substituted if timestamp/freshness is unclear. | V02 `screenshots/08-nav-08-the-network-drops-when-the.png` |

#### 4.9 TC-3215-NAV-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The session expires while the list is loading and the response arrives afterwards. | The response is not rendered as valid data. The app asks to log in again or follows the session policy. | V02 `screenshots/09-nav-09-the-session-expires-while-the.png` |

#### 4.10 TC-3215-NAV-10 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Switch tabs rapidly while Home and farm list requests run at the same time. | Each response is tied to the right screen/context, with no cross-overwriting and no duplicate requests/results outside policy. | V02 `attachments/10-nav-10-switch-tabs-rapidly-while-home.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3215-NAV-01 | Returns to the farm list, keeping the current navigation behaviour. | P1 – main flow / key acceptance criterion |
| 2 | TC-3215-NAV-02 | Returns to the previous screen per current navigation, without exiting the app or opening the wrong tab. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3215-NAV-03 | Each step keeps the correct farm/pond context and U1's permissions. | P1 – main flow / key acceptance criterion |
| 4 | TC-3215-NAV-04 | Blocked before sensitive data renders; a suitable error or redirect is shown. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3215-NAV-05 | Blocked by backend and client. Knowing the farmId does not grant pond access. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3215-NAV-06 | The app rechecks the session and scope, then updates or blocks data per the new state. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3215-NAV-07 | The old screen cannot be used to view data no longer permitted. Cache/navigation state is invalidated per policy. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3215-NAV-08 | A connection error/retry is shown. Old data is not substituted if timestamp/freshness is unclear. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3215-NAV-09 | The response is not rendered as valid data. The app asks to log in again or follows the session policy. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3215-NAV-10 | Each response is tied to the right screen/context, with no cross-overwriting and no duplicate requests/results outside policy. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3215-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3215-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3215-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3215-05/
├── test-report.md
├── video/TT-3215-05.mp4
├── attachments/
│   ├── 10-nav-10-switch-tabs-rapidly-while-home.json
└── screenshots/
    ├── 01-nav-01-from-f1-s-detail-tap.png
    ├── 02-nav-02-from-the-farm-list-tap.png
    ├── 03-nav-03-home-farm-entry-point-f1.png
    └── ...
```

Every file the task must produce (19 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (19 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3215-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-NAV-01 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-02 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-03 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-04 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-05 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-06 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-07 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-08 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-09 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |
| TC-3215-NAV-10 | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | Direct |

Story and AC text:

- **US-AU-001** — As a user, I want to log in with email and password, so that I can access role-appropriate AquaX features.
- **US-AU-002** — As a user, I want to log out safely, so that my session cannot be reused on the device.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3215-05/test-report.md`)

```markdown
# Test Report — TT-3215-05: #3215 §4.5 Navigation, refresh and session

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
| 1 | TC-3215-NAV-01 | Returns to the farm list, keeping the current navigation behaviour. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-nav-01-from-f1-s-detail-tap.png) | |

## Step results

### 1. TC-3215-NAV-01 · Happy · P1 → …

Traces to: US-AU-001, US-AU-002 · AC-01 · FR-01-007

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.5 Navigation, refresh and session. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | From F1's detail, tap Back. | Returns to the farm list, keeping the current navigation behaviour. | … | … | [01](screenshots/01-nav-01-from-f1-s-detail-tap.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-05/`. | Met / Not met: … |

- **Video:** [video/TT-3215-05.mp4](video/TT-3215-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
