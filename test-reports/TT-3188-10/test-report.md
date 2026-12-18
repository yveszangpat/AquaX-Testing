# Test Report — TT-3188-10: #3188 §4.10 Device status

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (11:28–11:29, machine time) · **Run:** 5
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — DEVICE-01 FAIL (labels 'Online'/'Offline' in English, BUG-318810-01) and DEVICE-04 FAIL (online device with power OFF gets a 'Cảnh báo' badge while counted Online, BUG-318810-02); P0 DEVICE-03 BLOCKED (no P4); 02, 05, 06, 07, 08 PASS (PASS 5 · FAIL 2 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as Admin | Admin is sent from /dashboard to /unauthorized (01b); the cases ran as O1, the only role that opens the owner Dashboard |
| Data set | D1 Online, D2 Warning/Offline | Dev has 5 devices of Ao Thanh Chiêm 01, all OFFLINE (01c). D1 online / D2 warning and 'power OFF but online' made by changing the devices response in the test browser (Playwright route); D2 for the drawer = Bơm dev2 (real, offline) |
| Device API failure (08) | device API fails | /api/dashboard/owner/devices answered 500 by a Playwright route; Dev unchanged |
| Login email / URL | no login email; address bar visible | account email blurred; URL badge bottom left |
| Smoke gate | TT-SMOKE passed | TT-SMOKE partial; tester switched to web only |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-DEVICE-01 | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | labels 'Online' / 'Offline' | **FAIL** | [01](screenshots/01-device-01-d1-online-and-d2-warning.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-device-01-admin-dashboard-unauthorized.png) [01c](screenshots/01c-device-01-real-data-all-offline.png) | BUG-318810-01 |
| 2 | TC-3188-DEVICE-02 | Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden. | Status 'Ổn định' (no warning/offline device in that set): 'Online 0/0', 0 Online · 0 Cảnh báo · 0 Offline all shown, 'Không có thiết bị cần chú ý' | **PASS** | [02](screenshots/02-device-02-the-dataset-has-no-warning.png) [V01](screenshots/02a-V01-start.png) |  |
| 3 | TC-3188-DEVICE-03 | Not counted/rendered in the section. | Partly checked 17/12 (Q-18 approved): devices?farmId=<F3> → 403 and O1's devices response has no F3 / P4 item, but P4 has no device, so there is nothing out of scope to leak (TT-3188-01 attachment 05). | **BLOCKED** | `screenshots/03-device-03-out-of-scope-devices-or.png` (missing) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3188-DEVICE-04 | Mapped by connection status; OFF is not assumed to mean Offline. | (faked) online + power OFF device shows badge 'Cảnh báo' while counted Online (screenshot 04-device-04-a-device-is-powered-off.png) | **FAIL** | [04](screenshots/04-device-04-a-device-is-powered-off.png) [V01](screenshots/04a-V01-start.png) [04b](screenshots/04b-device-04-power-off-but-online.png) | BUG-318810-02 |
| 5 | TC-3188-DEVICE-05 | Opens the device status drawer for D2. | Click item 'Bơm dev2 - Ao Thanh Chiêm 01' → GET …/devices/f298d7fc… and 'Chi tiết' drawer of that device | **PASS** | [05](screenshots/05-device-05-click-the-metric-card-or.png) [V01](screenshots/05a-V01-start.png) [05b](screenshots/05b-device-05-click-offline-metric.png) |  |
| 6 | TC-3188-DEVICE-06 | Shows name, type, status, heartbeat, last data, latest error/incident and pond. | Drawer: name, type 'WATER_PUMP', 'Kết nối OFFLINE', 'Nguồn ON', 'Heartbeat cuối -', 'Dữ liệu cuối 12:10 29/10/26', 'Sự cố gần nhất Thiết bị offline từ 12:10 29/10/26', pond, farm | **PASS** | [06](screenshots/06-device-06-check-the-d2-drawer.png) [V01](screenshots/06a-V01-start.png) |  |
| 7 | TC-3188-DEVICE-07 | The section shows 0 metrics/empty per design without breaking the Dashboard. | Status 'Cần chú ý' (no device in scope): 'Online 0/0', 0 · 0 · 0 and 'Không có thiết bị cần chú ý'; Dashboard fine | **PASS** | [07](screenshots/07-device-07-no-devices-in-scope.png) [V01](screenshots/07a-V01-start.png) |  |
| 8 | TC-3188-DEVICE-08 | The device section shows error/retry; not fake zeros when real data is unknown. | devices 500: section shows 'Không tải được khu vực này' + 'Thử lại', no zero counts; other sections and cards load (card 'Thiết bị offline 5' comes from the summary request) | **PASS** | [08 json](attachments/08-device-08-the-device-api-fails-but.json) [V01](screenshots/08a-V01-start.png) [08b](screenshots/08b-device-08-device-api-fails.png) |  |

## Step results

### 1. TC-3188-DEVICE-01 · Happy · P1 → **FAIL**

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | D1 Online and D2 Warning/Offline exist. | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | labels 'Online' / 'Offline' | **FAIL** (real data in 01c; faked mixed data in 01) | [01](screenshots/01-device-01-d1-online-and-d2-warning.png) |

### 2. TC-3188-DEVICE-02 · Happy · P1 → **PASS**

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | The dataset has no Warning/Offline devices. | Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden. | Zero metrics stay visible | **PASS** (the set has no online device either (the stable pond has no device)) | [02](screenshots/02-device-02-the-dataset-has-no-warning.png) |

### 3. TC-3188-DEVICE-03 · Negative · P0 → **BLOCKED**

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | — | not recorded | [V01](screenshots/03a-V01-start.png) |
| 2 | Out-of-scope devices or devices of P4 are returned. | Not counted/rendered in the section. | — | not recorded | `screenshots/03-device-03-out-of-scope-devices-or.png` (missing) |

### 4. TC-3188-DEVICE-04 · Edge · P1 → **FAIL**

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | A device is powered OFF but its connection is Online, or the reverse. | Mapped by connection status; OFF is not assumed to mean Offline. | (faked) online + power OFF device shows badge 'Cảnh báo' while counted Online | **FAIL** | [04](screenshots/04-device-04-a-device-is-powered-off.png) |

### 5. TC-3188-DEVICE-05 · Happy · P1 → **PASS**

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Click the metric/card or item D2. | Opens the device status drawer for D2. | Device drawer opens for D2 | **PASS** (clicking the 'Offline' metric opens nothing (05b) — only items are clickable) | [05](screenshots/05-device-05-click-the-metric-card-or.png) |

### 6. TC-3188-DEVICE-06 · Happy · P1 → **PASS**

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | Check the D2 drawer. | Shows name, type, status, heartbeat, last data, latest error/incident and pond. | All required fields present | **PASS** (type and status as raw codes (same kind as BUG-318809-01); device code 'THANH_CHIEM_AERATOR_001-dev2' for a water pump) | [06](screenshots/06-device-06-check-the-d2-drawer.png) |

### 7. TC-3188-DEVICE-07 · Edge · P2 → **PASS**

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | No devices in scope. | The section shows 0 metrics/empty per design without breaking the Dashboard. | Zero metrics + empty text, no break | **PASS** | [07](screenshots/07-device-07-no-devices-in-scope.png) |

### 8. TC-3188-DEVICE-08 · Negative · P1 → **PASS**

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | The device API fails but other sections succeed. | The device section shows error/retry; not fake zeros when real data is unknown. | Error + retry, no fake zeros | **PASS** (backend message shown raw) | [08 json](attachments/08-device-08-the-device-api-fails-but.json) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: DEVICE-01, 04 FAIL; P0 DEVICE-03 BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Not met: English labels and raw codes (type, status) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-10/`. | **Not met**: 1 evidence file(s) missing |

- **Video:** [video/TT-3188-10.mp4](video/TT-3188-10.mp4) — 34.5 s, 1366×768, 15 fps — O1 Dashboard: device section with real data (all offline), click Bơm dev2 → drawer, click 'Offline' metric, status Ổn định and Cần chú ý, faked mixed statuses, faked 500; URL badge; account email blurred. Admin check (01b) outside the video

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318810-01 | TC-3188-DEVICE-01 | Device status metrics labelled 'Online' / 'Offline' in English instead of 'Trực tuyến' / 'Ngoại tuyến' | Low | [01c](screenshots/01c-device-01-real-data-all-offline.png) | not logged |
| BUG-318810-02 | TC-3188-DEVICE-04 | Device that is online but powered OFF is counted Online yet shows a 'Cảnh báo' badge in the list | Low | [04b](screenshots/04b-device-04-power-off-but-online.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Steps name Admin, but Admin cannot open the owner Dashboard: ask BA
- List shows 4 of 5 offline devices (Đèn dev5 missing) with no 'see more' — ask BA whether the list is capped
- BA 17/12: Q15 'Trực tuyến' / 'Ngoại tuyến' → BUG-318810-01 stays open; Q14 connected + switched off = 'Trực tuyến' + power 'Tắt', not 'Cảnh báo' (BUG-318810-02)
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
