# TT-3213-03 — #3213 §4.3 Suspending a pond assistant

| Item | Value |
|---|---|
| Test task | **TT-3213-03** · 12 cases |
| Source | Ticket #3213 – Assign ponds, suspend, activate, delete pond assistant · §4.3 Suspending a pond assistant · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 5 · P1 7 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3213-03/` (Android: `test-reports/android/TT-3213-03/`) |
| Traceability | US-AU-005 · AC-01, AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **suspending a pond assistant** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3213-03/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **S2**: another pond assistant · account `AQX_S2_EMAIL` / `AQX_S2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-DEACT-01 | Happy | P1 | 1. O1 opens Active card S1 and taps the "Tạm dừng" switch/action. | Opens the "Tạm dừng Hỗ trợ viên" (suspend assistant) pop-up. | `screenshots/01-deact-01-o1-opens-active-card-s1.png` |
| 2 | TC-3213-DEACT-02 | Happy | P1 | 1. Check the content of the suspend pop-up. | Shows S1's name and phone and a warning that the member will lose access to assigned ponds. | `screenshots/02-deact-02-check-the-content-of-the.png` |
| 3 | TC-3213-DEACT-03 | Happy | P1 | 1. Tap "Hủy" in the pop-up. | The pop-up closes. S1 stays Active with the switch on; assignments and permissions are unchanged. | `screenshots/03-deact-03-tap-huy-in-the-pop.png` |
| 4 | TC-3213-DEACT-04 | Happy | P0 | 1. Tap "Tạm dừng" and the API succeeds. | S1 moves Active → Deactivated. The card shows "Không HĐ"/switch off and the delete icon appears. | `attachments/04-deact-04-tap-tam-dung-and-the.json` |
| 5 | TC-3213-DEACT-05 | Happy | P1 | 1. After a successful deactivate, check assignments and history. | Assignment A1 and history are kept; ponds are not removed and member info is not reset. | `screenshots/05-deact-05-after-a-successful-deactivate-check.png` |
| 6 | TC-3213-DEACT-06 | Happy/API | P0 | 1. Use S1's session/token after deactivation to call the pond data API. | The authorization policy denies pond access or the session/token revocation works correctly. Not just a UI change. | `attachments/06-deact-06-use-s1-s-session-token.json` |
| 7 | TC-3213-DEACT-07 | Negative | P0 | 1. From Deactivated card S2, try the suspend action. | The action is absent/disabled. The backend rejects Deactivated → Deactivated if not allowed. | `screenshots/07-deact-07-from-deactivated-card-s2-try.png` |
| 8 | TC-3213-DEACT-08 | Negative | P1 | 1. The deactivate API returns an error or timeout. | The card stays Active, switch on, delete icon absent. An error is shown with retry. | `attachments/08-deact-08-the-deactivate-api-returns-an.json` |
| 9 | TC-3213-DEACT-09 | Edge | P0 | 1. S1 is deactivated by C1 while O1's suspend pop-up is open. | The app refreshes/closes the pop-up or shows the new state; no duplicate action causing inconsistent state. | `screenshots/09-deact-09-s1-is-deactivated-by-c1.png` |
| 10 | TC-3213-DEACT-10 | Edge | P0 | 1. Double-tap "Tạm dừng" or retry after a timeout. | The button shows loading/disabled; only one transition is made and no duplicate request is sent. | `screenshots/10-deact-10-double-tap-tam-dung-or.png` |
| 11 | TC-3213-DEACT-11 | Edge | P1 | 1. The API sets Deactivated but revoking pond access partly fails. | The app does not report full success if access was not revoked; it shows a retry/compensate state per contract. | `attachments/11-deact-11-the-api-sets-deactivated-but.json` |
| 12 | TC-3213-DEACT-12 | Happy/Audit | P1 | 1. After a successful deactivate, check audit and credentials.<br>2. Open the audit/activity log and find the record of the action just performed. | The audit records actor, time, member, before/after status and result. The password is not reset and credentials are not resent. | `screenshots/12-deact-12-after-a-successful-deactivate-check.png`<br>`screenshots/13-deact-12-audit-log.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3213-DEACT-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | O1 opens Active card S1 and taps the "Tạm dừng" switch/action. | Opens the "Tạm dừng Hỗ trợ viên" (suspend assistant) pop-up. | V02 `screenshots/01-deact-01-o1-opens-active-card-s1.png` |

#### 4.2 TC-3213-DEACT-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the content of the suspend pop-up. | Shows S1's name and phone and a warning that the member will lose access to assigned ponds. | V02 `screenshots/02-deact-02-check-the-content-of-the.png` |

#### 4.3 TC-3213-DEACT-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Tap "Hủy" in the pop-up. | The pop-up closes. S1 stays Active with the switch on; assignments and permissions are unchanged. | V02 `screenshots/03-deact-03-tap-huy-in-the-pop.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/03b-V03-after-reload.png` |

#### 4.4 TC-3213-DEACT-04 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **O1** (login API, or the session saved by `./tools/agent-login.sh web O1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Tap "Tạm dừng" and the API succeeds. | S1 moves Active → Deactivated. The card shows "Không HĐ"/switch off and the delete icon appears. | V01 `attachments/04-deact-04-tap-tam-dung-and-the.json` |

#### 4.5 TC-3213-DEACT-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | After a successful deactivate, check assignments and history. | Assignment A1 and history are kept; ponds are not removed and member info is not reset. | V02 `screenshots/05-deact-05-after-a-successful-deactivate-check.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/05b-V03-after-reload.png` |

