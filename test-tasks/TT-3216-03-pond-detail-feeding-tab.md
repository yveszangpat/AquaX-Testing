# TT-3216-03 — #3216 §4.3 Pond detail – Feeding tab

| | |
|---|---|
| Ticket | #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile |
| Section | §4.3 Pond detail – Feeding tab |
| Verifies | US-FD-001, US-FD-003, US-FD-004, US-FD-007 · AC-06 · FR-06-001, FR-06-003, FR-06-006, FR-06-008 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 4 · P1 10 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 16 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3216-03/` |
| Status | pending |

## Goal

Prove that **pond detail – feeding tab** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-FEED-01 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-02 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-03 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-04 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-05 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-06 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-07 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-08 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-09 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-10 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-11 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-12 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-13 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-14 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-15 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-16 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |

Story and AC text:

- **US-FD-001** — As a on-site technician, I want to enter feeding by session, so that daily feed usage is recorded.
- **US-FD-003** — As a farm owner, I want feeding history by day, week and crop, so that I can review feed consumption.
- **US-FD-004** — As an operator, I want warnings when DO/pH is unsafe for feeding, so that I can avoid risky feeding decisions.
- **US-FD-007** — As an operator, I want to override suggested feed with a reason where required, so that actual practice remains traceable.
- **AC-06** — Feeding, manual environment, mineral, siphon and productivity entry in allowed scope

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3216 test data (Test plan Q-19)
- D1: defined by ticket #3216 test data (Test plan Q-19)
- U1: defined by ticket #3216 test data (Test plan Q-19)
- P2: defined by ticket #3216 test data (Test plan Q-19)
- P3: defined by ticket #3216 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-FEED-01 | Happy/UI | P1 | 1. Open P1 → Feeding tab. | Shows the correct layout, overview, data by day/session, actual amount, recommendation and history per the design/data contract. Only P1's data. | `screenshots/01-feed-01-open-p1-feeding-tab.png` |
| 2 | TC-3216-FEED-02 | Happy/E2E | P0 | 1. Tap "Thêm mới cho ăn" (add feeding).<br>2. Enter all fields validly per D1 and submit. | One feeding record is created for P1. It appears in the matching timeline/day. | `screenshots/02-feed-02-tap-them-moi-cho-an.png`<br>`screenshots/03-feed-02-enter-all-fields-validly-per.png` |
| 3 | TC-3216-FEED-03 | Happy/UI | P1 | 1. Open the form from P1 and check the pond context before submitting. | The pond context is preselected/locked to P1. The request sends the correct pondId and cannot be changed to an out-of-scope pond. | `screenshots/04-feed-03-open-the-form-from-p1.png` |
| 4 | TC-3216-FEED-04 | Negative/UI | P1 | 1. Leave each required field empty in turn and submit each time. | Submit is blocked. The error shows at the field. No record is created and no fake record appears on the timeline. | `screenshots/05-feed-04-leave-each-required-field-empty.png` |
| 5 | TC-3216-FEED-05 | Negative/UI | P1 | 1. Enter a negative amount, 0 if the rule forbids it, letters, spaces or a non-numeric format. | Validation fails per the feeding rule. A clear message is shown and no successful mutation is sent. | `screenshots/06-feed-05-enter-a-negative-amount-0.png` |
| 6 | TC-3216-FEED-06 | Edge/UI | P1 | 1. Enter the amount at the allowed min, max and precision; then below min, above max, or beyond precision. | Valid boundary values are accepted. Values outside the bounds are rejected at the field. | `screenshots/07-feed-06-enter-the-amount-at-the.png` |
| 7 | TC-3216-FEED-07 | Happy/E2E | P1 | 1. Enter a valid actual amount that differs from the recommendation and submit. | The user's actual amount is saved. The system does not replace it with the recommendation, which is shown for reference only. | `screenshots/08-feed-07-enter-a-valid-actual-amount.png` |
| 8 | TC-3216-FEED-08 | Happy/E2E | P1 | 1. After creating the record, check the API/database/audit or the UI detail. | Records actor U1, the time of action, pond context and the entered fields. | `attachments/09-feed-08-after-creating-the-record-check.json` |
| 9 | TC-3216-FEED-09 | Happy/UI | P1 | 1. Tap "Xem đầy đủ Nhật ký cho ăn" (view full feeding log). | The full history opens for the time range the system supports. Only records of currently assigned ponds are shown. | `screenshots/10-feed-09-tap-xem-day-du-nhat.png` |
| 10 | TC-3216-FEED-10 | Edge/UI | P2 | 1. Filter the log with start date = end date, a different timezone, a very wide range and a range with no records. | Results follow the current boundary/timezone rule. No records are missed or doubled at the start/end of the range. | `screenshots/11-feed-10-filter-the-log-with-start.png` |
| 11 | TC-3216-FEED-11 | Happy/UI | P2 | 1. Open the log when P1 has no feeding records in the chosen range. | Shows the module's empty state, without P2/P3 data to fill the gap. | `screenshots/12-feed-11-open-the-log-when-p1.png` |
| 12 | TC-3216-FEED-12 | Negative/UI | P1 | 1. Mock a failure loading the summary or full history.<br>2. Tap Retry. | An error state with Retry. Retry reloads the correct data, without duplicate appends, and the error is not turned into an empty state. | `screenshots/13-feed-12-mock-a-failure-loading-the.png`<br>`screenshots/14-feed-12-tap-retry.png` |
| 13 | TC-3216-FEED-13 | Edge/E2E | P0 | 1. Tap Submit twice quickly, or retry after a timeout when the first request may have succeeded. | The Submit button shows loading/disabled. Only one record is created per idempotency/business key. | `attachments/15-feed-13-tap-submit-twice-quickly-or.json` |
| 14 | TC-3216-FEED-14 | Negative/E2E | P1 | 1. Mock the create-feeding API returning 4xx/5xx after the user submits. | An error is shown. The failed record does not falsely appear on the timeline, summary or full history. The user can retry per design. | `attachments/16-feed-14-mock-the-create-feeding-api.json` |
| 15 | TC-3216-FEED-15 | Edge/E2E | P0 | 1. Open the form for P1, revoke the assignment or deactivate the user before submitting. | The backend blocks the submit. No record is created and the UI shows a suitable reason/session state. | `screenshots/17-feed-15-open-the-form-for-p1.png` |
| 16 | TC-3216-FEED-16 | Negative/API+UI | P0 | 1. Change pondId in the create-feeding request to P2/P3, or mock the API returning a record of an out-of-scope pond. | The backend rejects the mutation; the client does not render out-of-scope records; U1's summary/history are unchanged. | `attachments/18-feed-16-change-pondid-in-the-create.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3216-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3216-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3216-03/video/TT-3216-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3216-FEED-01 | Shows the correct layout, overview, data by day/session, actual amount, recommendation and history per the design/data contract. Only P1's data. | P1 – main flow / key acceptance criterion |
| 2 | TC-3216-FEED-02 | One feeding record is created for P1. It appears in the matching timeline/day. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3216-FEED-03 | The pond context is preselected/locked to P1. The request sends the correct pondId and cannot be changed to an out-of-scope pond. | P1 – main flow / key acceptance criterion |
| 4 | TC-3216-FEED-04 | Submit is blocked. The error shows at the field. No record is created and no fake record appears on the timeline. | P1 – main flow / key acceptance criterion |
| 5 | TC-3216-FEED-05 | Validation fails per the feeding rule. A clear message is shown and no successful mutation is sent. | P1 – main flow / key acceptance criterion |
| 6 | TC-3216-FEED-06 | Valid boundary values are accepted. Values outside the bounds are rejected at the field. | P1 – main flow / key acceptance criterion |
| 7 | TC-3216-FEED-07 | The user's actual amount is saved. The system does not replace it with the recommendation, which is shown for reference only. | P1 – main flow / key acceptance criterion |
| 8 | TC-3216-FEED-08 | Records actor U1, the time of action, pond context and the entered fields. | P1 – main flow / key acceptance criterion |
| 9 | TC-3216-FEED-09 | The full history opens for the time range the system supports. Only records of currently assigned ponds are shown. | P1 – main flow / key acceptance criterion |
| 10 | TC-3216-FEED-10 | Results follow the current boundary/timezone rule. No records are missed or doubled at the start/end of the range. | P2 – UI, recovery or minor behaviour |
| 11 | TC-3216-FEED-11 | Shows the module's empty state, without P2/P3 data to fill the gap. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3216-FEED-12 | An error state with Retry. Retry reloads the correct data, without duplicate appends, and the error is not turned into an empty state. | P1 – main flow / key acceptance criterion |
| 13 | TC-3216-FEED-13 | The Submit button shows loading/disabled. Only one record is created per idempotency/business key. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3216-FEED-14 | An error is shown. The failed record does not falsely appear on the timeline, summary or full history. The user can retry per design. | P1 – main flow / key acceptance criterion |
| 15 | TC-3216-FEED-15 | The backend blocks the submit. No record is created and the UI shows a suitable reason/session state. | P0 – blocks access or exposes out-of-scope data |
| 16 | TC-3216-FEED-16 | The backend rejects the mutation; the client does not render out-of-scope records; U1's summary/history are unchanged. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3216-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 16 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (18 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3216-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
