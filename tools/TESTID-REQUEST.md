# testID request for Dev (AquaX app and admin portal)

> สำหรับ QA: ส่งไฟล์นี้ให้ Dev ได้เลย (คู่มือ ส่วนที่ 2 ข้อ 2) เมื่อ Dev เพิ่มให้แล้ว `login.yaml` และ `webLogin()` จะใช้ testID ก่อนโดยอัตโนมัติ
> ส่วน flow อื่นต้องเปลี่ยน `tapOn: "<ข้อความ>"` เป็น `tapOn: { id: "<testID>" }` เอง

**Why:** the automated tests now find buttons by their Vietnamese label text. Any wording change, translation or
duplicate label breaks them. A stable ID per element removes that. IDs are invisible to users and cost nothing
at runtime.

**How:**
- App (React Native / Expo): `testID="login-email"` on the `TextInput`, `Pressable`, `TouchableOpacity` or tab
  button. For list rows, use the record ID: `testID={"farm-card-" + farm.id}`.
- Web portal: `data-testid="login-email"`.
- Use the names below exactly (lowercase, hyphens). Keep an ID unchanged once released.

## Priority 1 — needed for the smoke run (TT-SMOKE)

| testID | Screen | Element |
|---|---|---|
| `login-email` | Login (app + web) | Email field |
| `login-password` | Login (app + web) | Password field |
| `login-submit` | Login (app + web) | Đăng nhập button |
| `login-error` | Login (app + web) | Error message |
| `tab-home` / `tab-farms` / `tab-notifications` / `tab-profile` | App bottom tabs | Each tab |
| `farm-card-<farmId>` | Farm list | Farm card |
| `pond-card-<pondId>` | Farm detail | Pond card |
| `pond-tab-overview` / `pond-tab-feeding` / `pond-tab-alerts` / `pond-tab-ticket` | Pond detail | Tabs |
| `crop-create` | Pond detail, no active crop | Create crop button |
| `crop-name`, `crop-stocking` , `crop-save` | Create crop form | Fields and save |
| `feeding-add`, `feeding-amount`, `feeding-save` | Feeding tab | Thêm mới cho ăn, amount, save |
| `log-add`, `log-ph`, `log-save` | Manual farming log | Add, pH field, save |
| `incident-create`, `incident-type`, `incident-title`, `incident-severity`, `incident-description`, `incident-submit` | Fault report modal | Each field + Gửi phiếu |
| `incident-card-<incidentId>` | Incident list | Row |
| `incident-accept`, `incident-note`, `incident-complete` | Incident detail (technician) | Actions |
| `error-banner`, `retry-button`, `loading-indicator`, `empty-state` | Every screen | Shared states |

### Smoke flows: every element tapped or checked (from `maestro/flows/TT-SMOKE__*.yaml`, 2026-12-02)

Element by element, what the 8 smoke flows do today and the testID that would replace the text match.
Flows SM-02 to SM-06 and SM-08 are still drafts: the labels marked "guess" are not confirmed on a build yet.

