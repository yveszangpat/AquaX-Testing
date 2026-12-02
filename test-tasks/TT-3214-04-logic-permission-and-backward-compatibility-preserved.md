# TT-3214-04 — #3214 §4.4 Logic, permission and backward compatibility preserved

| | |
|---|---|
| Ticket | #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) |
| Section | §4.4 Logic, permission and backward compatibility preserved |
| Verifies | US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create** · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 9 · P1 10 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 19 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3214-04/` |
| Status | pending |

## Goal

Prove that **logic, permission and backward compatibility preserved** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-LOGIC-01 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-02 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-03 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-04 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-05 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-06 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-07 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-08 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-09 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-10 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-11 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-12 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-13 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-14 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-15 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-16 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-17 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-18 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-19 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-009** — As a product owner, I want backend scope bypasses removed, so that permission acceptance can be trusted.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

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

- P1: defined by ticket #3214 test data (Test plan Q-19)
- P2: defined by ticket #3214 test data (Test plan Q-19)
- HV-0, HV-1, HV-N; F1 with ≥ 3 ponds; P1, P2 in F1.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-LOGIC-01 | Happy | P0 | 1. Log in as P1 after the release. | P1 logs in and uses the same functions as before. Only the display label changes. | `screenshots/01-logic-01-log-in-as-p1-after.png` |
| 2 | TC-3214-LOGIC-02 | Happy | P0 | 1. Log in as P2 after the release. | P2 logs in and uses the same functions as before. Only the display label changes. | `screenshots/02-logic-02-log-in-as-p2-after.png` |
| 3 | TC-3214-LOGIC-03 | Happy | P0 | 1. Check the Manager permission matrix before and after the release. | Permission keys, access control and actions are unchanged. | `screenshots/03-logic-03-check-the-manager-permission-matrix.png` |
| 4 | TC-3214-LOGIC-04 | Happy | P0 | 1. Check the Technician permission matrix before and after the release. | Permission keys, access control and actions are unchanged. | `screenshots/04-logic-04-check-the-technician-permission-matrix.png` |
| 5 | TC-3214-LOGIC-05 | Happy/API | P0 | 1. Choose "Hỗ trợ viên" in the role selector and intercept the request.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The request sends the internal value Manager, not the string "Hỗ trợ viên", in the role key field unless the contract requires it. | `attachments/05-logic-05-choose-ho-tro-vien-in.json`<br>`attachments/06-logic-05-api-response.json` |
| 6 | TC-3214-LOGIC-06 | Happy/API | P0 | 1. Choose "Kỹ thuật tại hồ" in the role selector and intercept the request.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The request sends the internal value Technician. The display label is not sent as the database/API value. | `attachments/07-logic-06-choose-ky-thuat-tai-ho.json`<br>`attachments/08-logic-06-api-response.json` |
| 7 | TC-3214-LOGIC-07 | Happy | P1 | 1. Use the filter showing "Hỗ trợ viên" and apply it. | Results are the Manager users. The query/filter parameter still uses Manager. | `screenshots/09-logic-07-use-the-filter-showing-ho.png` |
| 8 | TC-3214-LOGIC-08 | Happy | P1 | 1. Use the filter showing "Kỹ thuật tại hồ" and apply it. | Results are the Technician users. The query/filter parameter still uses Technician. | `screenshots/10-logic-08-use-the-filter-showing-ky.png` |
| 9 | TC-3214-LOGIC-09 | Happy | P1 | 1. Search by the new label "Hỗ trợ viên" in a module that supports role search. | Search behaves per product behaviour; the query is not broken and no wrong role is returned. | `screenshots/11-logic-09-search-by-the-new-label.png` |
| 10 | TC-3214-LOGIC-10 | Happy | P1 | 1. Sort/paginate a list showing the new role labels. | Sort, pagination and total count give the same results; long labels do not drop rows or shift pages. | `screenshots/12-logic-10-sort-paginate-a-list-showing.png` |
| 11 | TC-3214-LOGIC-11 | Happy | P1 | 1. Create user P1 or change a role to Manager from the existing form. | The flow succeeds as before; the stored role is Manager and the UI then shows "Hỗ trợ viên". | `screenshots/13-logic-11-create-user-p1-or-change.png` |
| 12 | TC-3214-LOGIC-12 | Happy | P1 | 1. Create user P2 or change a role to Technician from the existing form. | The flow succeeds as before; the stored role is Technician and the UI then shows "Kỹ thuật tại hồ". | `screenshots/14-logic-12-create-user-p2-or-change.png` |
| 13 | TC-3214-LOGIC-13 | Happy | P1 | 1. Activate/deactivate user P1/P2. | Status behaviour is unchanged; only the role label follows the new mapping. | `screenshots/15-logic-13-activate-deactivate-user-p1-p2.png` |
| 14 | TC-3214-LOGIC-14 | Happy | P1 | 1. Assign/revoke assignments of P1/P2. | Assignment logic is unchanged. The UI uses the new label in the assignee context. | `screenshots/16-logic-14-assign-revoke-assignments-of-p1.png` |
| 15 | TC-3214-LOGIC-15 | Negative | P0 | 1. Check code/config after the release for new role keys "Hỗ trợ viên" or "Kỹ thuật tại hồ" used instead of Manager/Technician. | No new role is created and no roles are merged. No internal key is changed outside scope. | `screenshots/17-logic-15-check-code-config-after-the.png` |
| 16 | TC-3214-LOGIC-16 | Happy | P1 | 1. Render other roles such as Admin or "Chủ hộ tôm" (farm owner). | Labels and behaviour of other roles are not changed by mistake. | `screenshots/18-logic-16-render-other-roles-such-as.png` |
| 17 | TC-3214-LOGIC-17 | Happy/API | P1 | 1. The API returns Manager, Technician and other valid roles in one response. | The UI maps each role correctly; it does not crash or carry the previous row's label to the next row. | `attachments/19-logic-17-the-api-returns-manager-technician.json` |
| 18 | TC-3214-LOGIC-18 | Negative | P0 | 1. Check the browser console/network/UI tests after the mapping change. | No JavaScript errors, missing translation keys, undefined labels or raw enums rendered directly. | `screenshots/20-logic-18-check-the-browser-console-network.png` |
| 19 | TC-3214-LOGIC-19 | Boundary | P0 | 1. Log in as HV-0 and open the pond list.<br>2. Log in as HV-1, open the pond list, then open P1's detail.<br>3. As HV-1, edit the deep link/request to P2's pondId.<br>4. Log in as HV-N and open the pond list. | Data scope at all three boundary values (0, 1, all) is the same as before the release; only the role label changes. | `screenshots/21-logic-19-log-in-as-hv-0.png`<br>`screenshots/22-logic-19-log-in-as-hv-1.png`<br>`attachments/23-logic-19-as-hv-1-edit-the.json`<br>`screenshots/24-logic-19-log-in-as-hv-n.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3214-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3214-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3214-04/video/TT-3214-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3214-LOGIC-01 | P1 logs in and uses the same functions as before. Only the display label changes. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3214-LOGIC-02 | P2 logs in and uses the same functions as before. Only the display label changes. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3214-LOGIC-03 | Permission keys, access control and actions are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3214-LOGIC-04 | Permission keys, access control and actions are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3214-LOGIC-05 | The request sends the internal value Manager, not the string "Hỗ trợ viên", in the role key field unless the contract requires it. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3214-LOGIC-06 | The request sends the internal value Technician. The display label is not sent as the database/API value. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3214-LOGIC-07 | Results are the Manager users. The query/filter parameter still uses Manager. | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-LOGIC-08 | Results are the Technician users. The query/filter parameter still uses Technician. | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-LOGIC-09 | Search behaves per product behaviour; the query is not broken and no wrong role is returned. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-LOGIC-10 | Sort, pagination and total count give the same results; long labels do not drop rows or shift pages. | P1 – main flow / key acceptance criterion |
| 11 | TC-3214-LOGIC-11 | The flow succeeds as before; the stored role is Manager and the UI then shows "Hỗ trợ viên". | P1 – main flow / key acceptance criterion |
| 12 | TC-3214-LOGIC-12 | The flow succeeds as before; the stored role is Technician and the UI then shows "Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 13 | TC-3214-LOGIC-13 | Status behaviour is unchanged; only the role label follows the new mapping. | P1 – main flow / key acceptance criterion |
| 14 | TC-3214-LOGIC-14 | Assignment logic is unchanged. The UI uses the new label in the assignee context. | P1 – main flow / key acceptance criterion |
| 15 | TC-3214-LOGIC-15 | No new role is created and no roles are merged. No internal key is changed outside scope. | P0 – blocks access or exposes out-of-scope data |
| 16 | TC-3214-LOGIC-16 | Labels and behaviour of other roles are not changed by mistake. | P1 – main flow / key acceptance criterion |
| 17 | TC-3214-LOGIC-17 | The UI maps each role correctly; it does not crash or carry the previous row's label to the next row. | P1 – main flow / key acceptance criterion |
| 18 | TC-3214-LOGIC-18 | No JavaScript errors, missing translation keys, undefined labels or raw enums rendered directly. | P0 – blocks access or exposes out-of-scope data |
| 19 | TC-3214-LOGIC-19 | Data scope at all three boundary values (0, 1, all) is the same as before the release; only the role label changes. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3214-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 19 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (24 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3214-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
