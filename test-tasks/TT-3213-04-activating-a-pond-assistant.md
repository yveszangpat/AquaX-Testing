# TT-3213-04 — #3213 §4.4 Activating a pond assistant

| Item | Value |
|---|---|
| Test task | **TT-3213-04** · 10 cases |
| Source | Ticket #3213 – Assign ponds, suspend, activate, delete pond assistant · §4.4 Activating a pond assistant · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 3 · P1 7 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3213-04/` |
| Traceability | US-AU-005 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **activating a pond assistant** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- O1: defined by ticket #3213 test data (Test plan Q-19)
- S3: defined by ticket #3213 test data (Test plan Q-19)
- A1: defined by ticket #3213 test data (Test plan Q-19)
- P1: defined by ticket #3213 test data (Test plan Q-19)
- P2: defined by ticket #3213 test data (Test plan Q-19)
- S4: defined by ticket #3213 test data (Test plan Q-19)
- S1: defined by ticket #3213 test data (Test plan Q-19)
- C1: defined by ticket #3213 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-REACT-01 | Happy | P1 | 1. O1 opens Deactivated card S3 and taps the "Kích hoạt" switch/action. | Opens the "Kích hoạt Hỗ trợ viên" (activate assistant) pop-up. | `screenshots/01-react-01-o1-opens-deactivated-card-s3.png` |
| 2 | TC-3213-REACT-02 | Happy | P1 | 1. Check the content of the activate pop-up. | Shows the correct name, phone and a notice that access to assigned ponds will be restored. | `screenshots/02-react-02-check-the-content-of-the.png` |
| 3 | TC-3213-REACT-03 | Happy | P1 | 1. Tap "Hủy" in the pop-up. | The pop-up closes. S3 stays Deactivated, switch off, delete icon unchanged. | `screenshots/03-react-03-tap-huy-in-the-pop.png` |
| 4 | TC-3213-REACT-04 | Happy | P0 | 1. Tap "Kích hoạt" for S3 with assignment A1 and the API succeeds. | S3 moves Deactivated → Active. The switch is on and access to P1/P2 is restored. | `attachments/04-react-04-tap-kich-hoat-for-s3.json` |
| 5 | TC-3213-REACT-05 | Happy | P1 | 1. Check assignments after activation. | Assignments are not recreated, reset or duplicated; access is restored for the currently assigned ponds. | `screenshots/05-react-05-check-assignments-after-activation.png` |
| 6 | TC-3213-REACT-06 | Happy | P1 | 1. Activate S4, which has no assignments. | The member becomes Active but has no pond access. The card clearly shows no assignments. | `screenshots/06-react-06-activate-s4-which-has-no.png` |
| 7 | TC-3213-REACT-07 | Negative | P0 | 1. From Active card S1, try the activate action. | The action is absent/disabled. The backend rejects the invalid transition. | `screenshots/07-react-07-from-active-card-s1-try.png` |
| 8 | TC-3213-REACT-08 | Negative | P1 | 1. The activate API returns an error/timeout. | The card stays Deactivated, switch off, assignments unchanged, with an error/retry. | `attachments/08-react-08-the-activate-api-returns-an.json` |
| 9 | TC-3213-REACT-09 | Edge | P0 | 1. While the pop-up is open, C1 activates S3.<br>2. O1 taps "Kích hoạt". | The app checks the latest state, sends no duplicate transition and shows no fake success. | `screenshots/09-react-09-while-the-pop-up-is.png`<br>`screenshots/10-react-09-o1-taps-kich-hoat.png` |
| 10 | TC-3213-REACT-10 | Edge/Audit | P1 | 1. Double-tap "Kích hoạt" or retry after a timeout.<br>2. Check the audit.<br>3. Open the audit/activity log and find the record of the action just performed. | Only one transition is processed. The audit records actor, time, before/after status; the password is not reset. | `screenshots/11-react-10-double-tap-kich-hoat-or.png`<br>`screenshots/12-react-10-check-the-audit.png`<br>`screenshots/13-react-10-audit-log.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3213-REACT-01 | Opens the "Kích hoạt Hỗ trợ viên" (activate assistant) pop-up. | P1 – main flow / key acceptance criterion |
| 2 | TC-3213-REACT-02 | Shows the correct name, phone and a notice that access to assigned ponds will be restored. | P1 – main flow / key acceptance criterion |
| 3 | TC-3213-REACT-03 | The pop-up closes. S3 stays Deactivated, switch off, delete icon unchanged. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-REACT-04 | S3 moves Deactivated → Active. The switch is on and access to P1/P2 is restored. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3213-REACT-05 | Assignments are not recreated, reset or duplicated; access is restored for the currently assigned ponds. | P1 – main flow / key acceptance criterion |
| 6 | TC-3213-REACT-06 | The member becomes Active but has no pond access. The card clearly shows no assignments. | P1 – main flow / key acceptance criterion |
| 7 | TC-3213-REACT-07 | The action is absent/disabled. The backend rejects the invalid transition. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3213-REACT-08 | The card stays Deactivated, switch off, assignments unchanged, with an error/retry. | P1 – main flow / key acceptance criterion |
| 9 | TC-3213-REACT-09 | The app checks the latest state, sends no duplicate transition and shows no fake success. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3213-REACT-10 | Only one transition is processed. The audit records actor, time, before/after status; the password is not reset. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3213-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3213-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3213-04/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3213-04/
├── test-report.md
├── video/TT-3213-04.mp4
├── attachments/
│   ├── 04-react-04-tap-kich-hoat-for-s3.json
│   ├── 08-react-08-the-activate-api-returns-an.json
└── screenshots/
    ├── 01-react-01-o1-opens-deactivated-card-s3.png
    ├── 02-react-02-check-the-content-of-the.png
    ├── 03-react-03-tap-huy-in-the-pop.png
    └── ...
```

Every file the task must produce (11 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (13 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3213-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-REACT-01 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-02 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-03 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-04 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-05 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-06 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-07 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-08 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-09 | US-AU-005 | AC-02 | FR-01-004 | Direct |
| TC-3213-REACT-10 | US-AU-005 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-005** — As an admin, I want to disable users instead of deleting history, so that operational traceability is preserved.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3213-04/test-report.md`)

```markdown
# Test Report — TT-3213-04: #3213 §4.4 Activating a pond assistant

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3213-04.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3213-REACT-01 | … | Opens the "Kích hoạt Hỗ trợ viên" (activate assistant) pop-up.… | … | PASS | screenshots/01-react-01-o1-opens-deactivated-card-s3.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
