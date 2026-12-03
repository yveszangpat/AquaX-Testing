# TT-3187-01 — #3187 §4.1 Access to Notification List and Settings

| Item | Value |
|---|---|
| Test task | **TT-3187-01** · 10 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.1 Access to Notification List and Settings · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 5 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3187-01/` (Android: `test-reports/android/TT-3187-01/`) |
| Traceability | US-NO-003 · AC-11 · FR-12-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **access to notification list and settings** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3187-01/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **U1**: active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **U4**: user who is not a pond assistant or has no matching permission · account `AQX_U4_EMAIL` / `AQX_U4_PASSWORD` · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-ACCESS-01 | Happy | P1 | 1. U1 opens the "Thông báo" (notifications) screen from the bell icon. | The notification list shows the in-scope notifications, unread count and existing filters. | `screenshots/01-access-01-u1-opens-the-thong-bao.png` |
| 2 | TC-3187-ACCESS-02 | Happy | P1 | 1. Check the notification list header. | The settings icon appears next to the "Đọc tất cả" (read all) button per design. | `screenshots/02-access-02-check-the-notification-list-header.png` |
| 3 | TC-3187-ACCESS-03 | Happy | P1 | 1. Tap the settings icon. | Opens the "Cài đặt thông báo" (notification settings) modal with the correct layout. | `screenshots/03-access-03-tap-the-settings-icon.png` |
| 4 | TC-3187-ACCESS-04 | Happy | P1 | 1. Check the modal. | Has three areas: "Bật thông báo" (enable notifications), "Phân loại thông báo" (categories) and "Không làm phiền" (do not disturb). | `screenshots/04-access-04-check-the-modal.png` |
| 5 | TC-3187-ACCESS-05 | Happy | P0 | 1. Open the modal for a user with saved settings. | Shows the saved global toggle, category toggles, DND toggle and From/To times. | `screenshots/05-access-05-open-the-modal-for-a.png` |
| 6 | TC-3187-ACCESS-06 | Edge | P1 | 1. Open the modal for a user with no configuration. | Uses the agreed defaults from product configuration, with no platform-specific assumptions. | `screenshots/06-access-06-open-the-modal-for-a.png` |
| 7 | TC-3187-ACCESS-07 | Negative | P0 | 1. U4 tries to open another user's notification settings/deep link. | Backend/UI block it; another user's settings cannot be viewed or edited. | `screenshots/07-access-07-u4-tries-to-open-another.png` |
| 8 | TC-3187-ACCESS-08 | Edge | P2 | 1. The settings API is loading. | The modal shows loading; saved settings are not overwritten by defaults while waiting. | `attachments/08-access-08-the-settings-api-is-loading.json` |
| 9 | TC-3187-ACCESS-09 | Negative | P0 | 1. The settings API fails to load. | Shows an error with Retry; defaults are not silently applied/saved. | `attachments/09-access-09-the-settings-api-fails-to.json` |
| 10 | TC-3187-ACCESS-10 | Happy | P2 | 1. Close the modal without saving. | The modal closes; the backend configuration is unchanged and the notification list is not affected. | `screenshots/10-access-10-close-the-modal-without-saving.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3187-ACCESS-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | U1 opens the "Thông báo" (notifications) screen from the bell icon. | The notification list shows the in-scope notifications, unread count and existing filters. | V02 `screenshots/01-access-01-u1-opens-the-thong-bao.png` |

#### 4.2 TC-3187-ACCESS-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the notification list header. | The settings icon appears next to the "Đọc tất cả" (read all) button per design. | V02 `screenshots/02-access-02-check-the-notification-list-header.png` |

#### 4.3 TC-3187-ACCESS-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Tap the settings icon. | Opens the "Cài đặt thông báo" (notification settings) modal with the correct layout. | V02 `screenshots/03-access-03-tap-the-settings-icon.png` |

#### 4.4 TC-3187-ACCESS-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Check the modal. | Has three areas: "Bật thông báo" (enable notifications), "Phân loại thông báo" (categories) and "Không làm phiền" (do not disturb). | V02 `screenshots/04-access-04-check-the-modal.png` |

