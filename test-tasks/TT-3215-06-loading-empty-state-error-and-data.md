# TT-3215-06 — #3215 §4.6 Loading, empty state, error and data freshness

| | |
|---|---|
| Ticket | #3215 – Home, farm list and farm detail |
| Section | §4.6 Loading, empty state, error and data freshness |
| Verifies | US-NFR-006, US-WM-001 · AC-03, AC-11 · FR-03-001, NFR-11 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 3 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 9 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3215-06/` |
| Status | pending |

## Goal

Prove that **loading, empty state, error and data freshness** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-COM-01 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-02 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-03 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-04 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-05 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-06 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-07 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-08 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-09 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |

Story and AC text:

- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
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

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-COM-01 | Happy | P2 | 1. Load Home, the farm list and the farm detail in turn. | Each screen shows a clear loading state before rendering data. | `screenshots/01-com-01-load-home-the-farm-list.png` |
| 2 | TC-3215-COM-02 | Happy | P2 | 1. No farm/pond assignment on Home and the farm list. | The module's own empty state is clear and not confused with a permission error. | `screenshots/02-com-02-no-farm-pond-assignment-on.png` |
| 3 | TC-3215-COM-03 | Happy | P2 | 1. A farm exists but has no pond in scope, on farm detail. | The empty state appears only in the pond list; farm info is shown if the user may still view the farm per policy. | `screenshots/03-com-03-a-farm-exists-but-has.png` |
| 4 | TC-3215-COM-04 | Negative | P1 | 1. Mock 401, 403, 404, timeout and 5xx for each API. | The app distinguishes session, permission, not-found and server errors per the error contract. | `attachments/04-com-04-mock-401-403-404-timeout.json` |
| 5 | TC-3215-COM-05 | Negative | P1 | 1. Mock a data-loading error, then tap Retry several times. | Retry works, with no duplicate appends, no fallback to other users' data, and continues once the network/API recovers. | `screenshots/05-com-05-mock-a-data-loading-error.png` |
| 6 | TC-3215-COM-06 | Edge | P1 | 1. The API returns data successfully but with a stale timestamp or stale flag. | The UI shows the stale state/timestamp or hides the metric per policy; it does not assume the data is current. | `attachments/06-com-06-the-api-returns-data-successfully.json` |
| 7 | TC-3215-COM-07 | Negative | P0 | 1. The API returns an out-of-scope object in a list, metric or cache. | The client does not render it, does not include it in counts/filters/navigation, and logs it if policy requires. | `attachments/07-com-07-the-api-returns-an-out.json` |
| 8 | TC-3215-COM-08 | Edge | P0 | 1. The assignment is revoked while a request is pending; the old response arrives after the scope changed. | The old response is not rendered if no longer valid for the scope/version. The app uses the latest scope. | `attachments/08-com-08-the-assignment-is-revoked-while.json` |
| 9 | TC-3215-COM-09 | Negative | P0 | 1. Try to navigate or request detail after the backend returned a permission failure. | The app stops the flow, does not retry endlessly and does not show the denied data. | `attachments/09-com-09-try-to-navigate-or-request.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3215-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3215-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3215-06/video/TT-3215-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3215-COM-01 | Each screen shows a clear loading state before rendering data. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3215-COM-02 | The module's own empty state is clear and not confused with a permission error. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3215-COM-03 | The empty state appears only in the pond list; farm info is shown if the user may still view the farm per policy. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3215-COM-04 | The app distinguishes session, permission, not-found and server errors per the error contract. | P1 – main flow / key acceptance criterion |
| 5 | TC-3215-COM-05 | Retry works, with no duplicate appends, no fallback to other users' data, and continues once the network/API recovers. | P1 – main flow / key acceptance criterion |
| 6 | TC-3215-COM-06 | The UI shows the stale state/timestamp or hides the metric per policy; it does not assume the data is current. | P1 – main flow / key acceptance criterion |
| 7 | TC-3215-COM-07 | The client does not render it, does not include it in counts/filters/navigation, and logs it if policy requires. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3215-COM-08 | The old response is not rendered if no longer valid for the scope/version. The app uses the latest scope. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3215-COM-09 | The app stops the flow, does not retry endlessly and does not show the denied data. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3215-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 9 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
