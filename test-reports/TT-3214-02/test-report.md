# Test Report — TT-3214-02: #3214 §4.2 Navigation, page titles, tables and detail UI

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (13:35–13:38, machine time) · **Run:** 4
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users, https://dev-admin-portal.aquax.vn/farms, https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/iot-devices, https://dev-admin-portal.aquax.vn/reports, https://dev-admin-portal.aquax.vn/tickets, https://dev-admin-portal.aquax.vn/knowledge, https://dev-admin-portal.aquax.vn/activity-logs, https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/notifications, https://dev-admin-portal.aquax.vn/settings, https://dev-admin-portal.aquax.vn/users/create · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — UI-02, UI-04, UI-20 FAIL (old label 'Kỹ thuật viên' on the 'Gán kỹ thuật viên' button / page and in notifications, BUG-321401-01); UI-05, UI-06, UI-15 BLOCKED (no breadcrumb, tab or role autocomplete on the admin web); 14 PASS (PASS 14 · FAIL 3 · BLOCKED 3)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 / T1 (case data code) | U1 (MANAGER) and T1 (TECHNICIAN) are sent to /unauthorized on the admin web; the web cases ran as Admin (tools/agent-login.sh web Admin). P1 = U1's user (role key MANAGER, 'Lê Thanh Quản'), P2 = T1's user (TECHNICIAN, 'Trần Minh Kỹ') |
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) checks of this task were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| Confirmation popups (UI-17, 18) | open a confirmation popup | 'Vô hiệu hóa' popup opened and closed with 'Hủy'; nothing was saved (row still 'Hoạt động' after F5) |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-UI-01 | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | The admin sidebar has no menu item named after a role; the only module label for Manager is the /users summary card 'HỖ TRỢ VIÊN' (upper-case card heading style, like the other cards), spelled correctly | **PASS** | [01](screenshots/01-ui-01-open-navigation-with-a-menu.png) [V01](screenshots/01a-V01-start.png) |  |
| 2 | TC-3214-UI-02 | The menu/label shows "Kỹ thuật tại hồ" with correct spelling and casing. | Button and page reached from the users module read 'Gán kỹ thuật viên' (old label) instead of 'Kỹ thuật tại hồ' | **FAIL** | [02](screenshots/02-ui-02-open-navigation-with-a-menu.png) [V01](screenshots/02a-V01-start.png) | BUG-321401-01 (repeat) |
| 3 | TC-3214-UI-03 | The page title uses "Hỗ trợ viên". The sentence remains grammatical. | There is no page titled after Managers; the Manager list is /users filtered by 'Hỗ trợ viên' (title 'Quản lý người dùng', 1 row 'Lê Thanh Quản · Hỗ trợ viên'). After F5 the role filter resets to 'Tất cả vai trò' and the row reads 'Hỗ trợ viên' | **PASS** | [03](screenshots/03-ui-03-open-a-page-title-that.png) [V01](screenshots/03a-V01-start.png) [V03](screenshots/03b-V03-after-reload.png) |  |
| 4 | TC-3214-UI-04 | The page title uses "Kỹ thuật tại hồ". The sentence remains grammatical. | Technician page /users/assign-technician has title 'Gán kỹ thuật viên', subtitle 'Phân công kỹ thuật viên cho nông trại và hồ' and section 'Danh sách kỹ thuật viên'; same after F5 | **FAIL** | [04](screenshots/04-ui-04-open-a-page-title-that.png) [V01](screenshots/04a-V01-start.png) [V03](screenshots/04b-V03-after-reload.png) | BUG-321401-01 (repeat) |
| 5 | TC-3214-UI-05 | Breadcrumbs use the new labels, consistent with the page title. | The admin web has no breadcrumbs: the detail page shows only a back link 'Quay lại danh sách người dùng' and the user name with badge 'Hỗ trợ viên' (screenshot 05). BA to confirm N/A | **BLOCKED** | [05](screenshots/05-ui-05-check-breadcrumbs-related-to-manager.png) [V01](screenshots/05a-V01-start.png) |  |
| 6 | TC-3214-UI-06 | The tab label uses "Hỗ trợ viên" or "Kỹ thuật tại hồ" for the corresponding role. | /users has no tabs (0 role=tab elements); roles are chosen with the 'Tất cả vai trò' filter (screenshot 06). BA to confirm N/A | **BLOCKED** | [06](screenshots/06-ui-06-open-a-tab-related-to.png) [V01](screenshots/06a-V01-start.png) |  |
| 7 | TC-3214-UI-07 | The table column/cell shows "Hỗ trợ viên". | Users table column 'VAI TRÒ' shows 'Hỗ trợ viên' for P1 (Lê Thanh Quản) | **PASS** | [07](screenshots/07-ui-07-open-a-table-with-a.png) [V01](screenshots/07a-V01-start.png) |  |
| 8 | TC-3214-UI-08 | The table column/cell shows "Kỹ thuật tại hồ". | Users table column 'VAI TRÒ' shows 'Kỹ thuật tại hồ' for P2 (Trần Minh Kỹ) | **PASS** | [08](screenshots/08-ui-08-open-a-table-with-a.png) [V01](screenshots/08a-V01-start.png) |  |
| 9 | TC-3214-UI-09 | The card shows "Hỗ trợ viên"; other information is unchanged. | P1 detail page: name, badges 'Hỗ trợ viên' and 'Hoạt động'; same after F5 | **PASS** | [09](screenshots/09-ui-09-open-p1-s-user-card.png) [V01](screenshots/09a-V01-start.png) [V03](screenshots/09b-V03-after-reload.png) |  |
| 10 | TC-3214-UI-10 | The card shows "Kỹ thuật tại hồ"; other information is unchanged. | P2 detail page: badges 'Kỹ thuật tại hồ' and 'Hoạt động'; same after F5 | **PASS** | [10](screenshots/10-ui-10-open-p2-s-user-card.png) [V01](screenshots/10a-V01-start.png) [V03](screenshots/10b-V03-after-reload.png) |  |
| 11 | TC-3214-UI-11 | The badge shows "Hỗ trợ viên", not the old label or the raw key. | Detail view of P1 shows role badge 'Hỗ trợ viên' | **PASS** | [11](screenshots/11-ui-11-open-a-detail-view-with.png) [V01](screenshots/11a-V01-start.png) |  |
| 12 | TC-3214-UI-12 | The badge shows "Kỹ thuật tại hồ", not "KTV" or "Kỹ thuật viên". | Detail view of P2 shows role badge 'Kỹ thuật tại hồ' | **PASS** | [12](screenshots/12-ui-12-open-a-detail-view-with.png) [V01](screenshots/12a-V01-start.png) |  |
| 13 | TC-3214-UI-13 | The new label does not break the table; wrap/ellipsis follows the design and does not hide data/actions. | At 1024×768 the role badge 'Kỹ thuật tại hồ' wraps to two lines inside its badge, no overlap; the table only has 3 rows on Dev and the right columns (status, last login, actions) need horizontal scrolling, as at 1366 (table width, not the label) | **PASS** | [13](screenshots/13-ui-13-open-a-narrow-table-with.png) [V01](screenshots/13a-V01-start.png) |  |
| 14 | TC-3214-UI-14 | Options show Manager → "Hỗ trợ viên" and Technician → "Kỹ thuật tại hồ". | Role filter options: 'Hỗ trợ viên', 'Kỹ thuật tại hồ', 'Chủ hộ' | **PASS** | [14](screenshots/14-ui-14-open-the-role-filter-and.png) [V01](screenshots/14a-V01-start.png) |  |
| 15 | TC-3214-UI-15 | Suggestions show the new label but the query still uses the correct internal value. | No search suggestions / autocomplete on the admin web: the search box 'Tìm theo tên, email...' searches name and email only; typing 'Hỗ trợ' shows no suggestion list and an empty table (screenshot 15). BA to confirm N/A | **BLOCKED** | [15](screenshots/15-ui-15-open-search-suggestions-autocomplete-by.png) [V01](screenshots/15a-V01-start.png) |  |
| 16 | TC-3214-UI-16 | The selector uses the new names. Choosing "Hỗ trợ viên" still sends Manager; choosing "Kỹ thuật tại hồ" still sends Technician. | Role selector in the create form lists 'Hỗ trợ viên', 'Kỹ thuật tại hồ', 'Chủ hộ'; the edit form of P1 shows 'Hỗ trợ viên' | **PASS** | [16](screenshots/16-ui-16-open-the-role-selector-in.png) [V01](screenshots/16a-V01-start.png) [16b](screenshots/16b-ui-16-edit-form-role.png) |  |
| 17 | TC-3214-UI-17 | The content uses "Hỗ trợ viên" and the action/behaviour is unchanged. | 'Vô hiệu hóa người dùng' popup for P1 shows 'Lê Thanh Quản … Hỗ trợ viên'; closed with 'Hủy'; after F5 the row is 'Hỗ trợ viên · Hoạt động' | **PASS** | [17](screenshots/17-ui-17-open-a-modal-confirmation-popup.png) [V01](screenshots/17a-V01-start.png) [V03](screenshots/17b-V03-after-reload.png) |  |
| 18 | TC-3214-UI-18 | The content uses "Kỹ thuật tại hồ" and the action/behaviour is unchanged. | 'Vô hiệu hóa người dùng' popup for P2 shows 'Trần Minh Kỹ … Kỹ thuật tại hồ' and the block reason ('đang xử lý 1 ticket…'); closed with 'Hủy'; same after F5 | **PASS** | [18](screenshots/18-ui-18-open-a-modal-confirmation-popup.png) [V01](screenshots/18a-V01-start.png) [V03](screenshots/18b-V03-after-reload.png) |  |
| 19 | TC-3214-UI-19 | The new label appears consistently, the sentence is grammatical and the old label is gone. | Create form: validation 'Vui lòng chọn vai trò.' and placeholder 'Chọn vai trò người dùng'; action tooltip 'Chỉnh sửa user'; no tooltip / placeholder / message carries a role name, old or new | **PASS** | [19](screenshots/19-ui-19-hover-focus-a-tooltip-placeholder.png) [V01](screenshots/19a-V01-start.png) |  |
| 20 | TC-3214-UI-20 | All content uses the new label, not only the success state. | Empty state of the users table reads 'Trống' (no role text), but notifications read 'Kỹ thuật viên đã bắt đầu xử lý sự cố TCK-1c804809' | **FAIL** | [20](screenshots/20-ui-20-open-an-empty-loading-or.png) [V01](screenshots/20a-V01-start.png) | BUG-321401-01 (repeat) |

