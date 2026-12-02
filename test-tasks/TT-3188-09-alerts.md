# TT-3188-09 — #3188 §4.9 Alerts

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.9 Alerts |
| Verifies | US-AL-003 · AC-04 · FR-04-003 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-09/` |
| Status | pending |

## Goal

Prove that **alerts** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-ALERT-01 | US-AL-003 | AC-04 | FR-04-003 | Direct |
| TC-3188-ALERT-02 | US-AL-003 | AC-04 | FR-04-003 | Direct |
| TC-3188-ALERT-03 | US-AL-003 | AC-04 | FR-04-003 | Direct |
| TC-3188-ALERT-04 | US-AL-003 | AC-04 | FR-04-003 | Direct |
| TC-3188-ALERT-05 | US-AL-003 | AC-04 | FR-04-003 | Direct |
| TC-3188-ALERT-06 | US-AL-003 | AC-04 | FR-04-003 | Direct |
| TC-3188-ALERT-07 | US-AL-003 | AC-04 | FR-04-003 | Direct |
| TC-3188-ALERT-08 | US-AL-003 | AC-04 | FR-04-003 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible |

## Test data

- A1: defined by ticket #3188 test data (Test plan Q-19)
- F3: defined by ticket #3188 test data (Test plan Q-19)
- P4: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-ALERT-01 | Happy | P1 | 1. Open the alerts section with A1. | Shows counts by severity and the alert list in scope/filter. | `screenshots/01-alert-01-open-the-alerts-section-with.png` |
| 2 | TC-3188-ALERT-02 | Happy | P1 | 1. Check an alert item. | Shows severity, pond, content, value/threshold, time and status if any. | `screenshots/02-alert-02-check-an-alert-item.png` |
| 3 | TC-3188-ALERT-03 | Negative | P0 | 1. Alerts of P4/F3 are returned in the response. | Not rendered/counted and the drawer does not open. | `screenshots/03-alert-03-alerts-of-p4-f3-are.png` |
| 4 | TC-3188-ALERT-04 | Happy | P1 | 1. Click an alert card/item. | Opens the alert detail drawer for the correct alert. | `screenshots/04-alert-04-click-an-alert-card-item.png` |
| 5 | TC-3188-ALERT-05 | Edge | P1 | 1. An alert is missing value/threshold/detail. | A clear fallback; the Dashboard does not crash. | `screenshots/05-alert-05-an-alert-is-missing-value.png` |
| 6 | TC-3188-ALERT-06 | Happy | P2 | 1. No alerts in the time/filter. | The section's empty state, distinct from an API error. | `screenshots/06-alert-06-no-alerts-in-the-time.png` |
| 7 | TC-3188-ALERT-07 | Edge | P1 | 1. An alert's status changes while the Dashboard is open. | Refresh/realtime updates counts/list per the backend. | `screenshots/07-alert-07-an-alert-s-status-changes.png` |
| 8 | TC-3188-ALERT-08 | Negative | P1 | 1. The user clicks an alert handling action outside the task scope/permission. | Acknowledge/close/escalate permissions are not widened; only the detail opens if allowed. | `screenshots/08-alert-08-the-user-clicks-an-alert.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-09/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-09.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-09/video/TT-3188-09.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-ALERT-01 | Shows counts by severity and the alert list in scope/filter. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-ALERT-02 | Shows severity, pond, content, value/threshold, time and status if any. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-ALERT-03 | Not rendered/counted and the drawer does not open. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3188-ALERT-04 | Opens the alert detail drawer for the correct alert. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-ALERT-05 | A clear fallback; the Dashboard does not crash. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-ALERT-06 | The section's empty state, distinct from an API error. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3188-ALERT-07 | Refresh/realtime updates counts/list per the backend. | P1 – main flow / key acceptance criterion |
| 8 | TC-3188-ALERT-08 | Acknowledge/close/escalate permissions are not widened; only the detail opens if allowed. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3188-09/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `video/TT-3188-09.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-09/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
