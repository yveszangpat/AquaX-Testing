# TT-3216-05 — #3216 §4.5 Profile screen

| Item | Value |
|---|---|
| Test task | **TT-3216-05** · 6 cases |
| Source | Ticket #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile · §4.5 Profile screen · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 4 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3216-05/` (Android: `test-reports/android/TT-3216-05/`) |
| Traceability | US-AU-002 · AC-01 · FR-01-002 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove that **profile screen** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3216-05/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **U1**: active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-PROF-01 | Happy/UI | P1 | 1. Log in as U1 and open "Cá nhân" (profile). | The role label reads exactly **Hỗ trợ viên**. | `screenshots/01-prof-01-log-in-as-u1-and.png` |
| 2 | TC-3216-PROF-02 | Negative/UI | P1 | 1. Look for the label across the whole profile screen and the in-scope profile areas. | The label **Chủ trang trại** (farm owner) is not shown for U1. | `screenshots/02-prof-02-look-for-the-label-across.png` |
| 3 | TC-3216-PROF-03 | Happy/UI | P1 | 1. Compare name, email, phone and account info with U1's account. | The info belongs to the current account, not mixed with another user's data. | `screenshots/03-prof-03-compare-name-email-phone-and.png` |
| 4 | TC-3216-PROF-04 | Happy/UI | P2 | 1. Try change password, notification settings, help and logout per the current behaviour. | Actions work per the current design and follow the permission/session policy. Logout ends the session correctly. | `screenshots/04-prof-04-try-change-password-notification-settings.png` |
| 5 | TC-3216-PROF-05 | Happy/UI | P2 | 1. Check the role label from other profile entry points in the task scope, if any. | The "Hỗ trợ viên" label is consistent; nowhere shows "Chủ trang trại" or the old label. | `screenshots/05-prof-05-check-the-role-label-from.png` |
| 6 | TC-3216-PROF-06 | Edge/E2E | P1 | 1. On the profile screen, deactivate the account or expire the session, then perform the next action. | The action is blocked and the app asks to refresh/log in again per the session policy. | `screenshots/06-prof-06-on-the-profile-screen-deactivate.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3216-PROF-01 — Happy/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3216 §4.5 Profile screen. | The login screen shows with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Log in as U1 and open "Cá nhân" (profile). | The role label reads exactly **Hỗ trợ viên**. | V02 `screenshots/01-prof-01-log-in-as-u1-and.png` |

#### 4.2 TC-3216-PROF-02 — Negative/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.5 Profile screen. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Look for the label across the whole profile screen and the in-scope profile areas. | The label **Chủ trang trại** (farm owner) is not shown for U1. | V02 `screenshots/02-prof-02-look-for-the-label-across.png` |

#### 4.3 TC-3216-PROF-03 — Happy/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.5 Profile screen. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Compare name, email, phone and account info with U1's account. | The info belongs to the current account, not mixed with another user's data. | V02 `screenshots/03-prof-03-compare-name-email-phone-and.png` |

#### 4.4 TC-3216-PROF-04 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3216 §4.5 Profile screen. | The login screen shows with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Try change password, notification settings, help and logout per the current behaviour. | Actions work per the current design and follow the permission/session policy. Logout ends the session correctly. | V02 `screenshots/04-prof-04-try-change-password-notification-settings.png` |

#### 4.5 TC-3216-PROF-05 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.5 Profile screen. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Check the role label from other profile entry points in the task scope, if any. | The "Hỗ trợ viên" label is consistent; nowhere shows "Chủ trang trại" or the old label. | V02 `screenshots/05-prof-05-check-the-role-label-from.png` |

#### 4.6 TC-3216-PROF-06 — Edge/E2E · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.5 Profile screen. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | On the profile screen, deactivate the account or expire the session, then perform the next action. | The action is blocked and the app asks to refresh/log in again per the session policy. | V02 `screenshots/06-prof-06-on-the-profile-screen-deactivate.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3216-PROF-01 | The role label reads exactly **Hỗ trợ viên**. | P1 – main flow / key acceptance criterion |
| 2 | TC-3216-PROF-02 | The label **Chủ trang trại** (farm owner) is not shown for U1. | P1 – main flow / key acceptance criterion |
| 3 | TC-3216-PROF-03 | The info belongs to the current account, not mixed with another user's data. | P1 – main flow / key acceptance criterion |
| 4 | TC-3216-PROF-04 | Actions work per the current design and follow the permission/session policy. Logout ends the session correctly. | P2 – UI, recovery or minor behaviour |
| 5 | TC-3216-PROF-05 | The "Hỗ trợ viên" label is consistent; nowhere shows "Chủ trang trại" or the old label. | P2 – UI, recovery or minor behaviour |
| 6 | TC-3216-PROF-06 | The action is blocked and the app asks to refresh/log in again per the session policy. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3216-05/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3216-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3216-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3216-05/
├── test-report.md
├── video/TT-3216-05.mp4
└── screenshots/
    ├── 01-prof-01-log-in-as-u1-and.png
    ├── 02-prof-02-look-for-the-label-across.png
    ├── 03-prof-03-compare-name-email-phone-and.png
    └── ...
```

Every file the task must produce (12 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 6 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (12 files in total) |
| `video/TT-3216-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3216-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-PROF-01 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-02 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-03 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-04 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-05 | US-AU-002 | AC-01 | FR-01-002 | Partial |
| TC-3216-PROF-06 | US-AU-002 | AC-01 | FR-01-002 | Partial |

Story and AC text:

- **US-AU-002** — As a user, I want to log out safely, so that my session cannot be reused on the device.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3216-05/test-report.md`)

```markdown
# Test Report — TT-3216-05: #3216 §4.5 Profile screen

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 6)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3216-PROF-01 | The role label reads exactly **Hỗ trợ viên**. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-prof-01-log-in-as-u1-and.png) | |

## Step results

### 1. TC-3216-PROF-01 · Happy/UI · P1 → …

Traces to: US-AU-002 · AC-01 · FR-01-002

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3216 §4.5 Profile screen. | The login screen shows with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Log in as U1 and open "Cá nhân" (profile). | The role label reads exactly **Hỗ trợ viên**. | … | … | [01](screenshots/01-prof-01-log-in-as-u1-and.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-05/`. | Met / Not met: … |

- **Video:** [video/TT-3216-05.mp4](video/TT-3216-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