#### 4.6 TC-3213-DEACT-06 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **S1** (login API, or the session saved by `./tools/agent-login.sh web S1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Use S1's session/token after deactivation to call the pond data API. | The authorization policy denies pond access or the session/token revocation works correctly. Not just a UI change. | V01 `attachments/06-deact-06-use-s1-s-session-token.json` |

#### 4.7 TC-3213-DEACT-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S2** (`./tools/agent-login.sh app S2`; skip if already logged in as S2) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | From Deactivated card S2, try the suspend action. | The action is absent/disabled. The backend rejects Deactivated → Deactivated if not allowed. | V02 `screenshots/07-deact-07-from-deactivated-card-s2-try.png` |

#### 4.8 TC-3213-DEACT-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **O1** (login API, or the session saved by `./tools/agent-login.sh web O1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The deactivate API returns an error or timeout. | The card stays Active, switch on, delete icon absent. An error is shown with retry. | V01 `attachments/08-deact-08-the-deactivate-api-returns-an.json` |

#### 4.9 TC-3213-DEACT-09 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | S1 is deactivated by C1 while O1's suspend pop-up is open. | The app refreshes/closes the pop-up or shows the new state; no duplicate action causing inconsistent state. | V02 `screenshots/09-deact-09-s1-is-deactivated-by-c1.png` |

#### 4.10 TC-3213-DEACT-10 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Double-tap "Tạm dừng" or retry after a timeout. | The button shows loading/disabled; only one transition is made and no duplicate request is sent. | V02 `screenshots/10-deact-10-double-tap-tam-dung-or.png` |

#### 4.11 TC-3213-DEACT-11 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **O1** (login API, or the session saved by `./tools/agent-login.sh web O1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The API sets Deactivated but revoking pond access partly fails. | The app does not report full success if access was not revoked; it shows a retry/compensate state per contract. | V01 `attachments/11-deact-11-the-api-sets-deactivated-but.json` |

#### 4.12 TC-3213-DEACT-12 — Happy/Audit · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | After a successful deactivate, check audit and credentials. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/12-deact-12-after-a-successful-deactivate-check.png` |
| 3 | Open the audit/activity log and find the record of the action just performed. | The audit records actor, time, member, before/after status and result. The password is not reset and credentials are not resent. | V03 `screenshots/13-deact-12-audit-log.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3213-DEACT-01 | Opens the "Tạm dừng Hỗ trợ viên" (suspend assistant) pop-up. | P1 – main flow / key acceptance criterion |
| 2 | TC-3213-DEACT-02 | Shows S1's name and phone and a warning that the member will lose access to assigned ponds. | P1 – main flow / key acceptance criterion |
| 3 | TC-3213-DEACT-03 | The pop-up closes. S1 stays Active with the switch on; assignments and permissions are unchanged. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-DEACT-04 | S1 moves Active → Deactivated. The card shows "Không HĐ"/switch off and the delete icon appears. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3213-DEACT-05 | Assignment A1 and history are kept; ponds are not removed and member info is not reset. | P1 – main flow / key acceptance criterion |
| 6 | TC-3213-DEACT-06 | The authorization policy denies pond access or the session/token revocation works correctly. Not just a UI change. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3213-DEACT-07 | The action is absent/disabled. The backend rejects Deactivated → Deactivated if not allowed. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3213-DEACT-08 | The card stays Active, switch on, delete icon absent. An error is shown with retry. | P1 – main flow / key acceptance criterion |
| 9 | TC-3213-DEACT-09 | The app refreshes/closes the pop-up or shows the new state; no duplicate action causing inconsistent state. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3213-DEACT-10 | The button shows loading/disabled; only one transition is made and no duplicate request is sent. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3213-DEACT-11 | The app does not report full success if access was not revoked; it shows a retry/compensate state per contract. | P1 – main flow / key acceptance criterion |
| 12 | TC-3213-DEACT-12 | The audit records actor, time, member, before/after status and result. The password is not reset and credentials are not resent. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3213-03/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3213-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3213-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3213-03/
├── test-report.md
├── video/TT-3213-03.mp4
├── attachments/
│   ├── 04-deact-04-tap-tam-dung-and-the.json
│   ├── 06-deact-06-use-s1-s-session-token.json
│   ├── 08-deact-08-the-deactivate-api-returns-an.json
│   └── ...
└── screenshots/
    ├── 01-deact-01-o1-opens-active-card-s1.png
    ├── 02-deact-02-check-the-content-of-the.png
    ├── 03-deact-03-tap-huy-in-the-pop.png
    └── ...
```

Every file the task must produce (19 screenshots, 4 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (19 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3213-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-DEACT-01 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-02 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-03 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-04 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-05 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-06 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-07 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-08 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-09 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-10 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-11 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-12 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-005** — As an admin, I want to disable users instead of deleting history, so that operational traceability is preserved.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3213-03/test-report.md`)

```markdown
# Test Report — TT-3213-03: #3213 §4.3 Suspending a pond assistant

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 12)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3213-DEACT-01 | Opens the "Tạm dừng Hỗ trợ viên" (suspend assistant) pop-up. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-deact-01-o1-opens-active-card-s1.png) | |

## Step results

### 1. TC-3213-DEACT-01 · Happy · P1 → …

Traces to: US-AU-005 · AC-01, AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.3 Suspending a pond assistant. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | O1 opens Active card S1 and taps the "Tạm dừng" switch/action. | Opens the "Tạm dừng Hỗ trợ viên" (suspend assistant) pop-up. | … | … | [01](screenshots/01-deact-01-o1-opens-active-card-s1.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-03/`. | Met / Not met: … |

- **Video:** [video/TT-3213-03.mp4](video/TT-3213-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
