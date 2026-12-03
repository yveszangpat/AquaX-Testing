# TT-3187-03 — #3187 §4.3 Settings per notification category

| Item | Value |
|---|---|
| Test task | **TT-3187-03** · 12 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.3 Settings per notification category · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 8 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3187-03/` (Android: `test-reports/android/TT-3187-03/`) |
| Traceability | US-NO-002 · AC-11 · FR-12-005 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **settings per notification category** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3187-03/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C6**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **U4**: user who is not a pond assistant or has no matching permission · account `AQX_U4_EMAIL` / `AQX_U4_PASSWORD` · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **E2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-CATEGORY-01 | Happy | P1 | 1. Open the categories section. | Shows all of C1–C6 per the design/data contract. | `screenshots/01-category-01-open-the-categories-section.png` |
| 2 | TC-3187-CATEGORY-02 | Happy | P1 | 1. Turn off the "Cảnh báo môi trường" (environment alerts) category. | Only C1's toggle turns off; other categories keep their states. | `screenshots/02-category-02-turn-off-the-canh-bao.png` |
| 3 | TC-3187-CATEGORY-03 | Happy | P0 | 1. C1 off, global on, DND off; a C1 event occurs. | No push; the C1 notification is still saved and shown in-app. | `screenshots/03-category-03-c1-off-global-on-dnd.png` |
| 4 | TC-3187-CATEGORY-04 | Happy | P0 | 1. C1 off; a C2 event occurs with global on, outside DND. | C2 may still send push; C1 does not affect other categories. | `screenshots/04-category-04-c1-off-a-c2-event.png` |
| 5 | TC-3187-CATEGORY-05 | Happy | P1 | 1. Turn C1 back on and save. | A new C1 event outside DND may send push if the recipient is valid. | `screenshots/05-category-05-turn-c1-back-on-and.png` |
| 6 | TC-3187-CATEGORY-06 | Edge | P1 | 1. Turn off C1–C6 in turn. | Each toggle works independently and does not reset other categories. | `screenshots/06-category-06-turn-off-c1c6-in-turn.png` |
| 7 | TC-3187-CATEGORY-07 | Happy | P1 | 1. Toggle "Cho ăn" (feeding), "Báo cáo" (reports), "Trợ lý AI" (AI assistant). | Each category has the right key and label and its state is saved separately. | `screenshots/07-category-07-toggle-cho-an-feeding-bao.png` |
| 8 | TC-3187-CATEGORY-08 | Negative | P0 | 1. A C1 event for a user without recipient permission. | No notification is created/sent to U4, even though C1 and global are on. | `screenshots/08-category-08-a-c1-event-for-a.png` |
| 9 | TC-3187-CATEGORY-09 | Negative | P1 | 1. Event E2 has no category mapping. | No push is sent automatically; fallback/log per the backend rule, and the notification list does not crash. | `screenshots/09-category-09-event-e2-has-no-category.png` |
| 10 | TC-3187-CATEGORY-10 | Edge | P1 | 1. The backend category code differs from the localised label. | Mapping uses a stable category code; label translation does not break the toggle. | `screenshots/10-category-10-the-backend-category-code-differs.png` |
| 11 | TC-3187-CATEGORY-11 | Happy | P1 | 1. Turn a category off, then reopen the modal. | The saved category state is shown correctly. | `screenshots/11-category-11-turn-a-category-off-then.png` |
| 12 | TC-3187-CATEGORY-12 | Edge | P2 | 1. A category toggle is changed at the same time on two devices. | Conflict/sync is handled per policy; no silent overwrite outside the confirmed mechanism. | `screenshots/12-category-12-a-category-toggle-is-changed.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3187-CATEGORY-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the categories section. | Shows all of C1–C6 per the design/data contract. | V02 `screenshots/01-category-01-open-the-categories-section.png` |

#### 4.2 TC-3187-CATEGORY-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Turn off the "Cảnh báo môi trường" (environment alerts) category. | Only C1's toggle turns off; other categories keep their states. | V02 `screenshots/02-category-02-turn-off-the-canh-bao.png` |

#### 4.3 TC-3187-CATEGORY-03 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | C1 off, global on, DND off; a C1 event occurs. | No push; the C1 notification is still saved and shown in-app. | V02 `screenshots/03-category-03-c1-off-global-on-dnd.png` |

#### 4.4 TC-3187-CATEGORY-04 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | C1 off; a C2 event occurs with global on, outside DND. | C2 may still send push; C1 does not affect other categories. | V02 `screenshots/04-category-04-c1-off-a-c2-event.png` |

