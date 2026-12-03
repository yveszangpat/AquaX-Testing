# TT-3188-08 — #3188 §4.8 Ponds needing action

| Item | Value |
|---|---|
| Test task | **TT-3188-08** · 8 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.8 Ponds needing action · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 4 · P2 3) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-08/` |
| Traceability | US-FP-007, US-WM-001 · AC-03 · FR-02-006, FR-03-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **ponds needing action** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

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

- **P3**: pond of F1 or another farm, not assigned to U1.
- **P4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-POND-01 | Happy | P1 | 1. Open the "Hồ cần xử lý" (ponds needing action) section. | Ponds with issues in scope/filter are shown. | `screenshots/01-pond-01-open-the-ho-can-xu.png` |
| 2 | TC-3188-POND-02 | Happy | P1 | 1. Check card P3. | Has pond name, farm, status, cause/metric, value and update time. | `screenshots/02-pond-02-check-card-p3.png` |
| 3 | TC-3188-POND-03 | Happy | P2 | 1. P3 has device/assignee/feeding data. | Also shows device status, person in charge, feeding activity/suggestion if data exists. | `screenshots/03-pond-03-p3-has-device-assignee-feeding.png` |
| 4 | TC-3188-POND-04 | Happy | P1 | 1. Critical and attention ponds exist. | Critical first; within the same severity, sorted by occurrence/duration rule. | `screenshots/04-pond-04-critical-and-attention-ponds-exist.png` |
| 5 | TC-3188-POND-05 | Negative | P0 | 1. The API returns pond P4 outside scope. | Not shown in the list, count, search or drawer. | `attachments/05-pond-05-the-api-returns-pond-p4.json` |
| 6 | TC-3188-POND-06 | Happy | P1 | 1. Click card P3. | Opens the pond detail drawer for P3. | `screenshots/06-pond-06-click-card-p3.png` |
| 7 | TC-3188-POND-07 | Edge | P2 | 1. No ponds needing action in the filter. | A positive empty state, e.g. "Không có hồ cần xử lý" (no ponds need action). | `screenshots/07-pond-07-no-ponds-needing-action-in.png` |
| 8 | TC-3188-POND-08 | Edge | P2 | 1. Issue/value data is null or stale. | A clear placeholder/stale indicator; no 0 or fake cause. | `screenshots/08-pond-08-issue-value-data-is-null.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-POND-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the "Hồ cần xử lý" (ponds needing action) section. | Ponds with issues in scope/filter are shown. | V02 `screenshots/01-pond-01-open-the-ho-can-xu.png` |

#### 4.2 TC-3188-POND-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check card P3. | Has pond name, farm, status, cause/metric, value and update time. | V02 `screenshots/02-pond-02-check-card-p3.png` |

#### 4.3 TC-3188-POND-03 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | P3 has device/assignee/feeding data. | Also shows device status, person in charge, feeding activity/suggestion if data exists. | V02 `screenshots/03-pond-03-p3-has-device-assignee-feeding.png` |

#### 4.4 TC-3188-POND-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Critical and attention ponds exist. | Critical first; within the same severity, sorted by occurrence/duration rule. | V02 `screenshots/04-pond-04-critical-and-attention-ponds-exist.png` |

#### 4.5 TC-3188-POND-05 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | The API returns pond P4 outside scope. | Not shown in the list, count, search or drawer. | V02 `attachments/05-pond-05-the-api-returns-pond-p4.json` |

#### 4.6 TC-3188-POND-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Click card P3. | Opens the pond detail drawer for P3. | V02 `screenshots/06-pond-06-click-card-p3.png` |

#### 4.7 TC-3188-POND-07 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | No ponds needing action in the filter. | A positive empty state, e.g. "Không có hồ cần xử lý" (no ponds need action). | V02 `screenshots/07-pond-07-no-ponds-needing-action-in.png` |

#### 4.8 TC-3188-POND-08 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Issue/value data is null or stale. | A clear placeholder/stale indicator; no 0 or fake cause. | V02 `screenshots/08-pond-08-issue-value-data-is-null.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-08/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-POND-01 | Ponds with issues in scope/filter are shown. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-POND-02 | Has pond name, farm, status, cause/metric, value and update time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-POND-03 | Also shows device status, person in charge, feeding activity/suggestion if data exists. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3188-POND-04 | Critical first; within the same severity, sorted by occurrence/duration rule. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-POND-05 | Not shown in the list, count, search or drawer. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3188-POND-06 | Opens the pond detail drawer for P3. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-POND-07 | A positive empty state, e.g. "Không có hồ cần xử lý" (no ponds need action). | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-POND-08 | A clear placeholder/stale indicator; no 0 or fake cause. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-08/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-08.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-08/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-08/
├── test-report.md
├── video/TT-3188-08.mp4
├── attachments/
│   ├── 05-pond-05-the-api-returns-pond-p4.json
└── screenshots/
    ├── 01-pond-01-open-the-ho-can-xu.png
    ├── 02-pond-02-check-card-p3.png
    ├── 03-pond-03-p3-has-device-assignee-feeding.png
    └── ...
```

Every file the task must produce (15 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-08.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-08/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-08/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-POND-01 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-02 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-03 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-04 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-05 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-06 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-07 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-08 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |

Story and AC text:

- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-08/test-report.md`)

```markdown
# Test Report — TT-3188-08: #3188 §4.8 Ponds needing action

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 8)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-POND-01 | Ponds with issues in scope/filter are shown. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-pond-01-open-the-ho-can-xu.png) | |

## Step results

### 1. TC-3188-POND-01 · Happy · P1 → …

Traces to: US-WM-001, US-FP-007 · AC-03 · FR-03-001, FR-02-006

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.8 Ponds needing action. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the "Hồ cần xử lý" (ponds needing action) section. | Ponds with issues in scope/filter are shown. | … | … | [01](screenshots/01-pond-01-open-the-ho-can-xu.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-08/`. | Met / Not met: … |

- **Video:** [video/TT-3188-08.mp4](video/TT-3188-08.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
