# TT-3213-01 — #3213 §4.1 Permission and data scope

| Item | Value |
|---|---|
| Test task | **TT-3213-01** · 8 cases |
| Source | Ticket #3213 – Assign ponds, suspend, activate, delete pond assistant · §4.1 Permission and data scope · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 7 · P1 1 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3213-01/` |
| Traceability | US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **permission and data scope** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- O1: defined by ticket #3213 test data (Test plan Q-19)
- O2: defined by ticket #3213 test data (Test plan Q-19)
- P3: defined by ticket #3213 test data (Test plan Q-19)
- S1: defined by ticket #3213 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-AUTH-01 | Happy | P0 | 1. Log in as O1, open the assistant list and perform the permitted actions. | "Gán hồ", "Tạm dừng" (suspend), "Kích hoạt" (activate) and "Xóa" open the correct flow for the member's status. | `screenshots/01-auth-01-log-in-as-o1-open.png` |
| 2 | TC-3213-AUTH-02 | Negative | P0 | 1. Log in as O2, open a member card and try the actions through the UI. | Actions are hidden/disabled or a permission error shows. Seeing the card does not imply permission. | `screenshots/02-auth-02-log-in-as-o2-open.png` |
| 3 | TC-3213-AUTH-03 | Negative/API | P0 | 1. Use O2's token to call the assign, deactivate, activate and delete APIs. | The backend rejects every unpermitted request. Assignments and statuses are unchanged. | `screenshots/03-auth-03-use-o2-s-token-to.png` |
| 4 | TC-3213-AUTH-04 | Negative | P0 | 1. O1 opens the assign-pond modal for a member but passes an out-of-scope farm/pond. | Out-of-scope ponds do not appear or cannot be selected. The backend also rejects a modified request. | `screenshots/04-auth-04-o1-opens-the-assign-pond.png` |
| 5 | TC-3213-AUTH-05 | Negative/API | P0 | 1. Call the API to assign P3 to S1 by editing pondId/farmId in the request. | The backend returns a scope/permission error. No out-of-scope assignment is created and the card is not falsely updated. | `attachments/05-auth-05-call-the-api-to-assign.json` |
| 6 | TC-3213-AUTH-06 | Edge | P0 | 1. Open the modal as O1, then change O1's management permission or farm scope before saving. | The backend checks the latest permission/scope. The request is rejected or only the still-valid part is saved per contract. | `screenshots/06-auth-06-open-the-modal-as-o1.png` |
| 7 | TC-3213-AUTH-07 | Negative | P0 | 1. Use a deep link/cache to open an action for a member outside O1's scope. | The app blocks access. Cache or deep link do not bypass permission. | `screenshots/07-auth-07-use-a-deep-link-cache.png` |
| 8 | TC-3213-AUTH-08 | Happy | P1 | 1. Check with O1 managing several farms and ponds. | The modal shows only the farms/ponds O1 may manage; assignments do not mix other farms' data. | `screenshots/08-auth-08-check-with-o1-managing-several.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3213-AUTH-01 | "Gán hồ", "Tạm dừng" (suspend), "Kích hoạt" (activate) and "Xóa" open the correct flow for the member's status. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3213-AUTH-02 | Actions are hidden/disabled or a permission error shows. Seeing the card does not imply permission. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3213-AUTH-03 | The backend rejects every unpermitted request. Assignments and statuses are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3213-AUTH-04 | Out-of-scope ponds do not appear or cannot be selected. The backend also rejects a modified request. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3213-AUTH-05 | The backend returns a scope/permission error. No out-of-scope assignment is created and the card is not falsely updated. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3213-AUTH-06 | The backend checks the latest permission/scope. The request is rejected or only the still-valid part is saved per contract. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3213-AUTH-07 | The app blocks access. Cache or deep link do not bypass permission. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3213-AUTH-08 | The modal shows only the farms/ponds O1 may manage; assignments do not mix other farms' data. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3213-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3213-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3213-01/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3213-01/
├── test-report.md
├── video/TT-3213-01.mp4
├── attachments/
│   ├── 05-auth-05-call-the-api-to-assign.json
└── screenshots/
    ├── 01-auth-01-log-in-as-o1-open.png
    ├── 02-auth-02-log-in-as-o2-open.png
    ├── 03-auth-03-use-o2-s-token-to.png
    └── ...
```

Every file the task must produce (7 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3213-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-AUTH-01 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-02 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-03 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-04 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-05 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-06 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-07 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3213-AUTH-08 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3213-01/test-report.md`)

```markdown
# Test Report — TT-3213-01: #3213 §4.1 Permission and data scope

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3213-01.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3213-AUTH-01 | … | "Gán hồ", "Tạm dừng" (suspend), "Kích hoạt" (activate) and "Xóa" open the correc… | … | PASS | screenshots/01-auth-01-log-in-as-o1-open.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
