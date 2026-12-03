# TT-3188-02 — #3188 §4.2 Layout, header and sections

| Item | Value |
|---|---|
| Test task | **TT-3188-02** · 8 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.2 Layout, header and sections · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 6 · P2 2) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-02/` |
| Traceability | US-WM-001 · AC-03 · FR-03-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove that **layout, header and sections** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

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

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-LAYOUT-01 | Happy | P1 | 1. Open the Dashboard. | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | `screenshots/01-layout-01-open-the-dashboard.png` |
| 2 | TC-3188-LAYOUT-02 | Happy | P1 | 1. Check the account header. | Shows the farm owner's account info and profile/logout actions per design. | `screenshots/02-layout-02-check-the-account-header.png` |
| 3 | TC-3188-LAYOUT-03 | Happy | P1 | 1. Check the filter area. | The Farm, Time and Status filters are in the right positions. | `screenshots/03-layout-03-check-the-filter-area.png` |
| 4 | TC-3188-LAYOUT-04 | Happy | P1 | 1. Check the main sections. | Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present. | `screenshots/04-layout-04-check-the-main-sections.png` |
| 5 | TC-3188-LAYOUT-05 | Edge | P2 | 1. Resize to desktop/tablet or zoom the browser. | The layout does not break, cards do not overlap, and filters remain usable. | `screenshots/05-layout-05-resize-to-desktop-tablet-or.png` |
| 6 | TC-3188-LAYOUT-06 | Happy | P1 | 1. Open the Dashboard for the first time. | Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design. | `screenshots/06-layout-06-open-the-dashboard-for-the.png` |
| 7 | TC-3188-LAYOUT-07 | Edge | P2 | 1. Refresh the browser or reopen the tab. | Filters are kept or reset per policy; no out-of-scope data is shown. | `screenshots/07-layout-07-refresh-the-browser-or-reopen.png` |
| 8 | TC-3188-LAYOUT-08 | Negative | P1 | 1. The backend omits a section/config. | The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash. | `screenshots/08-layout-08-the-backend-omits-a-section.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-LAYOUT-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the Dashboard. | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | V02 `screenshots/01-layout-01-open-the-dashboard.png` |

#### 4.2 TC-3188-LAYOUT-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the account header. | Shows the farm owner's account info and profile/logout actions per design. | V02 `screenshots/02-layout-02-check-the-account-header.png` |

#### 4.3 TC-3188-LAYOUT-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check the filter area. | The Farm, Time and Status filters are in the right positions. | V02 `screenshots/03-layout-03-check-the-filter-area.png` |

#### 4.4 TC-3188-LAYOUT-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Check the main sections. | Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present. | V02 `screenshots/04-layout-04-check-the-main-sections.png` |

#### 4.5 TC-3188-LAYOUT-05 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Resize to desktop/tablet or zoom the browser. | The layout does not break, cards do not overlap, and filters remain usable. | V02 `screenshots/05-layout-05-resize-to-desktop-tablet-or.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/05b-V03-after-reload.png` |

#### 4.6 TC-3188-LAYOUT-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Open the Dashboard for the first time. | Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design. | V02 `screenshots/06-layout-06-open-the-dashboard-for-the.png` |

#### 4.7 TC-3188-LAYOUT-07 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Refresh the browser or reopen the tab. | Filters are kept or reset per policy; no out-of-scope data is shown. | V02 `screenshots/07-layout-07-refresh-the-browser-or-reopen.png` |

#### 4.8 TC-3188-LAYOUT-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The backend omits a section/config. | The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash. | V02 `screenshots/08-layout-08-the-backend-omits-a-section.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-LAYOUT-01 | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-LAYOUT-02 | Shows the farm owner's account info and profile/logout actions per design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-LAYOUT-03 | The Farm, Time and Status filters are in the right positions. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-LAYOUT-04 | Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-LAYOUT-05 | The layout does not break, cards do not overlap, and filters remain usable. | P2 – UI, recovery or minor behaviour |
| 6 | TC-3188-LAYOUT-06 | Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-LAYOUT-07 | Filters are kept or reset per policy; no out-of-scope data is shown. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-LAYOUT-08 | The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-02/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3188-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-02/
├── test-report.md
├── video/TT-3188-02.mp4
└── screenshots/
    ├── 01-layout-01-open-the-dashboard.png
    ├── 02-layout-02-check-the-account-header.png
    ├── 03-layout-03-check-the-filter-area.png
    └── ...
```

Every file the task must produce (17 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (17 files in total) |
| `video/TT-3188-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-LAYOUT-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-LAYOUT-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-02/test-report.md`)

```markdown
# Test Report — TT-3188-02: #3188 §4.2 Layout, header and sections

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
| 1 | TC-3188-LAYOUT-01 | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-layout-01-open-the-dashboard.png) | |

## Step results

### 1. TC-3188-LAYOUT-01 · Happy · P1 → …

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the Dashboard. | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | … | … | [01](screenshots/01-layout-01-open-the-dashboard.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-02/`. | Met / Not met: … |

- **Video:** [video/TT-3188-02.mp4](video/TT-3188-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
