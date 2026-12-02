# TT-3198-05 — #3198 §4.5 Attached photos

| | |
|---|---|
| Ticket | #3198 – Fault report from a device, photo attachments |
| Section | §4.5 Attached photos |
| Verifies | US-TK-002 · AC-08 · FR-09-002 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 8 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3198-05/` |
| Status | pending |

## Goal

Prove that **attached photos** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-ATTACH-01 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-02 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-03 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-04 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-05 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-06 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-07 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-08 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-09 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-10 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-11 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-12 | US-TK-002 | AC-08 | FR-09-002 | Direct |

Story and AC text:

- **US-TK-002** — As a user, I want to attach images or videos to tickets, so that on-site technician have evidence.
- **AC-08** — Ticket creation with attachments and configured email delivery

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- A1: defined by ticket #3198 test data (Test plan Q-19)
- A2: defined by ticket #3198 test data (Test plan Q-19)
- A3: defined by ticket #3198 test data (Test plan Q-19)
- A4: defined by ticket #3198 test data (Test plan Q-19)
- A5: defined by ticket #3198 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-ATTACH-01 | Happy | P1 | 1. Tap "Thêm ảnh" (add photo) and choose a valid photo from the library. | The photo is added, its thumbnail shows and it has its own delete button. | `screenshots/01-attach-01-tap-them-anh-add-photo.png` |
| 2 | TC-3198-ATTACH-02 | Happy | P2 | 1. Tap "Thêm ảnh" and take a photo with the camera when permission is granted. | The photo is added with the correct thumbnail and linked to the current form. | `screenshots/02-attach-02-tap-them-anh-and-take.png` |
| 3 | TC-3198-ATTACH-03 | Negative | P2 | 1. Deny camera/library permission. | The app does not crash, shows suitable guidance, and still allows a ticket without photos if the field is optional. | `screenshots/03-attach-03-deny-camera-library-permission.png` |
| 4 | TC-3198-ATTACH-04 | Happy | P1 | 1. Add A1, A2, A3, A4 in turn. | Up to 4 photos are added; each shows a thumbnail and delete button. | `screenshots/04-attach-04-add-a1-a2-a3-a4.png` |
| 5 | TC-3198-ATTACH-05 | Negative | P1 | 1. Try to add A5 when there are already 4 photos. | The fifth photo is not added; a message says the limit is reached. | `screenshots/05-attach-05-try-to-add-a5-when.png` |
| 6 | TC-3198-ATTACH-06 | Happy | P1 | 1. Delete the second of 4 photos. | Exactly the second photo is deleted; the others are not changed; the add-photo slot works again. | `screenshots/06-attach-06-delete-the-second-of-4.png` |
| 7 | TC-3198-ATTACH-07 | Negative | P1 | 1. Choose a photo in the wrong format or over the configured size. | Upload/validation fails clearly; the photo is not treated as a valid attachment. | `screenshots/07-attach-07-choose-a-photo-in-the.png` |
| 8 | TC-3198-ATTACH-08 | Edge | P1 | 1. One photo upload fails while the others succeed. | The UI identifies the failed photo and allows retry/delete; it does not silently drop it or create a ticket with a failed attachment. | `screenshots/08-attach-08-one-photo-upload-fails-while.png` |
| 9 | TC-3198-ATTACH-09 | Happy | P1 | 1. Retry the failed photo upload, then submit. | Once uploaded, the attachment is linked to the correct ticket/device/pond. | `screenshots/09-attach-09-retry-the-failed-photo-upload.png` |
| 10 | TC-3198-ATTACH-10 | Edge | P2 | 1. Delete or add a photo while an upload is pending. | Upload state is handled safely; no duplicate attachments or links to the wrong ticket. | `screenshots/10-attach-10-delete-or-add-a-photo.png` |
| 11 | TC-3198-ATTACH-11 | Negative | P0 | 1. Use a URL/file reference of a photo belonging to another ticket/device in the request. | The backend rejects attachments not belonging to the current session/form. | `attachments/11-attach-11-use-a-url-file-reference.json` |
| 12 | TC-3198-ATTACH-12 | Negative | P1 | 1. Close/cancel the modal while an upload is in progress. | The upload is cancelled/marked discarded per policy; no ticket is created and no orphan attachments are left outside policy. | `screenshots/12-attach-12-close-cancel-the-modal-while.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3198-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3198-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3198-05/video/TT-3198-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3198-ATTACH-01 | The photo is added, its thumbnail shows and it has its own delete button. | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-ATTACH-02 | The photo is added with the correct thumbnail and linked to the current form. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3198-ATTACH-03 | The app does not crash, shows suitable guidance, and still allows a ticket without photos if the field is optional. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3198-ATTACH-04 | Up to 4 photos are added; each shows a thumbnail and delete button. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-ATTACH-05 | The fifth photo is not added; a message says the limit is reached. | P1 – main flow / key acceptance criterion |
| 6 | TC-3198-ATTACH-06 | Exactly the second photo is deleted; the others are not changed; the add-photo slot works again. | P1 – main flow / key acceptance criterion |
| 7 | TC-3198-ATTACH-07 | Upload/validation fails clearly; the photo is not treated as a valid attachment. | P1 – main flow / key acceptance criterion |
| 8 | TC-3198-ATTACH-08 | The UI identifies the failed photo and allows retry/delete; it does not silently drop it or create a ticket with a failed attachment. | P1 – main flow / key acceptance criterion |
| 9 | TC-3198-ATTACH-09 | Once uploaded, the attachment is linked to the correct ticket/device/pond. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-ATTACH-10 | Upload state is handled safely; no duplicate attachments or links to the wrong ticket. | P2 – UI, recovery or minor behaviour |
| 11 | TC-3198-ATTACH-11 | The backend rejects attachments not belonging to the current session/form. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3198-ATTACH-12 | The upload is cancelled/marked discarded per policy; no ticket is created and no orphan attachments are left outside policy. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3198-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