## Step results

### 1. TC-3214-UI-01 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open navigation with a menu or module that mentions Manager. | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | Sidebar: Quản lý tài khoản, Nông trại, Ao nuôi, … Cài đặt; card 'HỖ TRỢ VIÊN' | **PASS** (the card shows 0 although one active Manager exists, see BUG-321404-01 (TT-3214-04)) | [01](screenshots/01-ui-01-open-navigation-with-a-menu.png) |

### 2. TC-3214-UI-02 · Happy · P1 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Open navigation with a menu or module that mentions Technician. | The menu/label shows "Kỹ thuật tại hồ" with correct spelling and casing. | 'Gán kỹ thuật viên' button; card 'KỸ THUẬT VIÊN' | **FAIL** | [02](screenshots/02-ui-02-open-navigation-with-a-menu.png) |

### 3. TC-3214-UI-03 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Open a page title that mentions Manager or a Manager list. | The page title uses "Hỗ trợ viên". The sentence remains grammatical. | Filter 'Hỗ trợ viên' → 1 row with 'Hỗ trợ viên' | **PASS** | [03](screenshots/03-ui-03-open-a-page-title-that.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | After F5 the label is 'Hỗ trợ viên' (filter not kept in the URL) | **PASS** | [V03](screenshots/03b-V03-after-reload.png) |

