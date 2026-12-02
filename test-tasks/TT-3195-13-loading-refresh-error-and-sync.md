# TT-3195-13 — #3195 §4.13 Loading, refresh, error and sync

| | |
|---|---|
| Ticket | #3195 – Pond detail: info, crop, water quality, devices |
| Section | §4.13 Loading, refresh, error and sync |
| Verifies | US-FP-007, US-NFR-006 · AC-11 · FR-02-006, NFR-11 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 3 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3195-13/` |
| Status | pending |

## Goal

Prove that **loading, refresh, error and sync** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-COMMON-01 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-02 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-03 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-04 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-05 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-06 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-07 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-08 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |

Story and AC text:

- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3195 test data (Test plan Q-19)
- P2: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-COMMON-01 | Happy | P2 | 1. Open the detail while APIs are pending. | A loading state shows; undetermined data is not rendered. | `screenshots/01-common-01-open-the-detail-while-apis.png` |
| 2 | TC-3195-COMMON-02 | Happy | P2 | 1. One section finishes loading before others. | Successful sections display independently; the screen does not go fully blank. | `screenshots/02-common-02-one-section-finishes-loading-before.png` |
| 3 | TC-3195-COMMON-03 | Negative | P0 | 1. All APIs fail. | An overall error state with Retry; no fallback to mock/another pond. | `screenshots/03-common-03-all-apis-fail.png` |
| 4 | TC-3195-COMMON-04 | Edge | P1 | 1. The water API fails but device/alert/crop succeed. | Only water fails; other sections remain usable. | `attachments/04-common-04-the-water-api-fails-but.json` |
| 5 | TC-3195-COMMON-05 | Edge | P0 | 1. Device add/rename/delete succeeds, then refresh. | List, count, name and mapping match the latest backend. | `screenshots/05-common-05-device-add-rename-delete-succeeds.png` |
| 6 | TC-3195-COMMON-06 | Edge | P1 | 1. The app resumes after an assignment/session change. | Scope/permission are rechecked; data no longer permitted is removed. | `screenshots/06-common-06-the-app-resumes-after-an.png` |
| 7 | TC-3195-COMMON-07 | Negative | P1 | 1. Retry several times after API errors. | No duplicate requests/results outside policy; the final data is in the correct context. | `attachments/07-common-07-retry-several-times-after-api.json` |
| 8 | TC-3195-COMMON-08 | Edge | P2 | 1. Section responses arrive out of order. | The latest response is not overwritten by an old one; P1/P2 are not mixed. | `screenshots/08-common-08-section-responses-arrive-out-of.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3195-13/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3195-13.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3195-13/video/TT-3195-13.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3195-COMMON-01 | A loading state shows; undetermined data is not rendered. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3195-COMMON-02 | Successful sections display independently; the screen does not go fully blank. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3195-COMMON-03 | An overall error state with Retry; no fallback to mock/another pond. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3195-COMMON-04 | Only water fails; other sections remain usable. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-COMMON-05 | List, count, name and mapping match the latest backend. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3195-COMMON-06 | Scope/permission are rechecked; data no longer permitted is removed. | P1 – main flow / key acceptance criterion |
| 7 | TC-3195-COMMON-07 | No duplicate requests/results outside policy; the final data is in the correct context. | P1 – main flow / key acceptance criterion |
| 8 | TC-3195-COMMON-08 | The latest response is not overwritten by an old one; P1/P2 are not mixed. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3195-13/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-13.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-13/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
