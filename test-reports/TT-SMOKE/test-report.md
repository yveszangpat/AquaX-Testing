# Test Report — TT-SMOKE: Smoke – App Review flows (every build)

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (09:35–10:01, machine time) · **Run:** 2
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** iPhone 17 Pro Simulator (iOS 26.5), driven by maestro/step.sh + xcrun simctl · macOS · Xcode (iOS 26.5 Simulator) · Maestro via maestro/step.sh · Dev, build 1.0.0 (202609241355)
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** INCOMPLETE — Partial run: TC-SM-01..04 PASS (BUG-SMOKE-01 time display in Nhật ký); TC-SM-05..08 not run yet — tester switched the round to web only (PASS 4 · AGENT RUN 4)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Login (all cases) | log in with the case's account | tools/agent-login.sh app <code> before the recording / between video parts; typing of the login is not on video |
| Simulator Apple Account | clean device | a first try at 09:20 was dropped: an iOS 'Apple Account Verification' pop-up covered the app; the tester signed the Simulator out of its Apple Account and the run was restarted from TC-SM-01 |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-SM-01 | The flow completes without errors on the build under test. | O1 (OWNER) logged in; Home 'Trang chủ' shows 'Tất cả trang trại', AO NUÔI 2 (1 tốt, 0 c.báo, 1 nguy), THIẾT BỊ 0/0, CẢNH BÁO 12, SỰ CỐ 0 'Đang mở', 'Việc cần làm' 2 quá hạn; no error text | **PASS** | [01](screenshots/01-sm-01-open-the-app-and-enter.png) [02](screenshots/02-sm-01-look-at-the-screen-after.png) [V01](screenshots/01a-V01-start.png) |  |
| 2 | TC-SM-02 | The flow completes without errors on the build under test. | Farm list '1 trang trại · 2 ao đang nuôi' → 'Thanh Chiêm Aqua Farm' (Hoạt động, Đà Nẵng, 5.2 ha, Hồ nuôi (2)) → pond 'Ao Thanh Chiêm 01' (Tôm thẻ chân trắng, Ngày 79, 1 KTV · 1 hỗ trợ viên, Nhiệt độ 29.1 °C, Oxy hòa tan 4.2 mg/L, pH 7.9, Độ mặn 12.4 ppt); no error | **PASS** | [03](screenshots/03-sm-02-open-the-farm-list.png) [04](screenshots/04-sm-02-open-a-farm-then-a.png) [V01](screenshots/03a-V01-start.png) [04a](screenshots/04a-sm-02-farm-detail.png) |  |
| 3 | TC-SM-03 | The flow completes without errors on the build under test. | Pond 'QA-Ao không vụ 01' ('Chưa có vụ nuôi, Chưa thả giống') → 'Vụ nuôi mới' → form 'Tạo vụ nuôi mới' filled (Tôm sú, 2026-12-15, 25 con/m², 12500 con, harvest 2027-03-15) → 'Tạo vụ nuôi': pond now shows 'Tôm sú, Ngày 1 · 500 m²', Ngày thả giống 15/12/2026, Dự kiến thu hoạch 15/03/2027; no error | **PASS** | [05](screenshots/05-sm-03-in-a-pond-detail-with.png) [06](screenshots/06-sm-03-save.png) [V01](screenshots/05a-V01-start.png) |  |
| 4 | TC-SM-04 | The flow completes without errors on the build under test. | Pond 'QA-Ao không vụ 01': feeding 'Thêm cho ăn' saved (09:46, 3 kg, Thức ăn viên 3mm, Ăn yếu) → pond shows 'Cữ sáng 09:46 — 3 kg', 'Cho ăn, 1/1 đã hoàn thành'; manual environment log saved (15/12/2026 00:45, pH 7.8 / 8.0, Kiềm 120, Nhiệt độ 29) → history 'Nhật ký nuôi' tab Môi trường lists '1 bản ghi' with those values; no error | **PASS** (flow passes; time display bug noted) | [07](screenshots/07-sm-04-open-a-pond-and-enter.png) [08](screenshots/08-sm-04-save-and-open-the-history.png) [V01](screenshots/07a-V01-start.png) [07b](screenshots/07b-sm-04-feeding-saved.png) [08b](screenshots/08b-sm-04-timeline-time.png) | BUG-SMOKE-01 |
| 5 | TC-SM-05 | The flow completes without errors on the build under test. | not run yet: the agent runs this case with skill test-report-run | **AGENT RUN** | `screenshots/09-sm-05-open-a-pond-detail-with.png` (missing) `screenshots/10-sm-05-open-the-devices-section-and.png` (missing) |  |
| 6 | TC-SM-06 | The flow completes without errors on the build under test. | not run yet: the agent runs this case with skill test-report-run | **AGENT RUN** | `screenshots/11-sm-06-create-a-valid-fault-report.png` (missing) `screenshots/12-sm-06-open-the-incident-list.png` (missing) |  |
| 7 | TC-SM-07 | The flow completes without errors on the build under test. | not run yet: the agent runs this case with skill test-report-run | **AGENT RUN** | `screenshots/13-sm-07-log-in-with-the-on.png` (missing) `screenshots/14-sm-07-look-at-the-screen-after.png` (missing) |  |
| 8 | TC-SM-08 | The flow completes without errors on the build under test. | not run yet: the agent runs this case with skill test-report-run | **AGENT RUN** | `screenshots/15-sm-08-open-an-assigned-incident-and.png` (missing) `screenshots/16-sm-08-update-the-note-and-tap.png` (missing) |  |

