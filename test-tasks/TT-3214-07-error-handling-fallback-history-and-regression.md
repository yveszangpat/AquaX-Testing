# TT-3214-07 — #3214 §4.7 Error handling, fallback, history and regression output

| | |
|---|---|
| Ticket | #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) |
| Section | §4.7 Error handling, fallback, history and regression output |
| Verifies | US-AU-008 · AC-12 · FR-01-008, NFR-13 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 6 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3214-07/` |
| Status | pending |

## Goal

Prove that **error handling, fallback, history and regression output** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-ERR-01 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-02 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-03 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-04 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-05 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-06 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-07 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-08 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-09 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-10 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |

Story and AC text:

- **US-AU-008** — As a security owner, I want user and permission changes audited, so that sensitive access changes are traceable.
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo` |

## Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-ERR-01 | Edge | P0 | 1. The API returns the unknown role value `Supervisor`. | The UI uses the defined fallback label and logs/monitors it; it does not show raw technical values unless the product allows it. | `attachments/01-err-01-the-api-returns-the-unknown.json` |
| 2 | TC-3214-ERR-02 | Edge | P0 | 1. The API returns a null or empty role, or the role field is missing. | The UI uses the fallback/empty state per policy, does not crash and does not take another row's label. | `attachments/02-err-02-the-api-returns-a-null.json` |
| 3 | TC-3214-ERR-03 | Edge | P1 | 1. The API returns legacy `Manager`/`Technician` with the old display label. | The UI maps by internal key first and shows the new label. | `attachments/03-err-03-the-api-returns-legacy-manager.json` |
| 4 | TC-3214-ERR-04 | Negative | P0 | 1. Mock a runtime mapping config with one role missing. | There is clear detection/logging; the UI does not silently show "Quản lý"/"KTV"/"Kỹ thuật viên" where in scope. | `screenshots/04-err-04-mock-a-runtime-mapping-config.png` |
| 5 | TC-3214-ERR-05 | Edge | P1 | 1. The new label is longer than the component limit in a table/badge/button. | The component wraps/ellipsises per design; actions stay visible and usable. | `screenshots/05-err-05-the-new-label-is-longer.png` |
| 6 | TC-3214-ERR-06 | Happy | P1 | 1. The export/report uses its own template instead of a UI component. | The template has the new labels, correct Vietnamese encoding, and the file opens. | `screenshots/06-err-06-the-export-report-uses-its.png` |
| 7 | TC-3214-ERR-07 | Happy | P1 | 1. Open a historical audit record with role key Manager/Technician whose label is rendered dynamically. | If rendered from the key, the new label is used; if an exempt text snapshot, it is kept and audit history is not altered. | `screenshots/07-err-07-open-a-historical-audit-record.png` |
| 8 | TC-3214-ERR-08 | Negative | P0 | 1. Search UI-facing content after the release for raw strings Manager/Technician/role key. | Raw enums/keys are not shown where a friendly label should be. | `screenshots/08-err-08-search-ui-facing-content-after.png` |
| 9 | TC-3214-ERR-09 | Edge | P1 | 1. The API responds slowly or errors while the role mapping is loading. | The UI does not crash, does not randomly show the old label, and handles loading/error per design. | `attachments/09-err-09-the-api-responds-slowly-or.json` |
| 10 | TC-3214-ERR-10 | Happy | P1 | 1. Run regression of the user, role, assignment, permission, farm, pond, ticket and report flows. | Flows complete as before; only the display label changes and no functional errors occur. | `screenshots/10-err-10-run-regression-of-the-user.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3214-07/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3214-07.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3214-07/video/TT-3214-07.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3214-ERR-01 | The UI uses the defined fallback label and logs/monitors it; it does not show raw technical values unless the product allows it. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3214-ERR-02 | The UI uses the fallback/empty state per policy, does not crash and does not take another row's label. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3214-ERR-03 | The UI maps by internal key first and shows the new label. | P1 – main flow / key acceptance criterion |
| 4 | TC-3214-ERR-04 | There is clear detection/logging; the UI does not silently show "Quản lý"/"KTV"/"Kỹ thuật viên" where in scope. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3214-ERR-05 | The component wraps/ellipsises per design; actions stay visible and usable. | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-ERR-06 | The template has the new labels, correct Vietnamese encoding, and the file opens. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-ERR-07 | If rendered from the key, the new label is used; if an exempt text snapshot, it is kept and audit history is not altered. | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-ERR-08 | Raw enums/keys are not shown where a friendly label should be. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3214-ERR-09 | The UI does not crash, does not randomly show the old label, and handles loading/error per design. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-ERR-10 | Flows complete as before; only the display label changes and no functional errors occur. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3214-07/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3214-07.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
