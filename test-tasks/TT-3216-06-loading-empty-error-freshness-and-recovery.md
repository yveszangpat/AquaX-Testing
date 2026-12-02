# TT-3216-06 — #3216 §4.6 Loading, empty, error, freshness and recovery

| | |
|---|---|
| Ticket | #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile |
| Section | §4.6 Loading, empty, error, freshness and recovery |
| Verifies | US-NFR-006 · AC-11 · NFR-11 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 4 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 9 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3216-06/` |
| Status | pending |

## Goal

Prove that **loading, empty, error, freshness and recovery** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-COM-01 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-02 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-03 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-04 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-05 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-06 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-07 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-08 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-09 | US-NFR-006 | AC-11 | NFR-11 | Partial |

Story and AC text:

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

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-COM-01 | Happy/UI | P2 | 1. Load the Alerts tab, Feeding, Feeding log, Incident list and detail in turn. | Each screen/API has a clear loading state. Submit/close are blocked until the required data is ready. | `screenshots/01-com-01-load-the-alerts-tab-feeding.png` |
| 2 | TC-3216-COM-02 | Happy/UI | P2 | 1. Use data with no alerts, feeding records or incidents. | Each module shows its own empty state. Empty states are not treated as permission or server errors. | `screenshots/02-com-02-use-data-with-no-alerts.png` |
| 3 | TC-3216-COM-03 | Negative/UI | P1 | 1. Mock 401/403, 404, timeout and 5xx for each module. | The app distinguishes session, permission, not-found and system errors per the error contract. Retry appears only for retryable errors. | `screenshots/03-com-03-mock-401-403-404-timeout.png` |
| 4 | TC-3216-COM-04 | Edge/UI | P1 | 1. The API returns data with an old timestamp or stale flag. | The UI shows the stale timestamp/state per policy. The page-load time does not replace the occurrence/action time. | `attachments/04-com-04-the-api-returns-data-with.json` |
| 5 | TC-3216-COM-05 | Edge/UI | P1 | 1. Start a create/close submit and watch the button while the request is pending. | The action shows loading/disabled to prevent repeat submits. When the response succeeds or fails, the button state is restored. | `attachments/05-com-05-start-a-create-close-submit.json` |
| 6 | TC-3216-COM-06 | Edge/E2E | P1 | 1. Disconnect the network after tapping submit and before the response; reconnect and retry. | The app shows a suitable error. Retry creates no duplicate if the backend already processed the earlier request. | `screenshots/06-com-06-disconnect-the-network-after-tapping.png` |
| 7 | TC-3216-COM-07 | Negative/UI | P0 | 1. Mock a successful response containing out-of-scope objects in the list and detail. | The client removes out-of-scope objects before rendering. Nothing leaks through counts, search, filters, cache or detail navigation. | `screenshots/07-com-07-mock-a-successful-response-containing.png` |
| 8 | TC-3216-COM-08 | Edge/UI | P2 | 1. Go back/forward, switch tabs rapidly or reopen the screen while an old request is still pending. | Old responses are not rendered into the new pond. Data and loading state are tied to the current request/context. | `attachments/08-com-08-go-back-forward-switch-tabs.json` |
| 9 | TC-3216-COM-09 | Negative/E2E | P0 | 1. After the assignment is revoked or the account deactivated, use cache/offline data and try a mutation. | Cache may be shown per policy but cannot be used for mutations. The next action is blocked and no new data is created. | `screenshots/09-com-09-after-the-assignment-is-revoked.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3216-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3216-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3216-06/video/TT-3216-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3216-COM-01 | Each screen/API has a clear loading state. Submit/close are blocked until the required data is ready. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3216-COM-02 | Each module shows its own empty state. Empty states are not treated as permission or server errors. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3216-COM-03 | The app distinguishes session, permission, not-found and system errors per the error contract. Retry appears only for retryable errors. | P1 – main flow / key acceptance criterion |
| 4 | TC-3216-COM-04 | The UI shows the stale timestamp/state per policy. The page-load time does not replace the occurrence/action time. | P1 – main flow / key acceptance criterion |
| 5 | TC-3216-COM-05 | The action shows loading/disabled to prevent repeat submits. When the response succeeds or fails, the button state is restored. | P1 – main flow / key acceptance criterion |
| 6 | TC-3216-COM-06 | The app shows a suitable error. Retry creates no duplicate if the backend already processed the earlier request. | P1 – main flow / key acceptance criterion |
| 7 | TC-3216-COM-07 | The client removes out-of-scope objects before rendering. Nothing leaks through counts, search, filters, cache or detail navigation. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3216-COM-08 | Old responses are not rendered into the new pond. Data and loading state are tied to the current request/context. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3216-COM-09 | Cache may be shown per policy but cannot be used for mutations. The next action is blocked and no new data is created. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3216-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 9 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3216-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
