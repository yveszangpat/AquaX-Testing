# Test Report — TT-3188-01: #3188 §4.1 Login, role and data scope

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (10:05–10:07, machine time) · **Run:** 9
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768, locale vi-VN, timezone Asia/Ho_Chi_Minh; hand-run Playwright script by the agent · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/ (login), https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** BLOCKED — Partial: AUTH-01, 04, 07 PASS; AUTH-02, 03 BLOCKED (no O2, Q-19); AUTH-05 BLOCKED (API permission Q-18, F3/P4 undefined); AUTH-06 BLOCKED (no dedicated farm/pond to revoke); AUTH-08 BLOCKED (no owner account without farms) (PASS 5 · BLOCKED 3)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Login (AUTH-01) | log in on video in a new private window | fresh browser context without video for the login screen and the typing of the O1 login; the recording starts on the Dashboard right after login (login email must not be on video) |
| Login email on screen | no login email in screenshots / video | the sidebar shows the account email under the user name; the run blurs that text with an injected style (test browser only, app unchanged) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left (references/conventions.md) |
| Session expiry (AUTH-07) | the session expires while viewing | expiry simulated: localStorage 'aquax.auth.token' replaced by an invalid value and the refresh-token cookie cleared, then 'Làm mới' and a reload |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE is partial (SM-01..04 PASS, SM-05..08 not run); the tester asked to switch to web only |
| Viewport | 1366×768 and 1920×1080 | 1366×768 only |
| TC-3188-AUTH-06 (17/12) | revoke O1's access to F1 / P1, then restore | tester approved data changes; the revoke is refused while O1 has an open ticket in F1 (TCK-f7a91899, cannot be closed: BUG-INT03-01); rerun after that ticket is closed, or with an owner without open tickets |
| Scope cases (17/12) | F3 / P4 from Q-19 (O2's farm) | BA answer 17/12 (Q-18 approved, GET only on QA accounts): used existing out-of-scope QA data instead: F3 = 'Trại thử Operator (xoá sau khi test)' (QA farm, no owner, pond P4 'Ao thử 1'), plus closed farm 'QA-Farm ngoài phạm vi' |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-AUTH-01 | Login succeeds and the user lands on the Dashboard. | Login page '/login' ('Đăng nhập AquaX', no alert) → O1 logged in → URL /dashboard, heading 'Tổng quan giám sát', user 'Nguyễn Văn Hải'; no error | **PASS** | [01](screenshots/01-auth-01-log-in-to-the-website.png) [V01](screenshots/01a-V01-start.png) [01c](screenshots/01c-manager-dashboard.png) |  |
| 2 | TC-3188-AUTH-02 | The farm-owner Dashboard is not accessible; a suitable error/redirect is shown. | BA 17/12 (Q3): QA creates O2 / O3 on the Admin Portal. Not done: creating a user fails on Dev ('Không thể gửi email tạo tài khoản', BUG-321407-03) and new accounts need the tester's OK. | **BLOCKED** | `screenshots/02-auth-02-log-in-as-o2-who.png` (missing) |  |
| 3 | TC-3188-AUTH-03 | Backend/UI block access; no Dashboard data is rendered. | BA 17/12 (Q3): QA creates O2 / O3 on the Admin Portal. Not done: creating a user fails on Dev ('Không thể gửi email tạo tài khoản', BUG-321407-03) and new accounts need the tester's OK. | **BLOCKED** | `screenshots/03-auth-03-o2-changes-the-url-query.png` (missing) |  |
| 4 | TC-3188-AUTH-04 | Only farms, ponds, devices, alerts and activity in O1's scope are shown. | O1 Dashboard: farm filter options only 'Tất cả trang trại', 'Thanh Chiêm Aqua Farm'; Tổng trang trại 1, Tổng hồ 2 (Ao Thanh Chiêm 01, QA-Ao không vụ 01, both 'Thanh Chiêm Aqua Farm'); devices 0/5 online of Ao Thanh Chiêm 01; recent activity only QA-Ao không vụ 01; nothing from another farm | **PASS** | [04](screenshots/04-auth-04-o1-opens-the-dashboard-with.png) [V01](screenshots/04a-V01-start.png) [04b](screenshots/04b-auth-04-farm-filter-options.png) |  |
| 5 | TC-3188-AUTH-05 | The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers. | GET as O1 with F3 / P4 ids: every dashboard endpoint with farmId=<F3> → 403 'Không có quyền truy cập trang trại này.'; /owner/farms/<F3> and the closed farm → 403; /owner/ponds/<P4> → 403 'Không có quyền truy cập hồ này.'; pondId param → 400 (not supported); O1's own responses contain no F3 / P4 id or name (attachment 05) | **PASS** | [05 json](attachments/05-auth-05-modify-the-filter-query-api.json) [V01](screenshots/05a-V01-start.png) |  |
| 6 | TC-3188-AUTH-06 | Data no longer permitted is removed on the next load; filters/lists/counts follow the new scope. | Run on a QA farm (BA Q7): Admin gave 'Trại thử Operator' to O1 12:23:13 ('Gán nông trại thành công.'), O1 selected it (1 farm, 1 pond, shot 06c); Admin removed it 12:23:27 ('Gỡ nông trại thành công.'); O1 reload 12:23:39: 'Tất cả trang trại', Tổng trang trại 1, Tổng hồ 2, farm options only Thanh Chiêm Aqua Farm (shot 06) | **PASS** | [06](screenshots/06-auth-06-revoke-access-to-f1-or.png) [V01](screenshots/06a-V01-start.png) [06b](screenshots/06b-auth-06-revoke-refused.png) [06c](screenshots/06c-auth-06-qa-farm-assigned.png) |  |
| 7 | TC-3188-AUTH-07 | Asks to log in again; no other user's cache or old data outside policy is shown. | With the session made invalid, 'Làm mới' got 401 on /api/dashboard/owner/* and the app went to /login ('Đăng nhập AquaX', empty fields); reload stays on /login; no dashboard data or other user's data shown | **PASS** | [07](screenshots/07-auth-07-the-session-expires-while-viewing.png) [V01](screenshots/07a-V01-start.png) [07b](screenshots/07b-auth-07-after-refresh-click.png) |  |
| 8 | TC-3188-AUTH-08 | The Dashboard shows a suitable empty state, without mock data or another account's data. | BA 17/12 (Q3): QA creates O2 / O3 on the Admin Portal. Not done: creating a user fails on Dev ('Không thể gửi email tạo tài khoản', BUG-321407-03) and new accounts need the tester's OK. | **BLOCKED** | `screenshots/08-auth-08-o1-has-no-assigned-farm.png` (missing) |  |

## Step results

### 1. TC-3188-AUTH-01 · Happy · P0 → **PASS**

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (web: a new private window at the login page) for #3188 §4.1 Login, role and data scope. | The login screen shows with no error message. | New context at https://dev-admin-portal.aquax.vn/login: 'Đăng nhập AquaX', Email / Mật khẩu fields, no alert | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Log in to the website as O1. | Login succeeds and the user lands on the Dashboard. | After 'Đăng nhập' the URL is /dashboard with 'Tổng quan giám sát'; no error | **PASS** (screenshot is the first recorded frame after login) | [01](screenshots/01-auth-01-log-in-to-the-website.png) |

### 2. TC-3188-AUTH-02 · Negative · P0 → **BLOCKED**

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (web: a new private window at the login page) for #3188 §4.1 Login, role and data scope. | The login screen shows with no error message. | — | not recorded | `screenshots/02a-V01-start.png` (missing) |
| 2 | Log in as O2, who is not a farm owner. | The farm-owner Dashboard is not accessible; a suitable error/redirect is shown. | — | not recorded | `screenshots/02-auth-02-log-in-as-o2-who.png` (missing) |

### 3. TC-3188-AUTH-03 · Negative · P0 → **BLOCKED**

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O2** (`./tools/agent-login.sh web O2`; skip if already logged in as O2) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | — | not recorded | `screenshots/03a-V01-start.png` (missing) |
| 2 | O2 changes the URL/query to open the Dashboard. | Backend/UI block access; no Dashboard data is rendered. | — | not recorded | `screenshots/03-auth-03-o2-changes-the-url-query.png` (missing) |

### 4. TC-3188-AUTH-04 · Happy · P0 → **PASS**

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | O1 opens the Dashboard with F1/F2. | Only farms, ponds, devices, alerts and activity in O1's scope are shown. | Filter list, pond table, farm health, devices and activity show only Thanh Chiêm Aqua Farm and its 2 ponds | **PASS** (extra shot 04b-auth-04-farm-filter-options.png; F2 (a second farm of O1) does not exist in Dev data) | [04](screenshots/04-auth-04-o1-opens-the-dashboard-with.png) |

### 5. TC-3188-AUTH-05 · Negative · P0 → **PASS**

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | O1 web /dashboard opens, no error (17/12) | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Modify the filter/query/API request to fetch F3/P4. | The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers. | 34 GET calls with F3 / P4 ids: 403 / 400, no out-of-scope data (attachment 05) | **PASS** | [05 json](attachments/05-auth-05-modify-the-filter-query-api.json) |

### 6. TC-3188-AUTH-06 · Edge · P0 → **PASS**

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | O1 web /dashboard opens, no error (17/12) | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | Revoke access to F1 or P1, then reload the Dashboard. | Data no longer permitted is removed on the next load; filters/lists/counts follow the new scope. | QA farm given then removed; after reload options / counts / lists show only F1 (06c → 06) | **PASS** | [06](screenshots/06-auth-06-revoke-access-to-f1-or.png) |

### 7. TC-3188-AUTH-07 · Negative · P0 → **PASS**

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | The session expires while viewing the Dashboard. | Asks to log in again; no other user's cache or old data outside policy is shown. | 401 on farm-health, ponds, activities, alerts, filters → redirect to /login (07b after click, 07 after reload); no old data on screen | **PASS** | [07](screenshots/07-auth-07-the-session-expires-while-viewing.png) |

### 8. TC-3188-AUTH-08 · Happy · P2 → **BLOCKED**

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | — | not recorded | `screenshots/08a-V01-start.png` (missing) |
| 2 | O1 has no assigned farm/pond. | The Dashboard shows a suitable empty state, without mock data or another account's data. | — | not recorded | `screenshots/08-auth-08-o1-has-no-assigned-farm.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met yet: 3 PASS, 5 BLOCKED (accounts / data Q-19, API permission Q-18) |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met for what ran: only O1's farm and ponds shown; no raw error or untranslated text |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-01/`. | **Not met**: 3 evidence file(s) missing |

- **Video:** [video/TT-3188-01-web-1.mp4](video/TT-3188-01-web-1.mp4) — 36.7 s, 1366×768, 15 fps · [video/TT-3188-01-web-2.mp4](video/TT-3188-01-web-2.mp4) — 34.3 s, 1366×768, 15 fps · [video/TT-3188-01.mp4](video/TT-3188-01.mp4) — 13.9 s, 1366×768, 15 fps — from the O1 Dashboard right after login, through AUTH-04 and AUTH-07 to the login page after the session expired; URL badge bottom left; account email blurred; web (Playwright, emails blurred): TT-3188-01-web-1; 17/12 scope / revoke runs (O1, emails blurred): TT-3188-01-web-2

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318801-02 | TC-3188-AUTH-01 | iOS Home shows THIẾT BỊ 0/0 while the owner has 5 devices (web) | Medium | `notes of TT-3188-01 / TT-SMOKE` (missing) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Dashboard header 'Cập nhật 15:05 2/12/26' although records were added today (15/12/26)
- Recent activity shows the feeding entered at 09:46 as 16:46 15/12/26 and the water log entered 00:45 as 07:45 — same +7 h shift as BUG-SMOKE-01 (TT-SMOKE, app), so it comes from the stored data / backend, not only the app
- Web shows 5 devices (0/5 online) for Ao Thanh Chiêm 01 while the iOS app Home shows THIẾT BỊ 0/0 for the same owner
- BA 17/12 (Q7): revoke tests moved to a QA farm. The earlier try on F1 (shot 06b) was refused: 'Không thể gỡ phạm vi nông trại. Người dùng đang xử lý 1 ticket trong nông trại này.' (open QA ticket TCK-f7a91899)
- BA 17/12 (Q21): 'Cập nhật' = latest sensor reading of the ponds in the filter. On 17/12 the header showed 'Cập nhật 12:10 17/12/26' = P1's latest reading, so the 2/12 value seen on 15/12 no longer shows
- MANAGER (U1) opens /dashboard and sees 1 farm / 2 ponds (screenshot 01c-manager-dashboard.png). iOS Home device count (BUG-318801-02) not checked on 17/12 (app build unchanged). Admin /unauthorized text as in BUG-318802-03. Dashboard responses carry contact data as in BUG-318803-01: ponds 1 email + 1 phone, ponds-to-handle 1 + 1, activities 4 emails
- To run again: needs O2, an owner without farms, a dedicated F1/P1 and F3/P4 (Q-19) and API permission (Q-18) for the BLOCKED cases
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