| Flow | Screen | Element | What the flow does | Matched today by | Suggested testID |
|---|---|---|---|---|---|
| all | Login | Email field | tap, type the test email | text "email" | `login-email` |
| all | Login | Password field | tap, type the password | text "mật khẩu / password" | `login-password` |
| all | Login | Keyboard "Done" | tap if shown | text "done / xong" | — (system keyboard) |
| all | Login | Đăng nhập button | tap to log in | text "đăng nhập / login" | `login-submit` |
| SM-01, SM-07 | Login | Login screen | check it is gone after login | text "đăng nhập / login" not visible | `login-screen` (on the screen container) |
| all | Every screen | Error message | check none is shown | text "lỗi / error / failed" not visible | `error-banner` |
| SM-02 to SM-06 | Bottom tabs | Farms tab | tap | text "trang trại / farms" (guess) | `tab-farms` |
| SM-02 to SM-06 | Farm list | Farm card | check visible, tap | farm name (AQX_DATA_FARM_NAME) | `farm-card-<farmId>` |
| SM-02 to SM-06 | Farm detail | Pond card | scroll to, tap | pond name (AQX_DATA_POND_NAME) | `pond-card-<pondId>` |
| SM-02 | Pond detail | Pond name / header | check visible | pond name | `pond-header-name` |
| SM-03 | Pond detail | "Chưa có vụ nuôi hiện tại" (no active crop) | check visible before, gone after | text | `crop-empty-state` |
| SM-03 | Pond detail | Create crop button | tap | text "tạo vụ nuôi / create crop" (guess) | `crop-create` |
| SM-03 | Create crop form | Crop name field | tap, type | text "tên vụ" (guess) | `crop-name` |
| SM-03 | Create crop form | Stocking quantity field | tap, type 100000 | text "số lượng / mật độ / con giống" (guess) | `crop-stocking` |
| SM-03 | Create crop form | Save button | tap | text "lưu / tạo / xác nhận" (guess) | `crop-save` |
| SM-04 | Pond detail | Feeding tab | tap | text "cho ăn" (guess) | `pond-tab-feeding` |
| SM-04 | Feeding tab | "Thêm mới cho ăn" button | tap | text | `feeding-add` |
| SM-04 | Feeding form | Feed amount field | tap, type 5 | text "lượng thức ăn / kg" (guess) | `feeding-amount` |
| SM-04 | Feeding form | Save button | tap | text "lưu / xác nhận" (guess) | `feeding-save` |
| SM-04 | Pond detail | Entry to the manual environment log (FarmingLog) | tap | text "nhật ký / môi trường" (guess) | `log-open` |
| SM-04 | FarmingLog | Add button | tap | text "thêm mới / thêm" (guess) | `log-add` |
| SM-04 | FarmingLog form | pH field | tap, type 7.8 | text "pH" (guess) | `log-ph` |
| SM-04 | FarmingLog form | Save button | tap | text "lưu / xác nhận" (guess) | `log-save` |
| SM-04 | FarmingLog | History view | tap, check the 7.8 record | text "lịch sử / history" (guess) | `log-history`, rows `log-row-<logId>` |
| SM-05 | Pond detail | Water metric pH | check visible | text "pH" | `metric-ph` |
| SM-05 | Pond detail | "Thiết bị & Cảm biến" section | scroll to | text | `pond-section-devices` |
| SM-05 | Pond detail | Online counter "5/6 online" | check visible | text pattern | `devices-online-count` |
| SM-05 | Pond detail | Alerts tab "Cảnh báo" | tap | text | `pond-tab-alerts` |
| SM-06 | Pond detail | "Tạo mới sự cố" button | scroll to, tap | text | `incident-create` |
| SM-06 | Fault report modal | Incident type "Loại sự cố" | tap, pick an option | text + option by position (guess) | `incident-type`, options `incident-type-<code>` |
| SM-06 | Fault report modal | Title "Tiêu đề" | tap, type | text | `incident-title` |
| SM-06 | Fault report modal | Severity "Mức độ nghiêm trọng" | tap, pick "Thấp" | text | `incident-severity`, options `incident-severity-<level>` |
| SM-06 | Fault report modal | Description "Mô tả sự cố" | tap, type | text | `incident-description` |
| SM-06 | Fault report modal | "Gửi phiếu" button | tap | text | `incident-submit` |
| SM-06 | Pond detail | Ticket tab | tap | text "sự cố / ticket / phiếu" (guess) | `pond-tab-ticket` |
| SM-06 | Incident list | New report row | check visible | report title | `incident-card-<incidentId>` |
| SM-08 | Technician tabs | Incident list tab (TechIncidentList) | tap | text "sự cố / incidents" (guess) | `tab-incidents` |
| SM-08 | Incident list | Assigned incident row | scroll to, tap | title (AQX_DATA_ASSIGNED_INCIDENT) | `incident-card-<incidentId>` |
| SM-08 | Incident detail | Accept button | tap | text "tiếp nhận / nhận việc / accept" (guess) | `incident-accept` |
| SM-08 | Confirm dialog | "Xác nhận" button | tap if shown | text | `confirm-ok` |
| SM-08 | Incident detail | Note field | tap, type | text "ghi chú / cập nhật / note" (guess) | `incident-note` |
| SM-08 | Incident detail | Complete button | tap | text "hoàn thành / complete" (guess) | `incident-complete` |
| SM-08 | Incident detail | Status label | check completed | text "hoàn thành / đã xử lý / completed" | `incident-status` |

New IDs compared with the Priority 1 table: `login-screen`, `pond-header-name`, `crop-empty-state`, `log-open`,
`log-history`, `log-row-<logId>`, `metric-ph`, `pond-section-devices`, `devices-online-count`,
`incident-type-<code>`, `incident-severity-<level>`, `tab-incidents`, `incident-status`.

## Priority 2 — later tasks

| testID | Screen |
|---|---|
| `notif-global-switch`, `notif-category-<code>`, `notif-dnd-start`, `notif-dnd-end`, `notif-save` | Notification settings (#3187) |
| `device-row-<deviceId>`, `device-toggle-<deviceId>`, `device-add`, `device-rename`, `device-delete` | Devices (#3195, #3197) |
| `calibration-open`, `calibration-value`, `calibration-confirm` | Sensor calibration (#3197) |
| `member-search`, `member-card-<userId>`, `member-add`, `member-suspend`, `member-activate`, `member-delete` | Pond assistants (#3211–#3213) |
| `dashboard-filter-farm`, `dashboard-filter-status`, `dashboard-filter-time`, `metric-<name>` | Web dashboard (#3188) |
| `confirm-ok`, `confirm-cancel` | Every confirmation modal |
