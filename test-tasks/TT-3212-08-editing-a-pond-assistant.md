# TT-3212-08 — #3212 §4.8 Editing a pond assistant

| Item | Value |
|---|---|
| Test task | **TT-3212-08** · 10 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.8 Editing a pond assistant · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 8 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3212-08/` (Android: `test-reports/android/TT-3212-08/`) |
| Traceability | US-AU-004 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **editing a pond assistant** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-08/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-EDIT-01 | Happy | P1 | 1. Open the Edit form of S1. | Personal info, email, notes, assignments and resend-capable channels are preloaded correctly. | `screenshots/01-edit-01-open-the-edit-form-of.png` |
| 2 | TC-3212-EDIT-02 | Happy | P1 | 1. Change the full name and save. | Profile/card update correctly; the password is not reset and no credentials are sent. | `screenshots/02-edit-02-change-the-full-name-and.png` |
| 3 | TC-3212-EDIT-03 | Happy | P1 | 1. Change to a valid phone number and save. | The phone updates per policy; nothing is reset/sent automatically without tapping resend. | `screenshots/03-edit-03-change-to-a-valid-phone.png` |
| 4 | TC-3212-EDIT-04 | Happy | P1 | 1. Change to a valid email without choosing Email resend, and save. | The email updates; credentials are not sent by email automatically and the password is not reset. | `screenshots/04-edit-04-change-to-a-valid-email.png` |
| 5 | TC-3212-EDIT-05 | Happy | P1 | 1. Change the note and save. | The note updates; role, password and assignments are not affected. | `screenshots/05-edit-05-change-the-note-and-save.png` |
| 6 | TC-3212-EDIT-06 | Happy | P1 | 1. Change the assignment from P1 to P2 and save. | The new assignment applies; P1 access is removed and P2 access granted per policy. | `screenshots/06-edit-06-change-the-assignment-from-p1.png` |
| 7 | TC-3212-EDIT-07 | Happy | P1 | 1. Deselect all ponds on the Edit form and save. | The update succeeds if policy allows; the member loses pond access but activity history is kept. | `screenshots/07-edit-07-deselect-all-ponds-on-the.png` |
| 8 | TC-3212-EDIT-08 | Negative | P1 | 1. Enter an invalid name/phone/email and save. | No update; errors show at the fields and the old data is kept. | `screenshots/08-edit-08-enter-an-invalid-name-phone.png` |
| 9 | TC-3212-EDIT-09 | Negative | P0 | 1. The update API returns an error/timeout. | Card/form do not show fake updated data; an error is shown and the current backend data is kept. | `attachments/09-edit-09-the-update-api-returns-an.json` |
| 10 | TC-3212-EDIT-10 | Edge | P0 | 1. Edit profile/assignments successfully while watching the password hash, reset events and delivery log. | No unintended reset/send; only the fields the user edited change. | `screenshots/10-edit-10-edit-profile-assignments-successfully-while.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-EDIT-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the Edit form of S1. | Personal info, email, notes, assignments and resend-capable channels are preloaded correctly. | V02 `screenshots/01-edit-01-open-the-edit-form-of.png` |

#### 4.2 TC-3212-EDIT-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Change the full name and save. | Profile/card update correctly; the password is not reset and no credentials are sent. | V02 `screenshots/02-edit-02-change-the-full-name-and.png` |

#### 4.3 TC-3212-EDIT-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Change to a valid phone number and save. | The phone updates per policy; nothing is reset/sent automatically without tapping resend. | V02 `screenshots/03-edit-03-change-to-a-valid-phone.png` |

#### 4.4 TC-3212-EDIT-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Change to a valid email without choosing Email resend, and save. | The email updates; credentials are not sent by email automatically and the password is not reset. | V02 `screenshots/04-edit-04-change-to-a-valid-email.png` |

#### 4.5 TC-3212-EDIT-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Change the note and save. | The note updates; role, password and assignments are not affected. | V02 `screenshots/05-edit-05-change-the-note-and-save.png` |

#### 4.6 TC-3212-EDIT-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Change the assignment from P1 to P2 and save. | The new assignment applies; P1 access is removed and P2 access granted per policy. | V02 `screenshots/06-edit-06-change-the-assignment-from-p1.png` |

#### 4.7 TC-3212-EDIT-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Deselect all ponds on the Edit form and save. | The update succeeds if policy allows; the member loses pond access but activity history is kept. | V02 `screenshots/07-edit-07-deselect-all-ponds-on-the.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/07b-V03-after-reload.png` |

#### 4.8 TC-3212-EDIT-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Enter an invalid name/phone/email and save. | No update; errors show at the fields and the old data is kept. | V02 `screenshots/08-edit-08-enter-an-invalid-name-phone.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/08b-V03-after-reload.png` |

#### 4.9 TC-3212-EDIT-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The update API returns an error/timeout. | Card/form do not show fake updated data; an error is shown and the current backend data is kept. | V02 `attachments/09-edit-09-the-update-api-returns-an.json` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/09b-V03-after-reload.png` |

#### 4.10 TC-3212-EDIT-10 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Edit profile/assignments successfully while watching the password hash, reset events and delivery log. | No unintended reset/send; only the fields the user edited change. | V02 `screenshots/10-edit-10-edit-profile-assignments-successfully-while.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-08/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-EDIT-01 | Personal info, email, notes, assignments and resend-capable channels are preloaded correctly. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-EDIT-02 | Profile/card update correctly; the password is not reset and no credentials are sent. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-EDIT-03 | The phone updates per policy; nothing is reset/sent automatically without tapping resend. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-EDIT-04 | The email updates; credentials are not sent by email automatically and the password is not reset. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-EDIT-05 | The note updates; role, password and assignments are not affected. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-EDIT-06 | The new assignment applies; P1 access is removed and P2 access granted per policy. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-EDIT-07 | The update succeeds if policy allows; the member loses pond access but activity history is kept. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-EDIT-08 | No update; errors show at the fields and the old data is kept. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-EDIT-09 | Card/form do not show fake updated data; an error is shown and the current backend data is kept. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3212-EDIT-10 | No unintended reset/send; only the fields the user edited change. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-08/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-08.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-08/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-08/
├── test-report.md
├── video/TT-3212-08.mp4
├── attachments/
│   ├── 09-edit-09-the-update-api-returns-an.json
└── screenshots/
    ├── 01-edit-01-open-the-edit-form-of.png
    ├── 02-edit-02-change-the-full-name-and.png
    ├── 03-edit-03-change-to-a-valid-phone.png
    └── ...
```

Every file the task must produce (22 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (22 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-08.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-08/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-08/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-EDIT-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-08/test-report.md`)

```markdown
# Test Report — TT-3212-08: #3212 §4.8 Editing a pond assistant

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
| 1 | TC-3212-EDIT-01 | Personal info, email, notes, assignments and resend-capable channels are preloaded correctly. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-edit-01-open-the-edit-form-of.png) | |

## Step results

### 1. TC-3212-EDIT-01 · Happy · P1 → …

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.8 Editing a pond assistant. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the Edit form of S1. | Personal info, email, notes, assignments and resend-capable channels are preloaded correctly. | … | … | [01](screenshots/01-edit-01-open-the-edit-form-of.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-08/`. | Met / Not met: … |

- **Video:** [video/TT-3212-08.mp4](video/TT-3212-08.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
