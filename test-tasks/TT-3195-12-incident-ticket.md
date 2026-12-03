# TT-3195-12 — #3195 §4.12 Incident / ticket

| Item | Value |
|---|---|
| Test task | **TT-3195-12** · 7 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.12 Incident / ticket · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 5 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3195-12/` |
| Traceability | US-TK-003 · AC-08 · FR-09-003 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **incident / ticket** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- P1: defined by ticket #3195 test data (Test plan Q-19)
- P2: defined by ticket #3195 test data (Test plan Q-19)
- P1 with N−1, N and N+1 incidents.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-INCIDENT-01 | Happy | P1 | 1. Open P1 with incidents in progress/overdue. | The section shows the count and items for the correct pond/device/issue. | `screenshots/01-incident-01-open-p1-with-incidents-in.png` |
| 2 | TC-3195-INCIDENT-02 | Happy | P1 | 1. Check an incident item. | Shows code, severity, status, content and time. | `screenshots/02-incident-02-check-an-incident-item.png` |
| 3 | TC-3195-INCIDENT-03 | Happy | P1 | 1. There are more incidents than visible items. | A "Xem tất cả" (view all) link shows and opens the permitted list. | `screenshots/03-incident-03-there-are-more-incidents-than.png` |
| 4 | TC-3195-INCIDENT-04 | Negative | P0 | 1. Incidents of P2/out-of-scope devices are returned. | Not rendered/counted/opened. | `screenshots/04-incident-04-incidents-of-p2-out-of.png` |
| 5 | TC-3195-INCIDENT-05 | Happy | P1 | 1. Tap an incident item. | Opens the correct incident/ticket detail if the module exists. | `screenshots/05-incident-05-tap-an-incident-item.png` |
| 6 | TC-3195-INCIDENT-06 | Happy | P2 | 1. P1 has no incidents. | An empty state shows; the section is not left blank. | `screenshots/06-incident-06-p1-has-no-incidents.png` |
| 7 | TC-3195-INCIDENT-07 | Boundary | P1 | 1. Prepare P1 with N−1 incidents and open P1's detail.<br>2. Add an incident so P1 has exactly N, then refresh.<br>3. Add an incident so P1 has N+1, then refresh. | Count and the 'View all' link are correct at N−1, N and N+1. | `screenshots/07-incident-07-prepare-p1-with-n1-incidents.png`<br>`screenshots/08-incident-07-add-an-incident-so-p1.png`<br>`screenshots/09-incident-07-add-an-incident-so-p1.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-12/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-INCIDENT-01 | The section shows the count and items for the correct pond/device/issue. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-INCIDENT-02 | Shows code, severity, status, content and time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-INCIDENT-03 | A "Xem tất cả" (view all) link shows and opens the permitted list. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-INCIDENT-04 | Not rendered/counted/opened. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-INCIDENT-05 | Opens the correct incident/ticket detail if the module exists. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-INCIDENT-06 | An empty state shows; the section is not left blank. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3195-INCIDENT-07 | Count and the 'View all' link are correct at N−1, N and N+1. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-12/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-12.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. Write `test-reports/TT-3195-12/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-12/
├── test-report.md
├── video/TT-3195-12.mp4
└── screenshots/
    ├── 01-incident-01-open-p1-with-incidents-in.png
    ├── 02-incident-02-check-an-incident-item.png
    ├── 03-incident-03-there-are-more-incidents-than.png
    └── ...
```

Every file the task must produce (9 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 7 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `video/TT-3195-12.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-12/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-12/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-INCIDENT-01 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-02 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-03 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-04 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-05 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-06 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-07 | US-TK-003 | AC-08 | FR-09-003 | Direct |

Story and AC text:

- **US-TK-003** — As a user, I want ticket filters, so that I can find issues by status, type, assignee, pond and time.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3195-12/test-report.md`)

```markdown
# Test Report — TT-3195-12: #3195 §4.12 Incident / ticket

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 7)
- **Video:** video/TT-3195-12.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3195-INCIDENT-01 | … | The section shows the count and items for the correct pond/device/issue.… | … | PASS | screenshots/01-incident-01-open-p1-with-incidents-in.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
