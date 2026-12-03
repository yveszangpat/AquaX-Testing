# TT-3187-04 — #3187 §4.4 Do-not-disturb time window

| Item | Value |
|---|---|
| Test task | **TT-3187-04** · 16 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.4 Do-not-disturb time window · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 12 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3187-04/` (Android: `test-reports/android/TT-3187-04/`) |
| Traceability | US-NO-002 · AC-11 · FR-12-002, FR-12-005 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **do-not-disturb time window** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3187-04/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **T2**: another pond technician · account `AQX_T2_EMAIL` / `AQX_T2_PASSWORD`, role TECHNICIAN · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **E1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-DND-01 | Happy | P1 | 1. Turn on the do-not-disturb switch. | Shows/enables the "Từ giờ" (from) and "Đến giờ" (to) fields with a description of the window. | `screenshots/01-dnd-01-turn-on-the-do-not.png` |
| 2 | TC-3187-DND-02 | Happy | P1 | 1. Enter T2 09:00–17:00 and save. | DND saves and the modal describes the window correctly. | `screenshots/02-dnd-02-enter-t2-09-0017-00.png` |
| 3 | TC-3187-DND-03 | Happy | P0 | 1. DND on with T2; E1 occurs at 12:00. | No push is sent, but the notification is still saved/shown in-app. | `screenshots/03-dnd-03-dnd-on-with-t2-e1.png` |
| 4 | TC-3187-DND-04 | Happy | P0 | 1. DND on with T2; E1 occurs at 18:00. | DND does not block; global/category/recipient are still evaluated for push. | `screenshots/04-dnd-04-dnd-on-with-t2-e1.png` |
| 5 | TC-3187-DND-05 | Happy | P1 | 1. Turn DND off after saving T2. | The window may be kept but does not block push while DND is off. | `screenshots/05-dnd-05-turn-dnd-off-after-saving.png` |
| 6 | TC-3187-DND-06 | Edge | P1 | 1. Turn on DND with T1 22:00–06:00. | The system supports an overnight window and describes it correctly. | `screenshots/06-dnd-06-turn-on-dnd-with-t1.png` |
| 7 | TC-3187-DND-07 | Happy | P0 | 1. DND T1; an event at 23:00 the same day. | Push is blocked; the notification is still saved in-app. | `screenshots/07-dnd-07-dnd-t1-an-event-at.png` |
| 8 | TC-3187-DND-08 | Happy | P0 | 1. DND T1; an event at 02:00 the next day. | Push is blocked. | `screenshots/08-dnd-08-dnd-t1-an-event-at.png` |
| 9 | TC-3187-DND-09 | Happy | P1 | 1. DND T1; an event at the 06:00 boundary. | The boundary is included/excluded per the confirmed rule, consistently in backend and mobile. | `screenshots/09-dnd-09-dnd-t1-an-event-at.png` |
| 10 | TC-3187-DND-10 | Happy | P1 | 1. DND T1; an event at the 22:00 boundary. | The boundary is handled consistently and the delivery status is shown correctly. | `screenshots/10-dnd-10-dnd-t1-an-event-at.png` |
| 11 | TC-3187-DND-11 | Negative | P1 | 1. Turn on DND without a "Từ giờ" value. | Saving is blocked; validation shows and the new config is not applied. | `screenshots/11-dnd-11-turn-on-dnd-without-a.png` |
| 12 | TC-3187-DND-12 | Negative | P1 | 1. Turn on DND without a "Đến giờ" value. | Saving is blocked; validation shows. | `screenshots/12-dnd-12-turn-on-dnd-without-a.png` |
| 13 | TC-3187-DND-13 | Negative | P1 | 1. Enter a time in the wrong format, outside 00:00–23:59, or letters. | Saving is blocked; the field shows an error. | `screenshots/13-dnd-13-enter-a-time-in-the.png` |
| 14 | TC-3187-DND-14 | Negative | P1 | 1. Enter From = To. | Saving is blocked per the proposed rule; an error avoids confusion with blocking the whole day. | `screenshots/14-dnd-14-enter-from-to.png` |
| 15 | TC-3187-DND-15 | Edge | P1 | 1. Turn DND off but keep T1 in the fields, then trigger an event within T1. | Push is not blocked just because the old time is still displayed. | `screenshots/15-dnd-15-turn-dnd-off-but-keep.png` |
| 16 | TC-3187-DND-16 | Edge | P1 | 1. Change the time window without tapping Save, then trigger an event. | The old config stays in effect; unsaved changes do not block push. | `screenshots/16-dnd-16-change-the-time-window-without.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3187-DND-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Turn on the do-not-disturb switch. | Shows/enables the "Từ giờ" (from) and "Đến giờ" (to) fields with a description of the window. | V02 `screenshots/01-dnd-01-turn-on-the-do-not.png` |

#### 4.2 TC-3187-DND-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Enter T2 09:00–17:00 and save. | DND saves and the modal describes the window correctly. | V02 `screenshots/02-dnd-02-enter-t2-09-0017-00.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/02b-V03-after-reload.png` |

#### 4.3 TC-3187-DND-03 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | DND on with T2; E1 occurs at 12:00. | No push is sent, but the notification is still saved/shown in-app. | V02 `screenshots/03-dnd-03-dnd-on-with-t2-e1.png` |

#### 4.4 TC-3187-DND-04 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | DND on with T2; E1 occurs at 18:00. | DND does not block; global/category/recipient are still evaluated for push. | V02 `screenshots/04-dnd-04-dnd-on-with-t2-e1.png` |

#### 4.5 TC-3187-DND-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Turn DND off after saving T2. | The window may be kept but does not block push while DND is off. | V02 `screenshots/05-dnd-05-turn-dnd-off-after-saving.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/05b-V03-after-reload.png` |

