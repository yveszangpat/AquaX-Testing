# Test Report — TT-3188-11: #3188 §4.11 Recent activity

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (11:33–11:35, machine time) · **Run:** 5
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — ACTIVITY-05 FAIL: range 29/10–29/10 also returns an activity of 28/10 13:30 (same cause as BUG-318805-02); P0 ACTIVITY-06 BLOCKED (no P4/F3); 01, 02, 03, 04, 07, 08 PASS (PASS 6 · FAIL 1 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 | U1 (MANAGER) is sent from /dashboard to /unauthorized (01b); the cases ran as O1, the only role that opens the owner Dashboard |
| Data set (ACT1) | ACT1 | existing Dev activity of Thanh Chiêm Aqua Farm 28/10–15/12/2026 (feeding, water quality, incidents, harvest update, alerts, device command), part of it left by TT-SMOKE; time filter 'Tùy chọn' |
| Activity API failure (08) | activity API fails | /api/dashboard/owner/activities answered 500 by a Playwright route after real data had loaded; Dev unchanged |
| Login email / URL | no login email; address bar visible | account email blurred; login emails in captured responses replaced by '<ROLE email>'; URL badge bottom left |
| Smoke gate | TT-SMOKE passed | TT-SMOKE partial; tester switched to web only |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-ACTIVITY-01 | All valid activity related to ponds in scope/filter is shown. | 01/10–15/12: the response has 20 activities, all of O1's ponds (Ao Thanh Chiêm 01, QA-Ao không vụ 01), shown in the section | **PASS** | [01](screenshots/01-activity-01-open-activity-in-a-time.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-activity-01-u1-dashboard-unauthorized.png) |  |
| 2 | TC-3188-ACTIVITY-02 | Newest activity first, sorted by timestamp descending. | Order follows occurredAt descending: 15/12 09:46Z, 08:00Z, 03:22Z, 00:45Z, 00:00Z, 2/12 08:35Z, 08:10Z, 29/10 07:00Z, 05:10Z… | **PASS** | [02](screenshots/02-activity-02-check-the-order-of-act1.png) [V01](screenshots/02a-V01-start.png) |  |
| 3 | TC-3188-ACTIVITY-03 | Has pond, content and time; plus actor/device/alert if the backend provides them. | Item: 'Cho ăn 3 kg' · 'QA-Ao không vụ 01 · 16:46 15/12/26' · 'Thức ăn viên 3mm' · actor 'Nguyễn Văn Hải' | **PASS** | [03](screenshots/03-activity-03-check-an-activity-item.png) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3188-ACTIVITY-04 | Not only alerts; all valid operational events appear. | Types in the list: FEEDING, ENVIRONMENT, INCIDENT, LIFECYCLE (harvest update), ALERT, DEVICE (command 'Bật Sục oxy dev3') — not only alerts | **PASS** | [04](screenshots/04-activity-04-the-dataset-has-alert-device.png) [V01](screenshots/04a-V01-start.png) |  |
| 5 | TC-3188-ACTIVITY-05 | Excluded per the time filter/timezone contract. | CUSTOM from=2026-12-09T17:00Z to=2026-12-15T16:59:59.999Z → backend timeRange 2026-12-09T00:00Z – 2026-12-15T23:59:59.999Z | **FAIL** | [05](screenshots/05-activity-05-activity-outside-the-time-boundary.png) [V01](screenshots/05a-V01-start.png) [05b](screenshots/05b-activity-05-range-29-10-only.png) | BUG-318805-02 (repeat) |
| 6 | TC-3188-ACTIVITY-06 | Not rendered or counted. | Partly checked 17/12 (Q-18 approved): activities?farmId=<F3> → 403 and O1's activities have no F3 / P4 item, but no activity on F3 / P4 is known to exist (TT-3188-01 attachment 05). | **BLOCKED** | `screenshots/06-activity-06-activity-of-p4-f3-is.png` (missing) [V01](screenshots/06a-V01-start.png) |  |
| 7 | TC-3188-ACTIVITY-07 | A clear "Hoạt động gần đây" (recent activity) empty state. | 'Hôm nay' + 'Cần chú ý': 'Không có hoạt động gần đây' | **PASS** | [07](screenshots/07-activity-07-no-activity-in-the-filter.png) [V01](screenshots/07a-V01-start.png) |  |
| 8 | TC-3188-ACTIVITY-08 | The activity section shows error/retry; old data without a clear timestamp is not used. | activities 500 after real data was shown: section switches to 'Không tải được khu vực này' + 'Thử lại'; the old list is not kept | **PASS** | [08 json](attachments/08-activity-08-the-activity-api-fails.json) [V01](screenshots/08a-V01-start.png) [08b](screenshots/08b-activity-08-activity-api-fails.png) |  |

## Step results

### 1. TC-3188-ACTIVITY-01 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.11 Recent activity. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open activity in a time range containing ACT1. | All valid activity related to ponds in scope/filter is shown. | Activity of in-scope ponds shown | **PASS** (20 items in one response — possibly a cap; no 'see more') | [01](screenshots/01-activity-01-open-activity-in-a-time.png) |

### 2. TC-3188-ACTIVITY-02 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.11 Recent activity. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Check the order of ACT1. | Newest activity first, sorted by timestamp descending. | Newest first | **PASS** (the feeding entered at 09:46 shows as 16:46 (BUG-SMOKE-01)) | [02](screenshots/02-activity-02-check-the-order-of-act1.png) |

### 3. TC-3188-ACTIVITY-03 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.11 Recent activity. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Check an activity item. | Has pond, content and time; plus actor/device/alert if the backend provides them. | Pond, content, time and actor | **PASS** (incident items show raw 'Device ID: <uuid> · Hub: …'; alert items show the raw ISO time in the text (BUG-318809-01)) | [03](screenshots/03-activity-03-check-an-activity-item.png) |

### 4. TC-3188-ACTIVITY-04 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.11 Recent activity. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | The dataset has alert, device, feeding, user action and pond update events. | Not only alerts; all valid operational events appear. | All operational event types appear | **PASS** | [04](screenshots/04-activity-04-the-dataset-has-alert-device.png) |

### 5. TC-3188-ACTIVITY-05 · Edge · P1 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.11 Recent activity. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Activity outside the time boundary. | Excluded per the time filter/timezone contract. | CUSTOM from=2026-12-09T17:00Z to=2026-12-15T16:59:59.999Z → backend timeRange 2026-12-09T00:00Z – 2026-12-15T23:59:59.999Z | **FAIL** (backend shifts custom ranges by the UTC day, see BUG-318805-02) | [05](screenshots/05-activity-05-activity-outside-the-time-boundary.png) |

### 6. TC-3188-ACTIVITY-06 · Negative · P0 → **BLOCKED**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.11 Recent activity. | The screen opens with no error message. | — | not recorded | [V01](screenshots/06a-V01-start.png) |
| 2 | Activity of P4/F3 is returned. | Not rendered or counted. | — | not recorded | `screenshots/06-activity-06-activity-of-p4-f3-is.png` (missing) |

### 7. TC-3188-ACTIVITY-07 · Happy · P2 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.11 Recent activity. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | No activity in the filter. | A clear "Hoạt động gần đây" (recent activity) empty state. | Clear empty state | **PASS** | [07](screenshots/07-activity-07-no-activity-in-the-filter.png) |

### 8. TC-3188-ACTIVITY-08 · Negative · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.11 Recent activity. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | The activity API fails. | The activity section shows error/retry; old data without a clear timestamp is not used. | Error + retry, no stale list | **PASS** (backend message shown raw) | [08 json](attachments/08-activity-08-the-activity-api-fails.json) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: ACTIVITY-05 FAIL (BUG-318805-02); P0 ACTIVITY-06 BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Not met: raw IDs / ISO times inside activity text |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-11/`. | **Not met**: 1 evidence file(s) missing |

- **Video:** [video/TT-3188-11.mp4](video/TT-3188-11.mp4) — 51.7 s, 1366×768, 15 fps — O1 Dashboard: activity for Hôm nay, range 01/10–15/12, 01/10–28/10, 29/10–29/10, Hôm nay + Cần chú ý (empty), activities faked 500; URL badge; account email blurred. U1 check (01b) outside the video

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318805-02 (repeat) | TC-3188-ACTIVITY-05 | CUSTOM from=2026-12-09T17:00Z to=2026-12-15T16:59:59.999Z → backend timeRange 2026-12-09T00:00Z – 2026-12-15T23:59:59.999Z | | [05](screenshots/05-activity-05-activity-outside-the-time-boundary.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Steps name U1, but MANAGER cannot open the owner Dashboard: ask BA
- Activity response carries the actor's login email (not shown on screen) — check in TT-NFR-SEC
- Dev activity includes QA test items (QA-SM06, QA-SM08) left by smoke runs
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
