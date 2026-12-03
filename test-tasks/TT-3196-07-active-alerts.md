# TT-3196-07 — #3196 §4.7 Active alerts

| Item | Value |
|---|---|
| Test task | **TT-3196-07** · 10 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.7 Active alerts · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3196-07/` (Android: `test-reports/android/TT-3196-07/`) |
| Traceability | US-AL-003, US-AL-004 · AC-04 · FR-04-003, FR-04-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **active alerts** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3196-07/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-ALERT-01 | Happy | P1 | 1. Open P1 with A1 containing DO/pH/temperature alerts. | The "Cảnh báo" (alerts) section shows the related items for P1. | `screenshots/01-alert-01-open-p1-with-a1-containing.png` |
| 2 | TC-3196-ALERT-02 | Happy | P1 | 1. Check an alert item. | Shows severity, content, value/threshold or related object, and occurrence time. | `screenshots/02-alert-02-check-an-alert-item.png` |
| 3 | TC-3196-ALERT-03 | Happy | P1 | 1. Check the active alert count. | The count includes only active/not-Closed alerts per policy. | `screenshots/03-alert-03-check-the-active-alert-count.png` |
| 4 | TC-3196-ALERT-04 | Negative | P1 | 1. A1 contains a Closed alert. | The Closed alert is not counted as active and not shown if the section prioritises active alerts. | `screenshots/04-alert-04-a1-contains-a-closed-alert.png` |
| 5 | TC-3196-ALERT-05 | Happy | P1 | 1. Tap an alert item. | Opens the correct alert detail if the flow exists, keeping the pond/alert context. | `screenshots/05-alert-05-tap-an-alert-item.png` |
| 6 | TC-3196-ALERT-06 | Negative | P0 | 1. Alerts of P2/out-of-scope devices are returned in the response. | Not rendered and not included in counts/links/detail. | `screenshots/06-alert-06-alerts-of-p2-out-of.png` |
| 7 | TC-3196-ALERT-07 | Happy | P2 | 1. P1 has no active alert. | Shows the empty state "Không có cảnh báo đang hoạt động" or equivalent. | `screenshots/07-alert-07-p1-has-no-active-alert.png` |
| 8 | TC-3196-ALERT-08 | Negative | P1 | 1. A user without alert-workflow permission taps an item/action. | They may view it if allowed, but acknowledge/close/escalate actions beyond permission are not shown. | `screenshots/08-alert-08-a-user-without-alert-workflow.png` |
| 9 | TC-3196-ALERT-09 | Edge | P2 | 1. An alert's status changes while the detail is open. | Refresh/resume updates counts/list per the backend; Closed alerts are not kept as active. | `screenshots/09-alert-09-an-alert-s-status-changes.png` |
| 10 | TC-3196-ALERT-10 | Negative | P1 | 1. The alert API fails but other sections succeed. | The alert section shows error/retry; the whole screen does not go blank and no mock alerts are used. | `attachments/10-alert-10-the-alert-api-fails-but.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3196-ALERT-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1 with A1 containing DO/pH/temperature alerts. | The "Cảnh báo" (alerts) section shows the related items for P1. | V02 `screenshots/01-alert-01-open-p1-with-a1-containing.png` |

#### 4.2 TC-3196-ALERT-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check an alert item. | Shows severity, content, value/threshold or related object, and occurrence time. | V02 `screenshots/02-alert-02-check-an-alert-item.png` |

#### 4.3 TC-3196-ALERT-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check the active alert count. | The count includes only active/not-Closed alerts per policy. | V02 `screenshots/03-alert-03-check-the-active-alert-count.png` |

#### 4.4 TC-3196-ALERT-04 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | A1 contains a Closed alert. | The Closed alert is not counted as active and not shown if the section prioritises active alerts. | V02 `screenshots/04-alert-04-a1-contains-a-closed-alert.png` |

