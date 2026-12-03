# TT-3187-02 — #3187 §4.2 Global notifications switch

| Item | Value |
|---|---|
| Test task | **TT-3187-02** · 8 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.2 Global notifications switch · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 3 · P1 5 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3187-02/` (Android: `test-reports/android/TT-3187-02/`) |
| Traceability | US-NO-002 · AC-11 · FR-12-005 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **global notifications switch** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3187-02/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **E1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C6**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-GLOBAL-01 | Happy | P1 | 1. Global push is on; tap to turn it off. | The toggle turns off and the modal shows push is disabled for all categories. | `screenshots/01-global-01-global-push-is-on-tap.png` |
| 2 | TC-3187-GLOBAL-02 | Happy | P0 | 1. Global is off; E1 of C1 occurs. | No push is sent, but the notification is still created/saved and shown in-app to the recipient. | `screenshots/02-global-02-global-is-off-e1-of.png` |
| 3 | TC-3187-GLOBAL-03 | Happy | P0 | 1. Global is off; E1 events of C1–C6 occur in turn. | No category sends push; every valid notification is still saved in-app. | `screenshots/03-global-03-global-is-off-e1-events.png` |
| 4 | TC-3187-GLOBAL-04 | Happy | P1 | 1. Global is off but category toggles have different states. | Category toggles keep their own saved states and are not reset to defaults. | `screenshots/04-global-04-global-is-off-but-category.png` |
| 5 | TC-3187-GLOBAL-05 | Happy | P1 | 1. Turn global back on after it was off. | The previously saved category states apply again. | `screenshots/05-global-05-turn-global-back-on-after.png` |
| 6 | TC-3187-GLOBAL-06 | Negative | P0 | 1. Global off, then reload/reopen the modal. | Global is still off; category states are not lost. | `screenshots/06-global-06-global-off-then-reload-reopen.png` |
| 7 | TC-3187-GLOBAL-07 | Happy | P1 | 1. Global off, open the notification list. | Notification history, unread count, view detail, read all and delete keep working. | `screenshots/07-global-07-global-off-open-the-notification.png` |
| 8 | TC-3187-GLOBAL-08 | Edge | P1 | 1. Change the global toggle and a category toggle in the same submit. | One consistent request saves the whole state, with no partial state saved. | `screenshots/08-global-08-change-the-global-toggle-and.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3187-GLOBAL-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Global push is on; tap to turn it off. | The toggle turns off and the modal shows push is disabled for all categories. | V02 `screenshots/01-global-01-global-push-is-on-tap.png` |

#### 4.2 TC-3187-GLOBAL-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Global is off; E1 of C1 occurs. | No push is sent, but the notification is still created/saved and shown in-app to the recipient. | V02 `screenshots/02-global-02-global-is-off-e1-of.png` |

#### 4.3 TC-3187-GLOBAL-03 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Global is off; E1 events of C1–C6 occur in turn. | No category sends push; every valid notification is still saved in-app. | V02 `screenshots/03-global-03-global-is-off-e1-events.png` |

#### 4.4 TC-3187-GLOBAL-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Global is off but category toggles have different states. | Category toggles keep their own saved states and are not reset to defaults. | V02 `screenshots/04-global-04-global-is-off-but-category.png` |

#### 4.5 TC-3187-GLOBAL-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Turn global back on after it was off. | The previously saved category states apply again. | V02 `screenshots/05-global-05-turn-global-back-on-after.png` |

#### 4.6 TC-3187-GLOBAL-06 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Global off, then reload/reopen the modal. | Global is still off; category states are not lost. | V02 `screenshots/06-global-06-global-off-then-reload-reopen.png` |

#### 4.7 TC-3187-GLOBAL-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Global off, open the notification list. | Notification history, unread count, view detail, read all and delete keep working. | V02 `screenshots/07-global-07-global-off-open-the-notification.png` |

#### 4.8 TC-3187-GLOBAL-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Change the global toggle and a category toggle in the same submit. | One consistent request saves the whole state, with no partial state saved. | V02 `screenshots/08-global-08-change-the-global-toggle-and.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/08b-V03-after-reload.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-GLOBAL-01 | The toggle turns off and the modal shows push is disabled for all categories. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-GLOBAL-02 | No push is sent, but the notification is still created/saved and shown in-app to the recipient. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3187-GLOBAL-03 | No category sends push; every valid notification is still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-GLOBAL-04 | Category toggles keep their own saved states and are not reset to defaults. | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-GLOBAL-05 | The previously saved category states apply again. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-GLOBAL-06 | Global is still off; category states are not lost. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3187-GLOBAL-07 | Notification history, unread count, view detail, read all and delete keep working. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-GLOBAL-08 | One consistent request saves the whole state, with no partial state saved. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-02/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3187-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-02/
├── test-report.md
├── video/TT-3187-02.mp4
└── screenshots/
    ├── 01-global-01-global-push-is-on-tap.png
    ├── 02-global-02-global-is-off-e1-of.png
    ├── 03-global-03-global-is-off-e1-events.png
    └── ...
```

Every file the task must produce (17 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (17 files in total) |
| `video/TT-3187-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-GLOBAL-01 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-02 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-03 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-04 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-05 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-06 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-07 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-08 | US-NO-002 | AC-11 | FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3187-02/test-report.md`)

```markdown
# Test Report — TT-3187-02: #3187 §4.2 Global notifications switch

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
| 1 | TC-3187-GLOBAL-01 | The toggle turns off and the modal shows push is disabled for all categories. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-global-01-global-push-is-on-tap.png) | |

## Step results

### 1. TC-3187-GLOBAL-01 · Happy · P1 → …

Traces to: US-NO-002 · AC-11 · FR-12-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.2 Global notifications switch. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Global push is on; tap to turn it off. | The toggle turns off and the modal shows push is disabled for all categories. | … | … | [01](screenshots/01-global-01-global-push-is-on-tap.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-02/`. | Met / Not met: … |

- **Video:** [video/TT-3187-02.mp4](video/TT-3187-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
