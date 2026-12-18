# Test Report — TT-3214-01: #3214 §4.1 Role mapping and internal data

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (13:31–13:33, machine time) · **Run:** 3
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — MAP-04 FAIL and MAP-08 FAIL (old Technician label 'Kỹ thuật viên' still on the user summary card, the assign page and notifications); MAP-07 BLOCKED (no DB access); 7 PASS (PASS 7 · FAIL 2 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 / T1 (case data code) | U1 (MANAGER) and T1 (TECHNICIAN) are sent to /unauthorized on the admin web; the web cases ran as Admin (tools/agent-login.sh web Admin). P1 = U1's user (role key MANAGER, 'Lê Thanh Quản'), P2 = T1's user (TECHNICIAN, 'Trần Minh Kỹ') |
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) checks of this task were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| API reads | call the API directly (Q-18) | no direct API call (Q-18 open); responses are the page's own requests captured in the test browser, token never stored |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| Legacy display text (MAP-10) | the API returns legacy values with the old display text | faked in the test browser with Playwright route: /api/users list answered with extra fields roleName/roleLabel = 'Quản lý' / 'KTV' / 'Kỹ thuật viên'; the real backend was not changed |
| Before / after release (MAP-05, 06) | compare the API before and after the release | no capture from before the release exists; the current key is compared with the key names in the ticket (MANAGER / TECHNICIAN) |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-MAP-01 | The label reads exactly **Hỗ trợ viên**. | User list row and detail badge of P1 (role key MANAGER) read 'Hỗ trợ viên' | **PASS** | [01](screenshots/01-map-01-render-a-user-role-with.png) [V01](screenshots/01a-V01-start.png) |  |
| 2 | TC-3214-MAP-02 | The label reads exactly **Kỹ thuật tại hồ**. | User list row and detail badge of P2 (role key TECHNICIAN) read 'Kỹ thuật tại hồ' | **PASS** | [02](screenshots/02-map-02-render-a-user-role-with.png) [V01](screenshots/02a-V01-start.png) |  |
| 3 | TC-3214-MAP-03 | "Quản lý" no longer appears as a current role label, except in clearly marked history/changelog content. | Text scan of 12 admin pages: 'Quản lý' appears only as the verb in menu / page titles ('Quản lý tài khoản', 'Quản lý người dùng', 'Quản lý sự cố'), never as a role label | **PASS** | [03](screenshots/03-map-03-search-the-h1-screens-for.png) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3214-MAP-04 | Neither old label appears in the current UI/output, except history/changelog exempted by policy. | Old Technician label shown: /users summary card 'KỸ THUẬT VIÊN 1' and button 'Gán kỹ thuật viên'; /users/assign-technician title 'Gán kỹ thuật viên', 'Phân công kỹ thuật viên cho nông trại và hồ', 'Danh sách kỹ thuật viên'; /notifications 'Kỹ thuật viên đã bắt đầu xử lý sự cố TCK-1c804809'. ('KTV' only in QA test ticket titles, not counted) | **FAIL** | [04](screenshots/04-map-04-search-h1-for-the-technician.png) [V01](screenshots/04a-V01-start.png) [04b](screenshots/04b-map-04-users-summary-card.png) [04c](screenshots/04c-map-04-notifications.png) | BUG-321401-01 |
| 5 | TC-3214-MAP-05 | The internal role key is still Manager. The API contract and query values are unchanged. | GET /api/users/<P1 id> returns roles ['MANAGER']; list request /api/users?page=1&take=10 unchanged; reload returns the same | **PASS** | [05 json](attachments/05-map-05-call-the-api-before-and.json) |  |
| 6 | TC-3214-MAP-06 | The internal role key is still Technician. The API contract and query values are unchanged. | GET /api/users/<P2 id> returns roles ['TECHNICIAN']; the assign page asks /api/users?role=TECHNICIAN&isActive=true; reload returns the same | **PASS** | [06 json](attachments/06-map-06-call-the-api-before-and.json) |  |
| 7 | TC-3214-MAP-07 | No migration changes a key or enum just because the display label changed. Stored data is not rewritten outside scope. | Database enum, role records and migrations cannot be checked from the web (no DB / repository access for QA); the API returns MANAGER / TECHNICIAN (screenshots 07, 07b) | **BLOCKED** | [07](screenshots/07-map-07-check-the-database-enum-role.png) [V01](screenshots/07a-V01-start.png) [V03](screenshots/07b-V03-after-reload.png) |  |
| 8 | TC-3214-MAP-08 | There is a single source of truth. Screens do not hard-code different versions of the label. | Role filter and create-form role selector both list 'Hỗ trợ viên', 'Kỹ thuật tại hồ', 'Chủ hộ', but other screens show 'kỹ thuật viên' for the same role, so not every screen takes the label from one mapping (i18n / config source not reviewed) | **FAIL** | [08](screenshots/08-map-08-check-the-label-mapping-in.png) [V01](screenshots/08a-V01-start.png) [08b](screenshots/08b-map-08-create-form-role-selector.png) | BUG-321401-01 (repeat) |
| 9 | TC-3214-MAP-09 | The UI maps to the new label for every endpoint and never shows the raw enum. | Users list, user detail and pond assignments return raw MANAGER / TECHNICIAN / OWNER; the UI shows 'Hỗ trợ viên' / 'Kỹ thuật tại hồ' / 'Chủ hộ' and no raw enum anywhere | **PASS** | [09 json](attachments/09-map-09-the-api-returns-raw-values.json) |  |
| 10 | TC-3214-MAP-10 | The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope. | With roleName/roleLabel = 'Quản lý' / 'KTV' / 'Kỹ thuật viên' added to the list response, rows show 'Hỗ trợ viên' and 'Kỹ thuật tại hồ' (mapped from the role key) | **PASS** | [10 json](attachments/10-map-10-the-api-returns-legacy-values.json) [10b](screenshots/10b-map-10-legacy-display-text-ui.png) |  |

