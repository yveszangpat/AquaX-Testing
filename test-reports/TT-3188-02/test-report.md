# Test Report — TT-3188-02: #3188 §4.2 Layout, header and sections

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (10:13–10:20, machine time) · **Run:** 6
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768 (+1920×1080, 1024×768, 768×1024 in LAYOUT-05), vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — LAYOUT-06 FAIL (status filter default 'Tất cả', not 'Tất cả tình trạng'); LAYOUT-08 FAIL (one empty section response turns the whole Dashboard into a 404 page); 6 PASS (PASS 6 · FAIL 2)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as Admin | Admin is sent from /dashboard to /unauthorized (screenshot 01b); #3188 is the farm-owner Dashboard and LAYOUT-02 expects the owner's account info, so every case ran as O1 (saved session from tools/agent-login.sh web O1) |
| Login email on screen | no login email in screenshots / video | account email under the user name blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| Backend omits a section (LAYOUT-08) | the backend omits a section/config | faked in the test browser with Playwright route: /api/dashboard/owner/farm-health answered 200 '{}' and /api/dashboard/owner/alerts answered 500; the real backend was not changed |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-LAYOUT-01 | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | Sidebar logo + 'AquaX / Hệ thống quản trị', h1 'Tổng quan giám sát', description 'Theo dõi sức khỏe trang trại và hồ nuôi trong phạm vi quản lý.'; no error text | **PASS** | [01](screenshots/01-layout-01-open-the-dashboard.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-layout-01-admin-dashboard-unauthorized.png) |  |
| 2 | TC-3188-LAYOUT-02 | Shows the farm owner's account info and profile/logout actions per design. | Account block (sidebar bottom) shows avatar 'N', 'Nguyễn Văn Hải' and the account email; clicking opens a menu with the same info, 'Cài đặt' and 'Đăng xuất' | **PASS** | [02](screenshots/02-layout-02-check-the-account-header.png) [V01](screenshots/02a-V01-start.png) |  |
| 3 | TC-3188-LAYOUT-03 | The Farm, Time and Status filters are in the right positions. | Filter row under the title: search 'Tìm hồ nuôi' (x 327) then Farm 'Tất cả trang trại' (x 568), Time 'Hôm nay' (x 841), Status 'Tất cả' (x 1026), all at y≈200, then 'Làm mới' | **PASS** | [03](screenshots/03-layout-03-check-the-filter-area.png) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3188-LAYOUT-04 | Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present. | Present: metric cards (Tổng trang trại, Tổng hồ, Hồ ổn định/cần chú ý/nguy cấp, Cảnh báo hoạt động, Thiết bị offline), 'Sức khỏe trang trại', 'Hồ cần xử lý', 'Cảnh báo', 'Tình trạng thiết bị', 'Hoạt động gần đây', plus pond table 'Điều phối ao nuôi' | **PASS** | [04](screenshots/04-layout-04-check-the-main-sections.png) [V01](screenshots/04a-V01-start.png) |  |
| 5 | TC-3188-LAYOUT-05 | The layout does not break, cards do not overlap, and filters remain usable. | At 1920×1080, 1024×768 and 768×1024: no horizontal scroll (scrollWidth − width = 0), cards stack in 2 columns at 768 without overlap (checked by eye), farm filter opens and lists its options; after F5 the same | **PASS** | [05](screenshots/05-layout-05-resize-to-desktop-tablet-or.png) [V01](screenshots/05a-V01-start.png) [V03](screenshots/05b-V03-after-reload.png) [05c](screenshots/05c-layout-05-desktop-1920.png) [05c](screenshots/05c-layout-05-tablet-1024.png) |  |
| 6 | TC-3188-LAYOUT-06 | Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design. | status filter 'Tất cả' (screenshot 06-layout-06-open-the-dashboard-for-the.png) | **FAIL** | [06](screenshots/06-layout-06-open-the-dashboard-for-the.png) [V01](screenshots/06a-V01-start.png) | BUG-318802-01 |
| 7 | TC-3188-LAYOUT-07 | Filters are kept or reset per policy; no out-of-scope data is shown. | Time set to '7 ngày qua', then F5: filters reset to 'Tất cả trang trại' / 'Hôm nay' / 'Tất cả' (URL has no query); farm list only 'Thanh Chiêm Aqua Farm' | **PASS** | [07](screenshots/07-layout-07-refresh-the-browser-or-reopen.png) [V01](screenshots/07a-V01-start.png) |  |
| 8 | TC-3188-LAYOUT-08 | The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash. | farm-health '{}' (faked) → whole page '404 Không tìm thấy trang' (screenshot 08-layout-08-the-backend-omits-a-section.png) | **FAIL** | [08](screenshots/08-layout-08-the-backend-omits-a-section.png) [V01](screenshots/08a-V01-start.png) [08b](screenshots/08b-layout-08-alerts-500-section-error.png) | BUG-318802-02 |

## Step results