#### 4.6 TC-3187-DND-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Turn on DND with T1 22:00–06:00. | The system supports an overnight window and describes it correctly. | V02 `screenshots/06-dnd-06-turn-on-dnd-with-t1.png` |

#### 4.7 TC-3187-DND-07 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | DND T1; an event at 23:00 the same day. | Push is blocked; the notification is still saved in-app. | V02 `screenshots/07-dnd-07-dnd-t1-an-event-at.png` |

#### 4.8 TC-3187-DND-08 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | DND T1; an event at 02:00 the next day. | Push is blocked. | V02 `screenshots/08-dnd-08-dnd-t1-an-event-at.png` |

#### 4.9 TC-3187-DND-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | DND T1; an event at the 06:00 boundary. | The boundary is included/excluded per the confirmed rule, consistently in backend and mobile. | V02 `screenshots/09-dnd-09-dnd-t1-an-event-at.png` |

#### 4.10 TC-3187-DND-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | DND T1; an event at the 22:00 boundary. | The boundary is handled consistently and the delivery status is shown correctly. | V02 `screenshots/10-dnd-10-dnd-t1-an-event-at.png` |

#### 4.11 TC-3187-DND-11 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Turn on DND without a "Từ giờ" value. | Saving is blocked; validation shows and the new config is not applied. | V02 `screenshots/11-dnd-11-turn-on-dnd-without-a.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/11b-V03-after-reload.png` |

#### 4.12 TC-3187-DND-12 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Turn on DND without a "Đến giờ" value. | Saving is blocked; validation shows. | V02 `screenshots/12-dnd-12-turn-on-dnd-without-a.png` |

#### 4.13 TC-3187-DND-13 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Enter a time in the wrong format, outside 00:00–23:59, or letters. | Saving is blocked; the field shows an error. | V02 `screenshots/13-dnd-13-enter-a-time-in-the.png` |

#### 4.14 TC-3187-DND-14 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Enter From = To. | Saving is blocked per the proposed rule; an error avoids confusion with blocking the whole day. | V02 `screenshots/14-dnd-14-enter-from-to.png` |

#### 4.15 TC-3187-DND-15 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Turn DND off but keep T1 in the fields, then trigger an event within T1. | Push is not blocked just because the old time is still displayed. | V02 `screenshots/15-dnd-15-turn-dnd-off-but-keep.png` |

#### 4.16 TC-3187-DND-16 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | Change the time window without tapping Save, then trigger an event. | The old config stays in effect; unsaved changes do not block push. | V02 `screenshots/16-dnd-16-change-the-time-window-without.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-DND-01 | Shows/enables the "Từ giờ" (from) and "Đến giờ" (to) fields with a description of the window. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-DND-02 | DND saves and the modal describes the window correctly. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-DND-03 | No push is sent, but the notification is still saved/shown in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-DND-04 | DND does not block; global/category/recipient are still evaluated for push. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3187-DND-05 | The window may be kept but does not block push while DND is off. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-DND-06 | The system supports an overnight window and describes it correctly. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-DND-07 | Push is blocked; the notification is still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3187-DND-08 | Push is blocked. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3187-DND-09 | The boundary is included/excluded per the confirmed rule, consistently in backend and mobile. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-DND-10 | The boundary is handled consistently and the delivery status is shown correctly. | P1 – main flow / key acceptance criterion |
| 11 | TC-3187-DND-11 | Saving is blocked; validation shows and the new config is not applied. | P1 – main flow / key acceptance criterion |
| 12 | TC-3187-DND-12 | Saving is blocked; validation shows. | P1 – main flow / key acceptance criterion |
| 13 | TC-3187-DND-13 | Saving is blocked; the field shows an error. | P1 – main flow / key acceptance criterion |
| 14 | TC-3187-DND-14 | Saving is blocked per the proposed rule; an error avoids confusion with blocking the whole day. | P1 – main flow / key acceptance criterion |
| 15 | TC-3187-DND-15 | Push is not blocked just because the old time is still displayed. | P1 – main flow / key acceptance criterion |
| 16 | TC-3187-DND-16 | The old config stays in effect; unsaved changes do not block push. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-04/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3187-04/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-04/
├── test-report.md
├── video/TT-3187-04.mp4
└── screenshots/
    ├── 01-dnd-01-turn-on-the-do-not.png
    ├── 02-dnd-02-enter-t2-09-0017-00.png
    ├── 03-dnd-03-dnd-on-with-t2-e1.png
    └── ...
```

Every file the task must produce (35 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 16 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (35 files in total) |
| `video/TT-3187-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-04/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-DND-01 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-02 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-03 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-04 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-05 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-06 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-07 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-08 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-09 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-10 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-11 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-12 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-13 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-14 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-15 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-16 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3187-04/test-report.md`)

```markdown
# Test Report — TT-3187-04: #3187 §4.4 Do-not-disturb time window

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
| 1 | TC-3187-DND-01 | Shows/enables the "Từ giờ" (from) and "Đến giờ" (to) fields with a description of the window. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-dnd-01-turn-on-the-do-not.png) | |

## Step results

### 1. TC-3187-DND-01 · Happy · P1 → …

Traces to: US-NO-002 · AC-11 · FR-12-002, FR-12-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2`; skip if already logged in as T2) and go to the screen of #3187 §4.4 Do-not-disturb time window. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Turn on the do-not-disturb switch. | Shows/enables the "Từ giờ" (from) and "Đến giờ" (to) fields with a description of the window. | … | … | [01](screenshots/01-dnd-01-turn-on-the-do-not.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-04/`. | Met / Not met: … |

- **Video:** [video/TT-3187-04.mp4](video/TT-3187-04.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
