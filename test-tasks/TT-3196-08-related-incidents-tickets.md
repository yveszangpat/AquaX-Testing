# TT-3196-08 — #3196 §4.8 Related incidents / tickets

| | |
|---|---|
| Ticket | #3196 – Pond detail for on-site technicians, data scope |
| Section | §4.8 Related incidents / tickets |
| Verifies | US-TK-003, US-TK-006 · AC-08 · FR-09-003, FR-09-006 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 9 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3196-08/` |
| Status | pending |

## Goal

Prove that **related incidents / tickets** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-INCIDENT-01 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-02 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-03 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-04 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-05 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-06 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-07 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-08 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3196-INCIDENT-09 | US-TK-003, US-TK-006 | AC-08 | FR-09-003, FR-09-006 | Direct |

Story and AC text:

- **US-TK-003** — As a user, I want ticket filters, so that I can find issues by status, type, assignee, pond and time.
- **US-TK-006** — As an operations lead, I want ticket SLA tracking, so that delayed issues are visible.
- **AC-08** — Ticket creation with attachments and configured email delivery

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- I1: defined by ticket #3196 test data (Test plan Q-19)
- P1: defined by ticket #3196 test data (Test plan Q-19)
- P2: defined by ticket #3196 test data (Test plan Q-19)
- I1 for P1, SLA per configuration.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-INCIDENT-01 | Happy | P1 | 1. Open P1 with I1 in progress/overdue. | The section shows the count and related items for the correct pond. | `screenshots/01-incident-01-open-p1-with-i1-in.png` |
| 2 | TC-3196-INCIDENT-02 | Happy | P1 | 1. Check an incident item. | Shows code, severity, status, content and time per the data contract. | `screenshots/02-incident-02-check-an-incident-item.png` |
| 3 | TC-3196-INCIDENT-03 | Happy | P1 | 1. An incident has an overdue SLA. | Shows "Quá hạn" (overdue) per backend/SLA; the app does not calculate differently without a rule. | `screenshots/03-incident-03-an-incident-has-an-overdue.png` |
| 4 | TC-3196-INCIDENT-04 | Happy | P1 | 1. There are more incidents than items displayed. | A "Xem tất cả" link appears per design and opens the correct permitted list. | `screenshots/04-incident-04-there-are-more-incidents-than.png` |
| 5 | TC-3196-INCIDENT-05 | Happy | P1 | 1. Tap an incident. | Opens the correct incident/ticket detail, keeping the pond/device/issue context. | `screenshots/05-incident-05-tap-an-incident.png` |
| 6 | TC-3196-INCIDENT-06 | Negative | P0 | 1. Incidents of P2/out-of-scope devices/issues are returned. | Not rendered, not counted, detail not opened. | `screenshots/06-incident-06-incidents-of-p2-out-of.png` |
| 7 | TC-3196-INCIDENT-07 | Happy | P2 | 1. P1 has no incidents. | Shows a clear empty state instead of a blank section. | `screenshots/07-incident-07-p1-has-no-incidents.png` |
| 8 | TC-3196-INCIDENT-08 | Negative | P1 | 1. The incident API fails but water/devices/alerts succeed. | The incident section shows error/retry; other sections are not affected. | `attachments/08-incident-08-the-incident-api-fails-but.json` |
| 9 | TC-3196-INCIDENT-09 | Boundary | P1 | 1. Create incident I1 for P1; at SLA deadline − 1 minute, open P1's detail.<br>2. At exactly the SLA deadline, refresh.<br>3. At SLA deadline + 1 minute, refresh. | The overdue label changes exactly at the SLA boundary and matches the backend. | `screenshots/09-incident-09-create-incident-i1-for-p1.png`<br>`screenshots/10-incident-09-at-exactly-the-sla-deadline.png`<br>`screenshots/11-incident-09-at-sla-deadline-1-minute.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3196-08/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3196-08.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3196-08/video/TT-3196-08.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3196-INCIDENT-01 | The section shows the count and related items for the correct pond. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-INCIDENT-02 | Shows code, severity, status, content and time per the data contract. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-INCIDENT-03 | Shows "Quá hạn" (overdue) per backend/SLA; the app does not calculate differently without a rule. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-INCIDENT-04 | A "Xem tất cả" link appears per design and opens the correct permitted list. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-INCIDENT-05 | Opens the correct incident/ticket detail, keeping the pond/device/issue context. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-INCIDENT-06 | Not rendered, not counted, detail not opened. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3196-INCIDENT-07 | Shows a clear empty state instead of a blank section. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-INCIDENT-08 | The incident section shows error/retry; other sections are not affected. | P1 – main flow / key acceptance criterion |
| 9 | TC-3196-INCIDENT-09 | The overdue label changes exactly at the SLA boundary and matches the backend. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3196-08/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 9 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (11 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-08.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-08/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
