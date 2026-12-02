# TT-3187-06 — #3187 §4.6 Push delivery and recipient evaluation

| | |
|---|---|
| Ticket | #3187 – Notification settings, do-not-disturb, push |
| Section | §4.6 Push delivery and recipient evaluation |
| Verifies | US-NO-001, US-NO-002, US-NO-005 · AC-04, AC-11 · FR-12-002, FR-12-006, NFR-09 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 6 · P1 9 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 16 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3187-06/` |
| Status | pending |

## Goal

Prove that **push delivery and recipient evaluation** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-DELIVERY-01 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-02 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-03 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-04 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-05 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-06 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-07 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-08 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-09 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-10 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-11 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-12 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-13 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-14 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-15 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-16 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |

Story and AC text:

- **US-NO-001** — As a user, I want in-app notifications for alerts, tickets and important updates, so that I can follow operational events.
- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **US-NO-005** — As an operations owner, I want duplicate notification prevention, so that users are not spammed by the same event.
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery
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
- C2: defined by ticket #3187 test data (Test plan Q-19)
- E2: defined by ticket #3187 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-DELIVERY-01 | Happy | P0 | 1. Valid recipient, global on, category on, outside DND. | The notification is saved in-app and push is sent to the correct device/user. | `screenshots/01-delivery-01-valid-recipient-global-on-category.png` |
| 2 | TC-3187-DELIVERY-02 | Negative | P0 | 1. Invalid recipient, all toggles on. | No notification is created/sent for a user outside scope. | `screenshots/02-delivery-02-invalid-recipient-all-toggles-on.png` |
| 3 | TC-3187-DELIVERY-03 | Negative | P0 | 1. Global off, all categories on, outside DND. | No push; valid notifications are still saved in-app. | `screenshots/03-delivery-03-global-off-all-categories-on.png` |
| 4 | TC-3187-DELIVERY-04 | Negative | P0 | 1. Global on, the matching category off, outside DND. | No push for that category; still saved in-app. | `screenshots/04-delivery-04-global-on-the-matching-category.png` |
| 5 | TC-3187-DELIVERY-05 | Negative | P0 | 1. Global on, category on, inside DND. | No push; still saved in-app. | `screenshots/05-delivery-05-global-on-category-on-inside.png` |
| 6 | TC-3187-DELIVERY-06 | Happy | P1 | 1. Global on, C1 off, C2 on, outside DND. | C1 is blocked; C2 is evaluated and pushed if eligible. | `screenshots/06-delivery-06-global-on-c1-off-c2.png` |
| 7 | TC-3187-DELIVERY-07 | Edge | P1 | 1. A C1 event occurs exactly when a global/category toggle was just saved. | Delivery is based on a consistent config version/time; nothing is sent against policy. | `screenshots/07-delivery-07-a-c1-event-occurs-exactly.png` |
| 8 | TC-3187-DELIVERY-08 | Edge | P1 | 1. An event has several recipients with different settings. | Each recipient is evaluated by their own permission and settings. | `screenshots/08-delivery-08-an-event-has-several-recipients.png` |
| 9 | TC-3187-DELIVERY-09 | Negative | P1 | 1. The push token is invalid/no permission on the device. | The delivery error is handled separately; the in-app notification is not deleted and read status is unchanged. | `screenshots/09-delivery-09-the-push-token-is-invalid.png` |
| 10 | TC-3187-DELIVERY-10 | Happy | P1 | 1. A push is blocked; open the app afterwards. | The notification still appears in the list with the correct category/time/content. | `screenshots/10-delivery-10-a-push-is-blocked-open.png` |
| 11 | TC-3187-DELIVERY-11 | Edge | P1 | 1. An unmapped category event E2. | No push outside the fallback policy; clear log/error and no crash. | `screenshots/11-delivery-11-an-unmapped-category-event-e2.png` |
| 12 | TC-3187-DELIVERY-12 | Happy | P1 | 1. Alert/device/incident/feeding/report/AI events occur for each category. | Category mapping is correct and delivery evaluates the matching toggle. | `screenshots/12-delivery-12-alert-device-incident-feeding-report.png` |
| 13 | TC-3187-DELIVERY-13 | Edge | P2 | 1. The push service is temporarily unavailable. | The notification is still saved in-app; the delivery error does not lose the event. | `screenshots/13-delivery-13-the-push-service-is-temporarily.png` |
| 14 | TC-3187-DELIVERY-14 | Negative | P0 | 1. Try to edit userId/category/toggle in the request to push to another recipient. | The backend ignores/rejects it; nothing is sent to the wrong recipient. | `attachments/14-delivery-14-try-to-edit-userid-category.json` |
| 15 | TC-3187-DELIVERY-15 | Edge | P1 | 1. An overnight DND window with events on both days. | Delivery evaluates the timezone and overnight range correctly. | `screenshots/15-delivery-15-an-overnight-dnd-window-with.png` |
| 16 | TC-3187-DELIVERY-16 | Happy | P1 | 1. Category/global/DND config all correctly on, with a recipient. | Push is sent only when all conditions are valid. | `screenshots/16-delivery-16-category-global-dnd-config-all.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3187-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3187-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3187-06/video/TT-3187-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3187-DELIVERY-01 | The notification is saved in-app and push is sent to the correct device/user. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3187-DELIVERY-02 | No notification is created/sent for a user outside scope. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3187-DELIVERY-03 | No push; valid notifications are still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-DELIVERY-04 | No push for that category; still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3187-DELIVERY-05 | No push; still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3187-DELIVERY-06 | C1 is blocked; C2 is evaluated and pushed if eligible. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-DELIVERY-07 | Delivery is based on a consistent config version/time; nothing is sent against policy. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-DELIVERY-08 | Each recipient is evaluated by their own permission and settings. | P1 – main flow / key acceptance criterion |
| 9 | TC-3187-DELIVERY-09 | The delivery error is handled separately; the in-app notification is not deleted and read status is unchanged. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-DELIVERY-10 | The notification still appears in the list with the correct category/time/content. | P1 – main flow / key acceptance criterion |
| 11 | TC-3187-DELIVERY-11 | No push outside the fallback policy; clear log/error and no crash. | P1 – main flow / key acceptance criterion |
| 12 | TC-3187-DELIVERY-12 | Category mapping is correct and delivery evaluates the matching toggle. | P1 – main flow / key acceptance criterion |
| 13 | TC-3187-DELIVERY-13 | The notification is still saved in-app; the delivery error does not lose the event. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3187-DELIVERY-14 | The backend ignores/rejects it; nothing is sent to the wrong recipient. | P0 – blocks access or exposes out-of-scope data |
| 15 | TC-3187-DELIVERY-15 | Delivery evaluates the timezone and overnight range correctly. | P1 – main flow / key acceptance criterion |
| 16 | TC-3187-DELIVERY-16 | Push is sent only when all conditions are valid. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3187-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 16 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (16 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
