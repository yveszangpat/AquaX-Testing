# Test Report — TT-3188-09: #3188 §4.9 Alerts

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (11:20–11:30, machine time) · **Run:** 5
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — ALERT-02 and 05 FAIL: raw English codes on the alerts (CRITICAL, NEW, DEVICE_OFFLINE, ISO times, English history) and no status on list items (BUG-318809-01, BUG-318809-02); P0 ALERT-03 BLOCKED (no P4/F3); 01, 04, 06, 07, 08 PASS (PASS 5 · FAIL 2 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 | U1 (MANAGER) is sent from /dashboard to /unauthorized (01b); the cases ran as O1, the only role that opens the owner Dashboard |
| Data set (A1) | A1 not defined (Q-19) | used the 12 open alerts of Ao Thanh Chiêm 01 (11 critical device/sensor offline, 1 warning DO) from 29/10/2026; time filter 'Tùy chọn' 01/10/2026–15/12/2026 because 'Hôm nay' has none |
| Faked responses | alert status change (07), missing fields (05), API error (06 compare) | alerts response changed in the test browser by a Playwright route (first alert removed as resolved / detail fields null / 500); no alert in Dev was changed |
| Login email / URL | no login email; address bar visible | account email blurred; URL badge bottom left |
| Smoke gate | TT-SMOKE passed | TT-SMOKE partial; tester switched to web only |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-ALERT-01 | Shows counts by severity and the alert list in scope/filter. | 01/10–15/12: counts 11 · 1 · 0 (critical · warning · info) = alerts response summary; list of O1's alerts (Ao Thanh Chiêm 01) | **PASS** | [01](screenshots/01-alert-01-open-the-alerts-section-with.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-alert-01-u1-dashboard-unauthorized.png) |  |
| 2 | TC-3188-ALERT-02 | Shows severity, pond, content, value/threshold, time and status if any. | list badge 'CRITICAL'; drawer 'Mức độ CRITICAL', 'Trạng thái NEW', history 'NEW → NEW … Alert escalated automatically…' (screenshot 02-alert-02-check-an-alert-item.png) | **FAIL** | [02](screenshots/02-alert-02-check-an-alert-item.png) [V01](screenshots/02a-V01-start.png) | BUG-318809-01 |
| 3 | TC-3188-ALERT-03 | Not rendered/counted and the drawer does not open. | Partly checked 17/12 (Q-18 approved): alerts?farmId=<F3> → 403 and O1's alerts response has no F3 / P4 item, but P4 has no alert: A1 needs sensor data over the threshold from Dev (Sơn, BA Q5) (TT-3188-01 attachment 05). | **BLOCKED** | `screenshots/03-alert-03-alerts-of-p4-f3-are.png` (missing) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3188-ALERT-04 | Opens the alert detail drawer for the correct alert. | Click first alert → GET …/alerts/6f546778… and drawer 'Chi tiết' for ALT-MVT33U0B (Thiết bị mất kết nối, Ao Thanh Chiêm 01, Thanh Chiêm Aqua Farm, 12:10 29/10/26) = the item clicked | **PASS** | [04](screenshots/04-alert-04-click-an-alert-card-item.png) [V01](screenshots/04a-V01-start.png) [04b](screenshots/04b-alert-04-drawer-last-item.png) |  |
| 5 | TC-3188-ALERT-05 | A clear fallback; the Dashboard does not crash. | description, value, threshold, parameter, pond name = null (faked): no crash; items show '-' for the pond but the content line becomes the raw code 'DEVICE_OFFLINE: -' / 'SENSOR_OFFLINE: -'. Real device alerts already have value/threshold null; drawer shows 'Giá trị -' and 'Ngưỡng - - -' | **FAIL** | [05](screenshots/05-alert-05-an-alert-is-missing-value.png) [V01](screenshots/05a-V01-start.png) | BUG-318809-01 |
| 6 | TC-3188-ALERT-06 | The section's empty state, distinct from an API error. | 'Hôm nay': '0 0 0 — Không có cảnh báo trong khoảng thời gian đã chọn'; with alerts API 500: 'Không tải được khu vực này' + 'Thử lại' — the two states differ | **PASS** | [06](screenshots/06-alert-06-no-alerts-in-the-time.png) [V01](screenshots/06a-V01-start.png) [06b](screenshots/06b-alert-06-api-error-for-comparison.png) |  |
| 7 | TC-3188-ALERT-07 | Refresh/realtime updates counts/list per the backend. | Alerts response changed so the first critical alert is resolved; after 'Làm mới' the counts go 11 → 10 and that alert leaves the list | **PASS** | [07](screenshots/07-alert-07-an-alert-s-status-changes.png) [V01](screenshots/07a-V01-start.png) |  |
| 8 | TC-3188-ALERT-08 | Acknowledge/close/escalate permissions are not widened; only the detail opens if allowed. | The alert drawer has no acknowledge / close / escalate actions; only the 'Đóng' button (O1). Nothing to widen; detail opens | **PASS** | [08](screenshots/08-alert-08-the-user-clicks-an-alert.png) [V01](screenshots/08a-V01-start.png) [08b](screenshots/08b-alert-08-drawer-bottom-no-actions.png) |  |

## Step results

### 1. TC-3188-ALERT-01 · Happy · P1 → **PASS**

Traces to: US-AL-003 · AC-04 · FR-04-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.9 Alerts. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the alerts section with A1. | Shows counts by severity and the alert list in scope/filter. | Counts by severity and list shown | **PASS** (the list shows 7 of 12 alerts with no 'see more'; the WARNING alert (DO giảm gần ngưỡng) is never listed — ask BA whethe) | [01](screenshots/01-alert-01-open-the-alerts-section-with.png) |

### 2. TC-3188-ALERT-02 · Happy · P1 → **FAIL**

Traces to: US-AL-003 · AC-04 · FR-04-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.9 Alerts. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Check an alert item. | Shows severity, pond, content, value/threshold, time and status if any. | list badge 'CRITICAL'; drawer 'Mức độ CRITICAL', 'Trạng thái NEW', history 'NEW → NEW … Alert escalated automatically…' | **FAIL** | [02](screenshots/02-alert-02-check-an-alert-item.png) |

### 3. TC-3188-ALERT-03 · Negative · P0 → **BLOCKED**

Traces to: US-AL-003 · AC-04 · FR-04-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.9 Alerts. | The screen opens with no error message. | — | not recorded | [V01](screenshots/03a-V01-start.png) |
| 2 | Alerts of P4/F3 are returned in the response. | Not rendered/counted and the drawer does not open. | — | not recorded | `screenshots/03-alert-03-alerts-of-p4-f3-are.png` (missing) |

### 4. TC-3188-ALERT-04 · Happy · P1 → **PASS**

Traces to: US-AL-003 · AC-04 · FR-04-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.9 Alerts. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Click an alert card/item. | Opens the alert detail drawer for the correct alert. | Drawer of the right alert | **PASS** (drawer also shows 'Mức độ CRITICAL', 'Trạng thái NEW', history 'NEW → NEW … Alert escalated automatically after exceedin) | [04](screenshots/04-alert-04-click-an-alert-card-item.png) |

### 5. TC-3188-ALERT-05 · Edge · P1 → **FAIL**

Traces to: US-AL-003 · AC-04 · FR-04-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.9 Alerts. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | An alert is missing value/threshold/detail. | A clear fallback; the Dashboard does not crash. | No crash, but the fallback is a raw enum, not a clear text | **FAIL** | [05](screenshots/05-alert-05-an-alert-is-missing-value.png) |

### 6. TC-3188-ALERT-06 · Happy · P2 → **PASS**

Traces to: US-AL-003 · AC-04 · FR-04-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.9 Alerts. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | No alerts in the time/filter. | The section's empty state, distinct from an API error. | Empty state distinct from error | **PASS** (error state shows the backend message raw (06b)) | [06](screenshots/06-alert-06-no-alerts-in-the-time.png) |

### 7. TC-3188-ALERT-07 · Edge · P1 → **PASS**

Traces to: US-AL-003 · AC-04 · FR-04-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.9 Alerts. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | An alert's status changes while the Dashboard is open. | Refresh/realtime updates counts/list per the backend. | Refresh follows the backend | **PASS** (change faked in the test browser; no realtime push checked (no alert in Dev was changed)) | [07](screenshots/07-alert-07-an-alert-s-status-changes.png) |

### 8. TC-3188-ALERT-08 · Negative · P1 → **PASS**

Traces to: US-AL-003 · AC-04 · FR-04-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.9 Alerts. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | The user clicks an alert handling action outside the task scope/permission. | Acknowledge/close/escalate permissions are not widened; only the detail opens if allowed. | Only the detail view, no handling actions | **PASS** (run as O1, not U1; screenshot 08b = bottom of the drawer) | [08](screenshots/08-alert-08-the-user-clicks-an-alert.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: ALERT-02, 05 FAIL; P0 ALERT-03 BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Not met: untranslated codes and raw timestamps on the alerts |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-09/`. | **Not met**: 1 evidence file(s) missing |

- **Video:** [video/TT-3188-09.mp4](video/TT-3188-09.mp4) — 67.5 s, 1366×768, 15 fps — O1 Dashboard: alerts empty for Hôm nay, range 01/10–15/12, click first alert → drawer, faked resolve + Làm mới, faked null fields, faked 500; URL badge; account email blurred. U1 check (01b) and the drawer bottom (08b) outside the video

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318809-01 | TC-3188-ALERT-02 | Dashboard alerts show raw English codes and ISO times instead of Vietnamese text | Medium | [04](screenshots/04-alert-04-click-an-alert-card-item.png) | not logged |
| BUG-318809-02 | TC-3188-ALERT-02 | Alert list item on the Dashboard has no status | Low | [02](screenshots/02-alert-02-check-an-alert-item.png) | not logged |
| BUG-318809-03 | TC-3188-ALERT-01 | Alert list (7 of 12) and device list (4 of 5) are cut with no 'Xem tất cả' | Medium | `screenshots of ALERT-01 / TT-3188-10 DEVICE-01` (missing) | not logged |
| BUG-318809-01 | TC-3188-ALERT-05 | description, value, threshold, parameter, pond name = null (faked): no crash; items show '-' for the pond but the content line becomes the raw code 'DEVICE_OFFLINE: -' / 'SENSOR_OFFLINE: -'. Real device alerts already have value/threshold null; drawer shows 'Giá trị -' and 'Ngưỡng - - -' | | [05](screenshots/05-alert-05-an-alert-is-missing-value.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Steps name U1, but MANAGER cannot open the owner Dashboard: ask BA
- Card 'Cảnh báo hoạt động' 12 counts all open alerts while the section follows the time filter (0 for Hôm nay)
- Bell icon top right shows 1 — not part of this task
- BA 17/12 (Q18): card = open now, section = raised in range; card should be renamed 'Cảnh báo đang mở' (difference intended)
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
