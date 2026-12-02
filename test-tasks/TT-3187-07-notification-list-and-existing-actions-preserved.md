# TT-3187-07 — #3187 §4.7 Notification List and existing actions preserved

| | |
|---|---|
| Ticket | #3187 – Notification settings, do-not-disturb, push |
| Section | §4.7 Notification List and existing actions preserved |
| Verifies | US-NFR-001, US-NO-001, US-NO-003 · AC-01, AC-11 · FR-12-004, NFR-05 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera); API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 4 · P1 6 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 11 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3187-07/` |
| Status | pending |

## Goal

Prove that **notification list and existing actions preserved** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-LIST-01 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-02 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-03 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-04 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-05 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-06 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-07 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-08 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-09 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-10 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-11 | US-NO-001, US-NO-003, US-NFR-001 | AC-01, AC-11 | FR-12-004, NFR-05 | Direct |

Story and AC text:

- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **US-NO-001** — As a user, I want in-app notifications for alerts, tickets and important updates, so that I can follow operational events.
- **US-NO-003** — As a user, I want to view, filter, mark read and delete notifications, so that notification center stays manageable.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- U1, U2; a notificationId of U2.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-LIST-01 | Happy | P0 | 1. Turn global off and trigger a notification. | The item still appears in the in-app list. | `screenshots/01-list-01-turn-global-off-and-trigger.png` |
| 2 | TC-3187-LIST-02 | Happy | P0 | 1. Turn a category off and trigger a notification of that category. | The item still appears with the correct category. | `screenshots/02-list-02-turn-a-category-off-and.png` |
| 3 | TC-3187-LIST-03 | Happy | P0 | 1. An event inside DND. | The item still appears in the list. | `screenshots/03-list-03-an-event-inside-dnd.png` |
| 4 | TC-3187-LIST-04 | Happy | P1 | 1. An unread notification whose push was blocked. | The unread count still increases/stays correct until the user reads/marks it. | `screenshots/04-list-04-an-unread-notification-whose-push.png` |
| 5 | TC-3187-LIST-05 | Happy | P1 | 1. Toggling settings does not change old notifications. | Content, time, category, severity and read status are unchanged. | `screenshots/05-list-05-toggling-settings-does-not-change.png` |
| 6 | TC-3187-LIST-06 | Happy | P1 | 1. Open a notification's detail after its push was blocked. | Opens the correct content and context per permission. | `screenshots/06-list-06-open-a-notification-s-detail.png` |
| 7 | TC-3187-LIST-07 | Happy | P1 | 1. Mark a notification as read. | Read status updates correctly; settings do not affect the existing flow. | `screenshots/07-list-07-mark-a-notification-as-read.png` |
| 8 | TC-3187-LIST-08 | Happy | P1 | 1. Tap "Đọc tất cả" (read all). | All items in scope are handled per the existing flow. | `screenshots/08-list-08-tap-doc-tat-ca-read.png` |
| 9 | TC-3187-LIST-09 | Happy | P1 | 1. Delete a notification. | Deleted per the existing flow; settings and other users' notifications are not deleted. | `screenshots/09-list-09-delete-a-notification.png` |
| 10 | TC-3187-LIST-10 | Edge | P2 | 1. Settings save succeeds, then refresh the list. | The notification list keeps its history and valid unread state; it is not reset/hidden by the push setting. | `screenshots/10-list-10-settings-save-succeeds-then-refresh.png` |
| 11 | TC-3187-LIST-11 | Negative | P0 | 1. U1 changes settings (global off), then opens the notification list.<br>2. With U1's token, call the mark-read API with U2's notificationId.<br>3. With U1's token, call the delete API with U2's notificationId. | New settings do not extend actions beyond the user's own notifications. | `screenshots/11-list-11-u1-changes-settings-global-off.png`<br>`attachments/12-list-11-with-u1-s-token-call.json`<br>`attachments/13-list-11-with-u1-s-token-call.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3187-07/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3187-07.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3187-07/video/TT-3187-07.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3187-LIST-01 | The item still appears in the in-app list. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3187-LIST-02 | The item still appears with the correct category. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3187-LIST-03 | The item still appears in the list. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-LIST-04 | The unread count still increases/stays correct until the user reads/marks it. | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-LIST-05 | Content, time, category, severity and read status are unchanged. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-LIST-06 | Opens the correct content and context per permission. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-LIST-07 | Read status updates correctly; settings do not affect the existing flow. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-LIST-08 | All items in scope are handled per the existing flow. | P1 – main flow / key acceptance criterion |
| 9 | TC-3187-LIST-09 | Deleted per the existing flow; settings and other users' notifications are not deleted. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-LIST-10 | The notification list keeps its history and valid unread state; it is not reset/hidden by the push setting. | P2 – UI, recovery or minor behaviour |
| 11 | TC-3187-LIST-11 | New settings do not extend actions beyond the user's own notifications. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3187-07/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 11 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (13 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-07.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
