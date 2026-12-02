# TT-3214-02 — #3214 §4.2 Navigation, page titles, tables and detail UI

| | |
|---|---|
| Ticket | #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) |
| Section | §4.2 Navigation, page titles, tables and detail UI |
| Verifies | US-AU-004 · AC-02 · FR-01-004 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 17 · P2 3) |
| Depends on | TT-SMOKE |
| Cases | 20 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-3214-02/` |
| Status | pending |

## Goal

Prove that **navigation, page titles, tables and detail ui** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-UI-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-11 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-12 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-13 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-14 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-15 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-16 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-17 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-18 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-19 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-20 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo` |

## Test data

- P1: defined by ticket #3214 test data (Test plan Q-19)
- P2: defined by ticket #3214 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-UI-01 | Happy | P1 | 1. Open navigation with a menu or module that mentions Manager. | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | `screenshots/01-ui-01-open-navigation-with-a-menu.png` |
| 2 | TC-3214-UI-02 | Happy | P1 | 1. Open navigation with a menu or module that mentions Technician. | The menu/label shows "Kỹ thuật tại hồ" with correct spelling and casing. | `screenshots/02-ui-02-open-navigation-with-a-menu.png` |
| 3 | TC-3214-UI-03 | Happy | P1 | 1. Open a page title that mentions Manager or a Manager list. | The page title uses "Hỗ trợ viên". The sentence remains grammatical. | `screenshots/03-ui-03-open-a-page-title-that.png` |
| 4 | TC-3214-UI-04 | Happy | P1 | 1. Open a page title that mentions Technician or a Technician list. | The page title uses "Kỹ thuật tại hồ". The sentence remains grammatical. | `screenshots/04-ui-04-open-a-page-title-that.png` |
| 5 | TC-3214-UI-05 | Happy | P1 | 1. Check breadcrumbs related to Manager and Technician. | Breadcrumbs use the new labels, consistent with the page title. | `screenshots/05-ui-05-check-breadcrumbs-related-to-manager.png` |
| 6 | TC-3214-UI-06 | Happy | P1 | 1. Open a tab related to the role/user list. | The tab label uses "Hỗ trợ viên" or "Kỹ thuật tại hồ" for the corresponding role. | `screenshots/06-ui-06-open-a-tab-related-to.png` |
| 7 | TC-3214-UI-07 | Happy | P1 | 1. Open a table with a role or person-in-charge column that is Manager. | The table column/cell shows "Hỗ trợ viên". | `screenshots/07-ui-07-open-a-table-with-a.png` |
| 8 | TC-3214-UI-08 | Happy | P1 | 1. Open a table with a role or person-in-charge column that is Technician. | The table column/cell shows "Kỹ thuật tại hồ". | `screenshots/08-ui-08-open-a-table-with-a.png` |
| 9 | TC-3214-UI-09 | Happy | P1 | 1. Open P1's user card/profile card. | The card shows "Hỗ trợ viên"; other information is unchanged. | `screenshots/09-ui-09-open-p1-s-user-card.png` |
| 10 | TC-3214-UI-10 | Happy | P1 | 1. Open P2's user card/profile card. | The card shows "Kỹ thuật tại hồ"; other information is unchanged. | `screenshots/10-ui-10-open-p2-s-user-card.png` |
| 11 | TC-3214-UI-11 | Happy | P1 | 1. Open a detail view with a Manager role badge. | The badge shows "Hỗ trợ viên", not the old label or the raw key. | `screenshots/11-ui-11-open-a-detail-view-with.png` |
| 12 | TC-3214-UI-12 | Happy | P1 | 1. Open a detail view with a Technician role badge. | The badge shows "Kỹ thuật tại hồ", not "KTV" or "Kỹ thuật viên". | `screenshots/12-ui-12-open-a-detail-view-with.png` |
| 13 | TC-3214-UI-13 | Edge | P2 | 1. Open a narrow table with many role rows. | The new label does not break the table; wrap/ellipsis follows the design and does not hide data/actions. | `screenshots/13-ui-13-open-a-narrow-table-with.png` |
| 14 | TC-3214-UI-14 | Happy | P1 | 1. Open the role filter and the role dropdown. | Options show Manager → "Hỗ trợ viên" and Technician → "Kỹ thuật tại hồ". | `screenshots/14-ui-14-open-the-role-filter-and.png` |
| 15 | TC-3214-UI-15 | Happy | P1 | 1. Open search suggestions/autocomplete by role. | Suggestions show the new label but the query still uses the correct internal value. | `screenshots/15-ui-15-open-search-suggestions-autocomplete-by.png` |
| 16 | TC-3214-UI-16 | Happy | P1 | 1. Open the role selector in the create/edit user form. | The selector uses the new names. Choosing "Hỗ trợ viên" still sends Manager; choosing "Kỹ thuật tại hồ" still sends Technician. | `screenshots/16-ui-16-open-the-role-selector-in.png` |
| 17 | TC-3214-UI-17 | Happy | P1 | 1. Open a modal/confirmation popup that mentions Manager. | The content uses "Hỗ trợ viên" and the action/behaviour is unchanged. | `screenshots/17-ui-17-open-a-modal-confirmation-popup.png` |
| 18 | TC-3214-UI-18 | Happy | P1 | 1. Open a modal/confirmation popup that mentions Technician. | The content uses "Kỹ thuật tại hồ" and the action/behaviour is unchanged. | `screenshots/18-ui-18-open-a-modal-confirmation-popup.png` |
| 19 | TC-3214-UI-19 | Happy | P2 | 1. Hover/focus a tooltip, placeholder, helper text or validation message containing a role label. | The new label appears consistently, the sentence is grammatical and the old label is gone. | `screenshots/19-ui-19-hover-focus-a-tooltip-placeholder.png` |
| 20 | TC-3214-UI-20 | Happy | P2 | 1. Open an empty, loading or error state, toast or notification that mentions a role. | All content uses the new label, not only the success state. | `screenshots/20-ui-20-open-an-empty-loading-or.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3214-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3214-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3214-02/video/TT-3214-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3214-UI-01 | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | P1 – main flow / key acceptance criterion |
| 2 | TC-3214-UI-02 | The menu/label shows "Kỹ thuật tại hồ" with correct spelling and casing. | P1 – main flow / key acceptance criterion |
| 3 | TC-3214-UI-03 | The page title uses "Hỗ trợ viên". The sentence remains grammatical. | P1 – main flow / key acceptance criterion |
| 4 | TC-3214-UI-04 | The page title uses "Kỹ thuật tại hồ". The sentence remains grammatical. | P1 – main flow / key acceptance criterion |
| 5 | TC-3214-UI-05 | Breadcrumbs use the new labels, consistent with the page title. | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-UI-06 | The tab label uses "Hỗ trợ viên" or "Kỹ thuật tại hồ" for the corresponding role. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-UI-07 | The table column/cell shows "Hỗ trợ viên". | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-UI-08 | The table column/cell shows "Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-UI-09 | The card shows "Hỗ trợ viên"; other information is unchanged. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-UI-10 | The card shows "Kỹ thuật tại hồ"; other information is unchanged. | P1 – main flow / key acceptance criterion |
| 11 | TC-3214-UI-11 | The badge shows "Hỗ trợ viên", not the old label or the raw key. | P1 – main flow / key acceptance criterion |
| 12 | TC-3214-UI-12 | The badge shows "Kỹ thuật tại hồ", not "KTV" or "Kỹ thuật viên". | P1 – main flow / key acceptance criterion |
| 13 | TC-3214-UI-13 | The new label does not break the table; wrap/ellipsis follows the design and does not hide data/actions. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3214-UI-14 | Options show Manager → "Hỗ trợ viên" and Technician → "Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 15 | TC-3214-UI-15 | Suggestions show the new label but the query still uses the correct internal value. | P1 – main flow / key acceptance criterion |
| 16 | TC-3214-UI-16 | The selector uses the new names. Choosing "Hỗ trợ viên" still sends Manager; choosing "Kỹ thuật tại hồ" still sends Technician. | P1 – main flow / key acceptance criterion |
| 17 | TC-3214-UI-17 | The content uses "Hỗ trợ viên" and the action/behaviour is unchanged. | P1 – main flow / key acceptance criterion |
| 18 | TC-3214-UI-18 | The content uses "Kỹ thuật tại hồ" and the action/behaviour is unchanged. | P1 – main flow / key acceptance criterion |
| 19 | TC-3214-UI-19 | The new label appears consistently, the sentence is grammatical and the old label is gone. | P2 – UI, recovery or minor behaviour |
| 20 | TC-3214-UI-20 | All content uses the new label, not only the success state. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3214-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 20 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (20 files in total) |
| `video/TT-3214-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
