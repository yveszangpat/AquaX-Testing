# TT-3198-06 — #3198 §4.6 Submitting the report and linking the ticket

| | |
|---|---|
| Ticket | #3198 – Fault report from a device, photo attachments |
| Section | §4.6 Submitting the report and linking the ticket |
| Verifies | US-TK-001, US-TK-007 · AC-08 · FR-09-001, FR-09-007 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 8 · P1 6 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 14 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3198-06/` |
| Status | pending |

## Goal

Prove that **submitting the report and linking the ticket** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-CREATE-01 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-02 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-03 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-04 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-05 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-06 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-07 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-08 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-09 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-10 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-11 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-12 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-13 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-14 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |

Story and AC text:

- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **US-TK-007** — As the technical team, I want email notification on ticket creation/escalation, so that issues are not missed.
- **AC-08** — Ticket creation with attachments and configured email delivery

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- D1: defined by ticket #3198 test data (Test plan Q-19)
- A1: defined by ticket #3198 test data (Test plan Q-19)
- A2: defined by ticket #3198 test data (Test plan Q-19)
- D2: defined by ticket #3198 test data (Test plan Q-19)
- U1: defined by ticket #3198 test data (Test plan Q-19)
- D3: defined by ticket #3198 test data (Test plan Q-19)
- P1: defined by ticket #3198 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-CREATE-01 | Happy | P0 | 1. Fill in a valid form for D1 with no photos and tap "Gửi phiếu" once. | Exactly one ticket/incident is created. | `screenshots/01-create-01-fill-in-a-valid-form.png` |
| 2 | TC-3198-CREATE-02 | Happy | P0 | 1. Fill in a valid form for D2 with A1/A2. | The ticket has the correct farm/pond/device D2, issue, title, severity, description and attachments. | `screenshots/02-create-02-fill-in-a-valid-form.png` |
| 3 | TC-3198-CREATE-03 | Happy/API | P0 | 1. Check the ticket after creation.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The requester is the logged-in U1; creation time and initial status follow the workflow. | `screenshots/03-create-03-check-the-ticket-after-creation.png`<br>`attachments/04-create-03-api-response.json` |
| 4 | TC-3198-CREATE-04 | Happy | P1 | 1. Check the button while the create request is pending. | "Gửi phiếu" shows loading/disabled; no double submit. | `attachments/05-create-04-check-the-button-while-the.json` |
| 5 | TC-3198-CREATE-05 | Edge | P0 | 1. Double-tap "Gửi phiếu" or retry after a timeout when the first request succeeded. | Only one ticket is created (idempotent); no duplicate attachments/tickets. | `attachments/06-create-05-double-tap-gui-phieu-or.json` |
| 6 | TC-3198-CREATE-06 | Negative | P1 | 1. The create API returns validation/permission/5xx. | The modal keeps the entered data, shows an error, does not report fake success and allows retry where suitable. | `attachments/07-create-06-the-create-api-returns-validation.json` |
| 7 | TC-3198-CREATE-07 | Edge | P0 | 1. The server creates the ticket but the response is lost. | The app does not resubmit immediately; it checks request status/idempotency before retry. | `screenshots/08-create-07-the-server-creates-the-ticket.png` |
| 8 | TC-3198-CREATE-08 | Happy | P1 | 1. After a successful create, check the UI. | A success message shows; the modal closes or moves to a success state per design. | `screenshots/09-create-08-after-a-successful-create-check.png` |
| 9 | TC-3198-CREATE-09 | Happy | P1 | 1. The screen has an incident section/list; check it after create. | The new ticket appears or the count/list refreshes correctly, linked to the correct device/pond. | `screenshots/10-create-09-the-screen-has-an-incident.png` |
| 10 | TC-3198-CREATE-10 | Negative | P0 | 1. D3 becomes unavailable just before submit. | The backend rejects the create; no ticket is created for a device out of scope/no longer existing. | `screenshots/11-create-10-d3-becomes-unavailable-just-before.png` |
| 11 | TC-3198-CREATE-11 | Negative | P0 | 1. Choose device D1 but the request sends a different pondId/P1 or a wrong farmId. | The backend validates the hierarchy and rejects it; no wrong-context ticket is saved. | `attachments/12-create-11-choose-device-d1-but-the.json` |
| 12 | TC-3198-CREATE-12 | Happy | P1 | 1. Check a ticket without photos and a ticket with photos. | Both can be created when required fields are valid; optional attachments do not block a ticket without photos. | `screenshots/13-create-12-check-a-ticket-without-photos.png` |
| 13 | TC-3198-CREATE-13 | Negative/Security | P0 | 1. Check logs/DB/responses after create. | No sensitive data exposed outside policy; requester/context/audit are saved correctly. | `screenshots/14-create-13-check-logs-db-responses-after.png` |
| 14 | TC-3198-CREATE-14 | Edge | P1 | 1. The backend returns different initial ticket statuses depending on workflow config. | The UI shows the backend status; it does not assign Closed/Resolved just because creation succeeded. | `screenshots/15-create-14-the-backend-returns-different-initial.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3198-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3198-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3198-06/video/TT-3198-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3198-CREATE-01 | Exactly one ticket/incident is created. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3198-CREATE-02 | The ticket has the correct farm/pond/device D2, issue, title, severity, description and attachments. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3198-CREATE-03 | The requester is the logged-in U1; creation time and initial status follow the workflow. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3198-CREATE-04 | "Gửi phiếu" shows loading/disabled; no double submit. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-CREATE-05 | Only one ticket is created (idempotent); no duplicate attachments/tickets. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3198-CREATE-06 | The modal keeps the entered data, shows an error, does not report fake success and allows retry where suitable. | P1 – main flow / key acceptance criterion |
| 7 | TC-3198-CREATE-07 | The app does not resubmit immediately; it checks request status/idempotency before retry. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3198-CREATE-08 | A success message shows; the modal closes or moves to a success state per design. | P1 – main flow / key acceptance criterion |
| 9 | TC-3198-CREATE-09 | The new ticket appears or the count/list refreshes correctly, linked to the correct device/pond. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-CREATE-10 | The backend rejects the create; no ticket is created for a device out of scope/no longer existing. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3198-CREATE-11 | The backend validates the hierarchy and rejects it; no wrong-context ticket is saved. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3198-CREATE-12 | Both can be created when required fields are valid; optional attachments do not block a ticket without photos. | P1 – main flow / key acceptance criterion |
| 13 | TC-3198-CREATE-13 | No sensitive data exposed outside policy; requester/context/audit are saved correctly. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3198-CREATE-14 | The UI shows the backend status; it does not assign Closed/Resolved just because creation succeeded. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3198-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 14 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
