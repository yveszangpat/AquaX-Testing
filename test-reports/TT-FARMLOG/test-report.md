# Test Report — TT-FARMLOG: Manual farming log: limits and closed-crop protection

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (09:26 (17/12)–10:05 (17/12), machine time) · **Run:** 11
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** iPhone 17 Pro Simulator (iOS 26.5), Maestro 2.12.1 via maestro/step.sh (app) · earlier web part: Chromium headless 1366×768 · macOS · iOS 26.5 Simulator · Maestro 2.12.1 · Dev · build 1.0.0 (202609241355)
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/ponds (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — FAIL: pH −0.01 and 14.01 accepted (BUG-FARMLOG-01); LOG-02 / LOG-03 still blocked (Q-18, Q-19, closing the shared crop) (FAIL 2 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | U1 enters the records | T1: U1 (Hỗ trợ viên) has no 'Nhật ký' tab or record entry in the app; US-LOG-001 names Kỹ thuật tại hồ |
| One record each (step 2) | 4 new records | app allows one environment record per pond per day ('Đã có nhật ký môi trường cho ngày này. Chỉ được tạo một bản ghi mỗi ngày.'); −0.01 created as a new record, 14.01 / 14 / 0 entered by editing that record ('Sửa nhật ký'); test pond 'Ao thử 1' has no crop |
| Limits | limits per OQ-21 | OQ-21 open: pH 0–14 (the plan's example) used; note limit taken from the app (255) |
| Login | log in before the recording | tools/agent-login.sh app T1 before the video |
| LOG-03 pond (17/12) | P1's record and P1's crop | tester approved data changes; the crop of 'QA-Ao không vụ 01' (QA crop made in TT-SMOKE SM-03) was closed instead of P1's, so P1's active crop stays for other tasks; T1 instead of U1 (U1 has no log entry); crop closed as O1 (T1 has no 'Đóng vụ') |
| LOG-02 (17/12) | P3 outside U1's scope, P2 closed crop (Q-19) | BA 17/12 Q-18 approval; P3 = 'Ao thử 1' on the QA farm (write allowed there); also tried with T1 (U1 has no log entry in the app); P2 = QA-Ao không vụ 01 whose crop was closed in LOG-03 (no API write on the shared farm) |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-LOG-01 | Field boundaries are enforced correctly. | pH Sáng −0.01 saved as a new record and 14.01 saved by edit, no message; 0 and 14 saved; note keeps 255 characters (1,050 typed), saved with 255. Backend on 17/12: POST /api/farming-logs/water with pH −0.01 and 14.01 (T1, QA pond Ao thử 1) → 201 for both (records 2d532d7b…, 7a39d73b…). | **FAIL** | [01](screenshots/01-log-01-enter-ph-min-0-01.png) [02](screenshots/02-log-01-enter-a-note-exactly-at.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-log-01-ph-minus-0-01.png) [01c](screenshots/01c-log-01-ph-14-01.png) [01d](screenshots/01d-log-01-one-record-per-day.png) [01e](screenshots/01e-log-01-ph-14.png) [01f](screenshots/01f-log-01-ph-0.png) [02b](screenshots/02b-log-01-note-typed.png) | BUG-FARMLOG-01 |
| 2 | TC-LOG-02 | Logs cannot be written out of scope or into a closed crop. | T1 GET Ao thử 1 logs 200; POST with P1 cropId 201 (record a0a1a838…) | **FAIL** | [03 json](attachments/03-log-02-with-u1-s-token-call.json) [04](screenshots/04-log-02-open-p2-closed-crop-and.png) [03b](screenshots/03b-log-02-record-created-on-p3.png) | BUG-FARMLOG-02 |
| 3 | TC-LOG-03 | Closed-crop data is protected from the moment of closing. | UI part done on the QA pond: record edited while the crop was active (pH 7.8 → 7.9), crop closed by O1 ('Đóng vụ' → 'Xác nhận đóng vụ', 11:32), after that the app offers no way to add or open the pond's log ('Chưa có vụ nuôi — Bạn cần tạo vụ nuôi trước khi ghi nhật ký nuôi.'). API edit of the same record not run (Q-18 open), so the protection is not proven on the API | **BLOCKED** | [05](screenshots/05-log-03-u1-edits-today-s-record.png) [06](screenshots/06-log-03-close-p1-s-crop.png) `attachments/07-log-03-u1-edits-the-same-record.json` (missing) [V01](screenshots/05a-V01-start.png) [07a](screenshots/07a-log-03-no-entry-after-close.png) |  |

## Step results

### 1. TC-LOG-01 · Boundary · P0 → **FAIL**

Traces to: US-LOG-001 · AC-06 · FR-07-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Manual farming log: limits and closed-crop protection. | The screen opens with no error message. | T1 on 'Nhật ký hoạt động', no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Enter pH = min − 0.01, min, max, max + 0.01 (one record each). | Done with no error message; the screen shows the result of this action. | P1 'Nhật ký môi trường': pH Sáng −0.01 → saved, list '1 bản ghi' pH Sáng −0.01; edit → 14.01 saved; 14 saved; 0 saved; no validation message for any value (01b, 01c, 01e, 01f, 01) | **FAIL** | [01](screenshots/01-log-01-enter-ph-min-0-01.png) |
| 3 | Enter a note exactly at the character limit and at limit + 1. | Field boundaries are enforced correctly. | 'GHI CHÚ': 1,050 characters typed, the field keeps 255 and saves 255 (list shows the 255-character note); no counter or message | **PASS** (limit 255 from the app; BA to confirm (OQ-21)) | [02](screenshots/02-log-01-enter-a-note-exactly-at.png) |

### 2. TC-LOG-02 · Negative · P0 → **FAIL**

Traces to: US-LOG-001, US-FP-005 · AC-06, AC-01 · FR-07-001, FR-02-007

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | U1 and T1 tokens from saved web sessions, not printed | **PASS** |  |
| 2 | With U1's token, call the API to create an environment record for P3. | Request done; request and response saved (status + body, token masked). | T1 GET Ao thử 1 logs 200; POST with P1 cropId 201 (record a0a1a838…) | **FAIL** | [03 json](attachments/03-log-02-with-u1-s-token-call.json) |
| 3 | Open P2 (closed crop) and try to enter an environment record. | Logs cannot be written out of scope or into a closed crop. | P2 closed crop: app offers no record entry (04, same screen as LOG-03 07a) | **PASS** | [04](screenshots/04-log-02-open-p2-closed-crop-and.png) |

### 3. TC-LOG-03 · Boundary · P0 → **BLOCKED**

Traces to: US-FP-005, US-LOG-005 · AC-06, AC-12 · FR-02-007, FR-07-006

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Manual farming log: limits and closed-crop protection. | The screen opens with no error message. | T1 on 'Nhật ký hoạt động', no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | U1 edits today's record while the crop is active. | Done with no error message; the screen shows the result of this action. | T1: QA-Ao không vụ 01 (crop Tôm sú, Ngày 3) → Nhật ký môi trường 7.8 / 8.0 / 120 saved ('1 bản ghi'); edit pH Sáng → 7.9 → saved, list shows 7.9 | **PASS** | [05](screenshots/05-log-03-u1-edits-today-s-record.png) |
| 3 | Close P1's crop. | Done with no error message; the screen shows the result of this action. | O1: pond page → 'Đóng vụ' → form 'Đóng vụ nuôi' (Ngày thu hoạch 17/12/2026, note) → 'Xác nhận đóng vụ' ('Sau khi đóng vụ, hồ sẽ chuyển sang trạng thái trống…') → pond 'Chưa có vụ nuôi, Chưa thả giống' | **PASS** | [06](screenshots/06-log-03-close-p1-s-crop.png) |
| 4 | U1 edits the same record again (UI and API). | Closed-crop data is protected from the moment of closing. | UI: T1 → + → QA-Ao không vụ 01 → Nhật ký môi trường shows 'Chưa có vụ nuôi … Bạn cần tạo vụ nuôi trước khi ghi nhật ký nuôi.' (07a); the record list of the closed crop cannot be reached, so no edit is possible in the app. API: not run (Q-18), attachments/07-… not made | **BLOCKED** | `attachments/07-log-03-u1-edits-the-same-record.json` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | **Not met**: FAIL: pH −0.01 and 14.01 accepted (BUG-FARMLOG-01); LOG-02 / LOG-03 still blocked (Q-18, Q-19, closing the shared crop); P0 not PASS: TC-LOG-01, TC-LOG-02, TC-LOG-03 |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (agent-results.json → overall) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-FARMLOG/`. | **Not met**: 1 evidence file(s) missing |

- **Video:** [video/TT-FARMLOG-part2.mp4](video/TT-FARMLOG-part2.mp4) — 772.5 s, 736×1600, 15 fps · [video/TT-FARMLOG-part3.mp4](video/TT-FARMLOG-part3.mp4) — 306.1 s, 736×1600, 15 fps · [video/TT-FARMLOG-part4.mp4](video/TT-FARMLOG-part4.mp4) — 208.3 s, 736×1600, 15 fps · [video/TT-FARMLOG.mp4](video/TT-FARMLOG.mp4) — 1853.7 s, 736×1600, 15 fps — TT-FARMLOG.mp4: T1 enters and edits P1's environment record (pH −0.01, 14.01, 14, 0), the 255-character note, then resets pH to 7.8 (09:26–09:57); TT-FARMLOG-part2/3/4.mp4 (17/12 11:13–11:36): LOG-03 record + edit (T1), close crop (O1), no entry after close (T1)

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-FARMLOG-01 | TC-LOG-01 | Manual environment log accepts pH outside 0–14 (−0.01, 14.01) without any message | High | `screenshots/01b-log-01-ph-minus-0-01.png, screenshots/01c-log-01-ph-14-01.png` (missing) | not logged |
| BUG-FARMLOG-02 | TC-LOG-02 | Technician can create and read environment logs of a pond outside their scope (crop of another pond accepted) | Critical | `attachments/03-log-02-with-u1-s-token-call.json, screenshots/03b-log-02-record-created-on-p3.png` (missing) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: P1 environment record 17/12/2026 00:00 by T1: pH 7.8 / 8, Kiềm 120, note 'QA-LOG01-xxx…' (255 characters; clearing it is not saved); QA-Ao không vụ 01: env record 17/12 (7.9 / 8 / 120) by T1, crop Tôm sú closed 17/12 11:32 by O1 (pond now empty) 17/12: env record 388d3cee… (QA-LOG02) on 'Ao thử 1' (QA farm) made by T1 with P1's cropId — kept on purpose as evidence for BUG-FARMLOG-02 (tester decisi
- OBS: clearing the note in 'Sửa nhật ký' and saving keeps the old note (empty note not saved)
- Activity list 'Nhật ký hoạt động' shows the 00:00 record as 'Đo nước 07:00' (same +7 h as BUG-INT05-01)
- T1 (Trần Minh Kỹ, assigned to Ao Thanh Chiêm 01 only in Admin > Quản lý người dùng) can pick 'QA-Ao không vụ 01' and save a log there, whose technician is Quý Phạm: ask BA whether farm-level scope is meant
- To run again: one environment record per pond per day: run on a new day or on a pond with an active crop and no record today
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
