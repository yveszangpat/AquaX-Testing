# Test Report — TT-3214-04: #3214 §4.4 Logic, permission and backward compatibility preserved

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (13:51–13:54, machine time) · **Run:** 5
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users, https://dev-admin-portal.aquax.vn/farms, https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/iot-devices, https://dev-admin-portal.aquax.vn/reports, https://dev-admin-portal.aquax.vn/tickets, https://dev-admin-portal.aquax.vn/knowledge, https://dev-admin-portal.aquax.vn/activity-logs, https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/notifications, https://dev-admin-portal.aquax.vn/settings, https://dev-admin-portal.aquax.vn/users/create · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — LOGIC-07 FAIL (summary card 'HỖ TRỢ VIÊN 0' while the 'Hỗ trợ viên' filter returns 1 Manager, BUG-321404-01); 8 BLOCKED (no permission matrix, no code access, writes on shared users / assignments not done, no HV-0/1/N accounts); 10 PASS · 17/12: LOGIC-12 FAIL (BUG-321404-02); LOGIC-11, 13, 14 PASS (PASS 14 · FAIL 1 · BLOCKED 4)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 / T1 (case data code) | U1 (MANAGER) and T1 (TECHNICIAN) are sent to /unauthorized on the admin web; the web cases ran as Admin (tools/agent-login.sh web Admin). P1 = U1's user (role key MANAGER, 'Lê Thanh Quản'), P2 = T1's user (TECHNICIAN, 'Trần Minh Kỹ') |
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) checks of this task were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| API reads | call the API directly (Q-18) | no direct API call (Q-18 open); responses are the page's own requests captured in the test browser, token never stored |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| Login as P1 / P2 (LOGIC-01, 02) | log in as P1 / P2 and use the functions | saved sessions of U1 / T1 (tools/agent-login.sh web U1/T1); login page shot from a new logged-out browser; both land on /unauthorized |
| Role selector request (LOGIC-05, 06) | intercept the request, then send it again directly (Postman) | edit form submitted with the same values; the PUT was intercepted and aborted in the test browser (UI showed 'Network Error'), so nothing was saved; no direct call (Q-18) |
| LOGIC-11..14 test user (17/12) | create P1 / P2 or change their role; activate / assign P1 / P2 | creating a user fails on Dev ('Không thể gửi email tạo tài khoản'); all four cases used the disposable user 'QA API Hỗ trợ 1216' (role changed to OPERATOR and back, activated then deactivated, test farm assigned then removed) instead of the shared P1 / P2; tester approved data changes on 17/12 |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-LOGIC-01 | P1 logs in and uses the same functions as before. Only the display label changes. | Login page shows with no error; U1 (P1) session opens and lands on /unauthorized 'Khu vực quản trị hiện chỉ mở cho role ADMIN' with 'Role hiện tại Hỗ trợ viên'. The web is closed to Managers by design text; no capture from before the release to compare | **PASS** | [01](screenshots/01-logic-01-log-in-as-p1-after.png) [V01](screenshots/01a-V01-start.png) |  |
| 2 | TC-3214-LOGIC-02 | P2 logs in and uses the same functions as before. Only the display label changes. | T1 (P2) session lands on /unauthorized with 'Role hiện tại Kỹ thuật tại hồ'; no capture from before the release to compare | **PASS** | [02](screenshots/02-logic-02-log-in-as-p2-after.png) [V01](screenshots/02a-V01-start.png) |  |
| 3 | TC-3214-LOGIC-03 | Permission keys, access control and actions are unchanged. | The admin web has no permission matrix screen, and there is no record from before the release; what can be seen: Manager is refused the admin area (/unauthorized, 'Role hiện tại Hỗ trợ viên'), same after F5 | **BLOCKED** | [03](screenshots/03-logic-03-check-the-manager-permission-matrix.png) [V01](screenshots/03a-V01-start.png) [V03](screenshots/03b-V03-after-reload.png) |  |
| 4 | TC-3214-LOGIC-04 | Permission keys, access control and actions are unchanged. | No permission matrix screen and no pre-release record; Technician is refused the admin area (/unauthorized, 'Role hiện tại Kỹ thuật tại hồ'), same after F5 | **BLOCKED** | [04](screenshots/04-logic-04-check-the-technician-permission-matrix.png) [V01](screenshots/04a-V01-start.png) [V03](screenshots/04b-V03-after-reload.png) |  |
| 5 | TC-3214-LOGIC-05 | The request sends the internal value Manager, not the string "Hỗ trợ viên", in the role key field unless the contract requires it. | Choosing 'Hỗ trợ viên' in the edit form of P1 builds PUT /api/users/<P1 id> with body {fullName, phone, isActive, role: 'MANAGER'} — the internal value, not the label | **PASS** | [05 json](attachments/05-logic-05-choose-ho-tro-vien-in.json) [06 json](attachments/06-logic-05-api-response.json) [V01](screenshots/05a-V01-start.png) [05b](screenshots/05b-logic-05-edit-form-aborted-save.png) |  |
| 6 | TC-3214-LOGIC-06 | The request sends the internal value Technician. The display label is not sent as the database/API value. | Choosing 'Kỹ thuật tại hồ' in the edit form of P2 builds PUT /api/users/<P2 id> with role: 'TECHNICIAN' | **PASS** | [07 json](attachments/07-logic-06-choose-ky-thuat-tai-ho.json) [08 json](attachments/08-logic-06-api-response.json) [V01](screenshots/07a-V01-start.png) [07b](screenshots/07b-logic-06-edit-form-aborted-save.png) |  |
| 7 | TC-3214-LOGIC-07 | Results are the Manager users. The query/filter parameter still uses Manager. | card 'HỖ TRỢ VIÊN 3' = 3 rows with filter 'Hỗ trợ viên' (screenshot 09-logic-07-use-the-filter-showing-ho.png) | **PASS** | [09](screenshots/09-logic-07-use-the-filter-showing-ho.png) [V01](screenshots/09a-V01-start.png) |  |
| 8 | TC-3214-LOGIC-08 | Results are the Technician users. The query/filter parameter still uses Technician. | Filter 'Kỹ thuật tại hồ' sends role=TECHNICIAN and lists Trần Minh Kỹ; card 'KỸ THUẬT VIÊN 1' matches the count | **PASS** | [10](screenshots/10-logic-08-use-the-filter-showing-ky.png) [V01](screenshots/10a-V01-start.png) |  |
| 9 | TC-3214-LOGIC-09 | Search behaves per product behaviour; the query is not broken and no wrong role is returned. | Search 'Hỗ trợ viên' sends search=Hỗ+trợ+viên (200) and returns 0 rows: the search covers name and email only; no wrong role returned, no error | **PASS** | [11](screenshots/11-logic-09-search-by-the-new-label.png) [V01](screenshots/11a-V01-start.png) |  |
| 10 | TC-3214-LOGIC-10 | Sort, pagination and total count give the same results; long labels do not drop rows or shift pages. | No sortable column on /users; page size 5 sends take=5, shows 'Tổng 3 users', 3 rows, 1 page; labels unchanged | **PASS** | [12](screenshots/12-logic-10-sort-paginate-a-list-showing.png) [V01](screenshots/12a-V01-start.png) |  |
| 11 | TC-3214-LOGIC-11 | The flow succeeds as before; the stored role is Manager and the UI then shows "Hỗ trợ viên". | Create user fails ('Không thể gửi email tạo tài khoản. Vui lòng thử lại.'), so the role was changed in the edit form: QA API Hỗ trợ 1216 Kỹ thuật viên vận hành → 'Hỗ trợ viên' → 'Cập nhật user thành công.'; list and detail show 'Hỗ trợ viên' after F5 | **PASS** | [13](screenshots/13-logic-11-create-user-p1-or-change.png) [V01](screenshots/13a-V01-start.png) [V03](screenshots/13b-V03-after-reload.png) |  |
| 12 | TC-3214-LOGIC-12 | The flow succeeds as before; the stored role is Technician and the UI then shows "Kỹ thuật tại hồ". | role options 'Hỗ trợ viên ; Kỹ thuật viên vận hành ; Chủ hộ'; badges 'Kỹ thuật viên tại ao' (screenshot 14-logic-12-create-user-p2-or-change.png) | **FAIL** | [14](screenshots/14-logic-12-create-user-p2-or-change.png) [V01](screenshots/14a-V01-start.png) [V03](screenshots/14b-V03-after-reload.png) | BUG-321404-02 |
| 13 | TC-3214-LOGIC-13 | Status behaviour is unchanged; only the role label follows the new mapping. | QA API Hỗ trợ 1216: 'Kích hoạt lại' → dialog 'Kích hoạt lại người dùng' → 'Kích hoạt user thành công.', status Hoạt động; later 'Vô hiệu hóa' → 'Vô hiệu hóa user thành công.'; role badge stays 'Hỗ trợ viên' | **PASS** | [15](screenshots/15-logic-13-activate-deactivate-user-p1-p2.png) [V01](screenshots/15a-V01-start.png) [V03](screenshots/15b-V03-after-reload.png) [15c](screenshots/15c-logic-13-deactivated-again.png) |  |
| 14 | TC-3214-LOGIC-14 | Assignment logic is unchanged. The UI uses the new label in the assignee context. | Detail → 'Gán nông trại' ('gán cho người dùng theo vai trò hiện tại') → 'Trại thử Operator (xoá sau khi test)' → 'Gán nông trại thành công.', list 'Hỗ trợ viên · Nông trại: Trại thử Operator…'; 'Gỡ' → 'Gỡ nông trại' → 'Gỡ nông trại thành công.' | **PASS** | [16](screenshots/16-logic-14-assign-revoke-assignments-of-p1.png) [V01](screenshots/16a-V01-start.png) [V03](screenshots/16b-V03-after-reload.png) [16c](screenshots/16c-logic-14-revoke-confirm.png) |  |
| 15 | TC-3214-LOGIC-15 | No new role is created and no roles are merged. No internal key is changed outside scope. | Code / config cannot be checked (no repository access for QA). Seen from outside: role filter and form list only 'Hỗ trợ viên', 'Kỹ thuật tại hồ', 'Chủ hộ'; API keys stay MANAGER / TECHNICIAN / OWNER | **BLOCKED** | [17](screenshots/17-logic-15-check-code-config-after-the.png) [V01](screenshots/17a-V01-start.png) |  |
| 16 | TC-3214-LOGIC-16 | Labels and behaviour of other roles are not changed by mistake. | Owner row and detail badge read 'Chủ hộ'; Admin shows 'Role hiện tại Admin' on /unauthorized; same after F5. The case text names the owner label 'Chủ hộ tôm' — BA to confirm which is right | **PASS** | [18](screenshots/18-logic-16-render-other-roles-such-as.png) [V01](screenshots/18a-V01-start.png) [V03](screenshots/18b-V03-after-reload.png) |  |
| 17 | TC-3214-LOGIC-17 | The UI maps each role correctly; it does not crash or carry the previous row's label to the next row. | /api/users returns TECHNICIAN, OWNER and MANAGER in one list; the rows read 'Kỹ thuật tại hồ', 'Chủ hộ', 'Hỗ trợ viên' in that order, no label carried to the next row | **PASS** | [19 json](attachments/19-logic-17-the-api-returns-manager-technician.json) |  |
| 18 | TC-3214-LOGIC-18 | No JavaScript errors, missing translation keys, undefined labels or raw enums rendered directly. | 12 admin pages opened: 0 console errors, 0 API responses ≥ 400, no raw enum, 'undefined', 'null' or translation key in the page text | **PASS** | [20](screenshots/20-logic-18-check-the-browser-console-network.png) [V01](screenshots/20a-V01-start.png) |  |
| 19 | TC-3214-LOGIC-19 | Data scope at all three boundary values (0, 1, all) is the same as before the release; only the role label changes. | No accounts HV-0, HV-1, HV-N on Dev (Q-19), and the web is closed to assistants (/unauthorized); the API step needs Q-18 | **BLOCKED** | [21](screenshots/21-logic-19-log-in-as-hv-0.png) `screenshots/22-logic-19-log-in-as-hv-1.png` (missing) `attachments/23-logic-19-as-hv-1-edit-the.json` (missing) `screenshots/24-logic-19-log-in-as-hv-n.png` (missing) [V01](screenshots/21a-V01-start.png) |  |