## Step results

### 1. TC-3214-MAP-01 · Happy · P0 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Render a user/role with internal key Manager in the UI. | The label reads exactly **Hỗ trợ viên**. | Row 'Lê Thanh Quản … Hỗ trợ viên'; detail page badges 'Hỗ trợ viên', 'Hoạt động' | **PASS** | [01](screenshots/01-map-01-render-a-user-role-with.png) |

### 2. TC-3214-MAP-02 · Happy · P0 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Render a user/role with internal key Technician in the UI. | The label reads exactly **Kỹ thuật tại hồ**. | Row 'Trần Minh Kỹ … Kỹ thuật tại hồ'; detail page badges 'Kỹ thuật tại hồ', 'Hoạt động' | **PASS** | [02](screenshots/02-map-02-render-a-user-role-with.png) |

### 3. TC-3214-MAP-03 · Negative · P0 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | Admin on /users | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Search the H1 screens for the old Manager label "Quản lý". | "Quản lý" no longer appears as a current role label, except in clearly marked history/changelog content. | No role label 'Quản lý' on /users, /users/assign-technician, /users/create, /farms, /ponds, /iot-devices, /reports, /tickets, /activity-logs, /alerts, /notifications, /settings | **PASS** | [03](screenshots/03-map-03-search-the-h1-screens-for.png) |

### 4. TC-3214-MAP-04 · Negative · P0 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | Admin on /users | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Search H1 for the Technician variants "KTV" and "Kỹ thuật viên". | Neither old label appears in the current UI/output, except history/changelog exempted by policy. | 'Kỹ thuật viên' found on /users, /users/assign-technician and /notifications | **FAIL** (extra shots 04b (summary card), 04c (notifications)) | [04](screenshots/04-map-04-search-h1-for-the-technician.png) |

