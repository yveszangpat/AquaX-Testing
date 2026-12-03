# TT-3195-10 — #3195 §4.10 Sensor calibration and related section

| Item | Value |
|---|---|
| Test task | **TT-3195-10** · 5 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.10 Sensor calibration and related section · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 4 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3195-10/` |
| Traceability | US-IOT-001 · AC-05 · FR-05-001 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **sensor calibration and related section** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- T1: defined by ticket #3195 test data (Test plan Q-19)
- T2: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-CAL-01 | Happy | P1 | 1. Check the "Hiệu chỉnh cảm biến" (sensor calibration) section. | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | `screenshots/01-cal-01-check-the-hieu-chinh-cam.png` |
| 2 | TC-3195-CAL-02 | Happy | P1 | 1. T1 taps the section with permission, and the calibration module is deployed. | Navigates to the correct calibration screen/modal. | `screenshots/02-cal-02-t1-taps-the-section-with.png` |
| 3 | TC-3195-CAL-03 | Negative | P1 | 1. T2 with view-only permission taps the section. | Opens read-only or shows no permission; no parameter changes. | `screenshots/03-cal-03-t2-with-view-only-permission.png` |
| 4 | TC-3195-CAL-04 | Negative | P0 | 1. The user edits data directly in the card/detail without going through the calibration flow. | No hidden mutation; calibration values are unchanged. | `screenshots/04-cal-04-the-user-edits-data-directly.png` |
| 5 | TC-3195-CAL-05 | Edge | P1 | 1. The sensor is unmapped/offline or the calibration module fails. | Shows an unavailable/error state; no fake success. | `screenshots/05-cal-05-the-sensor-is-unmapped-offline.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-10/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-CAL-01 | The section and parameter groups DO, salinity, algae, alkalinity, pH show when data exists. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-CAL-02 | Navigates to the correct calibration screen/modal. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-CAL-03 | Opens read-only or shows no permission; no parameter changes. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-CAL-04 | No hidden mutation; calibration values are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-CAL-05 | Shows an unavailable/error state; no fake success. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-10/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-10.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. Write `test-reports/TT-3195-10/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-10/
├── test-report.md
├── video/TT-3195-10.mp4
└── screenshots/
    ├── 01-cal-01-check-the-hieu-chinh-cam.png
    ├── 02-cal-02-t1-taps-the-section-with.png
    ├── 03-cal-03-t2-with-view-only-permission.png
    └── ...
```

Every file the task must produce (5 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 5 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (5 files in total) |
| `video/TT-3195-10.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-10/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-10/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-CAL-01 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-02 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-03 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-04 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3195-CAL-05 | US-IOT-001 | AC-05 | FR-05-001 | Partial |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3195-10/test-report.md`)

```markdown
# Test Report — TT-3195-10: #3195 §4.10 Sensor calibration and related section

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 5)
- **Video:** video/TT-3195-10.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3195-CAL-01 | … | The section and parameter groups DO, salinity, algae, alkalinity, pH show when d… | … | PASS | screenshots/01-cal-01-check-the-hieu-chinh-cam.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
