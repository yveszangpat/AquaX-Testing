# TT-3213-06 — #3213 §4.6 State sync, authorization and audit

| | |
|---|---|
| Ticket | #3213 – Assign ponds, suspend, activate, delete pond assistant |
| Section | §4.6 State sync, authorization and audit |
| Verifies | US-AU-006, US-AU-008 · AC-01, AC-12 · FR-01-008, NFR-13 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 3 · P1 7 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3213-06/` |
| Status | pending |

## Goal

Prove that **state sync, authorization and audit** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-SYNC-01 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-02 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-03 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-04 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-05 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-06 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-07 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-08 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-09 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-10 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-008** — As a security owner, I want user and permission changes audited, so that sensitive access changes are traceable.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-SYNC-01 | Happy | P1 | 1. Assign ponds successfully, then refresh the member list. | The card shows assignments, farm/pond counts and status from the latest backend data. | `screenshots/01-sync-01-assign-ponds-successfully-then-refresh.png` |
| 2 | TC-3213-SYNC-02 | Happy | P1 | 1. Deactivate successfully, then refresh/resume the app. | The card shows Deactivated; pond access is revoked per backend/session policy. | `screenshots/02-sync-02-deactivate-successfully-then-refresh-resume.png` |
| 3 | TC-3213-SYNC-03 | Happy | P1 | 1. Reactivate successfully, then refresh/resume the app. | The card shows Active; current assignment access is restored with no duplicates. | `screenshots/03-sync-03-reactivate-successfully-then-refresh-resume.png` |
| 4 | TC-3213-SYNC-04 | Happy | P1 | 1. Delete successfully, then refresh the list. | The member no longer appears in the active list and count/list are updated. | `screenshots/04-sync-04-delete-successfully-then-refresh-the.png` |
| 5 | TC-3213-SYNC-05 | Edge | P0 | 1. Perform each lifecycle action on two devices or two sessions at the same time. | The app handles conflicts by refresh/error; no blind overwrite and no state different from the backend. | `screenshots/05-sync-05-perform-each-lifecycle-action-on.png` |
| 6 | TC-3213-SYNC-06 | Negative/API | P0 | 1. After deactivate/delete, call the farm/pond data APIs with the member's old session. | The backend checks the status and rejects requests that are no longer valid. | `screenshots/06-sync-06-after-deactivate-delete-call-the.png` |
| 7 | TC-3213-SYNC-07 | Edge | P1 | 1. Assign ponds to a Deactivated member where policy allows.<br>2. Then call the data API. | The assignment is saved but the member still cannot access ponds while Deactivated; only activation restores access. | `screenshots/07-sync-07-assign-ponds-to-a-deactivated.png`<br>`attachments/08-sync-07-then-call-the-data-api.json` |
| 8 | TC-3213-SYNC-08 | Edge | P1 | 1. Remove all assignments while the member is Deactivated, then activate. | The member is Active but has no pond access; the card shows this clearly and no assignment is created automatically. | `screenshots/09-sync-08-remove-all-assignments-while-the.png` |
| 9 | TC-3213-SYNC-09 | Happy/Audit | P1 | 1. Check the audit after assign, deactivate, reactivate and delete.<br>2. Open the audit/activity log and find the record of the action just performed. | Records actor, time, member, old/new assignment, before/after status and result per the audit rule. | `screenshots/10-sync-09-check-the-audit-after-assign.png`<br>`screenshots/11-sync-09-audit-log.png` |
| 10 | TC-3213-SYNC-10 | Negative | P0 | 1. Mock a client that changes only the visual state to success while the backend mutation fails. | The app keeps the backend state, shows an error and does not let the UI suggest the action succeeded. | `screenshots/12-sync-10-mock-a-client-that-changes.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3213-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3213-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3213-06/video/TT-3213-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3213-SYNC-01 | The card shows assignments, farm/pond counts and status from the latest backend data. | P1 – main flow / key acceptance criterion |
| 2 | TC-3213-SYNC-02 | The card shows Deactivated; pond access is revoked per backend/session policy. | P1 – main flow / key acceptance criterion |
| 3 | TC-3213-SYNC-03 | The card shows Active; current assignment access is restored with no duplicates. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-SYNC-04 | The member no longer appears in the active list and count/list are updated. | P1 – main flow / key acceptance criterion |
| 5 | TC-3213-SYNC-05 | The app handles conflicts by refresh/error; no blind overwrite and no state different from the backend. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3213-SYNC-06 | The backend checks the status and rejects requests that are no longer valid. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3213-SYNC-07 | The assignment is saved but the member still cannot access ponds while Deactivated; only activation restores access. | P1 – main flow / key acceptance criterion |
| 8 | TC-3213-SYNC-08 | The member is Active but has no pond access; the card shows this clearly and no assignment is created automatically. | P1 – main flow / key acceptance criterion |
| 9 | TC-3213-SYNC-09 | Records actor, time, member, old/new assignment, before/after status and result per the audit rule. | P1 – main flow / key acceptance criterion |
| 10 | TC-3213-SYNC-10 | The app keeps the backend state, shows an error and does not let the UI suggest the action succeeded. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3213-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