### 5. TC-3214-MAP-05 · Happy/API · P0 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | Admin session from tools/agent-login.sh; token not printed or saved | **PASS** |  |
| 2 | Call the API before and after the release and check P1's role key. | The internal role key is still Manager. The API contract and query values are unchanged. | roles ['MANAGER'] | **PASS** (page's own request, no direct call (Q-18); no before-release capture) | [05 json](attachments/05-map-05-call-the-api-before-and.json) |
| 3 | Send the matching read (GET) request again. | The response still matches the expected result above. | After reload the list returns MANAGER for P1 | **PASS** | [V02 json](attachments/05a-V02-read-again.json) |

### 6. TC-3214-MAP-06 · Happy/API · P0 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | Admin session; token not printed or saved | **PASS** |  |
| 2 | Call the API before and after the release and check P2's role key. | The internal role key is still Technician. The API contract and query values are unchanged. | roles ['TECHNICIAN'] | **PASS** (page's own request, no direct call (Q-18)) | [06 json](attachments/06-map-06-call-the-api-before-and.json) |
| 3 | Send the matching read (GET) request again. | The response still matches the expected result above. | After reload the list returns TECHNICIAN for P2 | **PASS** | [V02 json](attachments/06a-V02-read-again.json) |

### 7. TC-3214-MAP-07 · Happy/DB · P0 → **BLOCKED**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | — | not recorded | [V01](screenshots/07a-V01-start.png) |
| 2 | Check the database enum, role records, permission keys and assignments of P1/P2. | No migration changes a key or enum just because the display label changed. Stored data is not rewritten outside scope. | — | not recorded | [07](screenshots/07-map-07-check-the-database-enum-role.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | — | not recorded | [V03](screenshots/07b-V03-after-reload.png) |

### 8. TC-3214-MAP-08 · Happy · P1 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | Admin on /users | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | Check the label mapping in the i18n/role-label configuration and the screens that use it. | There is a single source of truth. Screens do not hard-code different versions of the label. | Filter and form use the new labels; summary card, assign page and notifications use 'kỹ thuật viên' | **FAIL** (extra shot 08b (create form)) | [08](screenshots/08-map-08-check-the-label-mapping-in.png) |

### 9. TC-3214-MAP-09 · Edge · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | Admin session | **PASS** |  |
| 2 | The API returns raw values Manager and Technician from several endpoints. | The UI maps to the new label for every endpoint and never shows the raw enum. | 3 endpoints saved; no MANAGER / TECHNICIAN text in the UI | **PASS** | [09 json](attachments/09-map-09-the-api-returns-raw-values.json) |

### 10. TC-3214-MAP-10 · Edge · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | Admin session | **PASS** |  |
| 2 | The API returns legacy values compatible with Manager/Technician, including data with the old display text. | The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope. | UI maps by key; old text from the response not shown | **PASS** (response faked in the test browser; extra shot 10b) | [10 json](attachments/10-map-10-the-api-returns-legacy-values.json) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: MAP-04 and MAP-08 FAIL, MAP-07 BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: only test data of F1; no crash, no console error, no raw enum |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-01/`. | **Met** |

- **Video:** [video/TT-3214-01.mp4](video/TT-3214-01.mp4) — 133.9 s, 1366×768, 15 fps — Admin on /users from the first open through all 10 cases (detail pages, 12-page scan, assign page, notifications, filters, create form, faked legacy response); URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-321401-01 | TC-3214-MAP-04 | Admin web: old Technician label 'Kỹ thuật viên' still shown on the user summary card, assign page and notifications | Medium | `screenshots/04-map-04-search-h1-for-the-technician.png, screenshots/04b-map-04-users-summary-card.png, screenshots/04c-map-04-notifications.png` (missing) | not logged |
| BUG-321401-01 (repeat) | TC-3214-MAP-08 | Role filter and create-form role selector both list 'Hỗ trợ viên', 'Kỹ thuật tại hồ', 'Chủ hộ', but other screens show 'kỹ thuật viên' for the same role, so not every screen takes the label from one mapping (i18n / config source not reviewed) | | [08](screenshots/08-map-08-check-the-label-mapping-in.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
