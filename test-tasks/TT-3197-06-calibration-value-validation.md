# TT-3197-06 — #3197 §4.6 Calibration value validation

| Item | Value |
|---|---|
| Test task | **TT-3197-06** · 15 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.6 Calibration value validation · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 13 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3197-06/` |
| Traceability | US-IOT-001 · AC-05 · FR-05-001 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **calibration value validation** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-CALVAL-01 | Happy | P1 | 1. Enter DO 0.0, 30.0 and a valid mid-range value. | Values are accepted per precision/config. | `screenshots/01-calval-01-enter-do-0-0-30.png` |
| 2 | TC-3197-CALVAL-02 | Negative | P1 | 1. Enter DO below 0 or above 30.0. | The field shows an error with the valid range and submit is blocked. | `screenshots/02-calval-02-enter-do-below-0-or.png` |
| 3 | TC-3197-CALVAL-03 | Happy | P1 | 1. Enter salinity 0.0, 50.0 and a valid value. | Values are accepted per the confirmed unit/precision. | `screenshots/03-calval-03-enter-salinity-0-0-50.png` |
| 4 | TC-3197-CALVAL-04 | Negative | P1 | 1. Enter negative salinity or above 50.0. | Validation fails; no request is created. | `screenshots/04-calval-04-enter-negative-salinity-or-above.png` |
| 5 | TC-3197-CALVAL-05 | Happy | P1 | 1. Enter algae/ORP 0.0, 800.0 and a valid value. | Values are accepted per the data contract; the unit follows config. | `screenshots/05-calval-05-enter-algae-orp-0-0.png` |
| 6 | TC-3197-CALVAL-06 | Negative | P1 | 1. Enter negative algae/ORP or above 800.0. | The field shows an error and submit is blocked. | `screenshots/06-calval-06-enter-negative-algae-orp-or.png` |
| 7 | TC-3197-CALVAL-07 | Happy | P1 | 1. Enter alkalinity 0.0, 500.0 and a valid value. | Values are accepted per range/unit. | `screenshots/07-calval-07-enter-alkalinity-0-0-500.png` |
| 8 | TC-3197-CALVAL-08 | Negative | P1 | 1. Enter negative alkalinity or above 500.0. | Validation fails; no request is created. | `screenshots/08-calval-08-enter-negative-alkalinity-or-above.png` |
| 9 | TC-3197-CALVAL-09 | Happy | P1 | 1. Enter pH 0.0, 14.0 and a valid value. | Values are accepted; no wrong unit is shown. | `screenshots/09-calval-09-enter-ph-0-0-14.png` |
| 10 | TC-3197-CALVAL-10 | Negative | P1 | 1. Enter negative pH or above 14.0. | The field shows an error and submit is blocked. | `screenshots/10-calval-10-enter-negative-ph-or-above.png` |
| 11 | TC-3197-CALVAL-11 | Negative | P0 | 1. Enter letters, special characters, Infinity, NaN or an unsupported number format. | Input/submit is blocked or validation is shown; invalid data is not sent. | `screenshots/11-calval-11-enter-letters-special-characters-infinity.png` |
| 12 | TC-3197-CALVAL-12 | Edge | P1 | 1. Enter decimals at the allowed precision. | The app keeps the exact value, without wrong rounding or silent changes. | `screenshots/12-calval-12-enter-decimals-at-the-allowed.png` |
| 13 | TC-3197-CALVAL-13 | Edge | P1 | 1. Enter a decimal separator per the locale/app configuration. | Parsing/formatting is consistent; a comma is not mistaken for a thousands separator and the number is not altered. | `screenshots/13-calval-13-enter-a-decimal-separator-per.png` |
| 14 | TC-3197-CALVAL-14 | Happy | P1 | 1. Leave some fields empty, enter at least one valid field and submit. | Per the proposed policy, empty fields keep their old values; only valid fields change. | `screenshots/14-calval-14-leave-some-fields-empty-enter.png` |
| 15 | TC-3197-CALVAL-15 | Negative | P0 | 1. Leave all fields empty and tap "Xác nhận". | Submit is blocked; shows that at least one value is required, or validation per policy. | `screenshots/15-calval-15-leave-all-fields-empty-and.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-CALVAL-01 | Values are accepted per precision/config. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-CALVAL-02 | The field shows an error with the valid range and submit is blocked. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-CALVAL-03 | Values are accepted per the confirmed unit/precision. | P1 – main flow / key acceptance criterion |
| 4 | TC-3197-CALVAL-04 | Validation fails; no request is created. | P1 – main flow / key acceptance criterion |
| 5 | TC-3197-CALVAL-05 | Values are accepted per the data contract; the unit follows config. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-CALVAL-06 | The field shows an error and submit is blocked. | P1 – main flow / key acceptance criterion |
| 7 | TC-3197-CALVAL-07 | Values are accepted per range/unit. | P1 – main flow / key acceptance criterion |
| 8 | TC-3197-CALVAL-08 | Validation fails; no request is created. | P1 – main flow / key acceptance criterion |
| 9 | TC-3197-CALVAL-09 | Values are accepted; no wrong unit is shown. | P1 – main flow / key acceptance criterion |
| 10 | TC-3197-CALVAL-10 | The field shows an error and submit is blocked. | P1 – main flow / key acceptance criterion |
| 11 | TC-3197-CALVAL-11 | Input/submit is blocked or validation is shown; invalid data is not sent. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3197-CALVAL-12 | The app keeps the exact value, without wrong rounding or silent changes. | P1 – main flow / key acceptance criterion |
| 13 | TC-3197-CALVAL-13 | Parsing/formatting is consistent; a comma is not mistaken for a thousands separator and the number is not altered. | P1 – main flow / key acceptance criterion |
| 14 | TC-3197-CALVAL-14 | Per the proposed policy, empty fields keep their old values; only valid fields change. | P1 – main flow / key acceptance criterion |
| 15 | TC-3197-CALVAL-15 | Submit is blocked; shows that at least one value is required, or validation per policy. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-06/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. Write `test-reports/TT-3197-06/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-06/
├── test-report.md
├── video/TT-3197-06.mp4
└── screenshots/
    ├── 01-calval-01-enter-do-0-0-30.png
    ├── 02-calval-02-enter-do-below-0-or.png
    ├── 03-calval-03-enter-salinity-0-0-50.png
    └── ...
```

Every file the task must produce (15 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 15 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (15 files in total) |
| `video/TT-3197-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-CALVAL-01 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-02 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-03 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-04 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-05 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-06 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-07 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-08 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-09 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-10 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-11 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-12 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-13 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-14 | US-IOT-001 | AC-05 | FR-05-001 | Partial |
| TC-3197-CALVAL-15 | US-IOT-001 | AC-05 | FR-05-001 | Partial |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3197-06/test-report.md`)

```markdown
# Test Report — TT-3197-06: #3197 §4.6 Calibration value validation

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 15)
- **Video:** video/TT-3197-06.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3197-CALVAL-01 | … | Values are accepted per precision/config.… | … | PASS | screenshots/01-calval-01-enter-do-0-0-30.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
