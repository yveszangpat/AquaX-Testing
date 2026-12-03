# TT-3196-08 — #3196 §4.8 Related incidents / tickets

| Item | Value |
|---|---|
| Test task | **TT-3196-08** · 9 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.8 Related incidents / tickets · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3196-08/` (Android: `test-reports/android/TT-3196-08/`) |
| Traceability | US-TK-003, US-TK-006 · AC-08 · FR-09-003, FR-09-006 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **related incidents / tickets** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3196-08/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **I1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- I1 for P1, SLA per configuration.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-INCIDENT-01 | Happy | P1 | 1. Open P1 with I1 in progress/overdue. | The section shows the count and related items for the correct pond. | `screenshots/01-incident-01-open-p1-with-i1-in.png` |
| 2 | TC-3196-INCIDENT-02 | Happy | P1 | 1. Check an incident item. | Shows code, severity, status, content and time per the data contract. | `screenshots/02-incident-02-check-an-incident-item.png` |
| 3 | TC-3196-INCIDENT-03 | Happy | P1 | 1. An incident has an overdue SLA. | Shows "Quá hạn" (overdue) per backend/SLA; the app does not calculate differently without a rule. | `screenshots/03-incident-03-an-incident-has-an-overdue.png` |
| 4 | TC-3196-INCIDENT-04 | Happy | P1 | 1. There are more incidents than items displayed. | A "Xem tất cả" link appears per design and opens the correct permitted list. | `screenshots/04-incident-04-there-are-more-incidents-than.png` |
| 5 | TC-3196-INCIDENT-05 | Happy | P1 | 1. Tap an incident. | Opens the correct incident/ticket detail, keeping the pond/device/issue context. | `screenshots/05-incident-05-tap-an-incident.png` |
| 6 | TC-3196-INCIDENT-06 | Negative | P0 | 1. Incidents of P2/out-of-scope devices/issues are returned. | Not rendered, not counted, detail not opened. | `screenshots/06-incident-06-incidents-of-p2-out-of.png` |
| 7 | TC-3196-INCIDENT-07 | Happy | P2 | 1. P1 has no incidents. | Shows a clear empty state instead of a blank section. | `screenshots/07-incident-07-p1-has-no-incidents.png` |
| 8 | TC-3196-INCIDENT-08 | Negative | P1 | 1. The incident API fails but water/devices/alerts succeed. | The incident section shows error/retry; other sections are not affected. | `attachments/08-incident-08-the-incident-api-fails-but.json` |
| 9 | TC-3196-INCIDENT-09 | Boundary | P1 | 1. Create incident I1 for P1; at SLA deadline − 1 minute, open P1's detail.<br>2. At exactly the SLA deadline, refresh.<br>3. At SLA deadline + 1 minute, refresh. | The overdue label changes exactly at the SLA boundary and matches the backend. | `screenshots/09-incident-09-create-incident-i1-for-p1.png`<br>`screenshots/10-incident-09-at-exactly-the-sla-deadline.png`<br>`screenshots/11-incident-09-at-sla-deadline-1-minute.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3196-INCIDENT-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1 with I1 in progress/overdue. | The section shows the count and related items for the correct pond. | V02 `screenshots/01-incident-01-open-p1-with-i1-in.png` |

#### 4.2 TC-3196-INCIDENT-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check an incident item. | Shows code, severity, status, content and time per the data contract. | V02 `screenshots/02-incident-02-check-an-incident-item.png` |

#### 4.3 TC-3196-INCIDENT-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | An incident has an overdue SLA. | Shows "Quá hạn" (overdue) per backend/SLA; the app does not calculate differently without a rule. | V02 `screenshots/03-incident-03-an-incident-has-an-overdue.png` |

#### 4.4 TC-3196-INCIDENT-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | There are more incidents than items displayed. | A "Xem tất cả" link appears per design and opens the correct permitted list. | V02 `screenshots/04-incident-04-there-are-more-incidents-than.png` |

