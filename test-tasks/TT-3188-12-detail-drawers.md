# TT-3188-12 — #3188 §4.12 Detail drawers

| Item | Value |
|---|---|
| Test task | **TT-3188-12** · 10 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.12 Detail drawers · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – Playwright |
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

## 3. Test data

- F1: defined by ticket #3188 test data (Test plan Q-19)
- P3: defined by ticket #3188 test data (Test plan Q-19)
- D2: defined by ticket #3188 test data (Test plan Q-19)
- A1: defined by ticket #3188 test data (Test plan Q-19)
- P1: defined by ticket #3188 test data (Test plan Q-19)
- P2: defined by ticket #3188 test data (Test plan Q-19)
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
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen (web: URL bar visible).
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-12/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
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

Every file the task must produce (9 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-12.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-12/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-12/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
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

## 9. test-report.md template (filled into `test-reports/TT-3188-12/test-report.md`)

```markdown
# Test Report — TT-3188-12: #3188 §4.12 Detail drawers

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3188-12.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3188-DRAWER-01 | … | Shows name, identifier, total ponds, ponds by status and F1's pond list.… | … | PASS | screenshots/01-drawer-01-open-the-farm-detail-drawer.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
