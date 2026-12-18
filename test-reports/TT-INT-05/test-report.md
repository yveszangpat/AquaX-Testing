# Test Report — TT-INT-05: Record on the app → visible on the web; read status in sync

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (16:34–09:22 (17/12), machine time) · **Run:** 7
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** iPhone 17 Pro Simulator (iOS 26.5), Maestro 2.12.1 via maestro/step.sh · web: Chromium (Playwright headless), 1366×768, vi-VN, hand-run script · macOS · Xcode Simulator iOS 26.5 · Maestro 2.12.1 · Node 24.5 · @playwright/test · Dev https://dev-admin-portal.aquax.vn · build 1.0.0 (202609241355)
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/notifications (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — FAIL: record time differs app 00:00 vs web 07:00 (BUG-INT05-01); step 4 web part blocked (FAIL 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account for step 2 | U1 records the environment entry in the app | done as T1: U1 (Hỗ trợ viên) has no 'Nhật ký' tab and P1's page has only 'Báo sự cố'; US-LOG-001 names Kỹ thuật tại hồ as the actor (task data U1 vs story actor: ask BA) |
| Login | log in before the recording | tools/agent-login.sh app T1 / U1 with the video stopped; video in two parts (TT-INT-05.mp4, TT-INT-05-part2.mp4) |
| URL in web shot | address bar visible | headless browser: URL badge added by JS at the bottom left |
| Record time | — | time picker set 00:00 (first value of the list); pH sáng 7.8, pH chiều 8.0, Độ kiềm 120 |
| Step 4 shots | in the task video | taken during the TT-INT-03 run on 17/12 (same notification 'Ticket mới: QA-INT03…') |
| Login email in web shot | no login email in screenshots | Admin email in the sidebar of 02-int-05-open-p1-s-history-on.png covered with a grey box after capture |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-INT-05 | The cross-module flow completes with consistent data at every step. | Record made in the app reaches P1's web history with the same values but the time is 7 h later (00:00 → 07:00); read status: app part done, web part not possible Web P1 Lịch sử on 17/12: the 00:00 record of 17/12 shows '2026-12-17 07:00'; activity log shows a 09:00 record at 16:00 (screenshot 02-int-05-open-p1-s-history-on.png) | **FAIL** | [01](screenshots/01-int-05-record-an-environment-entry-in.png) [02](screenshots/02-int-05-open-p1-s-history-on.png) [03](screenshots/03-int-05-mark-a-notification-as-read.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-int-05-form-filled.png) [01c](screenshots/01c-int-05-t1-home.png) [03a](screenshots/03a-int-05-t1-unread.png) [03b](screenshots/03b-int-05-t1-notifications.png) | BUG-INT05-01 |

## Step results

### 1. TC-INT-05 · Integration · P0 → **FAIL**

Traces to: US-LOG-001, US-NO-003 · AC-06, AC-11 · FR-07-001, FR-12-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Record on the app → visible on the web; read status in sync. | The screen opens with no error message. | U1 logged in; Home 'Tất cả trang trại', AO NUÔI 2, SỰ CỐ 5, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Record an environment entry in the app for P1. | Done with no error message; the screen shows the result of this action. | T1: Nhật ký → + → 'Thêm bản ghi' → 'Thanh Chiêm Aqua Farm · Ao Thanh Chiêm 01' → 'Nhật ký môi trường'; saved 16/12/2026 00:00 pH Sáng 7.8, pH Chiều 8.0, Kiềm 120 → 'Nhật ký nuôi' shows '1 bản ghi' 00:00 Trần Minh Kỹ 7.8 / 8 / 120, no error | **PASS** (done as T1, see deviations) | [01](screenshots/01-int-05-record-an-environment-entry-in.png) |
| 3 | Open P1's history on the web. | Done with no error message; the screen shows the result of this action. | Admin web /ponds/1733b523… → 'Lịch sử': 'Ghi nhận chỉ số nước — pH sáng: 7.80 • pH chiều: 8 • Độ kiềm: 120, Bởi: Trần Minh Kỹ' at '2026-12-16 07:00' while the app saved and shows 00:00 (7 h later on the web) | **FAIL** | [02](screenshots/02-int-05-open-p1-s-history-on.png) |
| 4 | Mark a notification as read in the app, then open the web. | The cross-module flow completes with consistent data at every step. | App part done: T1 'Thông báo' '1 chưa đọc' (03a) → opened 'Ticket mới: QA-INT03…' → back: '0 chưa đọc', item 'Đã đọc' (03). Web part not possible: T1 has no web access (/unauthorized, TT-3214-04) and the web 'Thông báo' page is per user; U1 has no notification list in the app | **BLOCKED** | [03](screenshots/03-int-05-mark-a-notification-as-read.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: the P0 integration case is BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (flow not run) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-05/`. | **Met** |

- **Video:** [video/TT-INT-05-part2.mp4](video/TT-INT-05-part2.mp4) — 163.7 s, 736×1600, 15 fps · [video/TT-INT-05-web-1.mp4](video/TT-INT-05-web-1.mp4) — 10.5 s, 1366×768, 15 fps · [video/TT-INT-05.mp4](video/TT-INT-05.mp4) — 613.5 s, 736×1600, 15 fps — TT-INT-05.mp4: T1 adds the environment record (16:40–16:49); TT-INT-05-part2.mp4: U1 looks for the notification list (16:52–16:54); web steps and the read-state shots (17/12) not in the video; web (Playwright, emails blurred): TT-INT-05-web-1.webm

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-INT05-01 | TC-INT-05 | Environment record time differs by +7 h between app and web (00:00 in the app → 07:00 on the web) | High | `screenshots/01-int-05-record-an-environment-entry-in.png, screenshots/02-int-05-open-p1-s-history-on.png` (missing) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: Environment record on P1 'Ao Thanh Chiêm 01' 16/12/2026 00:00 (pH 7.8 / 8.0, Kiềm 120) by T1; not deleted
- U1 (Hỗ trợ viên) has no notification bell on any tab (Trang chủ, Trang trại, Sự cố, Cá nhân); T1 has it on the Nhật ký header — see TT-3187-01
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
