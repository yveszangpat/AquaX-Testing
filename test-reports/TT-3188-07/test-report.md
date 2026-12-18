# Test Report — TT-3188-07: #3188 §4.7 Farm health

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (11:02–11:12, machine time) · **Run:** 6
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — FARM-05 FAIL: clicking the farm card crashes the Dashboard to a 404 page (BUG-318807-01, High). FARM-03 and P0 FARM-04 BLOCKED (no 'Cần chú ý' pond, no F3 in Dev). 01, 02, 06, 07, 08 PASS (PASS 6 · FAIL 1 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 | U1 (MANAGER) is sent from /dashboard to /unauthorized (01b); the cases ran as O1, the only role that opens the owner Dashboard |
| Data set | F1, F2 (no pond of U1), F3 (outside) | Dev has only F1 = Thanh Chiêm Aqua Farm (P1 Ao Thanh Chiêm 01 Nguy cấp, P2 QA-Ao không vụ 01 Ổn định); no F2, no F3, no 'Cần chú ý' pond |
| Farm card failure (FARM-07) | API fails for one farm | one farm-health request returns all cards, so a per-farm failure cannot be made; the whole farm-health request answered 500 by a Playwright route in the test browser |
| Login email / URL | no login email; address bar visible | account email blurred; URL badge bottom left |
| Smoke gate | TT-SMOKE passed | TT-SMOKE partial; tester switched to web only |
| Scope cases (17/12) | F3 / P4 from Q-19 (O2's farm) | BA answer 17/12 (Q-18 approved, GET only on QA accounts): used existing out-of-scope QA data instead: F3 = 'Trại thử Operator (xoá sau khi test)' (QA farm, no owner, pond P4 'Ao thử 1'), plus closed farm 'QA-Farm ngoài phạm vi' |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-FARM-01 | Each farm in scope/filter has one card. | 'Sức khỏe trang trại' shows one card, Thanh Chiêm Aqua Farm = the one farm in farm-health / filters responses (no F2 exists to check a second card) | **PASS** | [01](screenshots/01-farm-01-open-the-farm-health-section.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-farm-01-u1-dashboard-unauthorized.png) |  |
| 2 | TC-3188-FARM-02 | Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status. | Card F1: name 'Thanh Chiêm Aqua Farm', area 'Thanh Chiêm', badge 'Nguy cấp', 2 Ao · 1 Ổn · 0 Chú ý · 1 Nguy, 12 Cảnh báo, 0 Online · 0 TB cảnh báo · 5 Offline — same as the farm-health response (attachments/02b) | **PASS** | [02](screenshots/02-farm-02-check-card-f1.png) [V01](screenshots/02a-V01-start.png) |  |
| 3 | TC-3188-FARM-03 | The farm status summary follows the confirmed rule and does not contradict pond statuses. | BA 17/12: rule Q9 = worst pond status ('Chưa có dữ liệu' if no pond has data); no pond 'Cần chú ý' in Dev: needs WARNING sensor data from Dev (Sơn, Q6). | **BLOCKED** | [03](screenshots/03-farm-03-a-farm-has-critical-and.png) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3188-FARM-04 | Data outside the farm is not shown/counted. | Card F1 (Thanh Chiêm Aqua Farm) counts only its 2 ponds and their devices; F3's pond 'Ao thử 1' is in no response or card; farm-health?farmId=<F3> → 403 (shot 04, TT-3188-01 attachment 05) | **PASS** | [04](screenshots/04-farm-04-card-f1-contains-pond-device.png) [V01](screenshots/04a-V01-start.png) |  |
| 5 | TC-3188-FARM-05 | Opens the farm detail drawer for F1. | click farm card → '404 Không tìm thấy trang' (screenshot 05-farm-05-click-card-f1.png) | **FAIL** | [05](screenshots/05-farm-05-click-card-f1.png) [V01](screenshots/05a-V01-start.png) | BUG-318807-01 |
| 6 | TC-3188-FARM-06 | Card/counts reflect the filter; no old figures of unclear state. | F1 + 'Cần chú ý': the section shows 'Không có trang trại phù hợp với bộ lọc'; no old figures left; other sections empty too | **PASS** | [06](screenshots/06-farm-06-f1-has-no-ponds-matching.png) [V01](screenshots/06a-V01-start.png) |  |
| 7 | TC-3188-FARM-07 | That card shows error/retry; other farm cards are not affected. | farm-health 500 (faked): only this section shows 'Không tải được khu vực này' + 'Thử lại'; metric cards, pond table, to-handle and devices keep working | **PASS** | [07 json](attachments/07-farm-07-the-farm-card-api-fails.json) [V01](screenshots/07a-V01-start.png) [07b](screenshots/07b-farm-07-farm-health-fails.png) [07c](screenshots/07c-farm-07-page.png) |  |
| 8 | TC-3188-FARM-08 | The section shows a clear empty state, not mock cards. | All farms + 'Cần chú ý' (no farm matches): 'Không có trang trại phù hợp với bộ lọc' with an empty illustration, no mock cards | **PASS** | [08](screenshots/08-farm-08-no-farm-in-scope-or.png) [V01](screenshots/08a-V01-start.png) |  |

## Step results

### 1. TC-3188-FARM-01 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the farm health section with F1/F2. | Each farm in scope/filter has one card. | One card per farm in scope | **PASS** | [01](screenshots/01-farm-01-open-the-farm-health-section.png) |

### 2. TC-3188-FARM-02 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Check card F1. | Shows name, identifier/area, pond counts by the 3 statuses, alert count and device status. | All required fields present | **PASS** (at 1366 px the labels 'Cảnh b…' and 'TB cản…' are cut off) | [02](screenshots/02-farm-02-check-card-f1.png) |

### 3. TC-3188-FARM-03 · Happy · P1 → **BLOCKED**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | — | not recorded | [V01](screenshots/03a-V01-start.png) |
| 2 | A farm has critical and attention ponds. | The farm status summary follows the confirmed rule and does not contradict pond statuses. | — | not recorded | [03](screenshots/03-farm-03-a-farm-has-critical-and.png) |

### 4. TC-3188-FARM-04 · Negative · P0 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | O1 web /dashboard opens, no error (17/12) | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Card F1 contains pond/device figures belonging to F3. | Data outside the farm is not shown/counted. | card F1 counts only its own 2 ponds / devices; farm-health?farmId=<F3> 403 (04) | **PASS** | [04](screenshots/04-farm-04-card-f1-contains-pond-device.png) |

### 5. TC-3188-FARM-05 · Happy · P1 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Click card F1. | Opens the farm detail drawer for F1. | click farm card → '404 Không tìm thấy trang' | **FAIL** | [05](screenshots/05-farm-05-click-card-f1.png) |

### 6. TC-3188-FARM-06 · Edge · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | F1 has no ponds matching the status/time filter. | Card/counts reflect the filter; no old figures of unclear state. | Card follows the filter | **PASS** | [06](screenshots/06-farm-06-f1-has-no-ponds-matching.png) |

### 7. TC-3188-FARM-07 · Edge · P2 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | The farm card API fails for one farm. | That card shows error/retry; other farm cards are not affected. | Error + retry inside the section only | **PASS** (section-level, not per farm (one request for all cards); the backend message is shown raw ('fake 500 by QA')) | [07 json](attachments/07-farm-07-the-farm-card-api-fails.json) |

### 8. TC-3188-FARM-08 · Happy · P2 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.7 Farm health. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | No farm in scope or filter. | The section shows a clear empty state, not mock cards. | Clear empty state | **PASS** (an owner with no farm at all does not exist in Dev (Q-19); checked via the filter) | [08](screenshots/08-farm-08-no-farm-in-scope-or.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: FARM-05 FAIL; P0 FARM-04 BLOCKED (no F3) |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Not met: page crash on card click; raw backend message in the section error |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-07/`. | **Met** |

- **Video:** [video/TT-3188-07.mp4](video/TT-3188-07.mp4) — 67.9 s, 1366×768, 15 fps — O1 Dashboard: farm health card, click on the card → 404 crash, reload, F1 + Cần chú ý, all farms + Cần chú ý, farm-health faked 500; URL badge; account email blurred. U1 check (01b) outside the video

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318807-01 | TC-3188-FARM-05 | Owner Dashboard crashes to a 404 page when the farm card in 'Sức khỏe trang trại' is clicked | High | [05](screenshots/05-farm-05-click-card-f1.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Steps name U1, but MANAGER cannot open the owner Dashboard: ask BA
- Same crash pattern as BUG-318802-02 (farm-health '{}' → whole page 404): the Dashboard has no error boundary per section
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
