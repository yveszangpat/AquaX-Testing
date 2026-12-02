# TT-3188-03 — #3188 §4.3 Overview metrics

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.3 Overview metrics |
| Verifies | US-WM-001 · AC-03 · FR-03-001 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 9 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-03/` |
| Status | pending |

## Goal

Prove that **overview metrics** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-METRIC-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-09 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-METRIC-10 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible |

## Test data

- F1: defined by ticket #3188 test data (Test plan Q-19)
- F2: defined by ticket #3188 test data (Test plan Q-19)
- F3: defined by ticket #3188 test data (Test plan Q-19)
- P4: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-METRIC-01 | Happy | P1 | 1. Use dataset F1/F2 with many ponds and devices. | Shows the correct total number of farms in scope/filter. | `screenshots/01-metric-01-use-dataset-f1-f2-with.png` |
| 2 | TC-3188-METRIC-02 | Happy | P1 | 1. Compare the total number of ponds with the backend. | The pond total is correct, without out-of-scope or duplicate ponds. | `screenshots/02-metric-02-compare-the-total-number-of.png` |
| 3 | TC-3188-METRIC-03 | Happy | P1 | 1. Ponds exist in "Ổn định" (stable), "Cần chú ý" (attention) and "Nguy cấp" (critical). | The three status metrics show the correct counts. | `screenshots/03-metric-03-ponds-exist-in-on-dinh.png` |
| 4 | TC-3188-METRIC-04 | Happy | P1 | 1. Active alerts of several severities exist. | The number of active alerts is correct for the scope/filter. | `screenshots/04-metric-04-active-alerts-of-several-severities.png` |
| 5 | TC-3188-METRIC-05 | Happy | P1 | 1. An Offline device exists. | The number of "Ngoại tuyến" (offline) devices matches the backend connection status. | `screenshots/05-metric-05-an-offline-device-exists.png` |
| 6 | TC-3188-METRIC-06 | Edge | P1 | 1. One or more metrics have the value 0. | The metric still shows 0 and its label, not blank/hidden. | `screenshots/06-metric-06-one-or-more-metrics-have.png` |
| 7 | TC-3188-METRIC-07 | Negative | P0 | 1. The backend returns F3/P4 metrics in the response. | The UI does not render or count out-of-scope data. | `screenshots/07-metric-07-the-backend-returns-f3-p4.png` |
| 8 | TC-3188-METRIC-08 | Edge | P1 | 1. Change the farm/time/status filter. | Metrics update consistently with the filtered dataset. | `screenshots/08-metric-08-change-the-farm-time-status.png` |
| 9 | TC-3188-METRIC-09 | Edge | P1 | 1. The metrics API is loading or returns a stale timestamp. | The loading/stale indicator is correct; old numbers are not shown as new without an indicator. | `attachments/09-metric-09-the-metrics-api-is-loading.json` |
| 10 | TC-3188-METRIC-10 | Negative | P1 | 1. The metrics API fails, then Retry. | An error state in the metrics area; Retry reloads the correct scope, not mock/fake zeros. | `attachments/10-metric-10-the-metrics-api-fails-then.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-03/video/TT-3188-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-METRIC-01 | Shows the correct total number of farms in scope/filter. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-METRIC-02 | The pond total is correct, without out-of-scope or duplicate ponds. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-METRIC-03 | The three status metrics show the correct counts. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-METRIC-04 | The number of active alerts is correct for the scope/filter. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-METRIC-05 | The number of "Ngoại tuyến" (offline) devices matches the backend connection status. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-METRIC-06 | The metric still shows 0 and its label, not blank/hidden. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-METRIC-07 | The UI does not render or count out-of-scope data. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3188-METRIC-08 | Metrics update consistently with the filtered dataset. | P1 – main flow / key acceptance criterion |
| 9 | TC-3188-METRIC-09 | The loading/stale indicator is correct; old numbers are not shown as new without an indicator. | P1 – main flow / key acceptance criterion |
| 10 | TC-3188-METRIC-10 | An error state in the metrics area; Retry reloads the correct scope, not mock/fake zeros. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3188-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
