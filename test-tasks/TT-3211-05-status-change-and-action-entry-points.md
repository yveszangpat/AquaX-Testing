# TT-3211-05 — #3211 §4.5 Status change and action entry points

| | |
|---|---|
| Ticket | #3211 – Pond assistant & technician list |
| Section | §4.5 Status change and action entry points |
| Verifies | US-AU-004, US-AU-005 · AC-02 · FR-01-004, FR-01-006 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 8 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3211-05/` |
| Status | pending |

## Goal

Prove that **status change and action entry points** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-ACTION-01 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-02 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-03 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-04 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-05 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-06 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-07 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-08 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-09 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-10 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-005** — As an admin, I want to disable users instead of deleting history, so that operational traceability is preserved.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- A1: defined by ticket #3211 test data (Test plan Q-19)
- T1: defined by ticket #3211 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-ACTION-01 | Happy | P1 | 1. Tap "Thêm mới" on the "Hỗ trợ viên" tab. | Opens the add-assistant flow for the role/tab, or the role choice in a modal, per design. | `screenshots/01-action-01-tap-them-moi-on-the.png` |
| 2 | TC-3211-ACTION-02 | Happy | P1 | 1. Tap "Thêm mới" on the "Kỹ thuật viên" tab. | Opens the add-technician flow for the role/tab or modal per design. | `screenshots/02-action-02-tap-them-moi-on-the.png` |
| 3 | TC-3211-ACTION-03 | Edge | P1 | 1. "Thêm mới" opens a role selector modal if the product requires it. | The default/selected role matches the current tab; no wrong role is created. | `screenshots/03-action-03-them-moi-opens-a-role.png` |
| 4 | TC-3211-ACTION-04 | Happy | P1 | 1. Tap "Gán hồ" on card A1/T1. | Opens the assign-pond flow for the correct member, keeping the role/member context. | `screenshots/04-action-04-tap-gan-ho-on-card.png` |
| 5 | TC-3211-ACTION-05 | Happy | P1 | 1. Tap "Sửa" on card A1/T1. | Opens the edit flow of the correct member, without preloading another member. | `screenshots/05-action-05-tap-sua-on-card-a1.png` |
| 6 | TC-3211-ACTION-06 | Happy | P1 | 1. Tap a member's status switch according to permission. | Opens the corresponding enable/disable flow; the visual state does not change before the backend confirms unless the design allows optimistic updates. | `screenshots/06-action-06-tap-a-member-s-status.png` |
| 7 | TC-3211-ACTION-07 | Happy | P1 | 1. Tap "Xóa" on an eligible member. | Opens the delete-member flow for the correct member. | `screenshots/07-action-07-tap-xoa-on-an-eligible.png` |
| 8 | TC-3211-ACTION-08 | Negative | P0 | 1. Trigger a card action as a user without permission. | The action is hidden/disabled and the backend rejects direct requests. | `screenshots/08-action-08-trigger-a-card-action-as.png` |
| 9 | TC-3211-ACTION-09 | Edge | P1 | 1. A member is deleted/has permission revoked while the card is shown, then an action is tapped. | The backend rejects it and the app asks to refresh; stale data is not opened/edited/deleted as if successful. | `screenshots/09-action-09-a-member-is-deleted-has.png` |
| 10 | TC-3211-ACTION-10 | Edge | P2 | 1. Double-tap an action or act while the previous request is pending. | The button shows loading/disabled; no duplicate flow/request is created. | `attachments/10-action-10-double-tap-an-action-or.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3211-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3211-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3211-05/video/TT-3211-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3211-ACTION-01 | Opens the add-assistant flow for the role/tab, or the role choice in a modal, per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-ACTION-02 | Opens the add-technician flow for the role/tab or modal per design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-ACTION-03 | The default/selected role matches the current tab; no wrong role is created. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-ACTION-04 | Opens the assign-pond flow for the correct member, keeping the role/member context. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-ACTION-05 | Opens the edit flow of the correct member, without preloading another member. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-ACTION-06 | Opens the corresponding enable/disable flow; the visual state does not change before the backend confirms unless the design allows optimistic updates. | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-ACTION-07 | Opens the delete-member flow for the correct member. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-ACTION-08 | The action is hidden/disabled and the backend rejects direct requests. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3211-ACTION-09 | The backend rejects it and the app asks to refresh; stale data is not opened/edited/deleted as if successful. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-ACTION-10 | The button shows loading/disabled; no duplicate flow/request is created. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3211-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
