# TT-3215-04 — #3215 §4.4 Farm detail screen

| | |
|---|---|
| Ticket | #3215 – Home, farm list and farm detail |
| Section | §4.4 Farm detail screen |
| Verifies | US-FP-001, US-FP-007 · AC-03 · FR-02-001, FR-02-006 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 9 · P1 7 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 19 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3215-04/` |
| Status | pending |

## Goal

Prove that **farm detail screen** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-DETAIL-01 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-02 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-03 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-04 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-05 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-06 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-07 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-08 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-09 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-10 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-11 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-12 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-13 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-14 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-15 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-16 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-17 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-18 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-19 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |

Story and AC text:

- **US-FP-001** — As an admin, I want to create and maintain farms, so that AquaX reflects real farm operations.
- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- F1: Farm in U1's scope, with P1 and P2 assigned.
- U1: Active pond assistant who can view the screens and is assigned P1, P2 of F1.
- P1: Pond of F1 assigned to U1.
- P2: Pond of F1 assigned to U1.
- P3: Pond of F1 or another farm not assigned to U1.
- D2: Farm detail with farm info and the P1/P2 pond list.
- U3: Active pond assistant with no farm/pond assignment.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-DETAIL-01 | Happy | P1 | 1. Open F1's detail from the farm card. | Shows the correct name, status, area, size and address per the data contract. | `screenshots/01-detail-01-open-f1-s-detail-from.png` |
| 2 | TC-3215-DETAIL-02 | Happy | P0 | 1. Check the tabs/sections of the screen. | Only the **Hồ nuôi** (ponds) tab/section is shown. | `screenshots/02-detail-02-check-the-tabs-sections-of.png` |
| 3 | TC-3215-DETAIL-03 | Negative | P0 | 1. Check the UI, accessibility tree, tab order and deep link to the "Nhân sự" (staff) tab. | The staff tab does not appear, cannot be focused and its deep link is blocked. | `screenshots/03-detail-03-check-the-ui-accessibility-tree.png` |
| 4 | TC-3215-DETAIL-04 | Negative | P0 | 1. Check the UI, accessibility tree, tab order and deep link to the "Lịch sử" (history) tab. | The history tab does not appear, cannot be focused and its deep link is blocked. | `screenshots/04-detail-04-check-the-ui-accessibility-tree.png` |
| 5 | TC-3215-DETAIL-05 | Negative/UI | P0 | 1. Check the whole screen and any config response that may contain a create-pond action. | The **Tạo Hồ nuôi** (create pond) button and equivalent actions do not appear. Not replaced by a disabled button/placeholder unless the design requires it. | `screenshots/05-detail-05-check-the-whole-screen-and.png` |
| 6 | TC-3215-DETAIL-06 | Negative/API | P0 | 1. Send a create-pond request directly with U1's token, even though the UI has no button.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects the mutation by permission/scope. No pond is created. | `attachments/06-detail-06-send-a-create-pond-request.json`<br>`attachments/07-detail-06-api-response.json` |
| 7 | TC-3215-DETAIL-07 | Happy | P1 | 1. Check the pond list in F1 as U1. | Only assigned P1/P2 are shown. P3 is not shown. | `screenshots/08-detail-07-check-the-pond-list-in.png` |
| 8 | TC-3215-DETAIL-08 | Happy | P1 | 1. Compare the pond card with D2. | The pond card shows the correct pond name, farming day, status and alert count per the data contract/design. | `screenshots/09-detail-08-compare-the-pond-card-with.png` |
| 9 | TC-3215-DETAIL-09 | Edge | P1 | 1. Check ponds in the states "Tốt" (good), "Cảnh báo" (warning) and "Nguy hiểm" (danger). | Badge, label, colour/status and alert info follow the mapping. | `screenshots/10-detail-09-check-ponds-in-the-states.png` |
| 10 | TC-3215-DETAIL-10 | Happy | P1 | 1. Tap card P1 while the assignment is valid. | Navigates to P1's pond detail. Pond detail is handled by its own task. | `screenshots/11-detail-10-tap-card-p1-while-the.png` |
| 11 | TC-3215-DETAIL-11 | Negative | P0 | 1. Tap card P3 by editing the navigation state or deep link. | The app blocks access, does not render P3's detail, and returns the user to the list or shows a permission error. | `screenshots/12-detail-11-tap-card-p3-by-editing.png` |
| 12 | TC-3215-DETAIL-12 | Edge | P0 | 1. Open F1's detail, revoke P1's assignment in the backend, then refresh. | P1 is removed from the list or the app reports the new scope. P1 is not shown as still permitted. | `screenshots/13-detail-12-open-f1-s-detail-revoke.png` |
| 13 | TC-3215-DETAIL-13 | Edge | P0 | 1. Open F1's detail, revoke all F1 assignments, then go back/resume/refresh. | The app stops showing farm data no longer permitted after receiving the new state; it navigates back to the list or an error state. | `screenshots/14-detail-13-open-f1-s-detail-revoke.png` |
| 14 | TC-3215-DETAIL-14 | Happy | P2 | 1. Open a farm with many ponds and scroll the list. | All in-scope ponds load/render correctly, with no lost, duplicate or wrong-context items during lazy load. | `screenshots/15-detail-14-open-a-farm-with-many.png` |
| 15 | TC-3215-DETAIL-15 | Happy | P2 | 1. Open a farm that exists but has no pond in scope, as U3 or after all assignments were removed. | A clear empty state is shown. No "Tạo Hồ nuôi" button. | `screenshots/16-detail-15-open-a-farm-that-exists.png` |
| 16 | TC-3215-DETAIL-16 | Negative | P1 | 1. The API returns farm detail successfully but the pond list fails.<br>2. Tap Retry. | An error state for the pond section, with no fallback to all the farm's ponds. Retry reloads the correct scope. | `attachments/17-detail-16-the-api-returns-farm-detail.json`<br>`screenshots/18-detail-16-tap-retry.png` |
| 17 | TC-3215-DETAIL-17 | Negative | P1 | 1. The API returns farm detail with null fields/no size/address/status. | Null/empty shown per design or a suitable placeholder. Not 0 or another farm's data if the backend returns no value. | `attachments/19-detail-17-the-api-returns-farm-detail.json` |
| 18 | TC-3215-DETAIL-18 | Edge | P2 | 1. Mock P1's alert count or status changing after the detail opens, then refresh/resume. | The card updates to the new data by timestamp/scope. Stale values are not kept once a new response arrives. | `screenshots/20-detail-18-mock-p1-s-alert-count.png` |
| 19 | TC-3215-DETAIL-19 | Negative | P0 | 1. Mock a response with P3 in the pond list or an object whose farmId does not match F1. | The client removes wrong-scope/context objects and logs an error per the monitoring policy if any. Navigation into that object is blocked. | `screenshots/21-detail-19-mock-a-response-with-p3.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3215-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3215-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3215-04/video/TT-3215-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3215-DETAIL-01 | Shows the correct name, status, area, size and address per the data contract. | P1 – main flow / key acceptance criterion |
| 2 | TC-3215-DETAIL-02 | Only the **Hồ nuôi** (ponds) tab/section is shown. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3215-DETAIL-03 | The staff tab does not appear, cannot be focused and its deep link is blocked. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3215-DETAIL-04 | The history tab does not appear, cannot be focused and its deep link is blocked. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3215-DETAIL-05 | The **Tạo Hồ nuôi** (create pond) button and equivalent actions do not appear. Not replaced by a disabled button/placeholder unless the design requires it. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3215-DETAIL-06 | The backend rejects the mutation by permission/scope. No pond is created. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3215-DETAIL-07 | Only assigned P1/P2 are shown. P3 is not shown. | P1 – main flow / key acceptance criterion |
| 8 | TC-3215-DETAIL-08 | The pond card shows the correct pond name, farming day, status and alert count per the data contract/design. | P1 – main flow / key acceptance criterion |
| 9 | TC-3215-DETAIL-09 | Badge, label, colour/status and alert info follow the mapping. | P1 – main flow / key acceptance criterion |
| 10 | TC-3215-DETAIL-10 | Navigates to P1's pond detail. Pond detail is handled by its own task. | P1 – main flow / key acceptance criterion |
| 11 | TC-3215-DETAIL-11 | The app blocks access, does not render P3's detail, and returns the user to the list or shows a permission error. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3215-DETAIL-12 | P1 is removed from the list or the app reports the new scope. P1 is not shown as still permitted. | P0 – blocks access or exposes out-of-scope data |
| 13 | TC-3215-DETAIL-13 | The app stops showing farm data no longer permitted after receiving the new state; it navigates back to the list or an error state. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3215-DETAIL-14 | All in-scope ponds load/render correctly, with no lost, duplicate or wrong-context items during lazy load. | P2 – UI, recovery or minor behaviour |
| 15 | TC-3215-DETAIL-15 | A clear empty state is shown. No "Tạo Hồ nuôi" button. | P2 – UI, recovery or minor behaviour |
| 16 | TC-3215-DETAIL-16 | An error state for the pond section, with no fallback to all the farm's ponds. Retry reloads the correct scope. | P1 – main flow / key acceptance criterion |
| 17 | TC-3215-DETAIL-17 | Null/empty shown per design or a suitable placeholder. Not 0 or another farm's data if the backend returns no value. | P1 – main flow / key acceptance criterion |
| 18 | TC-3215-DETAIL-18 | The card updates to the new data by timestamp/scope. Stale values are not kept once a new response arrives. | P2 – UI, recovery or minor behaviour |
| 19 | TC-3215-DETAIL-19 | The client removes wrong-scope/context objects and logs an error per the monitoring policy if any. Navigation into that object is blocked. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3215-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 19 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (21 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
