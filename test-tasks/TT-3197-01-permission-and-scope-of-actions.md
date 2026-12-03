# TT-3197-01 — #3197 §4.1 Permission and scope of actions

| Item | Value |
|---|---|
| Test task | **TT-3197-01** · 8 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.1 Permission and scope of actions · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 7 · P1 1 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3197-01/` |
| Traceability | US-IOT-002, US-NFR-001 · AC-01, AC-05 · FR-05-002, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **permission and scope of actions** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- P1: defined by ticket #3197 test data (Test plan Q-19)
- T1: defined by ticket #3197 test data (Test plan Q-19)
- T2: defined by ticket #3197 test data (Test plan Q-19)
- U1: defined by ticket #3197 test data (Test plan Q-19)
- P2: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-ACCESS-01 | Happy | P0 | 1. T1 opens P1's detail. | Devices/sensors of P1 within T1's scope are shown; control/calibration show per permission. | `screenshots/01-access-01-t1-opens-p1-s-detail.png` |
| 2 | TC-3197-ACCESS-02 | Negative | P0 | 1. T2 opens P1's detail without device-control permission. | Status may be viewed if policy allows, but the switch/control is hidden or disabled with a reason. | `screenshots/02-access-02-t2-opens-p1-s-detail.png` |
| 3 | TC-3197-ACCESS-03 | Negative | P0 | 1. T2 without calibration permission opens the sensor calibration section. | Data may be viewed if allowed but calibration cannot be submitted; the UI shows a suitable reason. | `screenshots/03-access-03-t2-without-calibration-permission-opens.png` |
| 4 | TC-3197-ACCESS-04 | Negative/API | P0 | 1. T2/U1 call the command or calibration API directly. | The backend enforces permission and rejects the request; no successful command/calibration log is created. | `attachments/04-access-04-t2-u1-call-the-command.json` |
| 5 | TC-3197-ACCESS-05 | Negative | P0 | 1. T1 uses a deep link/request to act on a device/sensor in P2. | Client/backend block it; no command/calibration is sent outside the assignment. | `attachments/05-access-05-t1-uses-a-deep-link.json` |
| 6 | TC-3197-ACCESS-06 | Edge | P0 | 1. P1 is removed from the assignment while the switch/modal is open. | New requests are blocked; the app shows that permission changed and does not fake a status update. | `screenshots/06-access-06-p1-is-removed-from-the.png` |
| 7 | TC-3197-ACCESS-07 | Negative | P0 | 1. The device is not assigned to P1 or the sensor is not mapped to P1, but the client tries to submit. | The backend rejects it; the UI shows the context/mapping is invalid. | `screenshots/07-access-07-the-device-is-not-assigned.png` |
| 8 | TC-3197-ACCESS-08 | Edge | P1 | 1. The crop/pond is closed or read-only. | Control/calibration are restricted per policy; permission is not assumed if not granted. | `screenshots/08-access-08-the-crop-pond-is-closed.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-ACCESS-01 | Devices/sensors of P1 within T1's scope are shown; control/calibration show per permission. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3197-ACCESS-02 | Status may be viewed if policy allows, but the switch/control is hidden or disabled with a reason. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3197-ACCESS-03 | Data may be viewed if allowed but calibration cannot be submitted; the UI shows a suitable reason. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3197-ACCESS-04 | The backend enforces permission and rejects the request; no successful command/calibration log is created. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3197-ACCESS-05 | Client/backend block it; no command/calibration is sent outside the assignment. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3197-ACCESS-06 | New requests are blocked; the app shows that permission changed and does not fake a status update. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3197-ACCESS-07 | The backend rejects it; the UI shows the context/mapping is invalid. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3197-ACCESS-08 | Control/calibration are restricted per policy; permission is not assumed if not granted. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3197-01/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-01/
├── test-report.md
├── video/TT-3197-01.mp4
├── attachments/
│   ├── 04-access-04-t2-u1-call-the-command.json
│   ├── 05-access-05-t1-uses-a-deep-link.json
└── screenshots/
    ├── 01-access-01-t1-opens-p1-s-detail.png
    ├── 02-access-02-t2-opens-p1-s-detail.png
    ├── 03-access-03-t2-without-calibration-permission-opens.png
    └── ...
```

Every file the task must produce (6 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3197-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-ACCESS-01 | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | Direct |
| TC-3197-ACCESS-02 | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | Direct |
| TC-3197-ACCESS-03 | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | Direct |
| TC-3197-ACCESS-04 | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | Direct |
| TC-3197-ACCESS-05 | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | Direct |
| TC-3197-ACCESS-06 | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | Direct |
| TC-3197-ACCESS-07 | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | Direct |
| TC-3197-ACCESS-08 | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | Direct |

Story and AC text:

- **US-IOT-002** — As an authorized user, I want to turn devices on/off from web or mobile, so that I can respond to pond conditions.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3197-01/test-report.md`)

```markdown
# Test Report — TT-3197-01: #3197 §4.1 Permission and scope of actions

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3197-01.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3197-ACCESS-01 | … | Devices/sensors of P1 within T1's scope are shown; control/calibration show per … | … | PASS | screenshots/01-access-01-t1-opens-p1-s-detail.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
