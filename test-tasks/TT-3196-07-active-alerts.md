# TT-3196-07 — #3196 §4.7 Active alerts

| Item | Value |
|---|---|
| Test task | **TT-3196-07** · 10 cases |
| Source | Ticket #3196 – Pond detail for on-site technicians, data scope · §4.7 Active alerts · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3196-07/` |
| Traceability | US-AL-003, US-AL-004 · AC-04 · FR-04-003, FR-04-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **active alerts** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- A1: defined by ticket #3196 test data (Test plan Q-19)
- P1: defined by ticket #3196 test data (Test plan Q-19)
- P2: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-ALERT-01 | Happy | P1 | 1. Open P1 with A1 containing DO/pH/temperature alerts. | The "Cảnh báo" (alerts) section shows the related items for P1. | `screenshots/01-alert-01-open-p1-with-a1-containing.png` |
| 2 | TC-3196-ALERT-02 | Happy | P1 | 1. Check an alert item. | Shows severity, content, value/threshold or related object, and occurrence time. | `screenshots/02-alert-02-check-an-alert-item.png` |
| 3 | TC-3196-ALERT-03 | Happy | P1 | 1. Check the active alert count. | The count includes only active/not-Closed alerts per policy. | `screenshots/03-alert-03-check-the-active-alert-count.png` |
| 4 | TC-3196-ALERT-04 | Negative | P1 | 1. A1 contains a Closed alert. | The Closed alert is not counted as active and not shown if the section prioritises active alerts. | `screenshots/04-alert-04-a1-contains-a-closed-alert.png` |
| 5 | TC-3196-ALERT-05 | Happy | P1 | 1. Tap an alert item. | Opens the correct alert detail if the flow exists, keeping the pond/alert context. | `screenshots/05-alert-05-tap-an-alert-item.png` |
| 6 | TC-3196-ALERT-06 | Negative | P0 | 1. Alerts of P2/out-of-scope devices are returned in the response. | Not rendered and not included in counts/links/detail. | `screenshots/06-alert-06-alerts-of-p2-out-of.png` |
| 7 | TC-3196-ALERT-07 | Happy | P2 | 1. P1 has no active alert. | Shows the empty state "Không có cảnh báo đang hoạt động" or equivalent. | `screenshots/07-alert-07-p1-has-no-active-alert.png` |
| 8 | TC-3196-ALERT-08 | Negative | P1 | 1. A user without alert-workflow permission taps an item/action. | They may view it if allowed, but acknowledge/close/escalate actions beyond permission are not shown. | `screenshots/08-alert-08-a-user-without-alert-workflow.png` |
| 9 | TC-3196-ALERT-09 | Edge | P2 | 1. An alert's status changes while the detail is open. | Refresh/resume updates counts/list per the backend; Closed alerts are not kept as active. | `screenshots/09-alert-09-an-alert-s-status-changes.png` |
| 10 | TC-3196-ALERT-10 | Negative | P1 | 1. The alert API fails but other sections succeed. | The alert section shows error/retry; the whole screen does not go blank and no mock alerts are used. | `attachments/10-alert-10-the-alert-api-fails-but.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3196-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3196-ALERT-01 | The "Cảnh báo" (alerts) section shows the related items for P1. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-ALERT-02 | Shows severity, content, value/threshold or related object, and occurrence time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-ALERT-03 | The count includes only active/not-Closed alerts per policy. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-ALERT-04 | The Closed alert is not counted as active and not shown if the section prioritises active alerts. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-ALERT-05 | Opens the correct alert detail if the flow exists, keeping the pond/alert context. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-ALERT-06 | Not rendered and not included in counts/links/detail. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3196-ALERT-07 | Shows the empty state "Không có cảnh báo đang hoạt động" or equivalent. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-ALERT-08 | They may view it if allowed, but acknowledge/close/escalate actions beyond permission are not shown. | P1 – main flow / key acceptance criterion |
| 9 | TC-3196-ALERT-09 | Refresh/resume updates counts/list per the backend; Closed alerts are not kept as active. | P2 – UI, recovery or minor behaviour |
| 10 | TC-3196-ALERT-10 | The alert section shows error/retry; the whole screen does not go blank and no mock alerts are used. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3196-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3196-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3196-07/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3196-07/
├── test-report.md
├── video/TT-3196-07.mp4
├── attachments/
│   ├── 10-alert-10-the-alert-api-fails-but.json
└── screenshots/
    ├── 01-alert-01-open-p1-with-a1-containing.png
    ├── 02-alert-02-check-an-alert-item.png
    ├── 03-alert-03-check-the-active-alert-count.png
    └── ...
```

Every file the task must produce (9 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3196-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-ALERT-01 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-02 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-03 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-04 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-05 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-06 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-07 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-08 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-09 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |
| TC-3196-ALERT-10 | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **US-AL-004** — As a user, I want alert lifecycle states, so that ownership and progress are clear.
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3196-07/test-report.md`)

```markdown
# Test Report — TT-3196-07: #3196 §4.7 Active alerts

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3196-07.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3196-ALERT-01 | … | The "Cảnh báo" (alerts) section shows the related items for P1.… | … | PASS | screenshots/01-alert-01-open-p1-with-a1-containing.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
