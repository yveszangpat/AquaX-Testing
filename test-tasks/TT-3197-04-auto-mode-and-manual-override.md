# TT-3197-04 — #3197 §4.4 Auto mode and manual override

| Item | Value |
|---|---|
| Test task | **TT-3197-04** · 6 cases |
| Source | Ticket #3197 – Manual / automatic device control, sensor calibration · §4.4 Auto mode and manual override · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 4 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3197-04/` |
| Traceability | US-IOT-004, US-IOT-007 · AC-05 · FR-05-004, FR-05-007 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **auto mode and manual override** in ticket #3197 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- D4: defined by ticket #3197 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3197-AUTO-01 | Happy | P1 | 1. Open D4 in Auto mode. | The UI clearly shows Auto mode if the backend provides it. | `screenshots/01-auto-01-open-d4-in-auto-mode.png` |
| 2 | TC-3197-AUTO-02 | Happy | P1 | 1. D4 is in Auto mode and policy allows manual commands. | The manual command is handled per policy; it is sent to the right target and automation does not override it for the configured Y minutes. | `screenshots/02-auto-02-d4-is-in-auto-mode.png` |
| 3 | TC-3197-AUTO-03 | Edge | P0 | 1. Check the value of Y from System Configuration and the mobile bundle. | Mobile reads Y from configuration; Y is not hard-coded in the app. | `screenshots/03-auto-03-check-the-value-of-y.png` |
| 4 | TC-3197-AUTO-04 | Negative | P0 | 1. D4 is in Auto mode and policy does not allow manual control. | The app blocks before opening the modal or after the permission check; a clear reason is shown and no command is sent. | `screenshots/04-auto-04-d4-is-in-auto-mode.png` |
| 5 | TC-3197-AUTO-05 | Edge | P1 | 1. Automation tries to override a manual command within the priority window. | Automation does not override the command within Y minutes if policy allows manual override. | `screenshots/05-auto-05-automation-tries-to-override-a.png` |
| 6 | TC-3197-AUTO-06 | Negative | P1 | 1. The user taps the switch to change Manual/Auto. | No mode-change flow outside the task; only on/off per current permission/policy. | `screenshots/06-auto-06-the-user-taps-the-switch.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3197-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3197-AUTO-01 | The UI clearly shows Auto mode if the backend provides it. | P1 – main flow / key acceptance criterion |
| 2 | TC-3197-AUTO-02 | The manual command is handled per policy; it is sent to the right target and automation does not override it for the configured Y minutes. | P1 – main flow / key acceptance criterion |
| 3 | TC-3197-AUTO-03 | Mobile reads Y from configuration; Y is not hard-coded in the app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3197-AUTO-04 | The app blocks before opening the modal or after the permission check; a clear reason is shown and no command is sent. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3197-AUTO-05 | Automation does not override the command within Y minutes if policy allows manual override. | P1 – main flow / key acceptance criterion |
| 6 | TC-3197-AUTO-06 | No mode-change flow outside the task; only on/off per current permission/policy. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3197-04/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3197-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. Write `test-reports/TT-3197-04/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3197-04/
├── test-report.md
├── video/TT-3197-04.mp4
└── screenshots/
    ├── 01-auto-01-open-d4-in-auto-mode.png
    ├── 02-auto-02-d4-is-in-auto-mode.png
    ├── 03-auto-03-check-the-value-of-y.png
    └── ...
```

Every file the task must produce (6 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 6 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (6 files in total) |
| `video/TT-3197-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3197-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3197-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3197-AUTO-01 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-02 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-03 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-04 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-05 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |
| TC-3197-AUTO-06 | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | Direct |

Story and AC text:

- **US-IOT-004** — As an authorized user, I want manual/auto device mode, so that automation behavior is clear.
- **US-IOT-007** — As a safety owner, I want auto mode conflict rules, so that automation does not override recent manual decisions unsafely.
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3197-04/test-report.md`)

```markdown
# Test Report — TT-3197-04: #3197 §4.4 Auto mode and manual override

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 6)
- **Video:** video/TT-3197-04.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3197-AUTO-01 | … | The UI clearly shows Auto mode if the backend provides it.… | … | PASS | screenshots/01-auto-01-open-d4-in-auto-mode.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
