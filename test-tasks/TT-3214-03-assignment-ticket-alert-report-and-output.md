# TT-3214-03 — #3214 §4.3 Assignment, ticket, alert, report and output

| | |
|---|---|
| Ticket | #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) |
| Section | §4.3 Assignment, ticket, alert, report and output |
| Verifies | US-AL-005, US-AU-006, US-RP-006, US-TK-004 · AC-01, AC-07 · FR-01-005, FR-04-005, FR-08-008, FR-09-004 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/reports** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 12 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 15 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-3214-03/` |
| Status | pending |

## Goal

Prove that **assignment, ticket, alert, report and output** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-FLOW-01 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-02 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-03 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-04 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-05 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-06 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-07 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-08 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-09 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-10 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-11 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-12 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-13 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-14 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-15 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |

Story and AC text:

- **US-AL-005** — As a on-site technician, I want to acknowledge alerts, so that others know I am handling the issue.
- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-RP-006** — As a user, I want Excel export, so that I can share operational data outside AquaX.
- **US-TK-004** — As an admin, I want to assign/reassign support on-site technician, so that each ticket has a responsible handler.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-07** — Report filters and Excel export scope enforcement

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3214 test data (Test plan Q-19)
- P2: defined by ticket #3214 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-FLOW-01 | Happy | P1 | 1. Open the farm/pond assignment flow for P1. | The assignee context shows "Hỗ trợ viên"; the assignment payload still uses Manager. | `screenshots/01-flow-01-open-the-farm-pond-assignment.png` |
| 2 | TC-3214-FLOW-02 | Happy | P1 | 1. Open the farm/pond assignment flow for P2. | The context shows "Kỹ thuật tại hồ"; the assignment payload still uses Technician. | `screenshots/02-flow-02-open-the-farm-pond-assignment.png` |
| 3 | TC-3214-FLOW-03 | Happy | P1 | 1. Open an assignment list containing both P1 and P2. | Both roles show the correct new labels, with no mixed or swapped labels. | `screenshots/03-flow-03-open-an-assignment-list-containing.png` |
| 4 | TC-3214-FLOW-04 | Happy | P1 | 1. Open a ticket whose assignee/requester is P1. | Ticket detail, list, timeline and assignee context show "Hỗ trợ viên". | `attachments/04-flow-04-open-a-ticket-whose-assignee.json` |
| 5 | TC-3214-FLOW-05 | Happy | P1 | 1. Open a ticket whose assignee/requester is P2. | Ticket detail, list, timeline and assignee context show "Kỹ thuật tại hồ". | `attachments/05-flow-05-open-a-ticket-whose-assignee.json` |
| 6 | TC-3214-FLOW-06 | Happy | P1 | 1. Open an alert whose actor/owner/assignee is P1 or P2. | The alert context shows the correct new label for the role. | `screenshots/06-flow-06-open-an-alert-whose-actor.png` |
| 7 | TC-3214-FLOW-07 | Happy | P1 | 1. Create or update an assignment/ticket/alert after the release. | New records render with the new label; role key and business logic are unchanged. | `screenshots/07-flow-07-create-or-update-an-assignment.png` |
| 8 | TC-3214-FLOW-08 | Happy | P1 | 1. Open a report with a filter, column or summary by Manager. | The report shows "Hỗ trợ viên" everywhere a role label appears. | `screenshots/08-flow-08-open-a-report-with-a.png` |
| 9 | TC-3214-FLOW-09 | Happy | P1 | 1. Open a report with a filter, column or summary by Technician. | The report shows "Kỹ thuật tại hồ" everywhere a role label appears. | `screenshots/09-flow-09-open-a-report-with-a.png` |
| 10 | TC-3214-FLOW-10 | Happy | P1 | 1. Export a CSV/XLSX/PDF report/file containing Manager/Technician role labels. | The export uses the new labels with correct Vietnamese encoding and contains no raw enum/old label in current content. | `screenshots/10-flow-10-export-a-csv-xlsx-pdf.png` |
| 11 | TC-3214-FLOW-11 | Happy | P1 | 1. Open print preview of a view with role labels. | The print view shows the new labels with no lost diacritics or layout errors. | `screenshots/11-flow-11-open-print-preview-of-a.png` |
| 12 | TC-3214-FLOW-12 | Happy | P2 | 1. Open an audit display/timeline that renders the actor from the role key. | The actor maps to the new label. Timestamp, action and history records are unchanged. | `screenshots/12-flow-12-open-an-audit-display-timeline.png` |
| 13 | TC-3214-FLOW-13 | Edge | P1 | 1. Check HIST containing text snapshots with the old label. | Historical content is kept if policy allows and is clearly distinguished; nothing outside scope is edited. | `screenshots/13-flow-13-check-hist-containing-text-snapshots.png` |
| 14 | TC-3214-FLOW-14 | Happy | P2 | 1. Open a notification/email/in-app notification that mentions a role. | The notification uses the new label if its content is rendered dynamically from the role key. | `screenshots/14-flow-14-open-a-notification-email-in.png` |
| 15 | TC-3214-FLOW-15 | Happy | P2 | 1. Open help content/tooltips on the website that mention a role. | In-scope content uses the new label; no current guidance uses the old names. | `screenshots/15-flow-15-open-help-content-tooltips-on.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3214-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3214-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3214-03/video/TT-3214-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3214-FLOW-01 | The assignee context shows "Hỗ trợ viên"; the assignment payload still uses Manager. | P1 – main flow / key acceptance criterion |
| 2 | TC-3214-FLOW-02 | The context shows "Kỹ thuật tại hồ"; the assignment payload still uses Technician. | P1 – main flow / key acceptance criterion |
| 3 | TC-3214-FLOW-03 | Both roles show the correct new labels, with no mixed or swapped labels. | P1 – main flow / key acceptance criterion |
| 4 | TC-3214-FLOW-04 | Ticket detail, list, timeline and assignee context show "Hỗ trợ viên". | P1 – main flow / key acceptance criterion |
| 5 | TC-3214-FLOW-05 | Ticket detail, list, timeline and assignee context show "Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-FLOW-06 | The alert context shows the correct new label for the role. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-FLOW-07 | New records render with the new label; role key and business logic are unchanged. | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-FLOW-08 | The report shows "Hỗ trợ viên" everywhere a role label appears. | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-FLOW-09 | The report shows "Kỹ thuật tại hồ" everywhere a role label appears. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-FLOW-10 | The export uses the new labels with correct Vietnamese encoding and contains no raw enum/old label in current content. | P1 – main flow / key acceptance criterion |
| 11 | TC-3214-FLOW-11 | The print view shows the new labels with no lost diacritics or layout errors. | P1 – main flow / key acceptance criterion |
| 12 | TC-3214-FLOW-12 | The actor maps to the new label. Timestamp, action and history records are unchanged. | P2 – UI, recovery or minor behaviour |
| 13 | TC-3214-FLOW-13 | Historical content is kept if policy allows and is clearly distinguished; nothing outside scope is edited. | P1 – main flow / key acceptance criterion |
| 14 | TC-3214-FLOW-14 | The notification uses the new label if its content is rendered dynamically from the role key. | P2 – UI, recovery or minor behaviour |
| 15 | TC-3214-FLOW-15 | In-scope content uses the new label; no current guidance uses the old names. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3214-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 15 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3214-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
