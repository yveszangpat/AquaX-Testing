# Test Report — TT-INT-03: Incident: report → assign → update → close → reporter notified

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (16:54 (16/12)–09:25 (17/12), machine time) · **Run:** 7
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** iPhone 17 Pro Simulator (iOS 26.5), Maestro 2.12.1 via maestro/step.sh · web: Chromium (Playwright headless), 1366×768, vi-VN, hand-run script · macOS · iOS 26.5 Simulator · Maestro 2.12.1 · Node 24.5 · @playwright/test · Dev https://dev-admin-portal.aquax.vn · build 1.0.0 (202609241355)
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/tickets (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — FAIL: T1 has no Accept / Update / Complete in the app (BUG-INT03-01); step 5 blocked by it and by U1 having no notification list (FAIL 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Assign (step 3) | assign to T1 | done on the Admin web (/tickets/…/assign): the app's 'Phân công xử lý' list for U1 offers only Lê Thanh Quản and Quý Phạm, not T1 |
| Login | log in before the recording | tools/agent-login.sh app U1 / T1 with the video stopped; app video in two parts; a part recorded overnight after the app logged out was deleted (it showed the login email) |
| Emails in the app | no login email in screenshots / video | the app's 'Phân công xử lý' list shows each person's email; it is in TT-INT-03.mp4 (~16:58–17:03) and must be blurred before the video is pushed; screenshots avoid that part |
| URL / email on web | address bar visible, no email | headless browser: URL badge added by JS; emails blurred by an injected style (test browser only) |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-INT-03 | The cross-module flow completes with consistent data at every step. | Incident created by U1 and assigned to T1 on the web; T1 gets 'Ticket mới: QA-INT03…' but the ticket detail has no Accept / Update / Complete action, so the flow stops at 'Đã tiếp nhận' | **FAIL** | [01](screenshots/01-int-03-u1-creates-an-incident-for.png) [02](screenshots/02-int-03-assign-it-to-t1.png) [03](screenshots/03-int-03-t1-accepts-updates-and-completes.png) `screenshots/04-int-03-check-u1-s-notifications.png` (missing) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-int-03-form.png) [02b](screenshots/02b-int-03-web-pick-t1.png) [02c](screenshots/02c-int-03-t1-notification.png) | BUG-INT03-01 |

## Step results

### 1. TC-INT-03 · Integration · P0 → **FAIL**

Traces to: US-TK-001, US-TK-004, US-TK-005 · AC-08 · FR-09-001, FR-09-004, FR-09-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Incident: report → assign → update → close → reporter notified. | The screen opens with no error message. | U1 logged in; tab 'Sự cố' opens 'Quản lý sự cố và hỗ trợ', no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | U1 creates an incident for P1. | Done with no error message; the screen shows the result of this action. | P1 'Ao Thanh Chiêm 01' → 'Báo sự cố' → description 'QA-INT03 1612 Quat suc khi Ao Thanh Chiem 01 dung' → 'Gửi yêu cầu hỗ trợ': list shows 'Trung bình, Mới, Yêu cầu hỗ trợ, QA-INT03…' (Mới 3 → 4); detail 'Ao Thanh Chiêm 01 · Thanh Chiêm Aqua Farm', Người tạo Lê Thanh Quản, 2026-12-16 16:58 | **PASS** (category set to 'Chất lượng nước' by the app) | [01](screenshots/01-int-03-u1-creates-an-incident-for.png) |
| 3 | Assign it to T1. | Done with no error message; the screen shows the result of this action. | Admin web TCK-f7a91899 → Phân công → 'Trần Minh Kỹ' → Phân công → 'Xác nhận phân công': 'Chuyển trạng thái: Đã phân công', 'Đã phân công cho Trần Minh Kỹ' | **PASS** (done on the web, see deviations) | [02](screenshots/02-int-03-assign-it-to-t1.png) |
| 4 | T1 accepts, updates and completes it. | Done with no error message; the screen shows the result of this action. | T1: notification 'Ticket mới: QA-INT03 … 17:03 16-12, Khẩn' opens 'Chi tiết sự cố' (status 'Đã tiếp nhận', timeline Mới → Đã tiếp nhận by Quản Trị Hệ Thống 17:03); no Accept / Update / Complete button anywhere on the page; T1 has no 'Sự cố' tab and the Home 'SỰ CỐ' card does not open a list | **FAIL** | [03](screenshots/03-int-03-t1-accepts-updates-and-completes.png) |
| 5 | Check U1's notifications. | The cross-module flow completes with consistent data at every step. | Not reached: ticket cannot be completed (step 4); U1 also has no notification bell on any tab (TT-INT-05 notes) | **BLOCKED** | `screenshots/04-int-03-check-u1-s-notifications.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | **Not met**: FAIL: T1 has no Accept / Update / Complete in the app (BUG-INT03-01); step 5 blocked by it and by U1 having no notification list; P0 not PASS: TC-INT-03 |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (agent-results.json → overall) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-03/`. | **Not met**: 1 evidence file(s) missing |

- **Video:** [video/TT-INT-03-part2.mp4](video/TT-INT-03-part2.mp4) — 181.5 s, 736×1600, 15 fps · [video/TT-INT-03-web-1.mp4](video/TT-INT-03-web-1.mp4) — 11.9 s, 1366×768, 15 fps · [video/TT-INT-03-web-2.mp4](video/TT-INT-03-web-2.mp4) — 13.1 s, 1366×768, 15 fps · [video/TT-INT-03.mp4](video/TT-INT-03.mp4) — 502.1 s, 736×1600, 15 fps — TT-INT-03.mp4: U1 creates the incident from P1 (app, 16:54–17:03); TT-INT-03-part2.mp4: T1 opens the notification and the ticket detail (17/12 09:21–09:25); web assignment not in the app video; web (Playwright, emails blurred): TT-INT-03-web-1.webm, TT-INT-03-web-2.webm

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-INT03-01 | TC-INT-03 | Technician cannot accept, update or complete an assigned ticket in the app | Critical | [03](screenshots/03-int-03-t1-accepts-updates-and-completes.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: Ticket TCK-f7a91899 'QA-INT03 1612 Quat suc khi Ao Thanh Chiem 01 dung' on P1, assigned to T1, status Đã tiếp nhận; not closed
- Priority differs: app list/detail 'Trung bình', web detail 'Trung bình', web assign form default 'Cao', notification label 'Khẩn'
- Web ticket info shows 'Chưa có vụ nuôi' for P1 while the app shows an active crop (Ngày 81)
- Pond technician shown in the app is now 'Quý Phạm' (was Trần Minh Kỹ on 03/12)
- To run again: close or delete TCK-f7a91899 first
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
