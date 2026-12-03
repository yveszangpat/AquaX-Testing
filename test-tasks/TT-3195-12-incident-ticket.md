# TT-3195-12 — #3195 §4.12 Incident / ticket

| Item | Value |
|---|---|
| Test task | **TT-3195-12** · 7 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.12 Incident / ticket · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 5 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3195-12/` (Android: `test-reports/android/TT-3195-12/`) |
| Traceability | US-TK-003 · AC-08 · FR-09-003 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **incident / ticket** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3195-12/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- P1 with N−1, N and N+1 incidents.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-INCIDENT-01 | Happy | P1 | 1. Open P1 with incidents in progress/overdue. | The section shows the count and items for the correct pond/device/issue. | `screenshots/01-incident-01-open-p1-with-incidents-in.png` |
| 2 | TC-3195-INCIDENT-02 | Happy | P1 | 1. Check an incident item. | Shows code, severity, status, content and time. | `screenshots/02-incident-02-check-an-incident-item.png` |
| 3 | TC-3195-INCIDENT-03 | Happy | P1 | 1. There are more incidents than visible items. | A "Xem tất cả" (view all) link shows and opens the permitted list. | `screenshots/03-incident-03-there-are-more-incidents-than.png` |
| 4 | TC-3195-INCIDENT-04 | Negative | P0 | 1. Incidents of P2/out-of-scope devices are returned. | Not rendered/counted/opened. | `screenshots/04-incident-04-incidents-of-p2-out-of.png` |
| 5 | TC-3195-INCIDENT-05 | Happy | P1 | 1. Tap an incident item. | Opens the correct incident/ticket detail if the module exists. | `screenshots/05-incident-05-tap-an-incident-item.png` |
| 6 | TC-3195-INCIDENT-06 | Happy | P2 | 1. P1 has no incidents. | An empty state shows; the section is not left blank. | `screenshots/06-incident-06-p1-has-no-incidents.png` |
| 7 | TC-3195-INCIDENT-07 | Boundary | P1 | 1. Prepare P1 with N−1 incidents and open P1's detail.<br>2. Add an incident so P1 has exactly N, then refresh.<br>3. Add an incident so P1 has N+1, then refresh. | Count and the 'View all' link are correct at N−1, N and N+1. | `screenshots/07-incident-07-prepare-p1-with-n1-incidents.png`<br>`screenshots/08-incident-07-add-an-incident-so-p1.png`<br>`screenshots/09-incident-07-add-an-incident-so-p1.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3195-INCIDENT-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.12 Incident / ticket. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1 with incidents in progress/overdue. | The section shows the count and items for the correct pond/device/issue. | V02 `screenshots/01-incident-01-open-p1-with-incidents-in.png` |

#### 4.2 TC-3195-INCIDENT-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.12 Incident / ticket. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check an incident item. | Shows code, severity, status, content and time. | V02 `screenshots/02-incident-02-check-an-incident-item.png` |

#### 4.3 TC-3195-INCIDENT-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.12 Incident / ticket. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | There are more incidents than visible items. | A "Xem tất cả" (view all) link shows and opens the permitted list. | V02 `screenshots/03-incident-03-there-are-more-incidents-than.png` |

#### 4.4 TC-3195-INCIDENT-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.12 Incident / ticket. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Incidents of P2/out-of-scope devices are returned. | Not rendered/counted/opened. | V02 `screenshots/04-incident-04-incidents-of-p2-out-of.png` |

#### 4.5 TC-3195-INCIDENT-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.12 Incident / ticket. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Tap an incident item. | Opens the correct incident/ticket detail if the module exists. | V02 `screenshots/05-incident-05-tap-an-incident-item.png` |

#### 4.6 TC-3195-INCIDENT-06 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.12 Incident / ticket. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | P1 has no incidents. | An empty state shows; the section is not left blank. | V02 `screenshots/06-incident-06-p1-has-no-incidents.png` |

#### 4.7 TC-3195-INCIDENT-07 — Boundary · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.12 Incident / ticket. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Prepare P1 with N−1 incidents and open P1's detail. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/07-incident-07-prepare-p1-with-n1-incidents.png` |
| 3 | Add an incident so P1 has exactly N, then refresh. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/08-incident-07-add-an-incident-so-p1.png` |
| 4 | Add an incident so P1 has N+1, then refresh. | Count and the 'View all' link are correct at N−1, N and N+1. | V04 `screenshots/09-incident-07-add-an-incident-so-p1.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-12/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-INCIDENT-01 | The section shows the count and items for the correct pond/device/issue. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-INCIDENT-02 | Shows code, severity, status, content and time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-INCIDENT-03 | A "Xem tất cả" (view all) link shows and opens the permitted list. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-INCIDENT-04 | Not rendered/counted/opened. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-INCIDENT-05 | Opens the correct incident/ticket detail if the module exists. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-INCIDENT-06 | An empty state shows; the section is not left blank. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3195-INCIDENT-07 | Count and the 'View all' link are correct at N−1, N and N+1. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-12/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-12.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3195-12/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-12/
├── test-report.md
├── video/TT-3195-12.mp4
└── screenshots/
    ├── 01-incident-01-open-p1-with-incidents-in.png
    ├── 02-incident-02-check-an-incident-item.png
    ├── 03-incident-03-there-are-more-incidents-than.png
    └── ...
```

Every file the task must produce (16 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 7 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (16 files in total) |
| `video/TT-3195-12.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-12/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-12/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-INCIDENT-01 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-02 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-03 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-04 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-05 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-06 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-07 | US-TK-003 | AC-08 | FR-09-003 | Direct |

Story and AC text:

- **US-TK-003** — As a user, I want ticket filters, so that I can find issues by status, type, assignee, pond and time.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3195-12/test-report.md`)

```markdown
# Test Report — TT-3195-12: #3195 §4.12 Incident / ticket

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 7)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3195-INCIDENT-01 | The section shows the count and items for the correct pond/device/issue. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-incident-01-open-p1-with-incidents-in.png) | |

## Step results

### 1. TC-3195-INCIDENT-01 · Happy · P1 → …

Traces to: US-TK-003 · AC-08 · FR-09-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3195 §4.12 Incident / ticket. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1 with incidents in progress/overdue. | The section shows the count and items for the correct pond/device/issue. | … | … | [01](screenshots/01-incident-01-open-p1-with-incidents-in.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-12/`. | Met / Not met: … |

- **Video:** [video/TT-3195-12.mp4](video/TT-3195-12.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