## Step results

### 1. TC-SM-01 · Smoke · P0 → **PASS**

Traces to: US-AU-001 · AC-01 · FR-01-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | Fresh start (step.sh launch): login screen 'Đăng nhập' / 'Chào mừng trở lại!' with Email and Mật khẩu fields, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the app and enter the farm-owner test account's email/password. | Done with no error message; the screen shows the result of this action. | O1 email/password entered by tools/agent-login.sh; login screen gone, no error | **PASS** (screenshot shows the screen right after login, not the typing) | [01](screenshots/01-sm-01-open-the-app-and-enter.png) |
| 3 | Look at the screen after login. | The flow completes without errors on the build under test. | Home dashboard with pond/device/alert/incident cards and the task list; no error | **PASS** | [02](screenshots/02-sm-01-look-at-the-screen-after.png) |

### 2. TC-SM-02 · Smoke · P0 → **PASS**

Traces to: US-FP-007, US-FP-003 · AC-03 · FR-02-006

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | O1 on Home 'Trang chủ', no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Open the farm list. | Done with no error message; the screen shows the result of this action. | Tab 'Trang trại': '1 trang trại · 2 ao đang nuôi', cards 1 / 2 / 12, farm 'Thanh Chiêm Aqua Farm' | **PASS** | [03](screenshots/03-sm-02-open-the-farm-list.png) |
| 3 | Open a farm, then a pond. | The flow completes without errors on the build under test. | Farm detail (04a, 2 hồ nuôi: Ao Thanh Chiêm 01, QA-Ao không vụ 01) then pond 'Ao Thanh Chiêm 01' with crop, staff and environment values; no error | **PASS** (extra shot 04a-sm-02-farm-detail.png; latest sensor values dated 29-10) | [04](screenshots/04-sm-02-open-a-farm-then-a.png) |

### 3. TC-SM-03 · Smoke · P0 → **PASS**

Traces to: US-FP-004 · AC-02 · FR-02-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | O1 in pond detail 'QA-Ao không vụ 01': 'Chưa có vụ nuôi', button 'Vụ nuôi mới', no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | In a pond detail with no active crop, choose create crop and enter valid data. | Done with no error message; the screen shows the result of this action. | Form 'Tạo vụ nuôi mới' accepted Giống nuôi 'Tôm sú', Ngày thả giống 2026-12-15, Mật độ 25, Số lượng thả 12500, Dự kiến thu hoạch 2027-03-15; no validation message | **PASS** (wheel pickers set with simulator swipes; optional Kích cỡ / Trọng lượng left empty) | [05](screenshots/05-sm-03-in-a-pond-detail-with.png) |
| 3 | Save. | The flow completes without errors on the build under test. | After 'Tạo vụ nuôi' the pond detail shows the new crop 'Tôm sú, Ngày 1' with the dates 15/12/2026 → 15/03/2027; no error | **PASS** | [06](screenshots/06-sm-03-save.png) |

