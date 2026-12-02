# TT-3188-12 — #3188 §4.12 Detail drawers

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.12 Detail drawers |
| Verifies | US-WM-001 · AC-03 · FR-03-001 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 7 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-12/` |
| Status | pending |

## Goal

Prove that **detail drawers** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-DRAWER-01 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-02 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-03 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-04 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-05 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-06 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-07 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-08 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-09 | US-WM-001 | AC-03 | FR-03-001 | Direct |
| TC-3188-DRAWER-10 | US-WM-001 | AC-03 | FR-03-001 | Direct |

Story and AC text:

- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible |

## Test data

- F1: defined by ticket #3188 test data (Test plan Q-19)
- P3: defined by ticket #3188 test data (Test plan Q-19)
- D2: defined by ticket #3188 test data (Test plan Q-19)
- A1: defined by ticket #3188 test data (Test plan Q-19)
- P1: defined by ticket #3188 test data (Test plan Q-19)
- P2: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-DRAWER-01 | Happy | P1 | 1. Open the farm detail drawer from F1. | Shows name, identifier, total ponds, ponds by status and F1's pond list. | `screenshots/01-drawer-01-open-the-farm-detail-drawer.png` |
| 2 | TC-3188-DRAWER-02 | Happy | P1 | 1. Check the pond list in the farm drawer. | Only F1's ponds; shows the main issue/status if any. | `screenshots/02-drawer-02-check-the-pond-list-in.png` |
| 3 | TC-3188-DRAWER-03 | Happy | P1 | 1. Open the pond detail drawer from P3. | Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design. | `screenshots/03-drawer-03-open-the-pond-detail-drawer.png` |
| 4 | TC-3188-DRAWER-04 | Happy | P1 | 1. Check water data in the pond drawer. | Value/unit/time/status match the pond and sensor mapping. | `screenshots/04-drawer-04-check-water-data-in-the.png` |
| 5 | TC-3188-DRAWER-05 | Happy | P1 | 1. Open the device status drawer from D2. | Correct device, status, heartbeat, last data, issue and related pond. | `screenshots/05-drawer-05-open-the-device-status-drawer.png` |
| 6 | TC-3188-DRAWER-06 | Happy | P1 | 1. Open the alert detail drawer from A1. | Correct severity, title, pond, metric/value/threshold, status and timestamps. | `screenshots/06-drawer-06-open-the-alert-detail-drawer.png` |
| 7 | TC-3188-DRAWER-07 | Happy | P1 | 1. Close each drawer with the close button/clicking outside per design. | The drawer closes; Dashboard filters are kept. | `screenshots/07-drawer-07-close-each-drawer-with-the.png` |
| 8 | TC-3188-DRAWER-08 | Negative | P0 | 1. The object is deleted/revoked while the drawer is loading. | Shows not found/no permission, not old data. | `screenshots/08-drawer-08-the-object-is-deleted-revoked.png` |
| 9 | TC-3188-DRAWER-09 | Negative | P0 | 1. A link from the P1 drawer to an out-of-scope P2 object. | Backend/UI block it; navigation does not grant new permissions. | `screenshots/09-drawer-09-a-link-from-the-p1.png` |
| 10 | TC-3188-DRAWER-10 | Edge | P2 | 1. The drawer API fails. | An error state with Retry in the drawer; the Dashboard behind keeps its filters/data. | `attachments/10-drawer-10-the-drawer-api-fails.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-12/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-12.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-12/video/TT-3188-12.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-DRAWER-01 | Shows name, identifier, total ponds, ponds by status and F1's pond list. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-DRAWER-02 | Only F1's ponds; shows the main issue/status if any. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-DRAWER-03 | Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-DRAWER-04 | Value/unit/time/status match the pond and sensor mapping. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-DRAWER-05 | Correct device, status, heartbeat, last data, issue and related pond. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-DRAWER-06 | Correct severity, title, pond, metric/value/threshold, status and timestamps. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-DRAWER-07 | The drawer closes; Dashboard filters are kept. | P1 – main flow / key acceptance criterion |
| 8 | TC-3188-DRAWER-08 | Shows not found/no permission, not old data. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3188-DRAWER-09 | Backend/UI block it; navigation does not grant new permissions. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3188-DRAWER-10 | An error state with Retry in the drawer; the Dashboard behind keeps its filters/data. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3188-12/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-12.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-12/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
