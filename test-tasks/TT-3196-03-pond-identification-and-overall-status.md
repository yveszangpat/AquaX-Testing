# TT-3196-03 — #3196 §4.3 Pond identification and overall status

| | |
|---|---|
| Ticket | #3196 – Pond detail for on-site technicians, data scope |
| Section | §4.3 Pond identification and overall status |
| Verifies | US-FP-003, US-FP-007 · AC-03 · FR-02-006 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 6 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-3196-03/` |
| Status | pending |

## Goal

Prove that **pond identification and overall status** in ticket #3196 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3196-HEADER-01 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-3196-HEADER-02 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-3196-HEADER-03 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-3196-HEADER-04 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-3196-HEADER-05 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-3196-HEADER-06 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-3196-HEADER-07 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-3196-HEADER-08 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |

Story and AC text:

- **US-FP-003** — As an operator, I want pond detail to show current crop context, so that daily decisions use the active crop.
- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3196 test data (Test plan Q-19)
- P2: defined by ticket #3196 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3196-HEADER-01 | Happy | P1 | 1. Open P1's detail with full metadata. | Shows farm name, pond name, location, area, depth and contract fields. | `screenshots/01-header-01-open-p1-s-detail-with.png` |
| 2 | TC-3196-HEADER-02 | Happy | P1 | 1. Check the pond status "Bình thường"/"Ổn định" (normal/stable). | Label and colour follow the backend/design mapping. | `screenshots/02-header-02-check-the-pond-status-binh.png` |
| 3 | TC-3196-HEADER-03 | Happy | P1 | 1. Check the "Cảnh báo" and "Nguy hiểm" statuses. | Correct visual treatment, not confused with device Online/Offline status. | `screenshots/03-header-03-check-the-canh-bao-and.png` |
| 4 | TC-3196-HEADER-04 | Edge | P1 | 1. Location/area/depth metadata is null. | Placeholder/hidden field per design; other fields still render. | `screenshots/04-header-04-location-area-depth-metadata-is.png` |
| 5 | TC-3196-HEADER-05 | Happy | P1 | 1. Check the pond/farm names in the header and info section. | Everything belongs to P1, not mixed with P2 or same-named ponds. | `screenshots/05-header-05-check-the-pond-farm-names.png` |
| 6 | TC-3196-HEADER-06 | Edge | P1 | 1. The backend returns an unknown or stale status. | The UI uses the fallback/stale policy and does not assign normal or danger itself. | `screenshots/06-header-06-the-backend-returns-an-unknown.png` |
| 7 | TC-3196-HEADER-07 | Happy | P2 | 1. Check the AquaX header, notification icon and bottom navigation. | Correct layout; the "Ao nuôi" tab is active per design. | `screenshots/07-header-07-check-the-aquax-header-notification.png` |
| 8 | TC-3196-HEADER-08 | Edge | P2 | 1. Refresh the detail when metadata updates in the backend. | Header/summary update with the new timestamp and data; old local state is not kept as current. | `screenshots/08-header-08-refresh-the-detail-when-metadata.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3196-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3196-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3196-03/video/TT-3196-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3196-HEADER-01 | Shows farm name, pond name, location, area, depth and contract fields. | P1 – main flow / key acceptance criterion |
| 2 | TC-3196-HEADER-02 | Label and colour follow the backend/design mapping. | P1 – main flow / key acceptance criterion |
| 3 | TC-3196-HEADER-03 | Correct visual treatment, not confused with device Online/Offline status. | P1 – main flow / key acceptance criterion |
| 4 | TC-3196-HEADER-04 | Placeholder/hidden field per design; other fields still render. | P1 – main flow / key acceptance criterion |
| 5 | TC-3196-HEADER-05 | Everything belongs to P1, not mixed with P2 or same-named ponds. | P1 – main flow / key acceptance criterion |
| 6 | TC-3196-HEADER-06 | The UI uses the fallback/stale policy and does not assign normal or danger itself. | P1 – main flow / key acceptance criterion |
| 7 | TC-3196-HEADER-07 | Correct layout; the "Ao nuôi" tab is active per design. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3196-HEADER-08 | Header/summary update with the new timestamp and data; old local state is not kept as current. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3196-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `video/TT-3196-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3196-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
