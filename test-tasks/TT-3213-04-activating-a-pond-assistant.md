# TT-3213-04 — #3213 §4.4 Activating a pond assistant

| Item | Value |
|---|---|
| Test task | **TT-3213-04** · 10 cases |
| Source | Ticket #3213 – Assign ponds, suspend, activate, delete pond assistant · §4.4 Activating a pond assistant · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 3 · P1 7 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3213-04/` (Android: `test-reports/android/TT-3213-04/`) |
| Traceability | US-AU-005 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **activating a pond assistant** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3213-04/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **S3**: another pond assistant · account `AQX_S3_EMAIL` / `AQX_S3_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- **S4**: another pond assistant · account `AQX_S4_EMAIL` / `AQX_S4_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-REACT-01 | Happy | P1 | 1. O1 opens Deactivated card S3 and taps the "Kích hoạt" switch/action. | Opens the "Kích hoạt Hỗ trợ viên" (activate assistant) pop-up. | `screenshots/01-react-01-o1-opens-deactivated-card-s3.png` |
| 2 | TC-3213-REACT-02 | Happy | P1 | 1. Check the content of the activate pop-up. | Shows the correct name, phone and a notice that access to assigned ponds will be restored. | `screenshots/02-react-02-check-the-content-of-the.png` |
| 3 | TC-3213-REACT-03 | Happy | P1 | 1. Tap "Hủy" in the pop-up. | The pop-up closes. S3 stays Deactivated, switch off, delete icon unchanged. | `screenshots/03-react-03-tap-huy-in-the-pop.png` |
| 4 | TC-3213-REACT-04 | Happy | P0 | 1. Tap "Kích hoạt" for S3 with assignment A1 and the API succeeds. | S3 moves Deactivated → Active. The switch is on and access to P1/P2 is restored. | `attachments/04-react-04-tap-kich-hoat-for-s3.json` |
| 5 | TC-3213-REACT-05 | Happy | P1 | 1. Check assignments after activation. | Assignments are not recreated, reset or duplicated; access is restored for the currently assigned ponds. | `screenshots/05-react-05-check-assignments-after-activation.png` |
| 6 | TC-3213-REACT-06 | Happy | P1 | 1. Activate S4, which has no assignments. | The member becomes Active but has no pond access. The card clearly shows no assignments. | `screenshots/06-react-06-activate-s4-which-has-no.png` |
| 7 | TC-3213-REACT-07 | Negative | P0 | 1. From Active card S1, try the activate action. | The action is absent/disabled. The backend rejects the invalid transition. | `screenshots/07-react-07-from-active-card-s1-try.png` |
| 8 | TC-3213-REACT-08 | Negative | P1 | 1. The activate API returns an error/timeout. | The card stays Deactivated, switch off, assignments unchanged, with an error/retry. | `attachments/08-react-08-the-activate-api-returns-an.json` |
| 9 | TC-3213-REACT-09 | Edge | P0 | 1. While the pop-up is open, C1 activates S3.<br>2. O1 taps "Kích hoạt". | The app checks the latest state, sends no duplicate transition and shows no fake success. | `screenshots/09-react-09-while-the-pop-up-is.png`<br>`screenshots/10-react-09-o1-taps-kich-hoat.png` |
| 10 | TC-3213-REACT-10 | Edge/Audit | P1 | 1. Double-tap "Kích hoạt" or retry after a timeout.<br>2. Check the audit.<br>3. Open the audit/activity log and find the record of the action just performed. | Only one transition is processed. The audit records actor, time, before/after status; the password is not reset. | `screenshots/11-react-10-double-tap-kich-hoat-or.png`<br>`screenshots/12-react-10-check-the-audit.png`<br>`screenshots/13-react-10-audit-log.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3213-REACT-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | O1 opens Deactivated card S3 and taps the "Kích hoạt" switch/action. | Opens the "Kích hoạt Hỗ trợ viên" (activate assistant) pop-up. | V02 `screenshots/01-react-01-o1-opens-deactivated-card-s3.png` |

#### 4.2 TC-3213-REACT-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the content of the activate pop-up. | Shows the correct name, phone and a notice that access to assigned ponds will be restored. | V02 `screenshots/02-react-02-check-the-content-of-the.png` |

#### 4.3 TC-3213-REACT-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Tap "Hủy" in the pop-up. | The pop-up closes. S3 stays Deactivated, switch off, delete icon unchanged. | V02 `screenshots/03-react-03-tap-huy-in-the-pop.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/03b-V03-after-reload.png` |

#### 4.4 TC-3213-REACT-04 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S3** (`./tools/agent-login.sh app S3`; skip if already logged in as S3) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Tap "Kích hoạt" for S3 with assignment A1 and the API succeeds. | S3 moves Deactivated → Active. The switch is on and access to P1/P2 is restored. | V02 `attachments/04-react-04-tap-kich-hoat-for-s3.json` |

#### 4.5 TC-3213-REACT-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Check assignments after activation. | Assignments are not recreated, reset or duplicated; access is restored for the currently assigned ponds. | V02 `screenshots/05-react-05-check-assignments-after-activation.png` |

#### 4.6 TC-3213-REACT-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S4** (`./tools/agent-login.sh app S4`; skip if already logged in as S4) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Activate S4, which has no assignments. | The member becomes Active but has no pond access. The card clearly shows no assignments. | V02 `screenshots/06-react-06-activate-s4-which-has-no.png` |

#### 4.7 TC-3213-REACT-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | From Active card S1, try the activate action. | The action is absent/disabled. The backend rejects the invalid transition. | V02 `screenshots/07-react-07-from-active-card-s1-try.png` |

#### 4.8 TC-3213-REACT-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The activate API returns an error/timeout. | The card stays Deactivated, switch off, assignments unchanged, with an error/retry. | V02 `attachments/08-react-08-the-activate-api-returns-an.json` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/08b-V03-after-reload.png` |

