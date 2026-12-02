# TT-3188-08 — #3188 §4.8 Ponds needing action

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.8 Ponds needing action |
| Verifies | US-FP-007, US-WM-001 · AC-03 · FR-02-006, FR-03-001 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 4 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-08/` |
| Status | pending |

## Goal

Prove that **ponds needing action** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-POND-01 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-02 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-03 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-04 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-05 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-06 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-07 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |
| TC-3188-POND-08 | US-WM-001, US-FP-007 | AC-03 | FR-03-001, FR-02-006 | Direct |

Story and AC text:

- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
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

- P3: defined by ticket #3188 test data (Test plan Q-19)
- P4: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-POND-01 | Happy | P1 | 1. Open the "Hồ cần xử lý" (ponds needing action) section. | Ponds with issues in scope/filter are shown. | `screenshots/01-pond-01-open-the-ho-can-xu.png` |
| 2 | TC-3188-POND-02 | Happy | P1 | 1. Check card P3. | Has pond name, farm, status, cause/metric, value and update time. | `screenshots/02-pond-02-check-card-p3.png` |
| 3 | TC-3188-POND-03 | Happy | P2 | 1. P3 has device/assignee/feeding data. | Also shows device status, person in charge, feeding activity/suggestion if data exists. | `screenshots/03-pond-03-p3-has-device-assignee-feeding.png` |
| 4 | TC-3188-POND-04 | Happy | P1 | 1. Critical and attention ponds exist. | Critical first; within the same severity, sorted by occurrence/duration rule. | `screenshots/04-pond-04-critical-and-attention-ponds-exist.png` |
| 5 | TC-3188-POND-05 | Negative | P0 | 1. The API returns pond P4 outside scope. | Not shown in the list, count, search or drawer. | `attachments/05-pond-05-the-api-returns-pond-p4.json` |
| 6 | TC-3188-POND-06 | Happy | P1 | 1. Click card P3. | Opens the pond detail drawer for P3. | `screenshots/06-pond-06-click-card-p3.png` |
| 7 | TC-3188-POND-07 | Edge | P2 | 1. No ponds needing action in the filter. | A positive empty state, e.g. "Không có hồ cần xử lý" (no ponds need action). | `screenshots/07-pond-07-no-ponds-needing-action-in.png` |
| 8 | TC-3188-POND-08 | Edge | P2 | 1. Issue/value data is null or stale. | A clear placeholder/stale indicator; no 0 or fake cause. | `screenshots/08-pond-08-issue-value-data-is-null.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-08/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-08.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-08/video/TT-3188-08.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-POND-01 | Ponds with issues in scope/filter are shown. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-POND-02 | Has pond name, farm, status, cause/metric, value and update time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-POND-03 | Also shows device status, person in charge, feeding activity/suggestion if data exists. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3188-POND-04 | Critical first; within the same severity, sorted by occurrence/duration rule. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-POND-05 | Not shown in the list, count, search or drawer. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3188-POND-06 | Opens the pond detail drawer for P3. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-POND-07 | A positive empty state, e.g. "Không có hồ cần xử lý" (no ponds need action). | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-POND-08 | A clear placeholder/stale indicator; no 0 or fake cause. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3188-08/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-08.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-08/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
