# TT-3216-02 — #3216 §4.2 Pond detail – Alerts tab

| | |
|---|---|
| Ticket | #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile |
| Section | §4.2 Pond detail – Alerts tab |
| Verifies | US-AL-003, US-AL-004, US-AL-005 · AC-04 · FR-04-003, FR-04-004, FR-04-005 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 6 · P1 7 · P2 4) |
| Depends on | TT-SMOKE |
| Cases | 17 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3216-02/` |
| Status | pending |

## Goal

Prove that **pond detail – alerts tab** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-ALT-01 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-02 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-03 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-04 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-05 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-06 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-07 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-08 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-09 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-10 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-11 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-12 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-13 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-14 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-15 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-16 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-17 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **US-AL-004** — As a user, I want alert lifecycle states, so that ownership and progress are clear.
- **US-AL-005** — As a on-site technician, I want to acknowledge alerts, so that others know I am handling the issue.
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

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
- P2: defined by ticket #3216 test data (Test plan Q-19)
- P3: defined by ticket #3216 test data (Test plan Q-19)
- A1: defined by ticket #3216 test data (Test plan Q-19)
- A2: defined by ticket #3216 test data (Test plan Q-19)
- A3: defined by ticket #3216 test data (Test plan Q-19)
- U1: defined by ticket #3216 test data (Test plan Q-19)
- U2: defined by ticket #3216 test data (Test plan Q-19)
- A4: defined by ticket #3216 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-ALT-01 | Happy/UI | P1 | 1. Open P1 → Alerts tab. | The layout inherited from the farm owner is shown; the list belongs only to P1. No alerts from P2/P3. | `screenshots/01-alt-01-open-p1-alerts-tab.png` |
| 2 | TC-3216-ALT-02 | Happy/E2E | P1 | 1. Check A1, A2 and A3 in the list/detail. | Each alert keeps its source type, pond, sensor/device or user-reported issue context. No wrong device/pond. | `screenshots/02-alt-02-check-a1-a2-and-a3.png` |
| 3 | TC-3216-ALT-03 | Happy/UI | P2 | 1. Collapse then expand the crop section per design. | The section changes state correctly. Crop data stays read-only and the alert context is not lost. | `screenshots/03-alt-03-collapse-then-expand-the-crop.png` |
| 4 | TC-3216-ALT-04 | Happy/UI | P2 | 1. Filter by severity, status, alert type and time range if supported. | Results match the filter. Clearing the filter returns P1's correct dataset. | `screenshots/04-alt-04-filter-by-severity-status-alert.png` |
| 5 | TC-3216-ALT-05 | Happy/UI | P1 | 1. Open an alert's detail. | Shows the correct content, related value, threshold, occurrence time, update time and status per the data contract. The timestamp is the source timestamp, not the screen-open time. | `screenshots/05-alt-05-open-an-alert-s-detail.png` |
| 6 | TC-3216-ALT-06 | Negative/UI | P0 | 1. Look at the crop info on the Alerts tab and try to tap/edit its fields. | The info is read-only. There is no create-crop or edit-crop button or flow. | `screenshots/06-alt-06-look-at-the-crop-info.png` |
| 7 | TC-3216-ALT-07 | Negative/UI+Accessibility | P0 | 1. Check the whole screen, tab order/accessibility tree and old deep links/actions. | No hidden shortcuts, no hidden buttons that can still be focused, and no create/edit-crop flow reachable via tab order/deep link. | `screenshots/07-alt-07-check-the-whole-screen-tab.png` |
| 8 | TC-3216-ALT-08 | Negative/API | P0 | 1. Send a create or edit crop request directly with U1's token.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects the mutation in the task scope, even when the client builds the request itself. | `attachments/08-alt-08-send-a-create-or-edit.json`<br>`attachments/09-alt-08-api-response.json` |
| 9 | TC-3216-ALT-09 | Negative/UI | P1 | 1. Open the Alerts tab as U1 and check the areas outside the main list. | The **Thao tác nhanh** (quick actions) section is completely removed. No odd gaps or inherited unpermitted actions. | `screenshots/10-alt-09-open-the-alerts-tab-as.png` |
| 10 | TC-3216-ALT-10 | Happy/E2E | P1 | 1. For an alert with a valid transition, perform a transition the role allows, e.g. New → Acknowledged.<br>2. Enter a note if the rule requires. | The new status shows correctly. The audit records actor U1, time, before/after status and note per the rule. | `screenshots/11-alt-10-for-an-alert-with-a.png`<br>`screenshots/12-alt-10-enter-a-note-if-the.png` |
| 11 | TC-3216-ALT-11 | Negative/UI+API | P0 | 1. Use U2, or U1 with a transition outside their permission, to change an alert's status.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The action is hidden/disabled or blocked on submit. The backend returns a permission error. Status is unchanged. | `screenshots/13-alt-11-use-u2-or-u1-with.png`<br>`attachments/14-alt-11-api-response.json` |
| 12 | TC-3216-ALT-12 | Happy/E2E | P1 | 1. From an alert with a technical problem, tap create fault report, enter valid data and submit once. | The report is created with the correct farm/pond/device or issue context. Actor, time and result are recorded per the audit rule. | `screenshots/15-alt-12-from-an-alert-with-a.png` |
| 13 | TC-3216-ALT-13 | Edge/E2E | P0 | 1. Tap Submit on the fault report several times, or retry after a timeout when the first request already succeeded. | Only one valid report is created for the same submit/idempotency context. The UI shows no duplicates. | `attachments/16-alt-13-tap-submit-on-the-fault.json` |
| 14 | TC-3216-ALT-14 | Happy/UI | P2 | 1. Open the Alerts tab while the API is processing or the network is slow. | A correct loading state is shown; old data is not shown as new when freshness is unknown. | `attachments/17-alt-14-open-the-alerts-tab-while.json` |
| 15 | TC-3216-ALT-15 | Happy/UI | P2 | 1. Open P1 with no matching alerts. | Shows the alerts empty state. It is not confused with a permission or server error. | `screenshots/18-alt-15-open-p1-with-no-matching.png` |
| 16 | TC-3216-ALT-16 | Negative/UI | P1 | 1. Mock a timeout/5xx when loading the alert list or detail.<br>2. Tap Retry. | An error state with a Retry button. Retry calls the right API; on success the list renders correctly without duplicate appends. | `screenshots/19-alt-16-mock-a-timeout-5xx-when.png`<br>`screenshots/20-alt-16-tap-retry.png` |
| 17 | TC-3216-ALT-17 | Negative/API+UI | P0 | 1. Mock the API returning A4 with P1's data, or an object with an out-of-scope pondId/deviceId. | The client does not render out-of-scope data. The system logs the error per the monitoring policy if required. | `attachments/21-alt-17-mock-the-api-returning-a4.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3216-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3216-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3216-02/video/TT-3216-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3216-ALT-01 | The layout inherited from the farm owner is shown; the list belongs only to P1. No alerts from P2/P3. | P1 – main flow / key acceptance criterion |
| 2 | TC-3216-ALT-02 | Each alert keeps its source type, pond, sensor/device or user-reported issue context. No wrong device/pond. | P1 – main flow / key acceptance criterion |
| 3 | TC-3216-ALT-03 | The section changes state correctly. Crop data stays read-only and the alert context is not lost. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3216-ALT-04 | Results match the filter. Clearing the filter returns P1's correct dataset. | P2 – UI, recovery or minor behaviour |
| 5 | TC-3216-ALT-05 | Shows the correct content, related value, threshold, occurrence time, update time and status per the data contract. The timestamp is the source timestamp, not the screen-open time. | P1 – main flow / key acceptance criterion |
| 6 | TC-3216-ALT-06 | The info is read-only. There is no create-crop or edit-crop button or flow. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3216-ALT-07 | No hidden shortcuts, no hidden buttons that can still be focused, and no create/edit-crop flow reachable via tab order/deep link. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3216-ALT-08 | The backend rejects the mutation in the task scope, even when the client builds the request itself. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3216-ALT-09 | The **Thao tác nhanh** (quick actions) section is completely removed. No odd gaps or inherited unpermitted actions. | P1 – main flow / key acceptance criterion |
| 10 | TC-3216-ALT-10 | The new status shows correctly. The audit records actor U1, time, before/after status and note per the rule. | P1 – main flow / key acceptance criterion |
| 11 | TC-3216-ALT-11 | The action is hidden/disabled or blocked on submit. The backend returns a permission error. Status is unchanged. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3216-ALT-12 | The report is created with the correct farm/pond/device or issue context. Actor, time and result are recorded per the audit rule. | P1 – main flow / key acceptance criterion |
| 13 | TC-3216-ALT-13 | Only one valid report is created for the same submit/idempotency context. The UI shows no duplicates. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3216-ALT-14 | A correct loading state is shown; old data is not shown as new when freshness is unknown. | P2 – UI, recovery or minor behaviour |
| 15 | TC-3216-ALT-15 | Shows the alerts empty state. It is not confused with a permission or server error. | P2 – UI, recovery or minor behaviour |
| 16 | TC-3216-ALT-16 | An error state with a Retry button. Retry calls the right API; on success the list renders correctly without duplicate appends. | P1 – main flow / key acceptance criterion |
| 17 | TC-3216-ALT-17 | The client does not render out-of-scope data. The system logs the error per the monitoring policy if required. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3216-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 17 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (21 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3216-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