#### 4.9 TC-3213-REACT-09 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S3** (`./tools/agent-login.sh app S3`; skip if already logged in as S3) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | While the pop-up is open, C1 activates S3. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/09-react-09-while-the-pop-up-is.png` |
| 3 | O1 taps "Kích hoạt". | The app checks the latest state, sends no duplicate transition and shows no fake success. | V03 `screenshots/10-react-09-o1-taps-kich-hoat.png` |

#### 4.10 TC-3213-REACT-10 — Edge/Audit · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Double-tap "Kích hoạt" or retry after a timeout. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/11-react-10-double-tap-kich-hoat-or.png` |
| 3 | Check the audit. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/12-react-10-check-the-audit.png` |
| 4 | Open the audit/activity log and find the record of the action just performed. | Only one transition is processed. The audit records actor, time, before/after status; the password is not reset. | V04 `screenshots/13-react-10-audit-log.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3213-REACT-01 | Opens the "Kích hoạt Hỗ trợ viên" (activate assistant) pop-up. | P1 – main flow / key acceptance criterion |
| 2 | TC-3213-REACT-02 | Shows the correct name, phone and a notice that access to assigned ponds will be restored. | P1 – main flow / key acceptance criterion |
| 3 | TC-3213-REACT-03 | The pop-up closes. S3 stays Deactivated, switch off, delete icon unchanged. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-REACT-04 | S3 moves Deactivated → Active. The switch is on and access to P1/P2 is restored. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3213-REACT-05 | Assignments are not recreated, reset or duplicated; access is restored for the currently assigned ponds. | P1 – main flow / key acceptance criterion |
| 6 | TC-3213-REACT-06 | The member becomes Active but has no pond access. The card clearly shows no assignments. | P1 – main flow / key acceptance criterion |
| 7 | TC-3213-REACT-07 | The action is absent/disabled. The backend rejects the invalid transition. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3213-REACT-08 | The card stays Deactivated, switch off, assignments unchanged, with an error/retry. | P1 – main flow / key acceptance criterion |
| 9 | TC-3213-REACT-09 | The app checks the latest state, sends no duplicate transition and shows no fake success. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3213-REACT-10 | Only one transition is processed. The audit records actor, time, before/after status; the password is not reset. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3213-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3213-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3213-04/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3213-04/
├── test-report.md
├── video/TT-3213-04.mp4
├── attachments/
│   ├── 04-react-04-tap-kich-hoat-for-s3.json
│   ├── 08-react-08-the-activate-api-returns-an.json
└── screenshots/
    ├── 01-react-01-o1-opens-deactivated-card-s3.png
    ├── 02-react-02-check-the-content-of-the.png
    ├── 03-react-03-tap-huy-in-the-pop.png
    └── ...
```

Every file the task must produce (23 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (23 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3213-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-04/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-REACT-01 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-02 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-03 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-04 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-05 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-06 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-07 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-08 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-09 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-10 | US-AU-005 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-005** — As an admin, I want to disable users instead of deleting history, so that operational traceability is preserved.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3213-04/test-report.md`)

```markdown
# Test Report — TT-3213-04: #3213 §4.4 Activating a pond assistant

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
| 1 | TC-3213-REACT-01 | Opens the "Kích hoạt Hỗ trợ viên" (activate assistant) pop-up. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-react-01-o1-opens-deactivated-card-s3.png) | |

## Step results

### 1. TC-3213-REACT-01 · Happy · P1 → …

Traces to: US-AU-005 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.4 Activating a pond assistant. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | O1 opens Deactivated card S3 and taps the "Kích hoạt" switch/action. | Opens the "Kích hoạt Hỗ trợ viên" (activate assistant) pop-up. | … | … | [01](screenshots/01-react-01-o1-opens-deactivated-card-s3.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-04/`. | Met / Not met: … |

- **Video:** [video/TT-3213-04.mp4](video/TT-3213-04.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
