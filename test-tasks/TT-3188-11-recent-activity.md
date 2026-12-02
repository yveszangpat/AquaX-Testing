# TT-3188-11 — #3188 §4.11 Recent activity

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.11 Recent activity |
| Verifies | US-WM-001 · AC-03 · FR-03-001 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-11/` |
| Status | pending |

## Goal

Prove that **recent activity** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-ACTIVITY-01 | US-WM-001 | AC-03 | FR-03-001 | Partial |
| TC-3188-ACTIVITY-02 | US-WM-001 | AC-03 | FR-03-001 | Partial |
| TC-3188-ACTIVITY-03 | US-WM-001 | AC-03 | FR-03-001 | Partial |
| TC-3188-ACTIVITY-04 | US-WM-001 | AC-03 | FR-03-001 | Partial |
| TC-3188-ACTIVITY-05 | US-WM-001 | AC-03 | FR-03-001 | Partial |
| TC-3188-ACTIVITY-06 | US-WM-001 | AC-03 | FR-03-001 | Partial |
| TC-3188-ACTIVITY-07 | US-WM-001 | AC-03 | FR-03-001 | Partial |
| TC-3188-ACTIVITY-08 | US-WM-001 | AC-03 | FR-03-001 | Partial |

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

- F3: defined by ticket #3188 test data (Test plan Q-19)
- P4: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-ACTIVITY-01 | Happy | P1 | 1. Open activity in a time range containing ACT1. | All valid activity related to ponds in scope/filter is shown. | `screenshots/01-activity-01-open-activity-in-a-time.png` |
| 2 | TC-3188-ACTIVITY-02 | Happy | P1 | 1. Check the order of ACT1. | Newest activity first, sorted by timestamp descending. | `screenshots/02-activity-02-check-the-order-of-act1.png` |
| 3 | TC-3188-ACTIVITY-03 | Happy | P1 | 1. Check an activity item. | Has pond, content and time; plus actor/device/alert if the backend provides them. | `screenshots/03-activity-03-check-an-activity-item.png` |
| 4 | TC-3188-ACTIVITY-04 | Happy | P1 | 1. The dataset has alert, device, feeding, user action and pond update events. | Not only alerts; all valid operational events appear. | `screenshots/04-activity-04-the-dataset-has-alert-device.png` |
| 5 | TC-3188-ACTIVITY-05 | Edge | P1 | 1. Activity outside the time boundary. | Excluded per the time filter/timezone contract. | `screenshots/05-activity-05-activity-outside-the-time-boundary.png` |
| 6 | TC-3188-ACTIVITY-06 | Negative | P0 | 1. Activity of P4/F3 is returned. | Not rendered or counted. | `screenshots/06-activity-06-activity-of-p4-f3-is.png` |
| 7 | TC-3188-ACTIVITY-07 | Happy | P2 | 1. No activity in the filter. | A clear "Hoạt động gần đây" (recent activity) empty state. | `screenshots/07-activity-07-no-activity-in-the-filter.png` |
| 8 | TC-3188-ACTIVITY-08 | Negative | P1 | 1. The activity API fails. | The activity section shows error/retry; old data without a clear timestamp is not used. | `attachments/08-activity-08-the-activity-api-fails.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-11/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-11.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-11/video/TT-3188-11.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-ACTIVITY-01 | All valid activity related to ponds in scope/filter is shown. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-ACTIVITY-02 | Newest activity first, sorted by timestamp descending. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-ACTIVITY-03 | Has pond, content and time; plus actor/device/alert if the backend provides them. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-ACTIVITY-04 | Not only alerts; all valid operational events appear. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-ACTIVITY-05 | Excluded per the time filter/timezone contract. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-ACTIVITY-06 | Not rendered or counted. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3188-ACTIVITY-07 | A clear "Hoạt động gần đây" (recent activity) empty state. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-ACTIVITY-08 | The activity section shows error/retry; old data without a clear timestamp is not used. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3188-11/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-11.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-11/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
