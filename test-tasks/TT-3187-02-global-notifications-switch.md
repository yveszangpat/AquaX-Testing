# TT-3187-02 — #3187 §4.2 Global notifications switch

| | |
|---|---|
| Ticket | #3187 – Notification settings, do-not-disturb, push |
| Section | §4.2 Global notifications switch |
| Verifies | US-NO-002 · AC-11 · FR-12-005 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 3 · P1 5 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3187-02/` |
| Status | pending |

## Goal

Prove that **global notifications switch** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-GLOBAL-01 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-02 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-03 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-04 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-05 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-06 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-07 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-GLOBAL-08 | US-NO-002 | AC-11 | FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- C1: defined by ticket #3187 test data (Test plan Q-19)
- E1: defined by ticket #3187 test data (Test plan Q-19)
- C6: defined by ticket #3187 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-GLOBAL-01 | Happy | P1 | 1. Global push is on; tap to turn it off. | The toggle turns off and the modal shows push is disabled for all categories. | `screenshots/01-global-01-global-push-is-on-tap.png` |
| 2 | TC-3187-GLOBAL-02 | Happy | P0 | 1. Global is off; E1 of C1 occurs. | No push is sent, but the notification is still created/saved and shown in-app to the recipient. | `screenshots/02-global-02-global-is-off-e1-of.png` |
| 3 | TC-3187-GLOBAL-03 | Happy | P0 | 1. Global is off; E1 events of C1–C6 occur in turn. | No category sends push; every valid notification is still saved in-app. | `screenshots/03-global-03-global-is-off-e1-events.png` |
| 4 | TC-3187-GLOBAL-04 | Happy | P1 | 1. Global is off but category toggles have different states. | Category toggles keep their own saved states and are not reset to defaults. | `screenshots/04-global-04-global-is-off-but-category.png` |
| 5 | TC-3187-GLOBAL-05 | Happy | P1 | 1. Turn global back on after it was off. | The previously saved category states apply again. | `screenshots/05-global-05-turn-global-back-on-after.png` |
| 6 | TC-3187-GLOBAL-06 | Negative | P0 | 1. Global off, then reload/reopen the modal. | Global is still off; category states are not lost. | `screenshots/06-global-06-global-off-then-reload-reopen.png` |
| 7 | TC-3187-GLOBAL-07 | Happy | P1 | 1. Global off, open the notification list. | Notification history, unread count, view detail, read all and delete keep working. | `screenshots/07-global-07-global-off-open-the-notification.png` |
| 8 | TC-3187-GLOBAL-08 | Edge | P1 | 1. Change the global toggle and a category toggle in the same submit. | One consistent request saves the whole state, with no partial state saved. | `screenshots/08-global-08-change-the-global-toggle-and.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3187-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3187-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3187-02/video/TT-3187-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3187-GLOBAL-01 | The toggle turns off and the modal shows push is disabled for all categories. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-GLOBAL-02 | No push is sent, but the notification is still created/saved and shown in-app to the recipient. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3187-GLOBAL-03 | No category sends push; every valid notification is still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-GLOBAL-04 | Category toggles keep their own saved states and are not reset to defaults. | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-GLOBAL-05 | The previously saved category states apply again. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-GLOBAL-06 | Global is still off; category states are not lost. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3187-GLOBAL-07 | Notification history, unread count, view detail, read all and delete keep working. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-GLOBAL-08 | One consistent request saves the whole state, with no partial state saved. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3187-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `video/TT-3187-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
