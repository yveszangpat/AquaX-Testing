# TT-3188-04 — #3188 §4.4 Filter by farm

| Item | Value |
|---|---|
| Test task | **TT-3188-04** · 8 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.4 Filter by farm · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – Playwright |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 5 · P2 1) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-04/` |
| Traceability | US-WM-001 · AC-03 · FR-03-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **filter by farm** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. The web opens without error at **https://dev-admin-portal.aquax.vn/dashboard**.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- F1: defined by ticket #3188 test data (Test plan Q-19)
- F2: defined by ticket #3188 test data (Test plan Q-19)
- O1: defined by ticket #3188 test data (Test plan Q-19)
- F3: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-FARMFILTER-01 | Happy | P1 | 1. Open the Farm dropdown. | Only F1/F2 in O1's scope appear, plus "Tất cả trang trại". | `screenshots/01-farmfilter-01-open-the-farm-dropdown.png` |
| 2 | TC-3188-FARMFILTER-02 | Negative | P0 | 1. Try to select F3 via the query or by editing the DOM/request. | Cannot be selected/the backend rejects it; the Dashboard does not expose F3. | `attachments/02-farmfilter-02-try-to-select-f3-via.json` |
| 3 | TC-3188-FARMFILTER-03 | Happy | P1 | 1. Select F1. | Metrics, farm cards, pond list, alerts, devices and activity belong only to F1. | `screenshots/03-farmfilter-03-select-f1.png` |
| 4 | TC-3188-FARMFILTER-04 | Happy | P1 | 1. Select "Tất cả trang trại" again. | The Dashboard restores F1+F2 data within O1's scope. | `screenshots/04-farmfilter-04-select-tat-ca-trang-trai.png` |
| 5 | TC-3188-FARMFILTER-05 | Edge | P0 | 1. F1 is revoked/deleted/locked while selected. | The filter clears the invalid selection, reloads options and shows a suitable message. | `screenshots/05-farmfilter-05-f1-is-revoked-deleted-locked.png` |
| 6 | TC-3188-FARMFILTER-06 | Edge | P1 | 1. Combine the F1 filter with time/status. | Results apply AND logic without exposing other farms' data. | `screenshots/06-farmfilter-06-combine-the-f1-filter-with.png` |
| 7 | TC-3188-FARMFILTER-07 | Edge | P2 | 1. Open/close a drawer while F1 is selected. | The F1 filter is kept after closing the drawer. | `screenshots/07-farmfilter-07-open-close-a-drawer-while.png` |
| 8 | TC-3188-FARMFILTER-08 | Negative | P1 | 1. The farm list API fails. | The filter shows error/retry; it does not fall back to all farms in the system. | `attachments/08-farmfilter-08-the-farm-list-api-fails.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-FARMFILTER-01 | Only F1/F2 in O1's scope appear, plus "Tất cả trang trại". | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-FARMFILTER-02 | Cannot be selected/the backend rejects it; the Dashboard does not expose F3. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3188-FARMFILTER-03 | Metrics, farm cards, pond list, alerts, devices and activity belong only to F1. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-FARMFILTER-04 | The Dashboard restores F1+F2 data within O1's scope. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-FARMFILTER-05 | The filter clears the invalid selection, reloads options and shows a suitable message. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3188-FARMFILTER-06 | Results apply AND logic without exposing other farms' data. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-FARMFILTER-07 | The F1 filter is kept after closing the drawer. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-FARMFILTER-08 | The filter shows error/retry; it does not fall back to all farms in the system. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen (web: URL bar visible).
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-04/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-04/
├── test-report.md
├── video/TT-3188-04.mp4
├── attachments/
│   ├── 02-farmfilter-02-try-to-select-f3-via.json
│   ├── 08-farmfilter-08-the-farm-list-api-fails.json
└── screenshots/
    ├── 01-farmfilter-01-open-the-farm-dropdown.png
    ├── 03-farmfilter-03-select-f1.png
    ├── 04-farmfilter-04-select-tat-ca-trang-trai.png
    └── ...
```

Every file the task must produce (6 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-FARMFILTER-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-FARMFILTER-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3188-04/test-report.md`)

```markdown
# Test Report — TT-3188-04: #3188 §4.4 Filter by farm

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3188-04.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3188-FARMFILTER-01 | … | Only F1/F2 in O1's scope appear, plus "Tất cả trang trại".… | … | PASS | screenshots/01-farmfilter-01-open-the-farm-dropdown.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
