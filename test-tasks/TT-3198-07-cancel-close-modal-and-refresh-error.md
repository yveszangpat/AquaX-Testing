# TT-3198-07 — #3198 §4.7 Cancel, close modal and refresh / error

| | |
|---|---|
| Ticket | #3198 – Fault report from a device, photo attachments |
| Section | §4.7 Cancel, close modal and refresh / error |
| Verifies | US-TK-001 · AC-08 · FR-09-001 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3198-07/` |
| Status | pending |

## Goal

Prove that **cancel, close modal and refresh / error** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-CLOSE-01 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-02 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-03 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-04 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-05 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-06 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-07 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-08 | US-TK-001 | AC-08 | FR-09-001 | Direct |

Story and AC text:

- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **AC-08** — Ticket creation with attachments and configured email delivery

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-CLOSE-01 | Happy | P1 | 1. Open the modal without entering data and tap "Hủy". | The modal closes immediately; no ticket or upload is created. | `screenshots/01-close-01-open-the-modal-without-entering.png` |
| 2 | TC-3198-CLOSE-02 | Happy | P1 | 1. Open the modal without entering data and tap the close icon. | The modal closes immediately; the device section is unchanged. | `screenshots/02-close-02-open-the-modal-without-entering.png` |
| 3 | TC-3198-CLOSE-03 | Edge | P1 | 1. Enter a title/description, then tap "Hủy" or close. | A discard confirmation shows per the agreed behaviour. | `screenshots/03-close-03-enter-a-title-description-then.png` |
| 4 | TC-3198-CLOSE-04 | Happy | P1 | 1. Choose "Hủy" in the discard confirmation. | The modal stays open, the user's data is kept and no ticket is created. | `screenshots/04-close-04-choose-huy-in-the-discard.png` |
| 5 | TC-3198-CLOSE-05 | Happy | P1 | 1. Choose "Bỏ"/"Thoát" (discard/exit) in the discard confirmation. | The modal closes, unsent data is discarded, no ticket is created and the device is unchanged. | `screenshots/05-close-05-choose-bo-thoat-discard-exit.png` |
| 6 | TC-3198-CLOSE-06 | Negative | P0 | 1. Cancel the modal after the create request succeeded but before the response arrived. | The app handles it by request status/idempotency; the created ticket is not lost and no duplicate is created. | `attachments/06-close-06-cancel-the-modal-after-the.json` |
| 7 | TC-3198-CLOSE-07 | Edge | P2 | 1. Refresh/reopen the pond detail after a successful create. | The device section/list is still correct; the new ticket refreshes if the screen supports it; device status is not changed outside the backend. | `screenshots/07-close-07-refresh-reopen-the-pond-detail.png` |
| 8 | TC-3198-CLOSE-08 | Negative | P1 | 1. The network drops on submit; retry after the network recovers. | Form data is kept, an error is shown and retry is safe; no duplicate is sent. | `screenshots/08-close-08-the-network-drops-on-submit.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3198-07/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3198-07.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3198-07/video/TT-3198-07.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3198-CLOSE-01 | The modal closes immediately; no ticket or upload is created. | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-CLOSE-02 | The modal closes immediately; the device section is unchanged. | P1 – main flow / key acceptance criterion |
| 3 | TC-3198-CLOSE-03 | A discard confirmation shows per the agreed behaviour. | P1 – main flow / key acceptance criterion |
| 4 | TC-3198-CLOSE-04 | The modal stays open, the user's data is kept and no ticket is created. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-CLOSE-05 | The modal closes, unsent data is discarded, no ticket is created and the device is unchanged. | P1 – main flow / key acceptance criterion |
| 6 | TC-3198-CLOSE-06 | The app handles it by request status/idempotency; the created ticket is not lost and no duplicate is created. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3198-CLOSE-07 | The device section/list is still correct; the new ticket refreshes if the screen supports it; device status is not changed outside the backend. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3198-CLOSE-08 | Form data is kept, an error is shown and retry is safe; no duplicate is sent. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3198-07/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-07.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
