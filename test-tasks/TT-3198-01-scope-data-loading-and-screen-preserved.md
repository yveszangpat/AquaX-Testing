# TT-3198-01 — #3198 §4.1 Scope, data loading and screen preserved

| Item | Value |
|---|---|
| Test task | **TT-3198-01** · 8 cases |
| Source | Ticket #3198 – Fault report from a device, photo attachments · §4.1 Scope, data loading and screen preserved · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 6 · P1 2 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3198-01/` |
| Traceability | US-AU-006, US-NFR-001 · AC-01 · NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **scope, data loading and screen preserved** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- P1: defined by ticket #3198 test data (Test plan Q-19)
- U1: defined by ticket #3198 test data (Test plan Q-19)
- D3: defined by ticket #3198 test data (Test plan Q-19)
- P2: defined by ticket #3198 test data (Test plan Q-19)
- U2: defined by ticket #3198 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-SCOPE-01 | Happy | P0 | 1. U1 opens P1's detail. | The "Thiết bị & Cảm biến" (devices & sensors) section shows only devices/sensors assigned to P1 and within U1's scope. | `screenshots/01-scope-01-u1-opens-p1-s-detail.png` |
| 2 | TC-3198-SCOPE-02 | Negative | P0 | 1. Use a deep link/request changing pondId to P2 or device D3. | Backend/client block access; out-of-scope devices or a wrong-context ticket modal are not rendered. | `attachments/02-scope-02-use-a-deep-link-request.json` |
| 3 | TC-3198-SCOPE-03 | Negative | P0 | 1. Mock the API returning D3 in P1's list. | The client does not render D3; the wrong-scope data is logged per the monitoring policy if any. | `attachments/03-scope-03-mock-the-api-returning-d3.json` |
| 4 | TC-3198-SCOPE-04 | Happy | P1 | 1. Open P1's detail and check the sections other than devices & sensors. | Other sections keep their layout, data and behaviour; only the changes needed for the task. | `screenshots/04-scope-04-open-p1-s-detail-and.png` |
| 5 | TC-3198-SCOPE-05 | Negative | P0 | 1. U2 without ticket-creation permission taps a device icon or calls the create API. | The icon/action is hidden/disabled or the backend rejects it; no ticket is created. | `attachments/05-scope-05-u2-without-ticket-creation-permission.json` |
| 6 | TC-3198-SCOPE-06 | Edge | P0 | 1. D3 is deleted/revoked after the section loaded but before the modal opens. | The app does not open the submit form for D3, or shows the device is no longer available. | `screenshots/06-scope-06-d3-is-deleted-revoked-after.png` |
| 7 | TC-3198-SCOPE-07 | Edge | P1 | 1. P1's assignment changes while the modal/request is being processed. | The request checks the latest scope; no ticket is created for a context no longer permitted. | `attachments/07-scope-07-p1-s-assignment-changes-while.json` |
| 8 | TC-3198-SCOPE-08 | Negative | P0 | 1. The user tries to pass a different requester in the create-ticket request. | The backend ignores/rejects the fake requester; the requester must be the logged-in U1. | `attachments/08-scope-08-the-user-tries-to-pass.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3198-SCOPE-01 | The "Thiết bị & Cảm biến" (devices & sensors) section shows only devices/sensors assigned to P1 and within U1's scope. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3198-SCOPE-02 | Backend/client block access; out-of-scope devices or a wrong-context ticket modal are not rendered. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3198-SCOPE-03 | The client does not render D3; the wrong-scope data is logged per the monitoring policy if any. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3198-SCOPE-04 | Other sections keep their layout, data and behaviour; only the changes needed for the task. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-SCOPE-05 | The icon/action is hidden/disabled or the backend rejects it; no ticket is created. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3198-SCOPE-06 | The app does not open the submit form for D3, or shows the device is no longer available. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3198-SCOPE-07 | The request checks the latest scope; no ticket is created for a context no longer permitted. | P1 – main flow / key acceptance criterion |
| 8 | TC-3198-SCOPE-08 | The backend ignores/rejects the fake requester; the requester must be the logged-in U1. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3198-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3198-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3198-01/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3198-01/
├── test-report.md
├── video/TT-3198-01.mp4
├── attachments/
│   ├── 02-scope-02-use-a-deep-link-request.json
│   ├── 03-scope-03-mock-the-api-returning-d3.json
│   ├── 05-scope-05-u2-without-ticket-creation-permission.json
│   └── ...
└── screenshots/
    ├── 01-scope-01-u1-opens-p1-s-detail.png
    ├── 04-scope-04-open-p1-s-detail-and.png
    ├── 06-scope-06-d3-is-deleted-revoked-after.png
```

Every file the task must produce (3 screenshots, 5 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3198-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-SCOPE-01 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-02 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-03 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-04 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-05 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-06 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-07 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |
| TC-3198-SCOPE-08 | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3198-01/test-report.md`)

```markdown
# Test Report — TT-3198-01: #3198 §4.1 Scope, data loading and screen preserved

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3198-01.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3198-SCOPE-01 | … | The "Thiết bị & Cảm biến" (devices & sensors) section shows only devices/sensors… | … | PASS | screenshots/01-scope-01-u1-opens-p1-s-detail.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
