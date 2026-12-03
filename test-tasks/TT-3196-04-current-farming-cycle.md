# TT-3196-04 — #3196 §4.4 Current farming cycle

| Item | Value |
|---|---|
| Test task | **TT-3196-04** · 10 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.4 Current farming cycle · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3196-04/` |
| Traceability | US-FP-003 · AC-03 · FR-02-003, FR-03-007 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **current farming cycle** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- C1: defined by ticket #3196 test data (Test plan Q-19)
- P1: defined by ticket #3196 test data (Test plan Q-19)
- C2: defined by ticket #3196 test data (Test plan Q-19)
- C3: defined by ticket #3196 test data (Test plan Q-19)
- P2: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-CROP-01 | Happy | P1 | 1. Open P1 with active crop C1. | The section shows crop code/year, shrimp type, start date and current days of farming. | `screenshots/01-crop-01-open-p1-with-active-crop.png` |
| 2 | TC-3196-CROP-02 | Happy | P1 | 1. Check C1's density, expected biomass and expected harvest date. | Fields with data display per the contract. | `screenshots/02-crop-02-check-c1-s-density-expected.png` |
| 3 | TC-3196-CROP-03 | Happy | P1 | 1. Compare days of farming with the start date, timezone and backend. | Days of farming match the data source, with no timezone drift or double counting. | `screenshots/03-crop-03-compare-days-of-farming-with.png` |
| 4 | TC-3196-CROP-04 | Edge | P1 | 1. The backend returns two active crops for the same P1. | The app does not show two crops at once; it follows the contract/error policy and logs the inconsistency if applicable. | `screenshots/04-crop-04-the-backend-returns-two-active.png` |
| 5 | TC-3196-CROP-05 | Happy | P1 | 1. Open P1 with no active crop, like C2. | Shows "Chưa có vụ nuôi hiện tại"/empty state; a closed crop is not used as the current crop. | `screenshots/05-crop-05-open-p1-with-no-active.png` |
| 6 | TC-3196-CROP-06 | Happy | P1 | 1. Open P1 with only closed crop C3. | Data is shown read-only or the current crop is empty per the business rule; C3 is not treated as active. | `screenshots/06-crop-06-open-p1-with-only-closed.png` |
| 7 | TC-3196-CROP-07 | Edge | P2 | 1. Some crop fields are null. | Optional fields use placeholders/are hidden; the section still shows the other fields. | `screenshots/07-crop-07-some-crop-fields-are-null.png` |
| 8 | TC-3196-CROP-08 | Negative | P0 | 1. The crop API returns a crop of P2/another pond. | The app does not render a wrong-context crop. | `attachments/08-crop-08-the-crop-api-returns-a.json` |
| 9 | TC-3196-CROP-09 | Edge | P1 | 1. The crop status changes while the detail is open. | Refresh/resume shows the new status; no fake update before the backend. | `screenshots/09-crop-09-the-crop-status-changes-while.png` |
| 10 | TC-3196-CROP-10 | Happy | P2 | 1. Back/refresh after crop data loaded successfully. | The crop section is not duplicated, loses no data and stays on P1. | `screenshots/10-crop-10-back-refresh-after-crop-data.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-CROP-01 | The section shows crop code/year, shrimp type, start date and current days of farming. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-CROP-02 | Fields with data display per the contract. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-CROP-03 | Days of farming match the data source, with no timezone drift or double counting. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-CROP-04 | The app does not show two crops at once; it follows the contract/error policy and logs the inconsistency if applicable. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-CROP-05 | Shows "Chưa có vụ nuôi hiện tại"/empty state; a closed crop is not used as the current crop. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-CROP-06 | Data is shown read-only or the current crop is empty per the business rule; C3 is not treated as active. | P1 – main flow / key acceptance criterion |
| 7 | TC-3196-CROP-07 | Optional fields use placeholders/are hidden; the section still shows the other fields. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-CROP-08 | The app does not render a wrong-context crop. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3196-CROP-09 | Refresh/resume shows the new status; no fake update before the backend. | P1 – main flow / key acceptance criterion |
| 10 | TC-3196-CROP-10 | The crop section is not duplicated, loses no data and stays on P1. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3196-04/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-04/
├── test-report.md
├── video/TT-3196-04.mp4
├── attachments/
│   ├── 08-crop-08-the-crop-api-returns-a.json
└── screenshots/
    ├── 01-crop-01-open-p1-with-active-crop.png
    ├── 02-crop-02-check-c1-s-density-expected.png
    ├── 03-crop-03-compare-days-of-farming-with.png
    └── ...
```

Every file the task must produce (9 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-CROP-01 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-02 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-03 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-04 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-05 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-06 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-07 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-08 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-09 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3196-CROP-10 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |

Story and AC text:

- **US-FP-003** — As an operator, I want pond detail to show current crop context, so that daily decisions use the active crop.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3196-04/test-report.md`)

```markdown
# Test Report — TT-3196-04: #3196 §4.4 Current farming cycle

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3196-04.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3196-CROP-01 | … | The section shows crop code/year, shrimp type, start date and current days of fa… | … | PASS | screenshots/01-crop-01-open-p1-with-active-crop.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
