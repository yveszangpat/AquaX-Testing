# TT-3211-02 — #3211 §4.2 Layout, header, navigation and tabs

| Item | Value |
|---|---|
| Test task | **TT-3211-02** · 12 cases |
| Source | Ticket #3211 – Pond assistant & technician list · §4.2 Layout, header, navigation and tabs · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 10 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3211-02/` (Android: `test-reports/android/TT-3211-02/`) |
| Traceability | US-AU-004, US-AU-007 · AC-02 · FR-01-006 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove that **layout, header, navigation and tabs** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3211-02/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **O2**: second farm owner: another farm, no permission on O1's farm · account `AQX_O2_EMAIL` / `AQX_O2_PASSWORD`, role OWNER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- **T2**: another pond technician · account `AQX_T2_EMAIL` / `AQX_T2_PASSWORD`, role TECHNICIAN · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-LAYOUT-01 | Happy | P1 | 1. Open the "Hỗ trợ & Kỹ thuật" screen. | The AquaX header, notification icon and navigation match the current design. | `screenshots/01-layout-01-open-the-ho-tro-ky.png` |
| 2 | TC-3211-LAYOUT-02 | Happy | P1 | 1. Check the screen title and description. | Shows "Hỗ trợ & Kỹ thuật" and the description "Quản lý đội ngũ hỗ trợ viên" (manage the assistant team) or equivalent. | `screenshots/02-layout-02-check-the-screen-title-and.png` |
| 3 | TC-3211-LAYOUT-03 | Happy | P1 | 1. Check the "Thêm mới" (Add new) button. | The button is in the right position/style; it shows only when O1 has permission to add members. | `screenshots/03-layout-03-check-the-them-moi-add.png` |
| 4 | TC-3211-LAYOUT-04 | Negative | P1 | 1. Open the screen as O2 or a user without add permission. | The "Thêm mới" button is hidden/disabled or the click is blocked by the backend. | `screenshots/04-layout-04-open-the-screen-as-o2.png` |
| 5 | TC-3211-LAYOUT-05 | Happy | P1 | 1. Check the two role tabs. | There are exactly the tabs "Hỗ trợ viên" and "Kỹ thuật viên"; members of the two roles are not mixed in one tab. | `screenshots/05-layout-05-check-the-two-role-tabs.png` |
| 6 | TC-3211-LAYOUT-06 | Happy | P1 | 1. Open the screen for the first time with the product default. | The default tab follows the confirmed decision (proposed: "Hỗ trợ viên"). | `screenshots/06-layout-06-open-the-screen-for-the.png` |
| 7 | TC-3211-LAYOUT-07 | Happy | P1 | 1. Check the visual state of the selected tab. | The active tab has a clear style; inactive tabs do not look active. | `screenshots/07-layout-07-check-the-visual-state-of.png` |
| 8 | TC-3211-LAYOUT-08 | Happy | P1 | 1. Check the counts on both tabs with O1's dataset. | Each tab shows the number of members of that role within O1's scope, not the system-wide total. | `screenshots/08-layout-08-check-the-counts-on-both.png` |
| 9 | TC-3211-LAYOUT-09 | Edge | P1 | 1. Use a dataset with Active and "Không HĐ" (inactive) members. | The count follows the confirmed policy; no member is counted twice. | `screenshots/09-layout-09-use-a-dataset-with-active.png` |
| 10 | TC-3211-LAYOUT-10 | Happy | P1 | 1. Switch from the "Hỗ trợ viên" tab to "Kỹ thuật viên". | List, count, active state and cards update to the T1/T2 role. | `screenshots/10-layout-10-switch-from-the-ho-tro.png` |
| 11 | TC-3211-LAYOUT-11 | Edge | P2 | 1. Switch tabs while a search keyword is entered. | The keyword is kept and re-applied on the new tab; results from the old tab are not shown. | `screenshots/11-layout-11-switch-tabs-while-a-search.png` |
| 12 | TC-3211-LAYOUT-12 | Happy | P2 | 1. Check the bottom navigation and the Farm/management area tab. | Current navigation is kept; the active item matches the current flow. | `screenshots/12-layout-12-check-the-bottom-navigation-and.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3211-LAYOUT-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the "Hỗ trợ & Kỹ thuật" screen. | The AquaX header, notification icon and navigation match the current design. | V02 `screenshots/01-layout-01-open-the-ho-tro-ky.png` |

#### 4.2 TC-3211-LAYOUT-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the screen title and description. | Shows "Hỗ trợ & Kỹ thuật" and the description "Quản lý đội ngũ hỗ trợ viên" (manage the assistant team) or equivalent. | V02 `screenshots/02-layout-02-check-the-screen-title-and.png` |

#### 4.3 TC-3211-LAYOUT-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check the "Thêm mới" (Add new) button. | The button is in the right position/style; it shows only when O1 has permission to add members. | V02 `screenshots/03-layout-03-check-the-them-moi-add.png` |

#### 4.4 TC-3211-LAYOUT-04 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O2** (`./tools/agent-login.sh app O2`; skip if already logged in as O2) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Open the screen as O2 or a user without add permission. | The "Thêm mới" button is hidden/disabled or the click is blocked by the backend. | V02 `screenshots/04-layout-04-open-the-screen-as-o2.png` |

#### 4.5 TC-3211-LAYOUT-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Check the two role tabs. | There are exactly the tabs "Hỗ trợ viên" and "Kỹ thuật viên"; members of the two roles are not mixed in one tab. | V02 `screenshots/05-layout-05-check-the-two-role-tabs.png` |

#### 4.6 TC-3211-LAYOUT-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Open the screen for the first time with the product default. | The default tab follows the confirmed decision (proposed: "Hỗ trợ viên"). | V02 `screenshots/06-layout-06-open-the-screen-for-the.png` |

#### 4.7 TC-3211-LAYOUT-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Check the visual state of the selected tab. | The active tab has a clear style; inactive tabs do not look active. | V02 `screenshots/07-layout-07-check-the-visual-state-of.png` |

#### 4.8 TC-3211-LAYOUT-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Check the counts on both tabs with O1's dataset. | Each tab shows the number of members of that role within O1's scope, not the system-wide total. | V02 `screenshots/08-layout-08-check-the-counts-on-both.png` |

#### 4.9 TC-3211-LAYOUT-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Use a dataset with Active and "Không HĐ" (inactive) members. | The count follows the confirmed policy; no member is counted twice. | V02 `screenshots/09-layout-09-use-a-dataset-with-active.png` |

#### 4.10 TC-3211-LAYOUT-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Switch from the "Hỗ trợ viên" tab to "Kỹ thuật viên". | List, count, active state and cards update to the T1/T2 role. | V02 `screenshots/10-layout-10-switch-from-the-ho-tro.png` |

#### 4.11 TC-3211-LAYOUT-11 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Switch tabs while a search keyword is entered. | The keyword is kept and re-applied on the new tab; results from the old tab are not shown. | V02 `screenshots/11-layout-11-switch-tabs-while-a-search.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/11b-V03-after-reload.png` |

#### 4.12 TC-3211-LAYOUT-12 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Check the bottom navigation and the Farm/management area tab. | Current navigation is kept; the active item matches the current flow. | V02 `screenshots/12-layout-12-check-the-bottom-navigation-and.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/12b-V03-after-reload.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3211-LAYOUT-01 | The AquaX header, notification icon and navigation match the current design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-LAYOUT-02 | Shows "Hỗ trợ & Kỹ thuật" and the description "Quản lý đội ngũ hỗ trợ viên" (manage the assistant team) or equivalent. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-LAYOUT-03 | The button is in the right position/style; it shows only when O1 has permission to add members. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-LAYOUT-04 | The "Thêm mới" button is hidden/disabled or the click is blocked by the backend. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-LAYOUT-05 | There are exactly the tabs "Hỗ trợ viên" and "Kỹ thuật viên"; members of the two roles are not mixed in one tab. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-LAYOUT-06 | The default tab follows the confirmed decision (proposed: "Hỗ trợ viên"). | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-LAYOUT-07 | The active tab has a clear style; inactive tabs do not look active. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-LAYOUT-08 | Each tab shows the number of members of that role within O1's scope, not the system-wide total. | P1 – main flow / key acceptance criterion |
| 9 | TC-3211-LAYOUT-09 | The count follows the confirmed policy; no member is counted twice. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-LAYOUT-10 | List, count, active state and cards update to the T1/T2 role. | P1 – main flow / key acceptance criterion |
| 11 | TC-3211-LAYOUT-11 | The keyword is kept and re-applied on the new tab; results from the old tab are not shown. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3211-LAYOUT-12 | Current navigation is kept; the active item matches the current flow. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3211-02/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3211-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3211-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3211-02/
├── test-report.md
├── video/TT-3211-02.mp4
└── screenshots/
    ├── 01-layout-01-open-the-ho-tro-ky.png
    ├── 02-layout-02-check-the-screen-title-and.png
    ├── 03-layout-03-check-the-them-moi-add.png
    └── ...
```

Every file the task must produce (26 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (26 files in total) |
| `video/TT-3211-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3211-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-LAYOUT-01 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-02 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-03 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-04 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-05 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-06 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-07 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-08 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-09 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-10 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-11 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-12 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3211-02/test-report.md`)

```markdown
# Test Report — TT-3211-02: #3211 §4.2 Layout, header, navigation and tabs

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
| 1 | TC-3211-LAYOUT-01 | The AquaX header, notification icon and navigation match the current design. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-layout-01-open-the-ho-tro-ky.png) | |

## Step results

### 1. TC-3211-LAYOUT-01 · Happy · P1 → …

Traces to: US-AU-004, US-AU-007 · AC-02 · FR-01-006

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.2 Layout, header, navigation and tabs. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the "Hỗ trợ & Kỹ thuật" screen. | The AquaX header, notification icon and navigation match the current design. | … | … | [01](screenshots/01-layout-01-open-the-ho-tro-ky.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-02/`. | Met / Not met: … |

- **Video:** [video/TT-3211-02.mp4](video/TT-3211-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
