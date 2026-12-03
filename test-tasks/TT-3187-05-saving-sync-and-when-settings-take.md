# TT-3187-05 — #3187 §4.5 Saving, sync and when settings take effect

| Item | Value |
|---|---|
| Test task | **TT-3187-05** · 10 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.5 Saving, sync and when settings take effect · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 7 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3187-05/` (Android: `test-reports/android/TT-3187-05/`) |
| Traceability | US-NO-002, US-NO-003 · AC-11 · FR-12-005 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **saving, sync and when settings take effect** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3187-05/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **U1**: active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **U2**: active pond assistant assigned only some ponds of F1 · account `AQX_U2_EMAIL` / `AQX_U2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **U3**: active pond assistant with no farm / pond assignment · account `AQX_U3_EMAIL` / `AQX_U3_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-SAVE-01 | Happy | P1 | 1. Change global, category, DND and time, then tap "Lưu" (save). | One submit saves the whole configuration together. | `screenshots/01-save-01-change-global-category-dnd-and.png` |
| 2 | TC-3187-SAVE-02 | Happy | P1 | 1. Save succeeds. | Shows success, closes/keeps the modal per design, and applies the new config to later events. | `screenshots/02-save-02-save-succeeds.png` |
| 3 | TC-3187-SAVE-03 | Happy | P1 | 1. Close/reopen the modal after success. | Shows the configuration just saved. | `screenshots/03-save-03-close-reopen-the-modal-after.png` |
| 4 | TC-3187-SAVE-04 | Negative | P1 | 1. The save API returns a validation error. | An error is shown, no fake success, and the user's input is kept. | `attachments/04-save-04-the-save-api-returns-a.json` |
| 5 | TC-3187-SAVE-05 | Negative | P1 | 1. The save API times out/returns 5xx. | The modal keeps the values, allows retry and does not apply a partial config. | `attachments/05-save-05-the-save-api-times-out.json` |
| 6 | TC-3187-SAVE-06 | Edge | P1 | 1. Double-tap Save or submit several times. | Only one valid update; the button shows loading/disabled, with no competing states. | `screenshots/06-save-06-double-tap-save-or-submit.png` |
| 7 | TC-3187-SAVE-07 | Happy | P0 | 1. U1 saves their config; open as U2/another user. | Settings are per user; U1's config does not change U2/U3. | `screenshots/07-save-07-u1-saves-their-config-open.png` |
| 8 | TC-3187-SAVE-08 | Edge | P2 | 1. Open the account on another device after saving. | Config syncs per user if multi-device is supported. | `screenshots/08-save-08-open-the-account-on-another.png` |
| 9 | TC-3187-SAVE-09 | Edge | P0 | 1. Turn global back on after a blocked period. | Old pushes are not sent in bulk afterwards, unless there is a digest/missed requirement. | `screenshots/09-save-09-turn-global-back-on-after.png` |
| 10 | TC-3187-SAVE-10 | Edge | P1 | 1. Events occur just before/after the save. | Only events after the successful save use the new config; earlier events use the old config. | `screenshots/10-save-10-events-occur-just-before-after.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3187-SAVE-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Change global, category, DND and time, then tap "Lưu" (save). | One submit saves the whole configuration together. | V02 `screenshots/01-save-01-change-global-category-dnd-and.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/01b-V03-after-reload.png` |

#### 4.2 TC-3187-SAVE-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Save succeeds. | Shows success, closes/keeps the modal per design, and applies the new config to later events. | V02 `screenshots/02-save-02-save-succeeds.png` |

#### 4.3 TC-3187-SAVE-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Close/reopen the modal after success. | Shows the configuration just saved. | V02 `screenshots/03-save-03-close-reopen-the-modal-after.png` |

#### 4.4 TC-3187-SAVE-04 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The save API returns a validation error. | An error is shown, no fake success, and the user's input is kept. | V02 `attachments/04-save-04-the-save-api-returns-a.json` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/04b-V03-after-reload.png` |

#### 4.5 TC-3187-SAVE-05 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | The save API times out/returns 5xx. | The modal keeps the values, allows retry and does not apply a partial config. | V02 `attachments/05-save-05-the-save-api-times-out.json` |

#### 4.6 TC-3187-SAVE-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Double-tap Save or submit several times. | Only one valid update; the button shows loading/disabled, with no competing states. | V02 `screenshots/06-save-06-double-tap-save-or-submit.png` |

#### 4.7 TC-3187-SAVE-07 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | U1 saves their config; open as U2/another user. | Settings are per user; U1's config does not change U2/U3. | V02 `screenshots/07-save-07-u1-saves-their-config-open.png` |

#### 4.8 TC-3187-SAVE-08 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Open the account on another device after saving. | Config syncs per user if multi-device is supported. | V02 `screenshots/08-save-08-open-the-account-on-another.png` |

#### 4.9 TC-3187-SAVE-09 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Turn global back on after a blocked period. | Old pushes are not sent in bulk afterwards, unless there is a digest/missed requirement. | V02 `screenshots/09-save-09-turn-global-back-on-after.png` |

#### 4.10 TC-3187-SAVE-10 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Events occur just before/after the save. | Only events after the successful save use the new config; earlier events use the old config. | V02 `screenshots/10-save-10-events-occur-just-before-after.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-SAVE-01 | One submit saves the whole configuration together. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-SAVE-02 | Shows success, closes/keeps the modal per design, and applies the new config to later events. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-SAVE-03 | Shows the configuration just saved. | P1 – main flow / key acceptance criterion |
| 4 | TC-3187-SAVE-04 | An error is shown, no fake success, and the user's input is kept. | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-SAVE-05 | The modal keeps the values, allows retry and does not apply a partial config. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-SAVE-06 | Only one valid update; the button shows loading/disabled, with no competing states. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-SAVE-07 | Settings are per user; U1's config does not change U2/U3. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3187-SAVE-08 | Config syncs per user if multi-device is supported. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3187-SAVE-09 | Old pushes are not sent in bulk afterwards, unless there is a digest/missed requirement. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3187-SAVE-10 | Only events after the successful save use the new config; earlier events use the old config. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3187-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-05/
├── test-report.md
├── video/TT-3187-05.mp4
├── attachments/
│   ├── 04-save-04-the-save-api-returns-a.json
│   ├── 05-save-05-the-save-api-times-out.json
└── screenshots/
    ├── 01-save-01-change-global-category-dnd-and.png
    ├── 02-save-02-save-succeeds.png
    ├── 03-save-03-close-reopen-the-modal-after.png
    └── ...
```

Every file the task must produce (20 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (20 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-SAVE-01 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-02 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-03 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-04 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-05 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-06 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-07 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-08 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-09 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-10 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **US-NO-003** — As a user, I want to view, filter, mark read and delete notifications, so that notification center stays manageable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3187-05/test-report.md`)

```markdown
# Test Report — TT-3187-05: #3187 §4.5 Saving, sync and when settings take effect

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
| 1 | TC-3187-SAVE-01 | One submit saves the whole configuration together. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-save-01-change-global-category-dnd-and.png) | |

## Step results

### 1. TC-3187-SAVE-01 · Happy · P1 → …

Traces to: US-NO-002, US-NO-003 · AC-11 · FR-12-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3187 §4.5 Saving, sync and when settings take effect. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Change global, category, DND and time, then tap "Lưu" (save). | One submit saves the whole configuration together. | … | … | [01](screenshots/01-save-01-change-global-category-dnd-and.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | … | … | [V03](screenshots/01b-V03-after-reload.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-05/`. | Met / Not met: … |

- **Video:** [video/TT-3187-05.mp4](video/TT-3187-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
