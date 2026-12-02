# TT-3214-01 — #3214 §4.1 Role mapping and internal data

| | |
|---|---|
| Ticket | #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) |
| Section | §4.1 Role mapping and internal data |
| Verifies | US-AU-004 · AC-02 · FR-01-004 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users** · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 7 · P1 3 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3214-01/` |
| Status | pending |

## Goal

Prove that **role mapping and internal data** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-MAP-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo` |

## Test data

- H1: defined by ticket #3214 test data (Test plan Q-19)
- P1: defined by ticket #3214 test data (Test plan Q-19)
- P2: defined by ticket #3214 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-MAP-01 | Happy | P0 | 1. Render a user/role with internal key Manager in the UI. | The label reads exactly **Hỗ trợ viên**. | `screenshots/01-map-01-render-a-user-role-with.png` |
| 2 | TC-3214-MAP-02 | Happy | P0 | 1. Render a user/role with internal key Technician in the UI. | The label reads exactly **Kỹ thuật tại hồ**. | `screenshots/02-map-02-render-a-user-role-with.png` |
| 3 | TC-3214-MAP-03 | Negative | P0 | 1. Search the H1 screens for the old Manager label "Quản lý". | "Quản lý" no longer appears as a current role label, except in clearly marked history/changelog content. | `screenshots/03-map-03-search-the-h1-screens-for.png` |
| 4 | TC-3214-MAP-04 | Negative | P0 | 1. Search H1 for the Technician variants "KTV" and "Kỹ thuật viên". | Neither old label appears in the current UI/output, except history/changelog exempted by policy. | `screenshots/04-map-04-search-h1-for-the-technician.png` |
| 5 | TC-3214-MAP-05 | Happy/API | P0 | 1. Call the API before and after the release and check P1's role key. | The internal role key is still Manager. The API contract and query values are unchanged. | `attachments/05-map-05-call-the-api-before-and.json` |
| 6 | TC-3214-MAP-06 | Happy/API | P0 | 1. Call the API before and after the release and check P2's role key. | The internal role key is still Technician. The API contract and query values are unchanged. | `attachments/06-map-06-call-the-api-before-and.json` |
| 7 | TC-3214-MAP-07 | Happy/DB | P0 | 1. Check the database enum, role records, permission keys and assignments of P1/P2. | No migration changes a key or enum just because the display label changed. Stored data is not rewritten outside scope. | `screenshots/07-map-07-check-the-database-enum-role.png` |
| 8 | TC-3214-MAP-08 | Happy | P1 | 1. Check the label mapping in the i18n/role-label configuration and the screens that use it. | There is a single source of truth. Screens do not hard-code different versions of the label. | `screenshots/08-map-08-check-the-label-mapping-in.png` |
| 9 | TC-3214-MAP-09 | Edge | P1 | 1. The API returns raw values Manager and Technician from several endpoints. | The UI maps to the new label for every endpoint and never shows the raw enum. | `attachments/09-map-09-the-api-returns-raw-values.json` |
| 10 | TC-3214-MAP-10 | Edge | P1 | 1. The API returns legacy values compatible with Manager/Technician, including data with the old display text. | The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope. | `attachments/10-map-10-the-api-returns-legacy-values.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3214-01/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3214-01.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3214-01/video/TT-3214-01.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3214-MAP-01 | The label reads exactly **Hỗ trợ viên**. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3214-MAP-02 | The label reads exactly **Kỹ thuật tại hồ**. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3214-MAP-03 | "Quản lý" no longer appears as a current role label, except in clearly marked history/changelog content. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3214-MAP-04 | Neither old label appears in the current UI/output, except history/changelog exempted by policy. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3214-MAP-05 | The internal role key is still Manager. The API contract and query values are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3214-MAP-06 | The internal role key is still Technician. The API contract and query values are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3214-MAP-07 | No migration changes a key or enum just because the display label changed. Stored data is not rewritten outside scope. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3214-MAP-08 | There is a single source of truth. Screens do not hard-code different versions of the label. | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-MAP-09 | The UI maps to the new label for every endpoint and never shows the raw enum. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-MAP-10 | The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3214-01/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3214-01.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-01/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