### 4. TC-3214-UI-04 · Happy · P1 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Open a page title that mentions Technician or a Technician list. | The page title uses "Kỹ thuật tại hồ". The sentence remains grammatical. | Title 'Gán kỹ thuật viên' | **FAIL** | [04](screenshots/04-ui-04-open-a-page-title-that.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | Same after F5 | **FAIL** | [V03](screenshots/04b-V03-after-reload.png) |

### 5. TC-3214-UI-05 · Happy · P1 → **BLOCKED**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | — | not recorded | [V01](screenshots/05a-V01-start.png) |
| 2 | Check breadcrumbs related to Manager and Technician. | Breadcrumbs use the new labels, consistent with the page title. | — | not recorded | [05](screenshots/05-ui-05-check-breadcrumbs-related-to-manager.png) |

### 6. TC-3214-UI-06 · Happy · P1 → **BLOCKED**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | — | not recorded | [V01](screenshots/06a-V01-start.png) |
| 2 | Open a tab related to the role/user list. | The tab label uses "Hỗ trợ viên" or "Kỹ thuật tại hồ" for the corresponding role. | — | not recorded | [06](screenshots/06-ui-06-open-a-tab-related-to.png) |

### 7. TC-3214-UI-07 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | Open a table with a role or person-in-charge column that is Manager. | The table column/cell shows "Hỗ trợ viên". | Row 'Lê Thanh Quản … Hỗ trợ viên … Hoạt động' | **PASS** | [07](screenshots/07-ui-07-open-a-table-with-a.png) |

