# TT-3195-12 — #3195 §4.12 Incident / ticket

| | |
|---|---|
| Ticket | #3195 – Pond detail: info, crop, water quality, devices |
| Section | §4.12 Incident / ticket |
| Verifies | US-TK-003 · AC-08 · FR-09-003 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 5 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 7 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3195-12/` |
| Status | pending |

## Goal

Prove that **incident / ticket** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-INCIDENT-01 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-02 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-03 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-04 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-05 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-06 | US-TK-003 | AC-08 | FR-09-003 | Direct |
| TC-3195-INCIDENT-07 | US-TK-003 | AC-08 | FR-09-003 | Direct |

Story and AC text:

- **US-TK-003** — As a user, I want ticket filters, so that I can find issues by status, type, assignee, pond and time.
- **AC-08** — Ticket creation with attachments and configured email delivery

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
- P1 with N−1, N and N+1 incidents.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-INCIDENT-01 | Happy | P1 | 1. Open P1 with incidents in progress/overdue. | The section shows the count and items for the correct pond/device/issue. | `screenshots/01-incident-01-open-p1-with-incidents-in.png` |
| 2 | TC-3195-INCIDENT-02 | Happy | P1 | 1. Check an incident item. | Shows code, severity, status, content and time. | `screenshots/02-incident-02-check-an-incident-item.png` |
| 3 | TC-3195-INCIDENT-03 | Happy | P1 | 1. There are more incidents than visible items. | A "Xem tất cả" (view all) link shows and opens the permitted list. | `screenshots/03-incident-03-there-are-more-incidents-than.png` |
| 4 | TC-3195-INCIDENT-04 | Negative | P0 | 1. Incidents of P2/out-of-scope devices are returned. | Not rendered/counted/opened. | `screenshots/04-incident-04-incidents-of-p2-out-of.png` |
| 5 | TC-3195-INCIDENT-05 | Happy | P1 | 1. Tap an incident item. | Opens the correct incident/ticket detail if the module exists. | `screenshots/05-incident-05-tap-an-incident-item.png` |
| 6 | TC-3195-INCIDENT-06 | Happy | P2 | 1. P1 has no incidents. | An empty state shows; the section is not left blank. | `screenshots/06-incident-06-p1-has-no-incidents.png` |
| 7 | TC-3195-INCIDENT-07 | Boundary | P1 | 1. Prepare P1 with N−1 incidents and open P1's detail.<br>2. Add an incident so P1 has exactly N, then refresh.<br>3. Add an incident so P1 has N+1, then refresh. | Count and the 'View all' link are correct at N−1, N and N+1. | `screenshots/07-incident-07-prepare-p1-with-n1-incidents.png`<br>`screenshots/08-incident-07-add-an-incident-so-p1.png`<br>`screenshots/09-incident-07-add-an-incident-so-p1.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3195-12/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3195-12.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3195-12/video/TT-3195-12.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3195-INCIDENT-01 | The section shows the count and items for the correct pond/device/issue. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-INCIDENT-02 | Shows code, severity, status, content and time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-INCIDENT-03 | A "Xem tất cả" (view all) link shows and opens the permitted list. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-INCIDENT-04 | Not rendered/counted/opened. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3195-INCIDENT-05 | Opens the correct incident/ticket detail if the module exists. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-INCIDENT-06 | An empty state shows; the section is not left blank. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3195-INCIDENT-07 | Count and the 'View all' link are correct at N−1, N and N+1. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3195-12/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 7 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `video/TT-3195-12.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-12/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
