# TT-3188-12 — #3188 §4.12 Detail drawers

| Item | Value |
|---|---|
| Test task | **TT-3188-12** · 10 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.12 Detail drawers · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 7 · P2 1) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-12/` |
| Traceability | US-WM-001 · AC-03 · FR-03-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **detail drawers** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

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
- **P3**: pond of F1 or another farm, not assigned to U1.
- **D2**: farm detail with the farm info and the pond list P1 / P2.
- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-DRAWER-01 | Happy | P1 | 1. Open the farm detail drawer from F1. | Shows name, identifier, total ponds, ponds by status and F1's pond list. | `screenshots/01-drawer-01-open-the-farm-detail-drawer.png` |
| 2 | TC-3188-DRAWER-02 | Happy | P1 | 1. Check the pond list in the farm drawer. | Only F1's ponds; shows the main issue/status if any. | `screenshots/02-drawer-02-check-the-pond-list-in.png` |
| 3 | TC-3188-DRAWER-03 | Happy | P1 | 1. Open the pond detail drawer from P3. | Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design. | `screenshots/03-drawer-03-open-the-pond-detail-drawer.png` |
| 4 | TC-3188-DRAWER-04 | Happy | P1 | 1. Check water data in the pond drawer. | Value/unit/time/status match the pond and sensor mapping. | `screenshots/04-drawer-04-check-water-data-in-the.png` |
| 5 | TC-3188-DRAWER-05 | Happy | P1 | 1. Open the device status drawer from D2. | Correct device, status, heartbeat, last data, issue and related pond. | `screenshots/05-drawer-05-open-the-device-status-drawer.png` |
| 6 | TC-3188-DRAWER-06 | Happy | P1 | 1. Open the alert detail drawer from A1. | Correct severity, title, pond, metric/value/threshold, status and timestamps. | `screenshots/06-drawer-06-open-the-alert-detail-drawer.png` |
| 7 | TC-3188-DRAWER-07 | Happy | P1 | 1. Close each drawer with the close button/clicking outside per design. | The drawer closes; Dashboard filters are kept. | `screenshots/07-drawer-07-close-each-drawer-with-the.png` |
| 8 | TC-3188-DRAWER-08 | Negative | P0 | 1. The object is deleted/revoked while the drawer is loading. | Shows not found/no permission, not old data. | `screenshots/08-drawer-08-the-object-is-deleted-revoked.png` |
| 9 | TC-3188-DRAWER-09 | Negative | P0 | 1. A link from the P1 drawer to an out-of-scope P2 object. | Backend/UI block it; navigation does not grant new permissions. | `screenshots/09-drawer-09-a-link-from-the-p1.png` |
| 10 | TC-3188-DRAWER-10 | Edge | P2 | 1. The drawer API fails. | An error state with Retry in the drawer; the Dashboard behind keeps its filters/data. | `attachments/10-drawer-10-the-drawer-api-fails.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-DRAWER-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the farm detail drawer from F1. | Shows name, identifier, total ponds, ponds by status and F1's pond list. | V02 `screenshots/01-drawer-01-open-the-farm-detail-drawer.png` |

#### 4.2 TC-3188-DRAWER-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the pond list in the farm drawer. | Only F1's ponds; shows the main issue/status if any. | V02 `screenshots/02-drawer-02-check-the-pond-list-in.png` |

#### 4.3 TC-3188-DRAWER-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Open the pond detail drawer from P3. | Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design. | V02 `screenshots/03-drawer-03-open-the-pond-detail-drawer.png` |

#### 4.4 TC-3188-DRAWER-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Check water data in the pond drawer. | Value/unit/time/status match the pond and sensor mapping. | V02 `screenshots/04-drawer-04-check-water-data-in-the.png` |

#### 4.5 TC-3188-DRAWER-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Open the device status drawer from D2. | Correct device, status, heartbeat, last data, issue and related pond. | V02 `screenshots/05-drawer-05-open-the-device-status-drawer.png` |

#### 4.6 TC-3188-DRAWER-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Open the alert detail drawer from A1. | Correct severity, title, pond, metric/value/threshold, status and timestamps. | V02 `screenshots/06-drawer-06-open-the-alert-detail-drawer.png` |

#### 4.7 TC-3188-DRAWER-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Close each drawer with the close button/clicking outside per design. | The drawer closes; Dashboard filters are kept. | V02 `screenshots/07-drawer-07-close-each-drawer-with-the.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/07b-V03-after-reload.png` |

#### 4.8 TC-3188-DRAWER-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The object is deleted/revoked while the drawer is loading. | Shows not found/no permission, not old data. | V02 `screenshots/08-drawer-08-the-object-is-deleted-revoked.png` |

#### 4.9 TC-3188-DRAWER-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | A link from the P1 drawer to an out-of-scope P2 object. | Backend/UI block it; navigation does not grant new permissions. | V02 `screenshots/09-drawer-09-a-link-from-the-p1.png` |

#### 4.10 TC-3188-DRAWER-10 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The drawer API fails. | An error state with Retry in the drawer; the Dashboard behind keeps its filters/data. | V02 `attachments/10-drawer-10-the-drawer-api-fails.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-12/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-DRAWER-01 | Shows name, identifier, total ponds, ponds by status and F1's pond list. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-DRAWER-02 | Only F1's ponds; shows the main issue/status if any. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-DRAWER-03 | Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-DRAWER-04 | Value/unit/time/status match the pond and sensor mapping. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-DRAWER-05 | Correct device, status, heartbeat, last data, issue and related pond. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-DRAWER-06 | Correct severity, title, pond, metric/value/threshold, status and timestamps. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-DRAWER-07 | The drawer closes; Dashboard filters are kept. | P1 – main flow / key acceptance criterion |
| 8 | TC-3188-DRAWER-08 | Shows not found/no permission, not old data. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3188-DRAWER-09 | Backend/UI block it; navigation does not grant new permissions. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3188-DRAWER-10 | An error state with Retry in the drawer; the Dashboard behind keeps its filters/data. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-12/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-12.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-12/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-12/
├── test-report.md
├── video/TT-3188-12.mp4
├── attachments/
│   ├── 10-drawer-10-the-drawer-api-fails.json
└── screenshots/
    ├── 01-drawer-01-open-the-farm-detail-drawer.png
    ├── 02-drawer-02-check-the-pond-list-in.png
    ├── 03-drawer-03-open-the-pond-detail-drawer.png
    └── ...
```

Every file the task must produce (20 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (20 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-12.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-12/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-12/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-DRAWER-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-09 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-10 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-12/test-report.md`)

```markdown
# Test Report — TT-3188-12: #3188 §4.12 Detail drawers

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
| 1 | TC-3188-DRAWER-01 | Shows name, identifier, total ponds, ponds by status and F1's pond list. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-drawer-01-open-the-farm-detail-drawer.png) | |

## Step results

### 1. TC-3188-DRAWER-01 · Happy · P1 → …

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the farm detail drawer from F1. | Shows name, identifier, total ponds, ponds by status and F1's pond list. | … | … | [01](screenshots/01-drawer-01-open-the-farm-detail-drawer.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-12/`. | Met / Not met: … |

- **Video:** [video/TT-3188-12.mp4](video/TT-3188-12.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
