# TT-3212-10 — #3212 §4.10 Loading, conflict, session and recovery

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.10 Loading, conflict, session and recovery |
| Verifies | US-AU-004, US-NFR-006 · AC-02, AC-11 · FR-01-007, NFR-11 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 3 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-10/` |
| Status | pending |

## Goal

Prove that **loading, conflict, session and recovery** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-COMMON-01 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-02 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-03 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-04 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-05 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-06 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-07 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-08 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- O1: defined by ticket #3212 test data (Test plan Q-19)
- C1: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-COMMON-01 | Happy | P2 | 1. Open the form while the preload/pond list API is loading. | Shows a loading state; submit is blocked until the required data is ready. | `attachments/01-common-01-open-the-form-while-the.json` |
| 2 | TC-3212-COMMON-02 | Happy | P2 | 1. Open the form when O1 has no pond in scope. | The section shows an empty state/"Chưa chọn hồ"; the account can still be created if required fields are valid. | `screenshots/02-common-02-open-the-form-when-o1.png` |
| 3 | TC-3212-COMMON-03 | Negative | P1 | 1. The preload, create, update or resend API returns timeout/5xx. | Shows a suitable error state/retry; no other member's data is used and nothing is falsely created/reset. | `attachments/03-common-03-the-preload-create-update-or.json` |
| 4 | TC-3212-COMMON-04 | Edge | P0 | 1. C1 updates profile/assignments/member status while O1 is editing the form. | The backend returns a conflict or asks to refresh; C1's data is not blindly overwritten. | `screenshots/04-common-04-c1-updates-profile-assignments-member.png` |
| 5 | TC-3212-COMMON-05 | Negative | P0 | 1. O1 loses permission/session while the form is open, then submits. | The backend rejects it; no create/update/assignment/resend, and the app asks to refresh/log in again per policy. | `screenshots/05-common-05-o1-loses-permission-session-while.png` |
| 6 | TC-3212-COMMON-06 | Edge | P1 | 1. The network drops after create/reset but before the response arrives. | The app does not retry blindly; it checks request status/idempotency first to avoid duplicate accounts/resets. | `screenshots/06-common-06-the-network-drops-after-create.png` |
| 7 | TC-3212-COMMON-07 | Edge | P2 | 1. Switch tabs, go back or resume the app while create/resend is pending. | The result is not lost, nothing is sent twice, and the UI ends in sync with the backend. | `screenshots/07-common-07-switch-tabs-go-back-or.png` |
| 8 | TC-3212-COMMON-08 | Happy/Audit | P1 | 1. Check the audit for create, profile update, assignment and resend.<br>2. Open the audit/activity log and find the record of the action just performed. | Records requester, time, member, old/new values, channel and result per the audit policy. | `screenshots/08-common-08-check-the-audit-for-create.png`<br>`screenshots/09-common-08-audit-log.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-10/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-10.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-10/video/TT-3212-10.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-COMMON-01 | Shows a loading state; submit is blocked until the required data is ready. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3212-COMMON-02 | The section shows an empty state/"Chưa chọn hồ"; the account can still be created if required fields are valid. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3212-COMMON-03 | Shows a suitable error state/retry; no other member's data is used and nothing is falsely created/reset. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-COMMON-04 | The backend returns a conflict or asks to refresh; C1's data is not blindly overwritten. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3212-COMMON-05 | The backend rejects it; no create/update/assignment/resend, and the app asks to refresh/log in again per policy. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3212-COMMON-06 | The app does not retry blindly; it checks request status/idempotency first to avoid duplicate accounts/resets. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-COMMON-07 | The result is not lost, nothing is sent twice, and the UI ends in sync with the backend. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3212-COMMON-08 | Records requester, time, member, old/new values, channel and result per the audit policy. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3212-10/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-10.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-10/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
