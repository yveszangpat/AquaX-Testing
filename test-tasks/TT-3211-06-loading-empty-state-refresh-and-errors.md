# TT-3211-06 — #3211 §4.6 Loading, empty state, refresh and errors

| | |
|---|---|
| Ticket | #3211 – Pond assistant & technician list |
| Section | §4.6 Loading, empty state, refresh and errors |
| Verifies | US-AU-004, US-NFR-006 · AC-02, AC-11 · FR-01-006, NFR-11 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 4 · P2 5) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3211-06/` |
| Status | pending |

## Goal

Prove that **loading, empty state, refresh and errors** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-COMMON-01 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-02 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-03 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-04 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-05 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-06 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-07 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-08 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-09 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-10 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |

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

- O1: defined by ticket #3211 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-COMMON-01 | Happy | P2 | 1. Open the screen for the first time while the list API is pending. | Shows a clear loading state; incomplete cards are not rendered. | `attachments/01-common-01-open-the-screen-for-the.json` |
| 2 | TC-3211-COMMON-02 | Happy | P2 | 1. O1 has no members on the "Hỗ trợ viên" tab. | The tab shows its own empty state and keeps "Thêm mới" if O1 has permission. | `screenshots/02-common-02-o1-has-no-members-on.png` |
| 3 | TC-3211-COMMON-03 | Happy | P2 | 1. O1 has no members on the "Kỹ thuật viên" tab. | The tab shows its own empty state; assistant cards are not shown to fill it. | `screenshots/03-common-03-o1-has-no-members-on.png` |
| 4 | TC-3211-COMMON-04 | Happy | P2 | 1. O1 has no members on either tab. | The screen shows a suitable empty state; counts are 0; "Thêm mới" follows permission. | `screenshots/04-common-04-o1-has-no-members-on.png` |
| 5 | TC-3211-COMMON-05 | Negative | P1 | 1. The list API returns timeout/4xx/5xx. | Shows an error state in the right area and allows Retry. | `attachments/05-common-05-the-list-api-returns-timeout.json` |
| 6 | TC-3211-COMMON-06 | Happy | P1 | 1. The API fails, then Retry succeeds. | The list loads in the correct scope, without duplicates or stale data of unknown origin. | `attachments/06-common-06-the-api-fails-then-retry.json` |
| 7 | TC-3211-COMMON-07 | Edge | P1 | 1. Pull to refresh after a successful add/assign/edit/delete. | List, counts, cards, assignments and statuses reload correctly from the backend. | `screenshots/07-common-07-pull-to-refresh-after-a.png` |
| 8 | TC-3211-COMMON-08 | Negative | P0 | 1. A create/update/delete has not succeeded but the user returns to the list. | The app does not show fake new data; it keeps the backend state and shows error/retry when needed. | `screenshots/08-common-08-a-create-update-delete-has.png` |
| 9 | TC-3211-COMMON-09 | Edge | P1 | 1. Two devices change members/the list while O1 is viewing. | The app handles stale data/conflicts by refreshing; no blind overwrite or long-lasting wrong count. | `screenshots/09-common-09-two-devices-change-members-the.png` |
| 10 | TC-3211-COMMON-10 | Edge | P2 | 1. The app resumes from background after scope/permission changed. | Session and data scope are rechecked; data no longer permitted is removed from the UI. | `screenshots/10-common-10-the-app-resumes-from-background.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3211-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3211-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3211-06/video/TT-3211-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3211-COMMON-01 | Shows a clear loading state; incomplete cards are not rendered. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3211-COMMON-02 | The tab shows its own empty state and keeps "Thêm mới" if O1 has permission. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3211-COMMON-03 | The tab shows its own empty state; assistant cards are not shown to fill it. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3211-COMMON-04 | The screen shows a suitable empty state; counts are 0; "Thêm mới" follows permission. | P2 – UI, recovery or minor behaviour |
| 5 | TC-3211-COMMON-05 | Shows an error state in the right area and allows Retry. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-COMMON-06 | The list loads in the correct scope, without duplicates or stale data of unknown origin. | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-COMMON-07 | List, counts, cards, assignments and statuses reload correctly from the backend. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-COMMON-08 | The app does not show fake new data; it keeps the backend state and shows error/retry when needed. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3211-COMMON-09 | The app handles stale data/conflicts by refreshing; no blind overwrite or long-lasting wrong count. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-COMMON-10 | Session and data scope are rechecked; data no longer permitted is removed from the UI. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3211-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
