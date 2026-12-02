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

## Priority 2 — later tasks

| testID | Screen |
|---|---|
| `notif-global-switch`, `notif-category-<code>`, `notif-dnd-start`, `notif-dnd-end`, `notif-save` | Notification settings (#3187) |
| `device-row-<deviceId>`, `device-toggle-<deviceId>`, `device-add`, `device-rename`, `device-delete` | Devices (#3195, #3197) |
| `calibration-open`, `calibration-value`, `calibration-confirm` | Sensor calibration (#3197) |
| `member-search`, `member-card-<userId>`, `member-add`, `member-suspend`, `member-activate`, `member-delete` | Pond assistants (#3211–#3213) |
| `dashboard-filter-farm`, `dashboard-filter-status`, `dashboard-filter-time`, `metric-<name>` | Web dashboard (#3188) |
| `confirm-ok`, `confirm-cancel` | Every confirmation modal |