#### 4.5 TC-3196-INCIDENT-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Tap an incident. | Opens the correct incident/ticket detail, keeping the pond/device/issue context. | V02 `screenshots/05-incident-05-tap-an-incident.png` |

#### 4.6 TC-3196-INCIDENT-06 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Incidents of P2/out-of-scope devices/issues are returned. | Not rendered, not counted, detail not opened. | V02 `screenshots/06-incident-06-incidents-of-p2-out-of.png` |

#### 4.7 TC-3196-INCIDENT-07 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | P1 has no incidents. | Shows a clear empty state instead of a blank section. | V02 `screenshots/07-incident-07-p1-has-no-incidents.png` |

#### 4.8 TC-3196-INCIDENT-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The incident API fails but water/devices/alerts succeed. | The incident section shows error/retry; other sections are not affected. | V02 `attachments/08-incident-08-the-incident-api-fails-but.json` |

#### 4.9 TC-3196-INCIDENT-09 — Boundary · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Create incident I1 for P1; at SLA deadline − 1 minute, open P1's detail. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/09-incident-09-create-incident-i1-for-p1.png` |
| 3 | At exactly the SLA deadline, refresh. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/10-incident-09-at-exactly-the-sla-deadline.png` |
| 4 | At SLA deadline + 1 minute, refresh. | The overdue label changes exactly at the SLA boundary and matches the backend. | V04 `screenshots/11-incident-09-at-sla-deadline-1-minute.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-08/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-INCIDENT-01 | The section shows the count and related items for the correct pond. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-INCIDENT-02 | Shows code, severity, status, content and time per the data contract. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-INCIDENT-03 | Shows "Quá hạn" (overdue) per backend/SLA; the app does not calculate differently without a rule. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-INCIDENT-04 | A "Xem tất cả" link appears per design and opens the correct permitted list. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-INCIDENT-05 | Opens the correct incident/ticket detail, keeping the pond/device/issue context. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-INCIDENT-06 | Not rendered, not counted, detail not opened. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3196-INCIDENT-07 | Shows a clear empty state instead of a blank section. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-INCIDENT-08 | The incident section shows error/retry; other sections are not affected. | P1 – main flow / key acceptance criterion |
| 9 | TC-3196-INCIDENT-09 | The overdue label changes exactly at the SLA boundary and matches the backend. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-08/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-08.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3196-08/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-08/
├── test-report.md
├── video/TT-3196-08.mp4
├── attachments/
│   ├── 08-incident-08-the-incident-api-fails-but.json
└── screenshots/
    ├── 01-incident-01-open-p1-with-i1-in.png
    ├── 02-incident-02-check-an-incident-item.png
    ├── 03-incident-03-an-incident-has-an-overdue.png
    └── ...
```

Every file the task must produce (19 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 9 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (19 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-08.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-08/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-08/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-INCIDENT-01 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-02 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-03 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-04 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-05 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-06 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-07 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-08 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-09 | US-TK-003, US-TK-006 | AC-08 | FR-09-003, FR-09-006 | Direct |

Story and AC text:

- **US-TK-003** — As a user, I want ticket filters, so that I can find issues by status, type, assignee, pond and time.
- **US-TK-006** — As an operations lead, I want ticket SLA tracking, so that delayed issues are visible.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3196-08/test-report.md`)

```markdown
# Test Report — TT-3196-08: #3196 §4.8 Related incidents / tickets

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 9)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3196-INCIDENT-01 | The section shows the count and related items for the correct pond. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-incident-01-open-p1-with-i1-in.png) | |

## Step results

### 1. TC-3196-INCIDENT-01 · Happy · P1 → …

Traces to: US-TK-003 · AC-08 · FR-09-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.8 Related incidents / tickets. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1 with I1 in progress/overdue. | The section shows the count and related items for the correct pond. | … | … | [01](screenshots/01-incident-01-open-p1-with-i1-in.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-08/`. | Met / Not met: … |

- **Video:** [video/TT-3196-08.mp4](video/TT-3196-08.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