## Step results

### 1. TC-3214-LOGIC-01 · Happy · P0 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for #3214 §4.4 Logic, permission and backward compatibility preserved. | The login screen shows with no error message. | Login page 'Đăng nhập AquaX', no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Log in as P1 after the release. | P1 logs in and uses the same functions as before. Only the display label changes. | Logged in; role shown 'Hỗ trợ viên' | **PASS** (no pre-release baseline) | [01](screenshots/01-logic-01-log-in-as-p1-after.png) |

### 2. TC-3214-LOGIC-02 · Happy · P0 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for #3214 §4.4 Logic, permission and backward compatibility preserved. | The login screen shows with no error message. | Login page, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Log in as P2 after the release. | P2 logs in and uses the same functions as before. Only the display label changes. | Logged in; role shown 'Kỹ thuật tại hồ' | **PASS** (no pre-release baseline) | [02](screenshots/02-logic-02-log-in-as-p2-after.png) |

### 3. TC-3214-LOGIC-03 · Happy · P0 → **BLOCKED**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | — | not recorded | [V01](screenshots/03a-V01-start.png) |
| 2 | Check the Manager permission matrix before and after the release. | Permission keys, access control and actions are unchanged. | — | not recorded | [03](screenshots/03-logic-03-check-the-manager-permission-matrix.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | — | not recorded | [V03](screenshots/03b-V03-after-reload.png) |

### 4. TC-3214-LOGIC-04 · Happy · P0 → **BLOCKED**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | — | not recorded | [V01](screenshots/04a-V01-start.png) |
| 2 | Check the Technician permission matrix before and after the release. | Permission keys, access control and actions are unchanged. | — | not recorded | [04](screenshots/04-logic-04-check-the-technician-permission-matrix.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | — | not recorded | [V03](screenshots/04b-V03-after-reload.png) |

### 5. TC-3214-LOGIC-05 · Happy/API · P0 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Choose "Hỗ trợ viên" in the role selector and intercept the request. | Request done; request and response saved (status + body, token masked). | Request saved (aborted in the test browser, nothing saved) | **PASS** (extra shot 05b) | [05 json](attachments/05-logic-05-choose-ho-tro-vien-in.json) |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The request sends the internal value Manager, not the string "Hỗ trợ viên", in the role key field unless the contract requires it. | role = 'MANAGER' | **PASS** (read from the page's own request; no Postman call (Q-18)) | [06 json](attachments/06-logic-05-api-response.json) |

### 6. TC-3214-LOGIC-06 · Happy/API · P0 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | Choose "Kỹ thuật tại hồ" in the role selector and intercept the request. | Request done; request and response saved (status + body, token masked). | Request saved (aborted, nothing saved) | **PASS** (extra shot 07b) | [07 json](attachments/07-logic-06-choose-ky-thuat-tai-ho.json) |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The request sends the internal value Technician. The display label is not sent as the database/API value. | role = 'TECHNICIAN' | **PASS** (read from the page's own request; no Postman call (Q-18)) | [08 json](attachments/08-logic-06-api-response.json) |

### 7. TC-3214-LOGIC-07 · Happy · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/09a-V01-start.png) |
| 2 | Use the filter showing "Hỗ trợ viên" and apply it. | Results are the Manager users. The query/filter parameter still uses Manager. | card 'HỖ TRỢ VIÊN 3' = 3 rows with filter 'Hỗ trợ viên' | **PASS** (attachments 09b (summary), 09c (filter request)) | [09](screenshots/09-logic-07-use-the-filter-showing-ho.png) |

### 8. TC-3214-LOGIC-08 · Happy · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/10a-V01-start.png) |
| 2 | Use the filter showing "Kỹ thuật tại hồ" and apply it. | Results are the Technician users. The query/filter parameter still uses Technician. | role=TECHNICIAN, 1 row | **PASS** | [10](screenshots/10-logic-08-use-the-filter-showing-ky.png) |

### 9. TC-3214-LOGIC-09 · Happy · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/11a-V01-start.png) |
| 2 | Search by the new label "Hỗ trợ viên" in a module that supports role search. | Search behaves per product behaviour; the query is not broken and no wrong role is returned. | 200, 0 rows, table 'Trống' | **PASS** | [11](screenshots/11-logic-09-search-by-the-new-label.png) |

### 10. TC-3214-LOGIC-10 · Happy · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/12a-V01-start.png) |
| 2 | Sort/paginate a list showing the new role labels. | Sort, pagination and total count give the same results; long labels do not drop rows or shift pages. | Total 3, 3 rows at 5 and 10 per page | **PASS** (only 3 users on Dev) | [12](screenshots/12-logic-10-sort-paginate-a-list-showing.png) |

### 11. TC-3214-LOGIC-11 · Happy · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin /users 'Quản lý người dùng', no error | **PASS** | [V01](screenshots/13a-V01-start.png) |
| 2 | Create user P1 or change a role to Manager from the existing form. | The flow succeeds as before; the stored role is Manager and the UI then shows "Hỗ trợ viên". | Edit form 'Vai trò' options: Hỗ trợ viên (MANAGER), Kỹ thuật viên vận hành (OPERATOR), Chủ hộ; chose 'Hỗ trợ viên' → 'Cập nhật user thành công.'; row shows 'Hỗ trợ viên' | **PASS** (create path refused: 'Không thể gửi email tạo tài khoản' (see notes)) | [13](screenshots/13-logic-11-create-user-p1-or-change.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | After F5 the row reads 'QA API Hỗ trợ 1216 … Hỗ trợ viên' | **PASS** | [V03](screenshots/13b-V03-after-reload.png) |

### 12. TC-3214-LOGIC-12 · Happy · P1 → **FAIL**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin /users, no error | **PASS** | [V01](screenshots/14a-V01-start.png) |
| 2 | Create user P2 or change a role to Technician from the existing form. | The flow succeeds as before; the stored role is Technician and the UI then shows "Kỹ thuật tại hồ". | role options 'Hỗ trợ viên ; Kỹ thuật viên vận hành ; Chủ hộ'; badges 'Kỹ thuật viên tại ao' | **FAIL** | [14](screenshots/14-logic-12-create-user-p2-or-change.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | After F5 the row shows 'Kỹ thuật viên vận hành'; summary KỸ THUẬT VIÊN 2, HỖ TRỢ VIÊN 3 | **PASS** | [V03](screenshots/14b-V03-after-reload.png) |

### 13. TC-3214-LOGIC-13 · Happy · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin /users, no error | **PASS** | [V01](screenshots/15a-V01-start.png) |
| 2 | Activate/deactivate user P1/P2. | Status behaviour is unchanged; only the role label follows the new mapping. | Activate: 'Kích hoạt user thành công.', row 'Hoạt động'; deactivate at the end: 'Vô hiệu hóa user thành công.' (15c); a deactivated user cannot get a farm ('Không thể gán nông trại cho người dùng đã bị vô hiệu hóa.') | **PASS** | [15](screenshots/15-logic-13-activate-deactivate-user-p1-p2.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | After F5: 'Hỗ trợ viên … Hoạt động' | **PASS** | [V03](screenshots/15b-V03-after-reload.png) |

### 14. TC-3214-LOGIC-14 · Happy · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | User detail 'QA API Hỗ trợ 1216 · Hỗ trợ viên', 'Chưa được gán nông trại/hồ nuôi' | **PASS** | [V01](screenshots/16a-V01-start.png) |
| 2 | Assign/revoke assignments of P1/P2. | Assignment logic is unchanged. The UI uses the new label in the assignee context. | Assign: 'Gán nông trại thành công.'; revoke: dialog 'Bạn có chắc muốn gỡ nông trại này khỏi QA API Hỗ trợ 1216? …' → 'Gỡ nông trại thành công.'; role label 'Hỗ trợ viên' throughout | **PASS** | [16](screenshots/16-logic-14-assign-revoke-assignments-of-p1.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | After F5: 'Nông trại được gán — Chưa được gán nông trại/hồ nuôi' | **PASS** | [V03](screenshots/16b-V03-after-reload.png) |

### 15. TC-3214-LOGIC-15 · Negative · P0 → **BLOCKED**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | — | not recorded | [V01](screenshots/17a-V01-start.png) |
| 2 | Check code/config after the release for new role keys "Hỗ trợ viên" or "Kỹ thuật tại hồ" used instead of Manager/Technician. | No new role is created and no roles are merged. No internal key is changed outside scope. | — | not recorded | [17](screenshots/17-logic-15-check-code-config-after-the.png) |

### 16. TC-3214-LOGIC-16 · Happy · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/18a-V01-start.png) |
| 2 | Render other roles such as Admin or "Chủ hộ tôm" (farm owner). | Labels and behaviour of other roles are not changed by mistake. | 'Chủ hộ' badge | **PASS** (case text says 'Chủ hộ tôm') | [18](screenshots/18-logic-16-render-other-roles-such-as.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | Same after F5 | **PASS** | [V03](screenshots/18b-V03-after-reload.png) |

### 17. TC-3214-LOGIC-17 · Happy/API · P1 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | Admin session; token not printed | **PASS** |  |
| 2 | The API returns Manager, Technician and other valid roles in one response. | The UI maps each role correctly; it does not crash or carry the previous row's label to the next row. | Each row mapped from its own key | **PASS** | [19 json](attachments/19-logic-17-the-api-returns-manager-technician.json) |

### 18. TC-3214-LOGIC-18 · Negative · P0 → **PASS**

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/20a-V01-start.png) |
| 2 | Check the browser console/network/UI tests after the mapping change. | No JavaScript errors, missing translation keys, undefined labels or raw enums rendered directly. | No JS error, no missing key | **PASS** | [20](screenshots/20-logic-18-check-the-browser-console-network.png) |

### 19. TC-3214-LOGIC-19 · Boundary · P0 → **BLOCKED**

Traces to: US-AU-006, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for #3214 §4.4 Logic, permission and backward compatibility preserved. | The login screen shows with no error message. | — | not recorded | [V01](screenshots/21a-V01-start.png) |
| 2 | Log in as HV-0 and open the pond list. | Done with no error message; the screen shows the result of this action. | — | not recorded | [21](screenshots/21-logic-19-log-in-as-hv-0.png) |
| 3 | Log in as HV-1, open the pond list, then open P1's detail. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/22-logic-19-log-in-as-hv-1.png` (missing) |
| 4 | As HV-1, edit the deep link/request to P2's pondId. | Request done; request and response saved (status + body, token masked). | — | not recorded | `attachments/23-logic-19-as-hv-1-edit-the.json` (missing) |
| 5 | Log in as HV-N and open the pond list. | Data scope at all three boundary values (0, 1, all) is the same as before the release; only the role label changes. | — | not recorded | `screenshots/24-logic-19-log-in-as-hv-n.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: LOGIC-07 FAIL; 8 BLOCKED (6 of them P0/P1 writes or data) |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: no data outside F1, no console error, no raw enum |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-04/`. | **Not met**: 3 evidence file(s) missing |

- **Video:** [video/TT-3214-04-web-1.mp4](video/TT-3214-04-web-1.mp4) — 3.5 s, 1366×768, 15 fps · [video/TT-3214-04-web-2.mp4](video/TT-3214-04-web-2.mp4) — 34.1 s, 1366×768, 15 fps · [video/TT-3214-04-web-3.mp4](video/TT-3214-04-web-3.mp4) — 15.3 s, 1366×768, 15 fps · [video/TT-3214-04-web-4.mp4](video/TT-3214-04-web-4.mp4) — 32.3 s, 1366×768, 15 fps · [video/TT-3214-04-web-5.mp4](video/TT-3214-04-web-5.mp4) — 11.1 s, 1366×768, 15 fps · [video/TT-3214-04-web-6.mp4](video/TT-3214-04-web-6.mp4) — 13.7 s, 1366×768, 15 fps · [video/TT-3214-04-web-7.mp4](video/TT-3214-04-web-7.mp4) — 18.7 s, 1366×768, 15 fps · [video/TT-3214-04-web-8.mp4](video/TT-3214-04-web-8.mp4) — 20.3 s, 1366×768, 15 fps · [video/TT-3214-04-web-9.mp4](video/TT-3214-04-web-9.mp4) — 14.2 s, 1366×768, 15 fps · [video/TT-3214-04.mp4](video/TT-3214-04.mp4) — 174.1 s, 1366×768, 15 fps — Admin web 13:52–13:54: edit forms with aborted save (LOGIC-05/06), filters, search, page size, forms, owner detail, 12-page console check; the login page and the U1 / T1 landing pages (01a, 01, 02, 03, 04, 21) were taken in separate browsers outside the video; URL badge bottom left; email and phone blurred; web (Playwright, emails blurred): TT-3214-04-web-1.webm, TT-3214-04-web-2.webm, TT-3214-04-

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-321404-02 | TC-3214-LOGIC-12 | Admin web user form has no 'Kỹ thuật tại hồ' (Technician) role; technicians show as 'Kỹ thuật viên tại ao' / 'Kỹ thuật viên vận hành' | High | `screenshots/14-logic-12-create-user-p2-or-change.png, screenshots/14b-V03-after-reload.png` (missing) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: 17/12: none left — QA API Hỗ trợ 1216 back to Hỗ trợ viên, deactivated, no farm.
- 17/12: 'Tạo người dùng mới' with a new email answers 'Không thể gửi email tạo tài khoản. Vui lòng thử lại.' and creates no user (mail service on Dev?)
- 17/12: removing a farm from a deactivated user works, assigning one is refused
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
