# TT-3188-03 — #3188 §4.3 Overview metrics

| Item | Value |
|---|---|
| Test task | **TT-3188-03** · 10 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.3 Overview metrics · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 9 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-03/` |
| Traceability | US-WM-001 · AC-03 · FR-03-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **overview metrics** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. The web opens without error at **https://dev-admin-portal.aquax.vn/dashboard**.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **F1**: farm in U1's scope, with P1 and P2 assigned.
- **F2**: farm that exists but has no pond assigned to U1.
- **F3**: farm outside U1's assignment.
- **P4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-METRIC-01 | Happy | P1 | 1. Use dataset F1/F2 with many ponds and devices. | Shows the correct total number of farms in scope/filter. | `screenshots/01-metric-01-use-dataset-f1-f2-with.png` |
| 2 | TC-3188-METRIC-02 | Happy | P1 | 1. Compare the total number of ponds with the backend. | The pond total is correct, without out-of-scope or duplicate ponds. | `screenshots/02-metric-02-compare-the-total-number-of.png` |
| 3 | TC-3188-METRIC-03 | Happy | P1 | 1. Ponds exist in "Ổn định" (stable), "Cần chú ý" (attention) and "Nguy cấp" (critical). | The three status metrics show the correct counts. | `screenshots/03-metric-03-ponds-exist-in-on-dinh.png` |
| 4 | TC-3188-METRIC-04 | Happy | P1 | 1. Active alerts of several severities exist. | The number of active alerts is correct for the scope/filter. | `screenshots/04-metric-04-active-alerts-of-several-severities.png` |
| 5 | TC-3188-METRIC-05 | Happy | P1 | 1. An Offline device exists. | The number of "Ngoại tuyến" (offline) devices matches the backend connection status. | `screenshots/05-metric-05-an-offline-device-exists.png` |
| 6 | TC-3188-METRIC-06 | Edge | P1 | 1. One or more metrics have the value 0. | The metric still shows 0 and its label, not blank/hidden. | `screenshots/06-metric-06-one-or-more-metrics-have.png` |
| 7 | TC-3188-METRIC-07 | Negative | P0 | 1. The backend returns F3/P4 metrics in the response. | The UI does not render or count out-of-scope data. | `screenshots/07-metric-07-the-backend-returns-f3-p4.png` |
| 8 | TC-3188-METRIC-08 | Edge | P1 | 1. Change the farm/time/status filter. | Metrics update consistently with the filtered dataset. | `screenshots/08-metric-08-change-the-farm-time-status.png` |
| 9 | TC-3188-METRIC-09 | Edge | P1 | 1. The metrics API is loading or returns a stale timestamp. | The loading/stale indicator is correct; old numbers are not shown as new without an indicator. | `attachments/09-metric-09-the-metrics-api-is-loading.json` |
| 10 | TC-3188-METRIC-10 | Negative | P1 | 1. The metrics API fails, then Retry. | An error state in the metrics area; Retry reloads the correct scope, not mock/fake zeros. | `attachments/10-metric-10-the-metrics-api-fails-then.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-METRIC-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Use dataset F1/F2 with many ponds and devices. | Shows the correct total number of farms in scope/filter. | V02 `screenshots/01-metric-01-use-dataset-f1-f2-with.png` |

#### 4.2 TC-3188-METRIC-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Compare the total number of ponds with the backend. | The pond total is correct, without out-of-scope or duplicate ponds. | V02 `screenshots/02-metric-02-compare-the-total-number-of.png` |

#### 4.3 TC-3188-METRIC-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Ponds exist in "Ổn định" (stable), "Cần chú ý" (attention) and "Nguy cấp" (critical). | The three status metrics show the correct counts. | V02 `screenshots/03-metric-03-ponds-exist-in-on-dinh.png` |

#### 4.4 TC-3188-METRIC-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Active alerts of several severities exist. | The number of active alerts is correct for the scope/filter. | V02 `screenshots/04-metric-04-active-alerts-of-several-severities.png` |

#### 4.5 TC-3188-METRIC-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | An Offline device exists. | The number of "Ngoại tuyến" (offline) devices matches the backend connection status. | V02 `screenshots/05-metric-05-an-offline-device-exists.png` |

#### 4.6 TC-3188-METRIC-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | One or more metrics have the value 0. | The metric still shows 0 and its label, not blank/hidden. | V02 `screenshots/06-metric-06-one-or-more-metrics-have.png` |

#### 4.7 TC-3188-METRIC-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | The backend returns F3/P4 metrics in the response. | The UI does not render or count out-of-scope data. | V02 `screenshots/07-metric-07-the-backend-returns-f3-p4.png` |

#### 4.8 TC-3188-METRIC-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Change the farm/time/status filter. | Metrics update consistently with the filtered dataset. | V02 `screenshots/08-metric-08-change-the-farm-time-status.png` |

#### 4.9 TC-3188-METRIC-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The metrics API is loading or returns a stale timestamp. | The loading/stale indicator is correct; old numbers are not shown as new without an indicator. | V02 `attachments/09-metric-09-the-metrics-api-is-loading.json` |

#### 4.10 TC-3188-METRIC-10 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The metrics API fails, then Retry. | An error state in the metrics area; Retry reloads the correct scope, not mock/fake zeros. | V02 `attachments/10-metric-10-the-metrics-api-fails-then.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-METRIC-01 | Shows the correct total number of farms in scope/filter. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-METRIC-02 | The pond total is correct, without out-of-scope or duplicate ponds. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-METRIC-03 | The three status metrics show the correct counts. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-METRIC-04 | The number of active alerts is correct for the scope/filter. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-METRIC-05 | The number of "Ngoại tuyến" (offline) devices matches the backend connection status. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-METRIC-06 | The metric still shows 0 and its label, not blank/hidden. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-METRIC-07 | The UI does not render or count out-of-scope data. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3188-METRIC-08 | Metrics update consistently with the filtered dataset. | P1 – main flow / key acceptance criterion |
| 9 | TC-3188-METRIC-09 | The loading/stale indicator is correct; old numbers are not shown as new without an indicator. | P1 – main flow / key acceptance criterion |
| 10 | TC-3188-METRIC-10 | An error state in the metrics area; Retry reloads the correct scope, not mock/fake zeros. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-03/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-03/
├── test-report.md
├── video/TT-3188-03.mp4
├── attachments/
│   ├── 09-metric-09-the-metrics-api-is-loading.json
│   ├── 10-metric-10-the-metrics-api-fails-then.json
└── screenshots/
    ├── 01-metric-01-use-dataset-f1-f2-with.png
    ├── 02-metric-02-compare-the-total-number-of.png
    ├── 03-metric-03-ponds-exist-in-on-dinh.png
    └── ...
```

Every file the task must produce (18 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (18 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-METRIC-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-09 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-10 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-03/test-report.md`)

```markdown
# Test Report — TT-3188-03: #3188 §4.3 Overview metrics

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-METRIC-01 | Shows the correct total number of farms in scope/filter. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-metric-01-use-dataset-f1-f2-with.png) | |

## Step results

### 1. TC-3188-METRIC-01 · Happy · P1 → …

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.3 Overview metrics. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Use dataset F1/F2 with many ponds and devices. | Shows the correct total number of farms in scope/filter. | … | … | [01](screenshots/01-metric-01-use-dataset-f1-f2-with.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-03/`. | Met / Not met: … |

- **Video:** [video/TT-3188-03.mp4](video/TT-3188-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