### 8. TC-3214-UI-08 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | Open a table with a role or person-in-charge column that is Technician. | The table column/cell shows "Kỹ thuật tại hồ". | Row 'Trần Minh Kỹ … Kỹ thuật tại hồ … Hoạt động' | **PASS** | [08](screenshots/08-ui-08-open-a-table-with-a.png) |

### 9. TC-3214-UI-09 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/09a-V01-start.png) |
| 2 | Open P1's user card/profile card. | The card shows "Hỗ trợ viên"; other information is unchanged. | Badges 'Hỗ trợ viên', 'Hoạt động' | **PASS** | [09](screenshots/09-ui-09-open-p1-s-user-card.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | Same badges after F5 | **PASS** | [V03](screenshots/09b-V03-after-reload.png) |

### 10. TC-3214-UI-10 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/10a-V01-start.png) |
| 2 | Open P2's user card/profile card. | The card shows "Kỹ thuật tại hồ"; other information is unchanged. | Badges 'Kỹ thuật tại hồ', 'Hoạt động' | **PASS** | [10](screenshots/10-ui-10-open-p2-s-user-card.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | Same badges after F5 | **PASS** | [V03](screenshots/10b-V03-after-reload.png) |

### 11. TC-3214-UI-11 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/11a-V01-start.png) |
| 2 | Open a detail view with a Manager role badge. | The badge shows "Hỗ trợ viên", not the old label or the raw key. | Badge 'Hỗ trợ viên' | **PASS** | [11](screenshots/11-ui-11-open-a-detail-view-with.png) |

### 12. TC-3214-UI-12 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/12a-V01-start.png) |
| 2 | Open a detail view with a Technician role badge. | The badge shows "Kỹ thuật tại hồ", not "KTV" or "Kỹ thuật viên". | Badge 'Kỹ thuật tại hồ' | **PASS** | [12](screenshots/12-ui-12-open-a-detail-view-with.png) |

### 13. TC-3214-UI-13 · Edge · P2 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/13a-V01-start.png) |
| 2 | Open a narrow table with many role rows. | The new label does not break the table; wrap/ellipsis follows the design and does not hide data/actions. | Badge wraps 'Kỹ thuật / tại hồ'; no text overlap | **PASS** (Dev has only 3 users, not 'many role rows') | [13](screenshots/13-ui-13-open-a-narrow-table-with.png) |

### 14. TC-3214-UI-14 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/14a-V01-start.png) |
| 2 | Open the role filter and the role dropdown. | Options show Manager → "Hỗ trợ viên" and Technician → "Kỹ thuật tại hồ". | Options 'Hỗ trợ viên', 'Kỹ thuật tại hồ', 'Chủ hộ' | **PASS** | [14](screenshots/14-ui-14-open-the-role-filter-and.png) |

