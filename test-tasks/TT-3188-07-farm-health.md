# TT-3188-07 — #3188 §4.7 Farm health

| Item | Value |
|---|---|
| Test task | **TT-3188-07** · 8 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.7 Farm health · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 5 · P2 2) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-07/` |
| Traceability | US-WM-001 · AC-03 · FR-03-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **farm health** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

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
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-FARM-01 | Happy | P1 | 1. Open the farm health section with F1/F2. | Each farm in scope/filter has one card. | `screenshots/01-farm-01-open-the-farm-health-section.png` |
| 2 | TC-3188-FARM-02 | Happy | P1 | 1. Check card F1. | Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status. | `screenshots/02-farm-02-check-card-f1.png` |
| 3 | TC-3188-FARM-03 | Happy | P1 | 1. A farm has critical and attention ponds. | The farm status summary follows the confirmed rule and does not contradict pond statuses. | `screenshots/03-farm-03-a-farm-has-critical-and.png` |
| 4 | TC-3188-FARM-04 | Negative | P0 | 1. Card F1 contains pond/device figures belonging to F3. | Data outside the farm is not shown/counted. | `screenshots/04-farm-04-card-f1-contains-pond-device.png` |
| 5 | TC-3188-FARM-05 | Happy | P1 | 1. Click card F1. | Opens the farm detail drawer for F1. | `screenshots/05-farm-05-click-card-f1.png` |
| 6 | TC-3188-FARM-06 | Edge | P1 | 1. F1 has no ponds matching the status/time filter. | Card/counts reflect the filter; no old figures of unclear state. | `screenshots/06-farm-06-f1-has-no-ponds-matching.png` |
| 7 | TC-3188-FARM-07 | Edge | P2 | 1. The farm card API fails for one farm. | That card shows error/retry; other farm cards are not affected. | `attachments/07-farm-07-the-farm-card-api-fails.json` |
| 8 | TC-3188-FARM-08 | Happy | P2 | 1. No farm in scope or filter. | The section shows a clear empty state, not mock cards. | `screenshots/08-farm-08-no-farm-in-scope-or.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-FARM-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the farm health section with F1/F2. | Each farm in scope/filter has one card. | V02 `screenshots/01-farm-01-open-the-farm-health-section.png` |

#### 4.2 TC-3188-FARM-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check card F1. | Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status. | V02 `screenshots/02-farm-02-check-card-f1.png` |

#### 4.3 TC-3188-FARM-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | A farm has critical and attention ponds. | The farm status summary follows the confirmed rule and does not contradict pond statuses. | V02 `screenshots/03-farm-03-a-farm-has-critical-and.png` |

#### 4.4 TC-3188-FARM-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Card F1 contains pond/device figures belonging to F3. | Data outside the farm is not shown/counted. | V02 `screenshots/04-farm-04-card-f1-contains-pond-device.png` |

#### 4.5 TC-3188-FARM-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Click card F1. | Opens the farm detail drawer for F1. | V02 `screenshots/05-farm-05-click-card-f1.png` |

#### 4.6 TC-3188-FARM-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | F1 has no ponds matching the status/time filter. | Card/counts reflect the filter; no old figures of unclear state. | V02 `screenshots/06-farm-06-f1-has-no-ponds-matching.png` |

#### 4.7 TC-3188-FARM-07 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | The farm card API fails for one farm. | That card shows error/retry; other farm cards are not affected. | V02 `attachments/07-farm-07-the-farm-card-api-fails.json` |

#### 4.8 TC-3188-FARM-08 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | No farm in scope or filter. | The section shows a clear empty state, not mock cards. | V02 `screenshots/08-farm-08-no-farm-in-scope-or.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-FARM-01 | Each farm in scope/filter has one card. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-FARM-02 | Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-FARM-03 | The farm status summary follows the confirmed rule and does not contradict pond statuses. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-FARM-04 | Data outside the farm is not shown/counted. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3188-FARM-05 | Opens the farm detail drawer for F1. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-FARM-06 | Card/counts reflect the filter; no old figures of unclear state. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-FARM-07 | That card shows error/retry; other farm cards are not affected. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-FARM-08 | The section shows a clear empty state, not mock cards. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-07/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-07/
├── test-report.md
├── video/TT-3188-07.mp4
├── attachments/
│   ├── 07-farm-07-the-farm-card-api-fails.json
└── screenshots/
    ├── 01-farm-01-open-the-farm-health-section.png
    ├── 02-farm-02-check-card-f1.png
    ├── 03-farm-03-a-farm-has-critical-and.png
    └── ...
```

Every file the task must produce (15 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-07/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-FARM-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARM-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-07/test-report.md`)

```markdown
# Test Report — TT-3188-07: #3188 §4.7 Farm health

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
| 1 | TC-3188-FARM-01 | Each farm in scope/filter has one card. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-farm-01-open-the-farm-health-section.png) | |

## Step results

### 1. TC-3188-FARM-01 · Happy · P1 → …

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the farm health section with F1/F2. | Each farm in scope/filter has one card. | … | … | [01](screenshots/01-farm-01-open-the-farm-health-section.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-07/`. | Met / Not met: … |

- **Video:** [video/TT-3188-07.mp4](video/TT-3188-07.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
