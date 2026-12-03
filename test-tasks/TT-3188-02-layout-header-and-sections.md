# TT-3188-02 — #3188 §4.2 Layout, header and sections

| Item | Value |
|---|---|
| Test task | **TT-3188-02** · 8 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.2 Layout, header and sections · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – Playwright |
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
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen (web: URL bar visible).
4. Write `test-reports/TT-3188-02/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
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

Every file the task must produce (8 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `video/TT-3188-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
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

## 9. test-report.md template (filled into `test-reports/TT-3188-02/test-report.md`)

```markdown
# Test Report — TT-3188-02: #3188 §4.2 Layout, header and sections

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3188-02.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3188-LAYOUT-01 | … | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and descrip… | … | PASS | screenshots/01-layout-01-open-the-dashboard.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