#### 4.5 TC-3196-ALERT-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Tap an alert item. | Opens the correct alert detail if the flow exists, keeping the pond/alert context. | V02 `screenshots/05-alert-05-tap-an-alert-item.png` |

#### 4.6 TC-3196-ALERT-06 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Alerts of P2/out-of-scope devices are returned in the response. | Not rendered and not included in counts/links/detail. | V02 `screenshots/06-alert-06-alerts-of-p2-out-of.png` |

#### 4.7 TC-3196-ALERT-07 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | P1 has no active alert. | Shows the empty state "Không có cảnh báo đang hoạt động" or equivalent. | V02 `screenshots/07-alert-07-p1-has-no-active-alert.png` |

#### 4.8 TC-3196-ALERT-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | A user without alert-workflow permission taps an item/action. | They may view it if allowed, but acknowledge/close/escalate actions beyond permission are not shown. | V02 `screenshots/08-alert-08-a-user-without-alert-workflow.png` |

#### 4.9 TC-3196-ALERT-09 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | An alert's status changes while the detail is open. | Refresh/resume updates counts/list per the backend; Closed alerts are not kept as active. | V02 `screenshots/09-alert-09-an-alert-s-status-changes.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/09b-V03-after-reload.png` |

#### 4.10 TC-3196-ALERT-10 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The alert API fails but other sections succeed. | The alert section shows error/retry; the whole screen does not go blank and no mock alerts are used. | V02 `attachments/10-alert-10-the-alert-api-fails-but.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-ALERT-01 | The "Cảnh báo" (alerts) section shows the related items for P1. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-ALERT-02 | Shows severity, content, value/threshold or related object, and occurrence time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-ALERT-03 | The count includes only active/not-Closed alerts per policy. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-ALERT-04 | The Closed alert is not counted as active and not shown if the section prioritises active alerts. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-ALERT-05 | Opens the correct alert detail if the flow exists, keeping the pond/alert context. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-ALERT-06 | Not rendered and not included in counts/links/detail. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3196-ALERT-07 | Shows the empty state "Không có cảnh báo đang hoạt động" or equivalent. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-ALERT-08 | They may view it if allowed, but acknowledge/close/escalate actions beyond permission are not shown. | P1 – main flow / key acceptance criterion |
| 9 | TC-3196-ALERT-09 | Refresh/resume updates counts/list per the backend; Closed alerts are not kept as active. | P2 – UI, recovery or minor behaviour |
| 10 | TC-3196-ALERT-10 | The alert section shows error/retry; the whole screen does not go blank and no mock alerts are used. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3196-07/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-07/
├── test-report.md
├── video/TT-3196-07.mp4
├── attachments/
│   ├── 10-alert-10-the-alert-api-fails-but.json
└── screenshots/
    ├── 01-alert-01-open-p1-with-a1-containing.png
    ├── 02-alert-02-check-an-alert-item.png
    ├── 03-alert-03-check-the-active-alert-count.png
    └── ...
```

Every file the task must produce (20 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (20 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-07/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-ALERT-01 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-02 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-03 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-04 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-05 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-06 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-07 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-08 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-09 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-10 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **US-AL-004** — As a user, I want alert lifecycle states, so that ownership and progress are clear.
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3196-07/test-report.md`)

```markdown
# Test Report — TT-3196-07: #3196 §4.7 Active alerts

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
| 1 | TC-3196-ALERT-01 | The "Cảnh báo" (alerts) section shows the related items for P1. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-alert-01-open-p1-with-a1-containing.png) | |

## Step results

### 1. TC-3196-ALERT-01 · Happy · P1 → …

Traces to: US-AL-003, US-AL-004 · AC-04 · FR-04-003, FR-04-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3196 §4.7 Active alerts. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1 with A1 containing DO/pH/temperature alerts. | The "Cảnh báo" (alerts) section shows the related items for P1. | … | … | [01](screenshots/01-alert-01-open-p1-with-a1-containing.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-07/`. | Met / Not met: … |

- **Video:** [video/TT-3196-07.mp4](video/TT-3196-07.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
