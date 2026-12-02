# TT-3187-01 — #3187 §4.1 Access to Notification List and Settings

| | |
|---|---|
| Ticket | #3187 – Notification settings, do-not-disturb, push |
| Section | §4.1 Access to Notification List and Settings |
| Verifies | US-NO-003 · AC-11 · FR-12-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 5 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3187-01/` |
| Status | pending |

## Goal

Prove that **access to notification list and settings** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-ACCESS-01 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-02 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-03 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-04 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-05 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-06 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-07 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-08 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-09 | US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-ACCESS-10 | US-NO-003 | AC-11 | FR-12-004 | Direct |

Story and AC text:

- **US-NO-003** — As a user, I want to view, filter, mark read and delete notifications, so that notification center stays manageable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- U1: defined by ticket #3187 test data (Test plan Q-19)
- U4: defined by ticket #3187 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-ACCESS-01 | Happy | P1 | 1. U1 opens the "Thông báo" (notifications) screen from the bell icon. | The notification list shows the in-scope notifications, unread count and existing filters. | `screenshots/01-access-01-u1-opens-the-thong-bao.png` |
| 2 | TC-3187-ACCESS-02 | Happy | P1 | 1. Check the notification list header. | The settings icon appears next to the "Đọc tất cả" (read all) button per design. | `screenshots/02-access-02-check-the-notification-list-header.png` |
| 3 | TC-3187-ACCESS-03 | Happy | P1 | 1. Tap the settings icon. | Opens the "Cài đặt thông báo" (notification settings) modal with the correct layout. | `screenshots/03-access-03-tap-the-settings-icon.png` |
| 4 | TC-3187-ACCESS-04 | Happy | P1 | 1. Check the modal. | Has three areas: "Bật thông báo" (enable notifications), "Phân loại thông báo" (categories) and "Không làm phiền" (do not disturb). | `screenshots/04-access-04-check-the-modal.png` |
| 5 | TC-3187-ACCESS-05 | Happy | P0 | 1. Open the modal for a user with saved settings. | Shows the saved global toggle, category toggles, DND toggle and From/To times. | `screenshots/05-access-05-open-the-modal-for-a.png` |
| 6 | TC-3187-ACCESS-06 | Edge | P1 | 1. Open the modal for a user with no configuration. | Uses the agreed defaults from product configuration, with no platform-specific assumptions. | `screenshots/06-access-06-open-the-modal-for-a.png` |
| 7 | TC-3187-ACCESS-07 | Negative | P0 | 1. U4 tries to open another user's notification settings/deep link. | Backend/UI block it; another user's settings cannot be viewed or edited. | `screenshots/07-access-07-u4-tries-to-open-another.png` |
| 8 | TC-3187-ACCESS-08 | Edge | P2 | 1. The settings API is loading. | The modal shows loading; saved settings are not overwritten by defaults while waiting. | `attachments/08-access-08-the-settings-api-is-loading.json` |
| 9 | TC-3187-ACCESS-09 | Negative | P0 | 1. The settings API fails to load. | Shows an error with Retry; defaults are not silently applied/saved. | `attachments/09-access-09-the-settings-api-fails-to.json` |
| 10 | TC-3187-ACCESS-10 | Happy | P2 | 1. Close the modal without saving. | The modal closes; the backend configuration is unchanged and the notification list is not affected. | `screenshots/10-access-10-close-the-modal-without-saving.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3187-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3187-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3187-01/video/TT-3187-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3187-ACCESS-01 | The notification list shows the in-scope notifications, unread count and existing filters. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-ACCESS-02 | The settings icon appears next to the "Đọc tất cả" (read all) button per design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-ACCESS-03 | Opens the "Cài đặt thông báo" (notification settings) modal with the correct layout. | P1 – main flow / key acceptance criterion |
| 4 | TC-3187-ACCESS-04 | Has three areas: "Bật thông báo" (enable notifications), "Phân loại thông báo" (categories) and "Không làm phiền" (do not disturb). | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-ACCESS-05 | Shows the saved global toggle, category toggles, DND toggle and From/To times. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3187-ACCESS-06 | Uses the agreed defaults from product configuration, with no platform-specific assumptions. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-ACCESS-07 | Backend/UI block it; another user's settings cannot be viewed or edited. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3187-ACCESS-08 | The modal shows loading; saved settings are not overwritten by defaults while waiting. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3187-ACCESS-09 | Shows an error with Retry; defaults are not silently applied/saved. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3187-ACCESS-10 | The modal closes; the backend configuration is unchanged and the notification list is not affected. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3187-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