### 1. TC-3188-LAYOUT-01 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the Dashboard. | The AquaX logo, the title "Tổng quan giám sát" (monitoring overview) and description display per design. | Logo, title and description shown | **PASS** (extra shot 01b: Admin gets /unauthorized) | [01](screenshots/01-layout-01-open-the-dashboard.png) |

### 2. TC-3188-LAYOUT-02 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Check the account header. | Shows the farm owner's account info and profile/logout actions per design. | Account info + 'Cài đặt' (profile/settings) + 'Đăng xuất' | **PASS** (account block is at the bottom of the sidebar, not in a top header; no Figma at hand to compare) | [02](screenshots/02-layout-02-check-the-account-header.png) |

### 3. TC-3188-LAYOUT-03 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | O1 on /dashboard | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Check the filter area. | The Farm, Time and Status filters are in the right positions. | Farm, Time, Status in one row in that order | **PASS** | [03](screenshots/03-layout-03-check-the-filter-area.png) |

### 4. TC-3188-LAYOUT-04 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | O1 on /dashboard | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Check the main sections. | Overview metrics, farm health, ponds needing action, alerts, device status and recent activity are present. | All six section types found (full-page screenshot) | **PASS** | [04](screenshots/04-layout-04-check-the-main-sections.png) |

### 5. TC-3188-LAYOUT-05 · Edge · P2 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | O1 on /dashboard | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Resize to desktop/tablet or zoom the browser. | The layout does not break, cards do not overlap, and filters remain usable. | Layout intact at 3 sizes; filters usable at 768 px | **PASS** (extra shots 05c-layout-05-desktop-1920.png, 05c-layout-05-tablet-1024.png; browser zoom not tried) | [05](screenshots/05-layout-05-resize-to-desktop-tablet-or.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | After reload: no overflow, no error, same layout | **PASS** | [V03](screenshots/05b-V03-after-reload.png) |

### 6. TC-3188-LAYOUT-06 · Happy · P1 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | O1 on /dashboard | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | Open the Dashboard for the first time. | Default filter values are "Tất cả trang trại" (all farms), "Hôm nay" (today), "Tất cả tình trạng" (all statuses) per design. | status filter 'Tất cả' | **FAIL** | [06](screenshots/06-layout-06-open-the-dashboard-for-the.png) |

### 7. TC-3188-LAYOUT-07 · Edge · P2 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | O1 on /dashboard | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | Refresh the browser or reopen the tab. | Filters are kept or reset per policy; no out-of-scope data is shown. | Filters reset to defaults after reload; no out-of-scope data | **PASS** (no written policy found on keep vs reset; reset observed) | [07](screenshots/07-layout-07-refresh-the-browser-or-reopen.png) |

### 8. TC-3188-LAYOUT-08 · Negative · P1 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.2 Layout, header and sections. | The screen opens with no error message. | O1 on /dashboard | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | The backend omits a section/config. | The UI degrades gracefully; the missing section shows a suitable placeholder/error and the Dashboard does not crash. | farm-health '{}' (faked) → whole page '404 Không tìm thấy trang' | **FAIL** (extra shot 08b: alerts 500 alone is handled (section error text shows the backend message as is)) | [08](screenshots/08-layout-08-the-backend-omits-a-section.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: LAYOUT-06 and LAYOUT-08 FAIL (P1) |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: only O1's farm shown; no raw error, apart from the backend message shown as is in a failed section (08b) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-02/`. | **Met** |

- **Video:** [video/TT-3188-02.mp4](video/TT-3188-02.mp4) — 31.5 s, 1366×768, 15 fps — O1 Dashboard from the first open through LAYOUT-06, 01–05 (incl. resizes), 07 and 08 (faked responses); URL badge bottom left; account email blurred. The Admin check (01b) and the alerts-500 shot (08b) were taken outside the video

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318802-01 | TC-3188-LAYOUT-06 | Owner Dashboard: status filter default label is 'Tất cả' instead of 'Tất cả tình trạng' | Low | [06](screenshots/06-layout-06-open-the-dashboard-for-the.png) | not logged |
| BUG-318802-02 | TC-3188-LAYOUT-08 | Owner Dashboard shows a full 404 page when the farm-health section returns no data | Medium | [08](screenshots/08-layout-08-the-backend-omits-a-section.png) | not logged |
| BUG-318802-03 | TC-3188-LAYOUT-01 | /unauthorized text names role ADMIN even for an Admin | Low | `screenshots/01b (Admin /unauthorized)` (missing) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Admin (role ADMIN) opening /dashboard is sent to /unauthorized with the text 'Khu vực quản trị hiện chỉ mở cho role ADMIN' while the page itself says 'Role hiện tại Admin' — contradictory message (OBS-318802-01); the task files of #3188 name Admin as the account, which looks wrong for an owner Dashboard: ask BA
- Header 'Cập nhật 15:05 2/12/26' stays at 2 Dec although data was added on 15 Dec (also seen in TT-3188-01)
- BA 17/12: Q16 decision 'Tất cả tình trạng' → BUG-318802-01 stays open; Q1 ADMIN is not a Dashboard user (cases naming Admin run as OWNER)
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
