# TT-3196-07 — #3196 §4.7 Active alerts

| | |
|---|---|
| Ticket | #3196 – Pond detail for on-site technicians, data scope |
| Section | §4.7 Active alerts |
| Verifies | US-AL-003, US-AL-004 · AC-04 · FR-04-003, FR-04-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3196-07/` |
| Status | pending |

## Goal

Prove that **active alerts** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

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

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- A1: defined by ticket #3196 test data (Test plan Q-19)
- P1: defined by ticket #3196 test data (Test plan Q-19)
- P2: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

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

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3196-07/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3196-07.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3196-07/video/TT-3196-07.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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

## Test artifacts

Folder `test-reports/TT-3196-07/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-07.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
