# TT-3213-05 — #3213 §4.5 Deleting a pond assistant

| | |
|---|---|
| Ticket | #3213 – Assign ponds, suspend, activate, delete pond assistant |
| Section | §4.5 Deleting a pond assistant |
| Verifies | US-AU-004, US-AU-005 · AC-02 · FR-01-004 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 6 · P1 6 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3213-05/` |
| Status | pending |

## Goal

Prove that **deleting a pond assistant** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-DELETE-01 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-02 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-03 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-04 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-05 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-06 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-07 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-08 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-09 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-10 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-11 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-12 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-005** — As an admin, I want to disable users instead of deleting history, so that operational traceability is preserved.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- S1: defined by ticket #3213 test data (Test plan Q-19)
- S3: defined by ticket #3213 test data (Test plan Q-19)
- C1: defined by ticket #3213 test data (Test plan Q-19)
- O1: defined by ticket #3213 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-DELETE-01 | Negative/UI | P0 | 1. Open Active card S1. | No delete icon is shown and there is no delete action in the menu/tab order. | `screenshots/01-delete-01-open-active-card-s1.png` |
| 2 | TC-3213-DELETE-02 | Negative/API | P0 | 1. Send a delete request directly for Active S1.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects it. S1 stays Active with its assignments and is not deleted. | `attachments/02-delete-02-send-a-delete-request-directly.json`<br>`attachments/03-delete-02-api-response.json` |
| 3 | TC-3213-DELETE-03 | Happy | P1 | 1. Deactivate S1 successfully, then return to the card. | The delete icon appears only after the backend confirms Deactivated. | `screenshots/04-delete-03-deactivate-s1-successfully-then-return.png` |
| 4 | TC-3213-DELETE-04 | Happy | P1 | 1. Tap the delete icon on Deactivated S3. | The backend rechecks the status; if still Deactivated, the pop-up opens for the correct member. | `screenshots/05-delete-04-tap-the-delete-icon-on.png` |
| 5 | TC-3213-DELETE-05 | Happy | P1 | 1. Check the delete pop-up. | Shows the correct name, phone and a warning that the action cannot be undone; has "Hủy" and "Xóa" buttons. | `screenshots/06-delete-05-check-the-delete-pop-up.png` |
| 6 | TC-3213-DELETE-06 | Happy | P1 | 1. Tap "Hủy" in the delete pop-up. | The pop-up closes. The member still exists as Deactivated; assignments/history unchanged. | `screenshots/07-delete-06-tap-huy-in-the-delete.png` |
| 7 | TC-3213-DELETE-07 | Happy | P0 | 1. Tap "Xóa" and the backend confirms success. | The member is removed from the list per policy, cannot log in/access data, and the list count refreshes correctly. | `screenshots/08-delete-07-tap-xoa-and-the-backend.png` |
| 8 | TC-3213-DELETE-08 | Negative | P0 | 1. While the delete pop-up is open, C1 changes the member from Deactivated to Active; O1 taps "Xóa". | The backend rejects the delete. The app shows an error/refreshes and never deletes an Active member. | `screenshots/09-delete-08-while-the-delete-pop-up.png` |
| 9 | TC-3213-DELETE-09 | Negative | P1 | 1. The delete API returns an error/timeout. | The member stays Deactivated; the delete icon may remain for retry; the member is not falsely removed from the list. | `attachments/10-delete-09-the-delete-api-returns-an.json` |
| 10 | TC-3213-DELETE-10 | Edge | P0 | 1. Double-tap "Xóa" or retry after a response timeout. | The delete button shows loading/disabled; only one delete is processed (idempotent). No undefined state. | `screenshots/11-delete-10-double-tap-xoa-or-retry.png` |
| 11 | TC-3213-DELETE-11 | Happy/Audit | P1 | 1. After a successful delete, check account, assignments, credentials and audit/history.<br>2. Open the audit/activity log and find the record of the action just performed. | Credentials/access are handled per policy. Audit/history/tickets are not hard-deleted if retention requires them. | `screenshots/12-delete-11-after-a-successful-delete-check.png`<br>`screenshots/13-delete-11-audit-log.png` |
| 12 | TC-3213-DELETE-12 | Negative | P0 | 1. Try to reopen the card, a deep link, or use a cached token of the deleted member. | The member is no longer in the active list; login/data APIs are rejected; no actions remain on the card. | `screenshots/14-delete-12-try-to-reopen-the-card.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3213-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3213-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3213-05/video/TT-3213-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3213-DELETE-01 | No delete icon is shown and there is no delete action in the menu/tab order. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3213-DELETE-02 | The backend rejects it. S1 stays Active with its assignments and is not deleted. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3213-DELETE-03 | The delete icon appears only after the backend confirms Deactivated. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-DELETE-04 | The backend rechecks the status; if still Deactivated, the pop-up opens for the correct member. | P1 – main flow / key acceptance criterion |
| 5 | TC-3213-DELETE-05 | Shows the correct name, phone and a warning that the action cannot be undone; has "Hủy" and "Xóa" buttons. | P1 – main flow / key acceptance criterion |
| 6 | TC-3213-DELETE-06 | The pop-up closes. The member still exists as Deactivated; assignments/history unchanged. | P1 – main flow / key acceptance criterion |
| 7 | TC-3213-DELETE-07 | The member is removed from the list per policy, cannot log in/access data, and the list count refreshes correctly. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3213-DELETE-08 | The backend rejects the delete. The app shows an error/refreshes and never deletes an Active member. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3213-DELETE-09 | The member stays Deactivated; the delete icon may remain for retry; the member is not falsely removed from the list. | P1 – main flow / key acceptance criterion |
| 10 | TC-3213-DELETE-10 | The delete button shows loading/disabled; only one delete is processed (idempotent). No undefined state. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3213-DELETE-11 | Credentials/access are handled per policy. Audit/history/tickets are not hard-deleted if retention requires them. | P1 – main flow / key acceptance criterion |
| 12 | TC-3213-DELETE-12 | The member is no longer in the active list; login/data APIs are rejected; no actions remain on the card. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3213-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (14 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
