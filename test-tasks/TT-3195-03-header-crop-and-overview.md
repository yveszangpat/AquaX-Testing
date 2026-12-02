# TT-3195-03 — #3195 §4.3 Header, crop and overview

| | |
|---|---|
| Ticket | #3195 – Pond detail: info, crop, water quality, devices |
| Section | §4.3 Header, crop and overview |
| Verifies | US-FP-003 · AC-03 · FR-02-003, FR-03-007 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 5 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3195-03/` |
| Status | pending |

## Goal

Prove that **header, crop and overview** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-HEADER-01 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3195-HEADER-02 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3195-HEADER-03 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3195-HEADER-04 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3195-HEADER-05 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3195-HEADER-06 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3195-HEADER-07 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |
| TC-3195-HEADER-08 | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | Direct |

Story and AC text:

- **US-FP-003** — As an operator, I want pond detail to show current crop context, so that daily decisions use the active crop.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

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
| 1 | TC-3195-HEADER-01 | Happy | P1 | 1. Open P1 with full metadata. | Shows farm name, pond name, location, area, depth and supported fields. | `screenshots/01-header-01-open-p1-with-full-metadata.png` |
| 2 | TC-3195-HEADER-02 | Happy | P1 | 1. Check the statuses "Bình thường" (normal)/"Cảnh báo" (warning)/"Nguy hiểm" (danger). | Labels/colours are consistent with the pond list and the backend. | `screenshots/02-header-02-check-the-statuses-binh-thuong.png` |
| 3 | TC-3195-HEADER-03 | Edge | P1 | 1. Location/area/depth metadata is null. | Uses a placeholder/hides the field; the section still renders the other fields. | `screenshots/03-header-03-location-area-depth-metadata-is.png` |
| 4 | TC-3195-HEADER-04 | Happy | P1 | 1. Compare farm/pond names in the header, crop and device sections. | Everything belongs to P1, with no mix-up with ponds of the same name. | `screenshots/04-header-04-compare-farm-pond-names-in.png` |
| 5 | TC-3195-HEADER-05 | Edge | P1 | 1. The backend returns an unknown/stale status. | Shows the fallback/stale state per policy; no status is assigned by the app. | `screenshots/05-header-05-the-backend-returns-an-unknown.png` |
| 6 | TC-3195-HEADER-06 | Happy | P2 | 1. Check the AquaX header, notification icon and bottom navigation. | Correct layout, with the "Ao nuôi" tab active. | `screenshots/06-header-06-check-the-aquax-header-notification.png` |
| 7 | TC-3195-HEADER-07 | Edge | P2 | 1. Refresh metadata after the backend updates it. | Shows the new data and source timestamp; old local state is not kept. | `screenshots/07-header-07-refresh-metadata-after-the-backend.png` |
| 8 | TC-3195-HEADER-08 | Negative | P0 | 1. The API returns P2's metadata in P1's response. | The client does not render wrong-pond data. | `attachments/08-header-08-the-api-returns-p2-s.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3195-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3195-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3195-03/video/TT-3195-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3195-HEADER-01 | Shows farm name, pond name, location, area, depth and supported fields. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-HEADER-02 | Labels/colours are consistent with the pond list and the backend. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-HEADER-03 | Uses a placeholder/hides the field; the section still renders the other fields. | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-HEADER-04 | Everything belongs to P1, with no mix-up with ponds of the same name. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-HEADER-05 | Shows the fallback/stale state per policy; no status is assigned by the app. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-HEADER-06 | Correct layout, with the "Ao nuôi" tab active. | P2 – UI, recovery or minor behaviour |
| 7 | TC-3195-HEADER-07 | Shows the new data and source timestamp; old local state is not kept. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3195-HEADER-08 | The client does not render wrong-pond data. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3195-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
