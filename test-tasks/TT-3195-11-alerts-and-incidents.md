# TT-3195-11 — #3195 §4.11 Alerts and incidents

| | |
|---|---|
| Ticket | #3195 – Pond detail: info, crop, water quality, devices |
| Section | §4.11 Alerts and incidents |
| Verifies | US-AL-003, US-AL-004 · AC-04 · FR-04-003 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3195-11/` |
| Status | pending |

## Goal

Prove that **alerts and incidents** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-ALERT-01 | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | Direct |
| TC-3195-ALERT-02 | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | Direct |
| TC-3195-ALERT-03 | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | Direct |
| TC-3195-ALERT-04 | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | Direct |
| TC-3195-ALERT-05 | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | Direct |
| TC-3195-ALERT-06 | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | Direct |
| TC-3195-ALERT-07 | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | Direct |
| TC-3195-ALERT-08 | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **US-AL-004** — As a user, I want alert lifecycle states, so that ownership and progress are clear.
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3195 test data (Test plan Q-19)
- P2: defined by ticket #3195 test data (Test plan Q-19)
- T2: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-ALERT-01 | Happy | P1 | 1. Open P1 with active DO/pH/temperature alerts. | The section shows the correct severity, content, value/threshold, object and time. | `screenshots/01-alert-01-open-p1-with-active-do.png` |
| 2 | TC-3195-ALERT-02 | Happy | P1 | 1. Check the active alert count. | Only alerts not Closed are counted per policy. | `screenshots/02-alert-02-check-the-active-alert-count.png` |
| 3 | TC-3195-ALERT-03 | Negative | P0 | 1. Alerts of P2/out-of-scope devices are returned. | Not rendered/counted/linked to detail. | `screenshots/03-alert-03-alerts-of-p2-out-of.png` |
| 4 | TC-3195-ALERT-04 | Happy | P1 | 1. Tap an alert item. | Opens the correct alert detail if the flow exists, keeping P1's context. | `screenshots/04-alert-04-tap-an-alert-item.png` |
| 5 | TC-3195-ALERT-05 | Negative | P1 | 1. T2 has no alert-workflow permission. | No acknowledge/close/escalate actions beyond permission are shown. | `screenshots/05-alert-05-t2-has-no-alert-workflow.png` |
| 6 | TC-3195-ALERT-06 | Happy | P2 | 1. P1 has no active alerts. | The empty state "Không có cảnh báo đang hoạt động" (no active alerts) shows clearly. | `screenshots/06-alert-06-p1-has-no-active-alerts.png` |
| 7 | TC-3195-ALERT-07 | Edge | P1 | 1. An alert's status changes while the detail is open. | Counts/list refresh per the backend; Closed alerts are not kept as active. | `screenshots/07-alert-07-an-alert-s-status-changes.png` |
| 8 | TC-3195-ALERT-08 | Negative | P1 | 1. The alert API fails but device/water/crop load successfully. | The alert section shows error/retry; the whole detail does not go blank. | `attachments/08-alert-08-the-alert-api-fails-but.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3195-11/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3195-11.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3195-11/video/TT-3195-11.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
4. For each row in **Cases**, in order: log in / switch to the account the case names, perform the numbered steps, then save the evidence file named in the row at the moment the expected result is (or is not) visible.
   - Screenshots show the whole screen (web: URL bar visible).
   - API steps: save request and response (status + body, token masked) as the `.json` in `attachments/`.
   - A step that cannot run (missing data, open BA question, blocking bug) → mark the case **BLOCKED** with the reason; continue with the next case.
5. Stop the recording after the last case; the video ends on the summary of results.
6. Write `test-report.md` from the template in `test-reports/README.md`: one row per case, embedded screenshots, video link, bug table.
7. For each FAIL: log the bug in the team Bugs List and write its ID in the report row; update the case result in the RTM (test plan §17) via the report. **Never change application code or data to make a case pass.**

## Expected results

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-ALERT-01 | The section shows the correct severity, content, value/threshold, object and time. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-ALERT-02 | Only alerts not Closed are counted per policy. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-ALERT-03 | Not rendered/counted/linked to detail. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3195-ALERT-04 | Opens the correct alert detail if the flow exists, keeping P1's context. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-ALERT-05 | No acknowledge/close/escalate actions beyond permission are shown. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-ALERT-06 | The empty state "Không có cảnh báo đang hoạt động" (no active alerts) shows clearly. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3195-ALERT-07 | Counts/list refresh per the backend; Closed alerts are not kept as active. | P1 – main flow / key acceptance criterion |
| 8 | TC-3195-ALERT-08 | The alert section shows error/retry; the whole detail does not go blank. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3195-11/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-11.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-11/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
