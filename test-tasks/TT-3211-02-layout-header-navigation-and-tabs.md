# TT-3211-02 — #3211 §4.2 Layout, header, navigation and tabs

| | |
|---|---|
| Ticket | #3211 – Pond assistant & technician list |
| Section | §4.2 Layout, header, navigation and tabs |
| Verifies | US-AU-004, US-AU-007 · AC-02 · FR-01-006 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 10 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-3211-02/` |
| Status | pending |

## Goal

Prove that **layout, header, navigation and tabs** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-LAYOUT-01 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-02 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-03 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-04 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-05 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-06 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-07 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-08 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-09 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-10 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-11 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-12 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- O1: defined by ticket #3211 test data (Test plan Q-19)
- O2: defined by ticket #3211 test data (Test plan Q-19)
- T1: defined by ticket #3211 test data (Test plan Q-19)
- T2: defined by ticket #3211 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-LAYOUT-01 | Happy | P1 | 1. Open the "Hỗ trợ & Kỹ thuật" screen. | The AquaX header, notification icon and navigation match the current design. | `screenshots/01-layout-01-open-the-ho-tro-ky.png` |
| 2 | TC-3211-LAYOUT-02 | Happy | P1 | 1. Check the screen title and description. | Shows "Hỗ trợ & Kỹ thuật" and the description "Quản lý đội ngũ hỗ trợ viên" (manage the assistant team) or equivalent. | `screenshots/02-layout-02-check-the-screen-title-and.png` |
| 3 | TC-3211-LAYOUT-03 | Happy | P1 | 1. Check the "Thêm mới" (Add new) button. | The button is in the right position/style; it shows only when O1 has permission to add members. | `screenshots/03-layout-03-check-the-them-moi-add.png` |
| 4 | TC-3211-LAYOUT-04 | Negative | P1 | 1. Open the screen as O2 or a user without add permission. | The "Thêm mới" button is hidden/disabled or the click is blocked by the backend. | `screenshots/04-layout-04-open-the-screen-as-o2.png` |
| 5 | TC-3211-LAYOUT-05 | Happy | P1 | 1. Check the two role tabs. | There are exactly the tabs "Hỗ trợ viên" and "Kỹ thuật viên"; members of the two roles are not mixed in one tab. | `screenshots/05-layout-05-check-the-two-role-tabs.png` |
| 6 | TC-3211-LAYOUT-06 | Happy | P1 | 1. Open the screen for the first time with the product default. | The default tab follows the confirmed decision (proposed: "Hỗ trợ viên"). | `screenshots/06-layout-06-open-the-screen-for-the.png` |
| 7 | TC-3211-LAYOUT-07 | Happy | P1 | 1. Check the visual state of the selected tab. | The active tab has a clear style; inactive tabs do not look active. | `screenshots/07-layout-07-check-the-visual-state-of.png` |
| 8 | TC-3211-LAYOUT-08 | Happy | P1 | 1. Check the counts on both tabs with O1's dataset. | Each tab shows the number of members of that role within O1's scope, not the system-wide total. | `screenshots/08-layout-08-check-the-counts-on-both.png` |
| 9 | TC-3211-LAYOUT-09 | Edge | P1 | 1. Use a dataset with Active and "Không HĐ" (inactive) members. | The count follows the confirmed policy; no member is counted twice. | `screenshots/09-layout-09-use-a-dataset-with-active.png` |
| 10 | TC-3211-LAYOUT-10 | Happy | P1 | 1. Switch from the "Hỗ trợ viên" tab to "Kỹ thuật viên". | List, count, active state and cards update to the T1/T2 role. | `screenshots/10-layout-10-switch-from-the-ho-tro.png` |
| 11 | TC-3211-LAYOUT-11 | Edge | P2 | 1. Switch tabs while a search keyword is entered. | The keyword is kept and re-applied on the new tab; results from the old tab are not shown. | `screenshots/11-layout-11-switch-tabs-while-a-search.png` |
| 12 | TC-3211-LAYOUT-12 | Happy | P2 | 1. Check the bottom navigation and the Farm/management area tab. | Current navigation is kept; the active item matches the current flow. | `screenshots/12-layout-12-check-the-bottom-navigation-and.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3211-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3211-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3211-02/video/TT-3211-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3211-LAYOUT-01 | The AquaX header, notification icon and navigation match the current design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-LAYOUT-02 | Shows "Hỗ trợ & Kỹ thuật" and the description "Quản lý đội ngũ hỗ trợ viên" (manage the assistant team) or equivalent. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-LAYOUT-03 | The button is in the right position/style; it shows only when O1 has permission to add members. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-LAYOUT-04 | The "Thêm mới" button is hidden/disabled or the click is blocked by the backend. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-LAYOUT-05 | There are exactly the tabs "Hỗ trợ viên" and "Kỹ thuật viên"; members of the two roles are not mixed in one tab. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-LAYOUT-06 | The default tab follows the confirmed decision (proposed: "Hỗ trợ viên"). | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-LAYOUT-07 | The active tab has a clear style; inactive tabs do not look active. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-LAYOUT-08 | Each tab shows the number of members of that role within O1's scope, not the system-wide total. | P1 – main flow / key acceptance criterion |
| 9 | TC-3211-LAYOUT-09 | The count follows the confirmed policy; no member is counted twice. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-LAYOUT-10 | List, count, active state and cards update to the T1/T2 role. | P1 – main flow / key acceptance criterion |
| 11 | TC-3211-LAYOUT-11 | The keyword is kept and re-applied on the new tab; results from the old tab are not shown. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3211-LAYOUT-12 | Current navigation is kept; the active item matches the current flow. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3211-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `video/TT-3211-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
