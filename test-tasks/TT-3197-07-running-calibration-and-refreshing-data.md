# TT-3197-07 — #3197 §4.7 Running calibration and refreshing data

| Item | Value |
|---|---|
| Test task | **TT-3197-07** · 12 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.7 Running calibration and refreshing data · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 7 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3197-07/` |
| Traceability | US-IOT-001, US-IOT-003 · AC-05, AC-12 · FR-05-001, FR-05-003 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **running calibration and refreshing data** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- P1: defined by ticket #3197 test data (Test plan Q-19)
- S1: defined by ticket #3197 test data (Test plan Q-19)
- T1: defined by ticket #3197 test data (Test plan Q-19)
- S2: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CAL-01 | Happy | P0 | 1. Enter one or more valid values and tap "Xác nhận". | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | `screenshots/01-cal-01-enter-one-or-more-valid.png` |
| 2 | TC-3197-CAL-02 | Happy | P1 | 1. Watch the UI right after submitting calibration. | Shows Pending/"Đang xử lý" and blocks repeat submits. | `screenshots/02-cal-02-watch-the-ui-right-after.png` |
| 3 | TC-3197-CAL-03 | Negative | P0 | 1. Double-tap "Xác nhận" or retry while the request is pending. | Only one calibration request is processed; no duplicate calibration event. | `attachments/03-cal-03-double-tap-xac-nhan-or.json` |
| 4 | TC-3197-CAL-04 | Happy | P1 | 1. The backend/device returns calibration Success. | Shows success, updates the calibration value/timestamp and refreshes the sensor after backend confirmation. | `screenshots/04-cal-04-the-backend-device-returns-calibration.png` |
| 5 | TC-3197-CAL-05 | Edge | P1 | 1. Calibration succeeds but the new sensor value is not yet available. | The UI shows applied/last refresh time; it does not show an assumed new value. | `screenshots/05-cal-05-calibration-succeeds-but-the-new.png` |
| 6 | TC-3197-CAL-06 | Negative | P1 | 1. The backend returns Failed because the sensor is Offline/Error. | The user's input is kept, the sensor shows unavailable/error, and nothing is updated as success. | `screenshots/06-cal-06-the-backend-returns-failed-because.png` |
| 7 | TC-3197-CAL-07 | Negative | P1 | 1. The backend returns a permission/mapping/version-conflict error. | The modal keeps the input, shows a suitable reason and does not fake a calibration update. | `screenshots/07-cal-07-the-backend-returns-a-permission.png` |
| 8 | TC-3197-CAL-08 | Edge | P0 | 1. The sensor version changes on another device before submit. | The backend detects the stale version/conflict; a newer calibration is not overwritten. | `screenshots/08-cal-08-the-sensor-version-changes-on.png` |
| 9 | TC-3197-CAL-09 | Happy | P1 | 1. Check the calibration history/audit after success. | Records actor, time, pond, sensor, before/after values and result if the backend supports it. | `screenshots/09-cal-09-check-the-calibration-history-audit.png` |
| 10 | TC-3197-CAL-10 | Negative | P0 | 1. The client sends a parameter outside the fields/data contract or changes sensorId to S2. | The backend rejects it; calibration is not applied to the wrong sensor/field. | `screenshots/10-cal-10-the-client-sends-a-parameter.png` |
| 11 | TC-3197-CAL-11 | Edge | P1 | 1. The network drops after the backend received the request but before the response. | The app shows pending/unknown or a needs-check state; it does not blindly retry and create duplicates. | `attachments/11-cal-11-the-network-drops-after-the.json` |
| 12 | TC-3197-CAL-12 | Happy | P2 | 1. Refresh/reopen the detail after calibration success. | Sensor data, calibration timestamp and status reload from the backend; old measurement history is not overwritten. | `screenshots/12-cal-12-refresh-reopen-the-detail-after.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-CAL-01 | The request contains pondId P1, sensorId S1, the changed parameters/values, requester T1 and request time. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3197-CAL-02 | Shows Pending/"Đang xử lý" and blocks repeat submits. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CAL-03 | Only one calibration request is processed; no duplicate calibration event. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3197-CAL-04 | Shows success, updates the calibration value/timestamp and refreshes the sensor after backend confirmation. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-CAL-05 | The UI shows applied/last refresh time; it does not show an assumed new value. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-CAL-06 | The user's input is kept, the sensor shows unavailable/error, and nothing is updated as success. | P1 – main flow / key acceptance criterion |
| 7 | TC-3197-CAL-07 | The modal keeps the input, shows a suitable reason and does not fake a calibration update. | P1 – main flow / key acceptance criterion |
| 8 | TC-3197-CAL-08 | The backend detects the stale version/conflict; a newer calibration is not overwritten. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3197-CAL-09 | Records actor, time, pond, sensor, before/after values and result if the backend supports it. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-CAL-10 | The backend rejects it; calibration is not applied to the wrong sensor/field. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3197-CAL-11 | The app shows pending/unknown or a needs-check state; it does not blindly retry and create duplicates. | P1 – main flow / key acceptance criterion |
| 12 | TC-3197-CAL-12 | Sensor data, calibration timestamp and status reload from the backend; old measurement history is not overwritten. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3197-07/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-07/
├── test-report.md
├── video/TT-3197-07.mp4
├── attachments/
│   ├── 03-cal-03-double-tap-xac-nhan-or.json
│   ├── 11-cal-11-the-network-drops-after-the.json
└── screenshots/
    ├── 01-cal-01-enter-one-or-more-valid.png
    ├── 02-cal-02-watch-the-ui-right-after.png
    ├── 04-cal-04-the-backend-device-returns-calibration.png
    └── ...
```

Every file the task must produce (10 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3197-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CAL-01 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-02 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-03 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-04 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-05 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-06 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-07 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-08 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-09 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-10 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-11 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |
| TC-3197-CAL-12 | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | Partial |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-IOT-003** — As an operations owner, I want complete command history, so that device actions are auditable.
- **AC-05** — Device control command lifecycle and immutable command log
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3197-07/test-report.md`)

```markdown
# Test Report — TT-3197-07: #3197 §4.7 Running calibration and refreshing data

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 12)
- **Video:** video/TT-3197-07.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3197-CAL-01 | … | The request contains pondId P1, sensorId S1, the changed parameters/values, requ… | … | PASS | screenshots/01-cal-01-enter-one-or-more-valid.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