#### 4.5 TC-3187-CATEGORY-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Turn C1 back on and save. | A new C1 event outside DND may send push if the recipient is valid. | V02 `screenshots/05-category-05-turn-c1-back-on-and.png` |

#### 4.6 TC-3187-CATEGORY-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Turn off C1–C6 in turn. | Each toggle works independently and does not reset other categories. | V02 `screenshots/06-category-06-turn-off-c1c6-in-turn.png` |

#### 4.7 TC-3187-CATEGORY-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Toggle "Cho ăn" (feeding), "Báo cáo" (reports), "Trợ lý AI" (AI assistant). | Each category has the right key and label and its state is saved separately. | V02 `screenshots/07-category-07-toggle-cho-an-feeding-bao.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/07b-V03-after-reload.png` |

#### 4.8 TC-3187-CATEGORY-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | A C1 event for a user without recipient permission. | No notification is created/sent to U4, even though C1 and global are on. | V02 `screenshots/08-category-08-a-c1-event-for-a.png` |

#### 4.9 TC-3187-CATEGORY-09 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Event E2 has no category mapping. | No push is sent automatically; fallback/log per the backend rule, and the notification list does not crash. | V02 `screenshots/09-category-09-event-e2-has-no-category.png` |

#### 4.10 TC-3187-CATEGORY-10 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The backend category code differs from the localised label. | Mapping uses a stable category code; label translation does not break the toggle. | V02 `screenshots/10-category-10-the-backend-category-code-differs.png` |

#### 4.11 TC-3187-CATEGORY-11 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Turn a category off, then reopen the modal. | The saved category state is shown correctly. | V02 `screenshots/11-category-11-turn-a-category-off-then.png` |

#### 4.12 TC-3187-CATEGORY-12 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | A category toggle is changed at the same time on two devices. | Conflict/sync is handled per policy; no silent overwrite outside the confirmed mechanism. | V02 `screenshots/12-category-12-a-category-toggle-is-changed.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-CATEGORY-01 | Shows all of C1–C6 per the design/data contract. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-CATEGORY-02 | Only C1's toggle turns off; other categories keep their states. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-CATEGORY-03 | No push; the C1 notification is still saved and shown in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-CATEGORY-04 | C2 may still send push; C1 does not affect other categories. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3187-CATEGORY-05 | A new C1 event outside DND may send push if the recipient is valid. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-CATEGORY-06 | Each toggle works independently and does not reset other categories. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-CATEGORY-07 | Each category has the right key and label and its state is saved separately. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-CATEGORY-08 | No notification is created/sent to U4, even though C1 and global are on. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3187-CATEGORY-09 | No push is sent automatically; fallback/log per the backend rule, and the notification list does not crash. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-CATEGORY-10 | Mapping uses a stable category code; label translation does not break the toggle. | P1 – main flow / key acceptance criterion |
| 11 | TC-3187-CATEGORY-11 | The saved category state is shown correctly. | P1 – main flow / key acceptance criterion |
| 12 | TC-3187-CATEGORY-12 | Conflict/sync is handled per policy; no silent overwrite outside the confirmed mechanism. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-03/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3187-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-03/
├── test-report.md
├── video/TT-3187-03.mp4
└── screenshots/
    ├── 01-category-01-open-the-categories-section.png
    ├── 02-category-02-turn-off-the-canh-bao.png
    ├── 03-category-03-c1-off-global-on-dnd.png
    └── ...
```

Every file the task must produce (25 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (25 files in total) |
| `video/TT-3187-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-CATEGORY-01 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-02 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-03 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-04 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-05 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-06 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-07 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-08 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-09 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-10 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-11 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-12 | US-NO-002 | AC-11 | FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3187-03/test-report.md`)

```markdown
# Test Report — TT-3187-03: #3187 §4.3 Settings per notification category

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
| 1 | TC-3187-CATEGORY-01 | Shows all of C1–C6 per the design/data contract. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-category-01-open-the-categories-section.png) | |

## Step results

### 1. TC-3187-CATEGORY-01 · Happy · P1 → …

Traces to: US-NO-002 · AC-11 · FR-12-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U4** (`./tools/agent-login.sh app U4`; skip if already logged in as U4) and go to the screen of #3187 §4.3 Settings per notification category. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the categories section. | Shows all of C1–C6 per the design/data contract. | … | … | [01](screenshots/01-category-01-open-the-categories-section.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-03/`. | Met / Not met: … |

- **Video:** [video/TT-3187-03.mp4](video/TT-3187-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
