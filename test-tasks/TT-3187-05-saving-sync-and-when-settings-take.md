# TT-3187-05 — #3187 §4.5 Saving, sync and when settings take effect

| | |
|---|---|
| Ticket | #3187 – Notification settings, do-not-disturb, push |
| Section | §4.5 Saving, sync and when settings take effect |
| Verifies | US-NO-002, US-NO-003 · AC-11 · FR-12-005 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 7 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3187-05/` |
| Status | pending |

## Goal

Prove that **saving, sync and when settings take effect** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-SAVE-01 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-02 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-03 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-04 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-05 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-06 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-07 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-08 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-09 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-10 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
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
- U2: defined by ticket #3187 test data (Test plan Q-19)
- U3: defined by ticket #3187 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-SAVE-01 | Happy | P1 | 1. Change global, category, DND and time, then tap "Lưu" (save). | One submit saves the whole configuration together. | `screenshots/01-save-01-change-global-category-dnd-and.png` |
| 2 | TC-3187-SAVE-02 | Happy | P1 | 1. Save succeeds. | Shows success, closes/keeps the modal per design, and applies the new config to later events. | `screenshots/02-save-02-save-succeeds.png` |
| 3 | TC-3187-SAVE-03 | Happy | P1 | 1. Close/reopen the modal after success. | Shows the configuration just saved. | `screenshots/03-save-03-close-reopen-the-modal-after.png` |
| 4 | TC-3187-SAVE-04 | Negative | P1 | 1. The save API returns a validation error. | An error is shown, no fake success, and the user's input is kept. | `attachments/04-save-04-the-save-api-returns-a.json` |
| 5 | TC-3187-SAVE-05 | Negative | P1 | 1. The save API times out/returns 5xx. | The modal keeps the values, allows retry and does not apply a partial config. | `attachments/05-save-05-the-save-api-times-out.json` |
| 6 | TC-3187-SAVE-06 | Edge | P1 | 1. Double-tap Save or submit several times. | Only one valid update; the button shows loading/disabled, with no competing states. | `screenshots/06-save-06-double-tap-save-or-submit.png` |
| 7 | TC-3187-SAVE-07 | Happy | P0 | 1. U1 saves their config; open as U2/another user. | Settings are per user; U1's config does not change U2/U3. | `screenshots/07-save-07-u1-saves-their-config-open.png` |
| 8 | TC-3187-SAVE-08 | Edge | P2 | 1. Open the account on another device after saving. | Config syncs per user if multi-device is supported. | `screenshots/08-save-08-open-the-account-on-another.png` |
| 9 | TC-3187-SAVE-09 | Edge | P0 | 1. Turn global back on after a blocked period. | Old pushes are not sent in bulk afterwards, unless there is a digest/missed requirement. | `screenshots/09-save-09-turn-global-back-on-after.png` |
| 10 | TC-3187-SAVE-10 | Edge | P1 | 1. Events occur just before/after the save. | Only events after the successful save use the new config; earlier events use the old config. | `screenshots/10-save-10-events-occur-just-before-after.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3187-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3187-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3187-05/video/TT-3187-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3187-SAVE-01 | One submit saves the whole configuration together. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-SAVE-02 | Shows success, closes/keeps the modal per design, and applies the new config to later events. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-SAVE-03 | Shows the configuration just saved. | P1 – main flow / key acceptance criterion |
| 4 | TC-3187-SAVE-04 | An error is shown, no fake success, and the user's input is kept. | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-SAVE-05 | The modal keeps the values, allows retry and does not apply a partial config. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-SAVE-06 | Only one valid update; the button shows loading/disabled, with no competing states. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-SAVE-07 | Settings are per user; U1's config does not change U2/U3. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3187-SAVE-08 | Config syncs per user if multi-device is supported. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3187-SAVE-09 | Old pushes are not sent in bulk afterwards, unless there is a digest/missed requirement. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3187-SAVE-10 | Only events after the successful save use the new config; earlier events use the old config. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3187-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