#### 4.5 TC-3187-ACCESS-05 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Open the modal for a user with saved settings. | Shows the saved global toggle, category toggles, DND toggle and From/To times. | V02 `screenshots/05-access-05-open-the-modal-for-a.png` |

#### 4.6 TC-3187-ACCESS-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Open the modal for a user with no configuration. | Uses the agreed defaults from product configuration, with no platform-specific assumptions. | V02 `screenshots/06-access-06-open-the-modal-for-a.png` |

#### 4.7 TC-3187-ACCESS-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | U4 tries to open another user's notification settings/deep link. | Backend/UI block it; another user's settings cannot be viewed or edited. | V02 `screenshots/07-access-07-u4-tries-to-open-another.png` |

#### 4.8 TC-3187-ACCESS-08 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The settings API is loading. | The modal shows loading; saved settings are not overwritten by defaults while waiting. | V02 `attachments/08-access-08-the-settings-api-is-loading.json` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/08b-V03-after-reload.png` |

#### 4.9 TC-3187-ACCESS-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The settings API fails to load. | Shows an error with Retry; defaults are not silently applied/saved. | V02 `attachments/09-access-09-the-settings-api-fails-to.json` |

#### 4.10 TC-3187-ACCESS-10 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Close the modal without saving. | The modal closes; the backend configuration is unchanged and the notification list is not affected. | V02 `screenshots/10-access-10-close-the-modal-without-saving.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/10b-V03-after-reload.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-ACCESS-01 | The notification list shows the in-scope notifications, unread count and existing filters. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-ACCESS-02 | The settings icon appears next to the "Đọc tất cả" (read all) button per design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-ACCESS-03 | Opens the "Cài đặt thông báo" (notification settings) modal with the correct layout. | P1 – main flow / key acceptance criterion |
| 4 | TC-3187-ACCESS-04 | Has three areas: "Bật thông báo" (enable notifications), "Phân loại thông báo" (categories) and "Không làm phiền" (do not disturb). | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-ACCESS-05 | Shows the saved global toggle, category toggles, DND toggle and From/To times. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3187-ACCESS-06 | Uses the agreed defaults from product configuration, with no platform-specific assumptions. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-ACCESS-07 | Backend/UI block it; another user's settings cannot be viewed or edited. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3187-ACCESS-08 | The modal shows loading; saved settings are not overwritten by defaults while waiting. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3187-ACCESS-09 | Shows an error with Retry; defaults are not silently applied/saved. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3187-ACCESS-10 | The modal closes; the backend configuration is unchanged and the notification list is not affected. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3187-01/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-01/
├── test-report.md
├── video/TT-3187-01.mp4
├── attachments/
│   ├── 08-access-08-the-settings-api-is-loading.json
│   ├── 09-access-09-the-settings-api-fails-to.json
└── screenshots/
    ├── 01-access-01-u1-opens-the-thong-bao.png
    ├── 02-access-02-check-the-notification-list-header.png
    ├── 03-access-03-tap-the-settings-icon.png
    └── ...
```

Every file the task must produce (20 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (20 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-01/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-ACCESS-01 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-02 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-03 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-04 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-05 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-06 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-07 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-08 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-09 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-10 | US-NO-003 | AC-11 | FR-12-004 | Direct |

Story and AC text:

- **US-NO-003** — As a user, I want to view, filter, mark read and delete notifications, so that notification center stays manageable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3187-01/test-report.md`)

```markdown
# Test Report — TT-3187-01: #3187 §4.1 Access to Notification List and Settings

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
| 1 | TC-3187-ACCESS-01 | The notification list shows the in-scope notifications, unread count and existing filters. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-access-01-u1-opens-the-thong-bao.png) | |

## Step results

### 1. TC-3187-ACCESS-01 · Happy · P1 → …

Traces to: US-NO-003 · AC-11 · FR-12-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.1 Access to Notification List and Settings. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | U1 opens the "Thông báo" (notifications) screen from the bell icon. | The notification list shows the in-scope notifications, unread count and existing filters. | … | … | [01](screenshots/01-access-01-u1-opens-the-thong-bao.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-01/`. | Met / Not met: … |

- **Video:** [video/TT-3187-01.mp4](video/TT-3187-01.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