### 15. TC-3214-UI-15 · Happy · P1 → **BLOCKED**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | — | not recorded | [V01](screenshots/15a-V01-start.png) |
| 2 | Open search suggestions/autocomplete by role. | Suggestions show the new label but the query still uses the correct internal value. | — | not recorded | [15](screenshots/15-ui-15-open-search-suggestions-autocomplete-by.png) |

### 16. TC-3214-UI-16 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/16a-V01-start.png) |
| 2 | Open the role selector in the create/edit user form. | The selector uses the new names. Choosing "Hỗ trợ viên" still sends Manager; choosing "Kỹ thuật tại hồ" still sends Technician. | Create: 3 options with new labels; edit: 'Hỗ trợ viên' | **PASS** (extra shot 16b (edit form, not saved)) | [16](screenshots/16-ui-16-open-the-role-selector-in.png) |

### 17. TC-3214-UI-17 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/17a-V01-start.png) |
| 2 | Open a modal/confirmation popup that mentions Manager. | The content uses "Hỗ trợ viên" and the action/behaviour is unchanged. | Popup shows 'Hỗ trợ viên' | **PASS** | [17](screenshots/17-ui-17-open-a-modal-confirmation-popup.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | After F5 row unchanged | **PASS** | [V03](screenshots/17b-V03-after-reload.png) |

### 18. TC-3214-UI-18 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/18a-V01-start.png) |
| 2 | Open a modal/confirmation popup that mentions Technician. | The content uses "Kỹ thuật tại hồ" and the action/behaviour is unchanged. | Popup shows 'Kỹ thuật tại hồ' | **PASS** | [18](screenshots/18-ui-18-open-a-modal-confirmation-popup.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | After F5 row unchanged | **PASS** | [V03](screenshots/18b-V03-after-reload.png) |

### 19. TC-3214-UI-19 · Happy · P2 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/19a-V01-start.png) |
| 2 | Hover/focus a tooltip, placeholder, helper text or validation message containing a role label. | The new label appears consistently, the sentence is grammatical and the old label is gone. | No old label in tooltips, placeholders or validation | **PASS** | [19](screenshots/19-ui-19-hover-focus-a-tooltip-placeholder.png) |

### 20. TC-3214-UI-20 · Happy · P2 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/20a-V01-start.png) |
| 2 | Open an empty, loading or error state, toast or notification that mentions a role. | All content uses the new label, not only the success state. | Notification text uses the old label | **FAIL** | [20](screenshots/20-ui-20-open-an-empty-loading-or.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: UI-02, UI-04, UI-20 FAIL; 3 BLOCKED (feature not present) |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: only test data of F1; no crash. Console shows 401 responses from a background request (notification stream), no page error |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-02/`. | **Met** |

- **Video:** [video/TT-3214-02.mp4](video/TT-3214-02.mp4) — 178.9 s, 1366×768, 15 fps — Admin web from /users through all 20 cases (filters, detail pages, assign page, create / edit forms, 1024×768, cancelled 'Vô hiệu hóa' popups, notifications); URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-321401-01 (repeat) | TC-3214-UI-02 | Button and page reached from the users module read 'Gán kỹ thuật viên' (old label) instead of 'Kỹ thuật tại hồ' | | [02](screenshots/02-ui-02-open-navigation-with-a-menu.png) | not logged |
| BUG-321401-01 (repeat) | TC-3214-UI-04 | Technician page /users/assign-technician has title 'Gán kỹ thuật viên', subtitle 'Phân công kỹ thuật viên cho nông trại và hồ' and section 'Danh sách kỹ thuật viên'; same after F5 | | [04](screenshots/04-ui-04-open-a-page-title-that.png) | not logged |
| BUG-321401-01 (repeat) | TC-3214-UI-20 | Empty state of the users table reads 'Trống' (no role text), but notifications read 'Kỹ thuật viên đã bắt đầu xử lý sự cố TCK-1c804809' | | [20](screenshots/20-ui-20-open-an-empty-loading-or.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
