# TT-3187-03 — #3187 §4.3 Settings per notification category

| | |
|---|---|
| Ticket | #3187 – Notification settings, do-not-disturb, push |
| Section | §4.3 Settings per notification category |
| Verifies | US-NO-002 · AC-11 · FR-12-005 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 8 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3187-03/` |
| Status | pending |

## Goal

Prove that **settings per notification category** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-CATEGORY-01 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-02 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-03 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-04 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-05 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-06 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-07 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-08 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-09 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-10 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-11 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-12 | US-NO-002 | AC-11 | FR-12-005 | Partial |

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
- C6: defined by ticket #3187 test data (Test plan Q-19)
- C2: defined by ticket #3187 test data (Test plan Q-19)
- U4: defined by ticket #3187 test data (Test plan Q-19)
- E2: defined by ticket #3187 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-CATEGORY-01 | Happy | P1 | 1. Open the categories section. | Shows all of C1–C6 per the design/data contract. | `screenshots/01-category-01-open-the-categories-section.png` |
| 2 | TC-3187-CATEGORY-02 | Happy | P1 | 1. Turn off the "Cảnh báo môi trường" (environment alerts) category. | Only C1's toggle turns off; other categories keep their states. | `screenshots/02-category-02-turn-off-the-canh-bao.png` |
| 3 | TC-3187-CATEGORY-03 | Happy | P0 | 1. C1 off, global on, DND off; a C1 event occurs. | No push; the C1 notification is still saved and shown in-app. | `screenshots/03-category-03-c1-off-global-on-dnd.png` |
| 4 | TC-3187-CATEGORY-04 | Happy | P0 | 1. C1 off; a C2 event occurs with global on, outside DND. | C2 may still send push; C1 does not affect other categories. | `screenshots/04-category-04-c1-off-a-c2-event.png` |
| 5 | TC-3187-CATEGORY-05 | Happy | P1 | 1. Turn C1 back on and save. | A new C1 event outside DND may send push if the recipient is valid. | `screenshots/05-category-05-turn-c1-back-on-and.png` |
| 6 | TC-3187-CATEGORY-06 | Edge | P1 | 1. Turn off C1–C6 in turn. | Each toggle works independently and does not reset other categories. | `screenshots/06-category-06-turn-off-c1c6-in-turn.png` |
| 7 | TC-3187-CATEGORY-07 | Happy | P1 | 1. Toggle "Cho ăn" (feeding), "Báo cáo" (reports), "Trợ lý AI" (AI assistant). | Each category has the right key and label and its state is saved separately. | `screenshots/07-category-07-toggle-cho-an-feeding-bao.png` |
| 8 | TC-3187-CATEGORY-08 | Negative | P0 | 1. A C1 event for a user without recipient permission. | No notification is created/sent to U4, even though C1 and global are on. | `screenshots/08-category-08-a-c1-event-for-a.png` |
| 9 | TC-3187-CATEGORY-09 | Negative | P1 | 1. Event E2 has no category mapping. | No push is sent automatically; fallback/log per the backend rule, and the notification list does not crash. | `screenshots/09-category-09-event-e2-has-no-category.png` |
| 10 | TC-3187-CATEGORY-10 | Edge | P1 | 1. The backend category code differs from the localised label. | Mapping uses a stable category code; label translation does not break the toggle. | `screenshots/10-category-10-the-backend-category-code-differs.png` |
| 11 | TC-3187-CATEGORY-11 | Happy | P1 | 1. Turn a category off, then reopen the modal. | The saved category state is shown correctly. | `screenshots/11-category-11-turn-a-category-off-then.png` |
| 12 | TC-3187-CATEGORY-12 | Edge | P2 | 1. A category toggle is changed at the same time on two devices. | Conflict/sync is handled per policy; no silent overwrite outside the confirmed mechanism. | `screenshots/12-category-12-a-category-toggle-is-changed.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3187-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3187-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3187-03/video/TT-3187-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3187-CATEGORY-01 | Shows all of C1–C6 per the design/data contract. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-CATEGORY-02 | Only C1's toggle turns off; other categories keep their states. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-CATEGORY-03 | No push; the C1 notification is still saved and shown in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-CATEGORY-04 | C2 may still send push; C1 does not affect other categories. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3187-CATEGORY-05 | A new C1 event outside DND may send push if the recipient is valid. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-CATEGORY-06 | Each toggle works independently and does not reset other categories. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-CATEGORY-07 | Each category has the right key and label and its state is saved separately. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-CATEGORY-08 | No notification is created/sent to U4, even though C1 and global are on. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3187-CATEGORY-09 | No push is sent automatically; fallback/log per the backend rule, and the notification list does not crash. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-CATEGORY-10 | Mapping uses a stable category code; label translation does not break the toggle. | P1 – main flow / key acceptance criterion |
| 11 | TC-3187-CATEGORY-11 | The saved category state is shown correctly. | P1 – main flow / key acceptance criterion |
| 12 | TC-3187-CATEGORY-12 | Conflict/sync is handled per policy; no silent overwrite outside the confirmed mechanism. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3187-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `video/TT-3187-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
