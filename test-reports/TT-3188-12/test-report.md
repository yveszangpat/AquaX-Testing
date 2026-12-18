# Test Report — TT-3188-12: #3188 §4.12 Detail drawers

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (11:36–11:45, machine time) · **Run:** 6
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — P0 DRAWER-08 FAIL: a reopened pond drawer shows cached data without asking the backend (BUG-318812-01); DRAWER-01/02 FAIL (farm drawer crashes, BUG-318807-01); DRAWER-07 FAIL at F5 (BUG-318804-01); P0 DRAWER-09 BLOCKED; 03, 04, 05, 06, 10 PASS (PASS 6 · FAIL 4)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 | U1 (MANAGER) is sent from /dashboard to /unauthorized (01b); the cases ran as O1, the only role that opens the owner Dashboard |
| Data set | F1, P1/P2 of U1, P3 not of U1, A1 | F1 = Thanh Chiêm Aqua Farm; pond drawer = Ao Thanh Chiêm 01; device drawer = Bơm dev2; alert drawer = ALT-MVT33U0B (A1 not defined, Q-19); no pond outside O1's scope |
| Deleted / revoked / failing drawer (08, 10) | object deleted or API fails | pond detail answered 404 / 403 / 500 by a Playwright route in the test browser; nothing deleted in Dev |
| Login email / URL | no login email; address bar visible | account email blurred; technician email/phone replaced in attachments; URL badge bottom left |
| Smoke gate | TT-SMOKE passed | TT-SMOKE partial; tester switched to web only |
| Scope cases (17/12) | F3 / P4 from Q-19 (O2's farm) | BA answer 17/12 (Q-18 approved, GET only on QA accounts): used existing out-of-scope QA data instead: F3 = 'Trại thử Operator (xoá sau khi test)' (QA farm, no owner, pond P4 'Ao thử 1'), plus closed farm 'QA-Farm ngoài phạm vi' |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-DRAWER-01 | Shows name, identifier, total ponds, ponds by status and F1's pond list. | click farm card → '404 Không tìm thấy trang' (screenshot 01-drawer-01-open-the-farm-detail-drawer.png) | **FAIL** | [01](screenshots/01-drawer-01-open-the-farm-detail-drawer.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-drawer-01-u1-dashboard-unauthorized.png) | BUG-318807-01 (repeat) |
| 2 | TC-3188-DRAWER-02 | Only F1's ponds; shows the main issue/status if any. | click farm card → '404 Không tìm thấy trang' (screenshot 02-drawer-02-check-the-pond-list-in.png) | **FAIL** | [02](screenshots/02-drawer-02-check-the-pond-list-in.png) [V01](screenshots/02a-V01-start.png) | BUG-318807-01 (repeat) |
| 3 | TC-3188-DRAWER-03 | Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design. | Pond drawer (from the pond table): status, problem, assignee, crop (Tôm thẻ chân trắng, 27/9/26, ngày 78…), last feeding, water quality, active alerts, connected devices, open incidents | **PASS** | [03](screenshots/03-drawer-03-open-the-pond-detail-drawer.png) [V01](screenshots/03a-V01-start.png) [03b](screenshots/03b-drawer-03-open-incidents-17-12.png) [03b](screenshots/03b-drawer-03-pond-drawer-bottom.png) |  |
| 4 | TC-3188-DRAWER-04 | Value/unit/time/status match the pond and sensor mapping. | Water: pH 7.9 pH, DO 4.2 mg/L, Độ mặn 12.4 ppt, ORP 236 mV, Kiềm 118 mg/L, Nhiệt độ 29.1 °C, measured 11:36–11:37 29/10/26 (= 04:36Z), thresholds — same as the pond detail response and the pond table | **PASS** | [04](screenshots/04-drawer-04-check-water-data-in-the.png) [V01](screenshots/04a-V01-start.png) |  |
| 5 | TC-3188-DRAWER-05 | Correct device, status, heartbeat, last data, issue and related pond. | Device drawer for Bơm dev2: code, name, type, connection OFFLINE, power ON, heartbeat '-', last data 12:10 29/10/26, last incident 'Thiết bị offline từ 12:10 29/10/26', pond Ao Thanh Chiêm 01 | **PASS** | [05](screenshots/05-drawer-05-open-the-device-status-drawer.png) [V01](screenshots/05a-V01-start.png) |  |
| 6 | TC-3188-DRAWER-06 | Correct severity, title, pond, metric/value/threshold, status and timestamps. | Alert drawer ALT-MVT33U0B: level, title, pond, farm, metric/value/threshold ('-' for a device alert), status, 'Phát sinh 12:10 29/10/26', 'Cập nhật 12:45 29/10/26', history | **PASS** | [06](screenshots/06-drawer-06-open-the-alert-detail-drawer.png) [V01](screenshots/06a-V01-start.png) |  |
| 7 | TC-3188-DRAWER-07 | The drawer closes; Dashboard filters are kept. | after F5 filters reset to 'Tất cả trang trại / Hôm nay / Tất cả' (screenshot 07-drawer-07-close-each-drawer-with-the.png) | **FAIL** | [07](screenshots/07-drawer-07-close-each-drawer-with-the.png) [V01](screenshots/07a-V01-start.png) [V03](screenshots/07b-V03-after-reload.png) | BUG-318804-01 (repeat) |
| 8 | TC-3188-DRAWER-08 | Shows not found/no permission, not old data. | (faked 404) reopen sends 0 requests, old detail 'POND_THANH_CHIEM_01' shown (screenshot 08-drawer-08-the-object-is-deleted-revoked.png) | **FAIL** | [08](screenshots/08-drawer-08-the-object-is-deleted-revoked.png) [V01](screenshots/08a-V01-start.png) [08b](screenshots/08b-drawer-08-revoked-403.png) [08c](screenshots/08c-drawer-08-cached-then-404.png) | BUG-318812-01 |
| 9 | TC-3188-DRAWER-09 | Backend/UI block it; navigation does not grant new permissions. | P1 drawer has no links to other objects; drawer request edited from P1 to P4: 403 → drawer shows 'Không tải được chi tiết — Không có quyền truy cập hồ này.' + 'Thử lại', no P4 data (shot 09) | **PASS** | [09](screenshots/09-drawer-09-a-link-from-the-p1.png) [V01](screenshots/09a-V01-start.png) |  |
| 10 | TC-3188-DRAWER-10 | An error state with Retry in the drawer; the Dashboard behind keeps its filters/data. | Fresh page, pond detail 500: drawer shows 'Không tải được chi tiết' + 'Thử lại'; dashboard filters and table unchanged | **PASS** | [10 json](attachments/10-drawer-10-the-drawer-api-fails.json) [V01](screenshots/10a-V01-start.png) [10b](screenshots/10b-drawer-10-drawer-api-fails.png) [10c](screenshots/10c-drawer-10-fresh-page-500.png) |  |

## Step results

### 1. TC-3188-DRAWER-01 · Happy · P1 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the farm detail drawer from F1. | Shows name, identifier, total ponds, ponds by status and F1's pond list. | click farm card → '404 Không tìm thấy trang' | **FAIL** | [01](screenshots/01-drawer-01-open-the-farm-detail-drawer.png) |

### 2. TC-3188-DRAWER-02 · Happy · P1 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Check the pond list in the farm drawer. | Only F1's ponds; shows the main issue/status if any. | click farm card → '404 Không tìm thấy trang' | **FAIL** | [02](screenshots/02-drawer-02-check-the-pond-list-in.png) |

### 3. TC-3188-DRAWER-03 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Open the pond detail drawer from P3. | Shows status, crop, assignee, feeding, incidents, water, alerts and devices per design. | All sections per design | **PASS** ('Sự cố đang mở: Không có sự cố đang mở' while 'Hồ cần xử lý' says '1 mở'; feeding response 'STRONG' and alert levels raw) | [03](screenshots/03-drawer-03-open-the-pond-detail-drawer.png) |

### 4. TC-3188-DRAWER-04 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Check water data in the pond drawer. | Value/unit/time/status match the pond and sensor mapping. | Value / unit / time / status match | **PASS** (status as 'NORMAL'; DO threshold with no max shown as '4 - - mg/L') | [04](screenshots/04-drawer-04-check-water-data-in-the.png) |

### 5. TC-3188-DRAWER-05 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Open the device status drawer from D2. | Correct device, status, heartbeat, last data, issue and related pond. | Right device and fields | **PASS** (type / status raw codes) | [05](screenshots/05-drawer-05-open-the-device-status-drawer.png) |

### 6. TC-3188-DRAWER-06 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | Open the alert detail drawer from A1. | Correct severity, title, pond, metric/value/threshold, status and timestamps. | All fields of the alert | **PASS** ('CRITICAL', 'NEW' and English history text (BUG-318809-01)) | [06](screenshots/06-drawer-06-open-the-alert-detail-drawer.png) |

### 7. TC-3188-DRAWER-07 · Happy · P1 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | Close each drawer with the close button/clicking outside per design. | The drawer closes; Dashboard filters are kept. | Drawer closes, filters kept | **PASS** | [07](screenshots/07-drawer-07-close-each-drawer-with-the.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | after F5 filters reset to 'Tất cả trang trại / Hôm nay / Tất cả' | **FAIL** | [V03](screenshots/07b-V03-after-reload.png) |

### 8. TC-3188-DRAWER-08 · Negative · P0 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | The object is deleted/revoked while the drawer is loading. | Shows not found/no permission, not old data. | (faked 404) reopen sends 0 requests, old detail 'POND_THANH_CHIEM_01' shown | **FAIL** | [08](screenshots/08-drawer-08-the-object-is-deleted-revoked.png) |

### 9. TC-3188-DRAWER-09 · Negative · P0 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 web /dashboard opens, no error (17/12) | **PASS** | [V01](screenshots/09a-V01-start.png) |
| 2 | A link from the P1 drawer to an out-of-scope P2 object. | Backend/UI block it; navigation does not grant new permissions. | drawer request edited P1 → P4: 403, drawer shows 'Không tải được chi tiết — Không có quyền truy cập hồ này.' (09) | **PASS** | [09](screenshots/09-drawer-09-a-link-from-the-p1.png) |

### 10. TC-3188-DRAWER-10 · Edge · P2 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.12 Detail drawers. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/10a-V01-start.png) |
| 2 | The drawer API fails. | An error state with Retry in the drawer; the Dashboard behind keeps its filters/data. | Error + retry in the drawer | **PASS** (in the recorded run the drawer had been opened before, so the cached data showed instead (10b, BUG-318812-01); backend m) | [10 json](attachments/10-drawer-10-the-drawer-api-fails.json) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: P0 DRAWER-08 FAIL, P0 DRAWER-09 BLOCKED; DRAWER-01, 02, 07 FAIL |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Not met: farm drawer crash; raw codes in drawers |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-12/`. | **Met** |

- **Video:** [video/TT-3188-12.mp4](video/TT-3188-12.mp4) — 71.7 s, 1366×768, 15 fps — O1 Dashboard: farm card click → 404 crash, pond drawer (top / water / bottom), close button and click outside, device drawer, alert drawer, F5, pond detail faked 404 / 403 / 500 after a first open (cached data); URL badge; account email blurred. U1 check (01b) and the fresh/cached probe (08c, 10c) outside the video

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318812-01 | TC-3188-DRAWER-08 | Reopening a pond drawer shows cached detail without asking the backend, so a deleted or revoked pond still shows its old data | Medium | [08c](screenshots/08c-drawer-08-cached-then-404.png) | not logged |
| BUG-318812-02 | TC-3188-DRAWER-03 | Pond drawer says 'Không có sự cố đang mở' while 'Hồ cần xử lý' shows 1 open for the same pond | Low | [03b](screenshots/03b-drawer-03-open-incidents-17-12.png) | not logged |
| BUG-318812-03 | TC-3188-DRAWER-03 | Culture day on web is one less than the rule and the app | Low | [03b](screenshots/03b-drawer-03-open-incidents-17-12.png) | not logged |
| BUG-318807-01 (repeat) | TC-3188-DRAWER-01 | click farm card → '404 Không tìm thấy trang' (screenshot 01-drawer-01-open-the-farm-detail-drawer.png) | | [01](screenshots/01-drawer-01-open-the-farm-detail-drawer.png) | not logged |
| BUG-318807-01 (repeat) | TC-3188-DRAWER-02 | click farm card → '404 Không tìm thấy trang' (screenshot 02-drawer-02-check-the-pond-list-in.png) | | [02](screenshots/02-drawer-02-check-the-pond-list-in.png) | not logged |
| BUG-318804-01 (repeat) | TC-3188-DRAWER-07 | after F5 filters reset to 'Tất cả trang trại / Hôm nay / Tất cả' (screenshot 07-drawer-07-close-each-drawer-with-the.png) | | [07](screenshots/07-drawer-07-close-each-drawer-with-the.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Steps name U1, but MANAGER cannot open the owner Dashboard: ask BA
- Pond drawer 'Ngày nuôi 78' vs iOS 'Ngày 79' (see TT-3188-04)
- Drawer 'Ngày nuôi 81' (rule gives 82) and 'Không có sự cố đang mở' while 'Hồ cần xử lý' shows '1 mở' (BUG-318812-02 / -03)
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
