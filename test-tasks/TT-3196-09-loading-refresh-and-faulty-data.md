# TT-3196-09 — #3196 §4.9 Loading, refresh and faulty data

| | |
|---|---|
| Ticket | #3196 – Pond detail for on-site technicians, data scope |
| Section | §4.9 Loading, refresh and faulty data |
| Verifies | US-NFR-006, US-WM-005 · AC-03, AC-11 · FR-03-005, NFR-11 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 5 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3196-09/` |
| Status | pending |

## Goal

Prove that **loading, refresh and faulty data** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-COMMON-01 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-02 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-03 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-04 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-05 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-06 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-07 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-08 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-09 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |
| TC-3196-COMMON-10 | US-WM-005, US-NFR-006 | AC-03, AC-11 | FR-03-005, NFR-11 | Partial |

Story and AC text:

- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **US-WM-005** — As a on-site technician, I want sensor status to show online/offline/error, so that I know whether readings are reliable.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-COMMON-01 | Happy | P2 | 1. Open P1's detail while APIs are pending. | Shows a loading state; undetermined data is not rendered as current values. | `screenshots/01-common-01-open-p1-s-detail-while.png` |
| 2 | TC-3196-COMMON-02 | Happy | P2 | 1. One group of APIs succeeds before the others. | Loaded groups display independently; the screen does not go fully blank. | `screenshots/02-common-02-one-group-of-apis-succeeds.png` |
| 3 | TC-3196-COMMON-03 | Negative | P0 | 1. All detail APIs fail. | Shows an overall error state with Retry; no fallback to mock data/another pond. | `screenshots/03-common-03-all-detail-apis-fail.png` |
| 4 | TC-3196-COMMON-04 | Edge | P1 | 1. The water API fails but crop/device/alert/incident succeed. | Only the water section reports an error; other sections remain usable. | `attachments/04-common-04-the-water-api-fails-but.json` |
| 5 | TC-3196-COMMON-05 | Edge | P1 | 1. Refresh the detail when data has different timestamps. | Shows each group's timestamp or the matching backend timestamp, not merged incorrectly. | `screenshots/05-common-05-refresh-the-detail-when-data.png` |
| 6 | TC-3196-COMMON-06 | Edge | P0 | 1. The app resumes after an assignment/session change. | Permission/scope are rechecked and data no longer permitted is removed. | `screenshots/06-common-06-the-app-resumes-after-an.png` |
| 7 | TC-3196-COMMON-07 | Negative | P1 | 1. Retry several times after API errors. | No duplicate requests/results outside policy; on success the data is in the correct scope. | `attachments/07-common-07-retry-several-times-after-api.json` |
| 8 | TC-3196-COMMON-08 | Edge | P2 | 1. Scroll for a long time, go back, then reopen the same P1. | No section is lost, no card/item is duplicated and no other pond's response is rendered. | `screenshots/08-common-08-scroll-for-a-long-time.png` |
| 9 | TC-3196-COMMON-09 | Edge | P1 | 1. New sensor/device/alert/incident data arrives out of order. | The UI uses the latest response/version; new data is not overwritten by an old response. | `screenshots/09-common-09-new-sensor-device-alert-incident.png` |
| 10 | TC-3196-COMMON-10 | Negative | P1 | 1. Navigation to a section detail fails or the backend returns not found. | The current screen stays, a local error shows, and retry/back is allowed. | `screenshots/10-common-10-navigation-to-a-section-detail.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3196-09/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3196-09.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3196-09/video/TT-3196-09.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3196-COMMON-01 | Shows a loading state; undetermined data is not rendered as current values. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3196-COMMON-02 | Loaded groups display independently; the screen does not go fully blank. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3196-COMMON-03 | Shows an overall error state with Retry; no fallback to mock data/another pond. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3196-COMMON-04 | Only the water section reports an error; other sections remain usable. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-COMMON-05 | Shows each group's timestamp or the matching backend timestamp, not merged incorrectly. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-COMMON-06 | Permission/scope are rechecked and data no longer permitted is removed. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3196-COMMON-07 | No duplicate requests/results outside policy; on success the data is in the correct scope. | P1 – main flow / key acceptance criterion |
| 8 | TC-3196-COMMON-08 | No section is lost, no card/item is duplicated and no other pond's response is rendered. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3196-COMMON-09 | The UI uses the latest response/version; new data is not overwritten by an old response. | P1 – main flow / key acceptance criterion |
| 10 | TC-3196-COMMON-10 | The current screen stays, a local error shows, and retry/back is allowed. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3196-09/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3196-09.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-09/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