### 4. TC-SM-04 · Smoke · P0 → **PASS**

Traces to: US-LOG-001, US-FD-001 · AC-06 · FR-07-001, FR-06-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | O1 in pond detail 'QA-Ao không vụ 01' (crop from TC-SM-03), no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | Open a pond and enter one feeding record and one manual environment record. | Done with no error message; the screen shows the result of this action. | Quick action 'Cho ăn' → form 'Thêm cho ăn' filled and saved (07b); tab 'Nhật ký' → '+' → 'Thêm bản ghi' → pond QA-Ao không vụ 01 → 'Nhật ký môi trường' form filled (07); no validation message | **PASS** (extra shot 07b-sm-04-feeding-saved.png; the manual environment form is reached from the Nhật ký tab) | [07](screenshots/07-sm-04-open-a-pond-and-enter.png) |
| 3 | Save and open the history. | The flow completes without errors on the build under test. | 'Lưu nhật ký' opens 'Nhật ký nuôi' → Môi trường, 15/12/2026, '1 bản ghi': 00:45, pH Sáng 7.8, pH Chiều 8, Kiềm 120, Nhiệt độ 29, Oxy/Độ mặn '--'; the Nhật ký timeline shows 'Cho ăn cữ 09:46 — 3kg' and 'Bắt đầu vụ nuôi' | **PASS** (timeline times are 7 h off, see BUG-SMOKE-01) | [08](screenshots/08-sm-04-save-and-open-the-history.png) |

### 5. TC-SM-05 · Smoke · P0 → **AGENT RUN**

Traces to: US-WM-002, US-IOT-001, US-AL-003 · AC-03, AC-04 · FR-03-002, FR-05-001, FR-04-003

Not run yet (not run yet: the agent runs this case with skill test-report-run).

### 6. TC-SM-06 · Smoke · P0 → **AGENT RUN**

Traces to: US-TK-001 · AC-08 · FR-09-001

Not run yet (not run yet: the agent runs this case with skill test-report-run).

### 7. TC-SM-07 · Smoke · P0 → **AGENT RUN**

Traces to: US-AU-001 · AC-01 · FR-01-001

Not run yet (not run yet: the agent runs this case with skill test-report-run).

### 8. TC-SM-08 · Smoke · P0 → **AGENT RUN**

Traces to: US-TK-005 · AC-08 · FR-09-005

Not run yet (not run yet: the agent runs this case with skill test-report-run).

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | **Not met**: Partial run: TC-SM-01..04 PASS (BUG-SMOKE-01 time display in Nhật ký); TC-SM-05..08 not run yet — tester switched the round to web only; P0 not PASS: TC-SM-05, TC-SM-06, TC-SM-07, TC-SM-08 |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (agent-results.json → overall) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-SMOKE/`. | **Not met**: 8 evidence file(s) missing |

- **Video:** [video/TT-SMOKE.mp4](video/TT-SMOKE.mp4) — 1493.5 s, 736×1600, 15 fps — continuous from O1 Home (after login) through TC-SM-04 and the start of TC-SM-05; login before the recording

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-SMOKE-01 | TC-SM-04 | Nhật ký timeline shows record times 7 hours later than entered (feeding 09:46 shown at 16:46; crop start shown 07:00) | Medium | [08b](screenshots/08b-sm-04-timeline-time.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: Crop 'Tôm sú' (15/12/2026 → 15/03/2027, 25 con/m², 12500 con) created on pond 'QA-Ao không vụ 01' (O1); feeding 09:46 3 kg and environment log 15/12/2026 00:45 (pH 7.8/8.0, Kiềm 120, 29 °C) on the same pond
- The create-crop form shows dates as 2026-12-15 (ISO) while the pond detail uses 15/12/2026
- To run again: TC-SM-03 needs a pond without a crop: 'QA-Ao không vụ 01' now has a crop (reset test data first). Continue with TC-SM-05..08
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
