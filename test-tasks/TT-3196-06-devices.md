# TT-3196-06 — #3196 §4.6 Devices

| Item | Value |
|---|---|
| Test task | **TT-3196-06** · 10 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.6 Devices · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3196-06/` |
| Traceability | US-IOT-001, US-WM-005 · AC-03 · FR-03-005, FR-05-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **devices** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- D1: defined by ticket #3196 test data (Test plan Q-19)
- D2: defined by ticket #3196 test data (Test plan Q-19)
- P1: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-DEVICE-01 | Happy | P1 | 1. Open P1 with D1/D2. | The list shows name, type, status and latest heartbeat/update time. | `screenshots/01-device-01-open-p1-with-d1-d2.png` |
| 2 | TC-3196-DEVICE-02 | Happy | P1 | 1. Check D1 Online and D2 Offline/Error. | Statuses are clearly distinguished per the backend. | `screenshots/02-device-02-check-d1-online-and-d2.png` |
| 3 | TC-3196-DEVICE-03 | Edge | P1 | 1. A device is powered OFF but its connection is Online, or the reverse. | Power status is not merged with connection status; each field shows correctly if present. | `screenshots/03-device-03-a-device-is-powered-off.png` |
| 4 | TC-3196-DEVICE-04 | Edge | P1 | 1. A device does not respond past the timeout and the backend creates a device alert. | The item shows the corresponding status/error and latest timestamp. | `screenshots/04-device-04-a-device-does-not-respond.png` |
| 5 | TC-3196-DEVICE-05 | Happy | P1 | 1. The UI has a device switch but this task has no control permission. | The switch is read-only/disabled and not treated as a control action. | `screenshots/05-device-05-the-ui-has-a-device.png` |
| 6 | TC-3196-DEVICE-06 | Happy | P1 | 1. The user has permission and the Device Control module is integrated. | Switch behaviour follows the Device Control task; logic is not duplicated in the view-detail task. | `screenshots/06-device-06-the-user-has-permission-and.png` |
| 7 | TC-3196-DEVICE-07 | Negative | P0 | 1. The API returns a device outside P1 or an unassigned device. | The device is not shown in the section. | `attachments/07-device-07-the-api-returns-a-device.json` |
| 8 | TC-3196-DEVICE-08 | Happy | P2 | 1. P1 has no devices. | A suitable empty state is shown; the section is not left blank without explanation. | `screenshots/08-device-08-p1-has-no-devices.png` |
| 9 | TC-3196-DEVICE-09 | Edge | P2 | 1. The device list API fails but water/alerts/crop succeed. | The device section shows error/retry; other sections still display. | `attachments/09-device-09-the-device-list-api-fails.json` |
| 10 | TC-3196-DEVICE-10 | Edge | P2 | 1. Device status/timestamp update after refresh. | The card updates per the backend; the page-load time does not replace the heartbeat. | `screenshots/10-device-10-device-status-timestamp-update-after.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-DEVICE-01 | The list shows name, type, status and latest heartbeat/update time. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-DEVICE-02 | Statuses are clearly distinguished per the backend. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-DEVICE-03 | Power status is not merged with connection status; each field shows correctly if present. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-DEVICE-04 | The item shows the corresponding status/error and latest timestamp. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-DEVICE-05 | The switch is read-only/disabled and not treated as a control action. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-DEVICE-06 | Switch behaviour follows the Device Control task; logic is not duplicated in the view-detail task. | P1 – main flow / key acceptance criterion |
| 7 | TC-3196-DEVICE-07 | The device is not shown in the section. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3196-DEVICE-08 | A suitable empty state is shown; the section is not left blank without explanation. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3196-DEVICE-09 | The device section shows error/retry; other sections still display. | P2 – UI, recovery or minor behaviour |
| 10 | TC-3196-DEVICE-10 | The card updates per the backend; the page-load time does not replace the heartbeat. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3196-06/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-06/
├── test-report.md
├── video/TT-3196-06.mp4
├── attachments/
│   ├── 07-device-07-the-api-returns-a-device.json
│   ├── 09-device-09-the-device-list-api-fails.json
└── screenshots/
    ├── 01-device-01-open-p1-with-d1-d2.png
    ├── 02-device-02-check-d1-online-and-d2.png
    ├── 03-device-03-a-device-is-powered-off.png
    └── ...
```

Every file the task must produce (8 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-DEVICE-01 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-02 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-03 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-04 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-05 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-06 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-07 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-08 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-09 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |
| TC-3196-DEVICE-10 | US-WM-005, US-IOT-001 | AC-03 | FR-03-005, FR-05-001 | Direct |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-WM-005** — As a on-site technician, I want sensor status to show online/offline/error, so that I know whether readings are reliable.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3196-06/test-report.md`)

```markdown
# Test Report — TT-3196-06: #3196 §4.6 Devices

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3196-06.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3196-DEVICE-01 | … | The list shows name, type, status and latest heartbeat/update time.… | … | PASS | screenshots/01-device-01-open-p1-with-d1-d2.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
