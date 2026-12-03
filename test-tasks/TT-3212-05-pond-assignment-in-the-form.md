# TT-3212-05 — #3212 §4.5 Pond assignment in the form

| Item | Value |
|---|---|
| Test task | **TT-3212-05** · 12 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.5 Pond assignment in the form · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 10 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3212-05/` |
| Traceability | US-AU-006, US-AU-007 · AC-01, AC-02 · FR-01-005, FR-02-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **pond assignment in the form** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- O1: defined by ticket #3212 test data (Test plan Q-19)
- F1: defined by ticket #3212 test data (Test plan Q-19)
- P3: defined by ticket #3212 test data (Test plan Q-19)
- P1: defined by ticket #3212 test data (Test plan Q-19)
- S1: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-ASSIGN-01 | Happy | P1 | 1. Open the "Phân công hồ nuôi" (pond assignment) section on the Add form. | Only farms/ponds in O1's scope are shown. No pond is selected by default. | `screenshots/01-assign-01-open-the-phan-cong-ho.png` |
| 2 | TC-3212-ASSIGN-02 | Happy | P1 | 1. Create an account with 0 ponds and valid required fields. | The section shows "Chưa chọn hồ" (no pond selected) or equivalent; submit is still allowed. | `screenshots/02-assign-02-create-an-account-with-0.png` |
| 3 | TC-3212-ASSIGN-03 | Happy | P0 | 1. After creating with no pond, use the assistant's session to request pond data. | The account exists but has no pond access until assigned. | `attachments/03-assign-03-after-creating-with-no-pond.json` |
| 4 | TC-3212-ASSIGN-04 | Happy | P1 | 1. Select ponds of F1 one by one. | Each pond becomes checked; the farm count and total pond count update correctly. | `screenshots/04-assign-04-select-ponds-of-f1-one.png` |
| 5 | TC-3212-ASSIGN-05 | Happy | P1 | 1. Tick the farm checkbox when no pond is selected. | All ponds in the farm are selected, the farm shows as fully selected and displays 4/4. | `screenshots/05-assign-05-tick-the-farm-checkbox-when.png` |
| 6 | TC-3212-ASSIGN-06 | Happy | P1 | 1. Select 1 or 2 of F1's 4 ponds. | The farm checkbox is indeterminate, shows 1/4 or 2/4, and the total is correct. | `screenshots/06-assign-06-select-1-or-2-of.png` |
| 7 | TC-3212-ASSIGN-07 | Happy | P1 | 1. Deselect all ponds in F1. | The farm returns to 0/4/unselected; the form can still be submitted if policy allows 0 ponds. | `screenshots/07-assign-07-deselect-all-ponds-in-f1.png` |
| 8 | TC-3212-ASSIGN-08 | Happy | P1 | 1. Select ponds from several farms in O1's scope. | Several farms can be selected; the total pond count is the sum over the farms. | `screenshots/08-assign-08-select-ponds-from-several-farms.png` |
| 9 | TC-3212-ASSIGN-09 | Negative | P0 | 1. The API returns, or the client tries to select, P3 outside scope. | P3 is not shown/cannot be selected; the backend rejects a modified request. | `attachments/09-assign-09-the-api-returns-or-the.json` |
| 10 | TC-3212-ASSIGN-10 | Edge | P1 | 1. P1 is deleted/revoked while the form is open, then submit. | The app removes P1 from the selection or asks to refresh; no non-existent/out-of-scope assignment is saved. | `screenshots/10-assign-10-p1-is-deleted-revoked-while.png` |
| 11 | TC-3212-ASSIGN-11 | Edge | P1 | 1. The Edit form of S1 preloads current assignments; then deselect some/all ponds. | The selection reflects the change; saving removes the corresponding access but keeps activity history. | `screenshots/11-assign-11-the-edit-form-of-s1.png` |
| 12 | TC-3212-ASSIGN-12 | Negative | P1 | 1. The assignment API returns an error/timeout on submit. | The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry. | `attachments/12-assign-12-the-assignment-api-returns-an.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-ASSIGN-01 | Only farms/ponds in O1's scope are shown. No pond is selected by default. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-ASSIGN-02 | The section shows "Chưa chọn hồ" (no pond selected) or equivalent; submit is still allowed. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-ASSIGN-03 | The account exists but has no pond access until assigned. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3212-ASSIGN-04 | Each pond becomes checked; the farm count and total pond count update correctly. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-ASSIGN-05 | All ponds in the farm are selected, the farm shows as fully selected and displays 4/4. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-ASSIGN-06 | The farm checkbox is indeterminate, shows 1/4 or 2/4, and the total is correct. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-ASSIGN-07 | The farm returns to 0/4/unselected; the form can still be submitted if policy allows 0 ponds. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-ASSIGN-08 | Several farms can be selected; the total pond count is the sum over the farms. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-ASSIGN-09 | P3 is not shown/cannot be selected; the backend rejects a modified request. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3212-ASSIGN-10 | The app removes P1 from the selection or asks to refresh; no non-existent/out-of-scope assignment is saved. | P1 – main flow / key acceptance criterion |
| 11 | TC-3212-ASSIGN-11 | The selection reflects the change; saving removes the corresponding access but keeps activity history. | P1 – main flow / key acceptance criterion |
| 12 | TC-3212-ASSIGN-12 | The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-05/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-05/
├── test-report.md
├── video/TT-3212-05.mp4
├── attachments/
│   ├── 03-assign-03-after-creating-with-no-pond.json
│   ├── 09-assign-09-the-api-returns-or-the.json
│   ├── 12-assign-12-the-assignment-api-returns-an.json
└── screenshots/
    ├── 01-assign-01-open-the-phan-cong-ho.png
    ├── 02-assign-02-create-an-account-with-0.png
    ├── 04-assign-04-select-ponds-of-f1-one.png
    └── ...
```

Every file the task must produce (9 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-ASSIGN-01 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-02 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-03 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-04 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-05 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-06 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-07 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-08 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-09 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-10 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-11 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-12 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3212-05/test-report.md`)

```markdown
# Test Report — TT-3212-05: #3212 §4.5 Pond assignment in the form

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 12)
- **Video:** video/TT-3212-05.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3212-ASSIGN-01 | … | Only farms/ponds in O1's scope are shown. No pond is selected by default.… | … | PASS | screenshots/01-assign-01-open-the-phan-cong-ho.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
