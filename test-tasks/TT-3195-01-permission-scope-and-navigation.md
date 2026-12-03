# TT-3195-01 — #3195 §4.1 Permission, scope and navigation

| Item | Value |
|---|---|
| Test task | **TT-3195-01** · 8 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.1 Permission, scope and navigation · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 8 · P1 0 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3195-01/` |
| Traceability | US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **permission, scope and navigation** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- P1: defined by ticket #3195 test data (Test plan Q-19)
- T1: defined by ticket #3195 test data (Test plan Q-19)
- T2: defined by ticket #3195 test data (Test plan Q-19)
- U1: defined by ticket #3195 test data (Test plan Q-19)
- P2: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-ACCESS-01 | Happy | P0 | 1. T1 opens P1's detail from the "Ao nuôi" (ponds) list. | Loads the correct P1 data and P1's devices within T1's scope. | `screenshots/01-access-01-t1-opens-p1-s-detail.png` |
| 2 | TC-3195-ACCESS-02 | Negative | P0 | 1. U1/T2 use navigation/deep link to open P1 without permission. | App/backend block it; no farm, crop, water, device, alert or incident info is rendered. | `screenshots/02-access-02-u1-t2-use-navigation-deep.png` |
| 3 | TC-3195-ACCESS-03 | Negative | P0 | 1. T1 edits the route/deviceId/pondId to P2. | Backend/client block it; P2 data is not fetched or rendered. | `screenshots/03-access-03-t1-edits-the-route-deviceid.png` |
| 4 | TC-3195-ACCESS-04 | Negative | P0 | 1. Use cache/preload/back stack to view P2 after the assignment was revoked. | Cache does not bypass permission; out-of-scope data does not appear. | `screenshots/04-access-04-use-cache-preload-back-stack.png` |
| 5 | TC-3195-ACCESS-05 | Edge | P0 | 1. Revoke P1 while the detail or a device modal is open, then submit an action. | The request is rejected; the app shows that permission/context changed and does not fake an update. | `screenshots/05-access-05-revoke-p1-while-the-detail.png` |
| 6 | TC-3195-ACCESS-06 | Negative/API | P0 | 1. T1/U1 call the rename/add/delete device API directly with an out-of-scope pond/device. | The backend enforces permission/scope; mapping and device name are unchanged. | `attachments/06-access-06-t1-u1-call-the-rename.json` |
| 7 | TC-3195-ACCESS-07 | Negative | P0 | 1. The API returns P2's devices/sensors/alerts/incidents in P1's response. | The client removes wrong-context data; it is not counted, listed or linked. | `attachments/07-access-07-the-api-returns-p2-s.json` |
| 8 | TC-3195-ACCESS-08 | Edge | P0 | 1. The session expires or the role is revoked while on the detail. | The app asks to log in again/refresh; actions do not continue with the old token. | `screenshots/08-access-08-the-session-expires-or-the.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-ACCESS-01 | Loads the correct P1 data and P1's devices within T1's scope. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3195-ACCESS-02 | App/backend block it; no farm, crop, water, device, alert or incident info is rendered. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3195-ACCESS-03 | Backend/client block it; P2 data is not fetched or rendered. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3195-ACCESS-04 | Cache does not bypass permission; out-of-scope data does not appear. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-ACCESS-05 | The request is rejected; the app shows that permission/context changed and does not fake an update. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3195-ACCESS-06 | The backend enforces permission/scope; mapping and device name are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3195-ACCESS-07 | The client removes wrong-context data; it is not counted, listed or linked. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3195-ACCESS-08 | The app asks to log in again/refresh; actions do not continue with the old token. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3195-01/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-01/
├── test-report.md
├── video/TT-3195-01.mp4
├── attachments/
│   ├── 06-access-06-t1-u1-call-the-rename.json
│   ├── 07-access-07-the-api-returns-p2-s.json
└── screenshots/
    ├── 01-access-01-t1-opens-p1-s-detail.png
    ├── 02-access-02-u1-t2-use-navigation-deep.png
    ├── 03-access-03-t1-edits-the-route-deviceid.png
    └── ...
```

Every file the task must produce (6 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-ACCESS-01 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-02 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-03 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-04 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-05 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-06 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-07 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3195-ACCESS-08 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3195-01/test-report.md`)

```markdown
# Test Report — TT-3195-01: #3195 §4.1 Permission, scope and navigation

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3195-01.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3195-ACCESS-01 | … | Loads the correct P1 data and P1's devices within T1's scope.… | … | PASS | screenshots/01-access-01-t1-opens-p1-s-detail.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
