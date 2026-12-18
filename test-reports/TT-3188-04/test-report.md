# Test Report — TT-3188-04: #3188 §4.4 Filter by farm

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (10:33–10:34, machine time) · **Run:** 10
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell 159), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — FARMFILTER-07 FAIL (farm filter not kept after F5, BUG-318804-01); 02 and 05 BLOCKED (no farm outside O1 in Dev / no dedicated farm to revoke, Q-19); 01, 03, 04, 06, 08 PASS (PASS 6 · FAIL 2)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 | U1 (MANAGER) is sent from /dashboard to /unauthorized (01b); the cases ran as O1, the only role that opens the owner Dashboard |
| Data set | F1 + F2 in scope, F3 outside | Dev has exactly one farm (Admin > Quản lý nông trại: Thanh Chiêm Aqua Farm) = F1; no F2, no F3 |
| Farm list failure (FARMFILTER-08) | the farm list API fails | /api/dashboard/owner/filters answered 500 by a Playwright route in the test browser; Dev unchanged |
| Login email / URL | no login email; address bar visible | account email blurred; login emails in captured responses replaced by '<ROLE email>'; URL badge bottom left |
| Smoke gate | TT-SMOKE passed | TT-SMOKE partial; tester switched to web only |
| TC-3188-FARMFILTER-05 (17/12) | revoke O1's access to F1 / P1, then restore | tester approved data changes; the revoke is refused while O1 has an open ticket in F1 (TCK-f7a91899, cannot be closed: BUG-INT03-01); rerun after that ticket is closed, or with an owner without open tickets |
| Scope cases (17/12) | F3 / P4 from Q-19 (O2's farm) | BA answer 17/12 (Q-18 approved, GET only on QA accounts): used existing out-of-scope QA data instead: F3 = 'Trại thử Operator (xoá sau khi test)' (QA farm, no owner, pond P4 'Ao thử 1'), plus closed farm 'QA-Farm ngoài phạm vi' |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-FARMFILTER-01 | Only F1/F2 in O1's scope appear, plus "Tất cả trang trại". | Farm dropdown: 'Tất cả trang trại', 'Thanh Chiêm Aqua Farm' = filters API farms ['Thanh Chiêm Aqua Farm'] = O1's farms | **PASS** | [01](screenshots/01-farmfilter-01-open-the-farm-dropdown.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-farmfilter-01-u1-dashboard-unauthorized.png) |  |
| 2 | TC-3188-FARMFILTER-02 | Cannot be selected/the backend rejects it; the Dashboard does not expose F3. | Farm select offers only 'Tất cả trang trại' / 'Thanh Chiêm Aqua Farm' (02b); /dashboard?farmId=<F3> is ignored; page requests edited F1 → F3: all 403 'Không có quyền truy cập trang trại này.', page falls back to O1's data, F3 never shown (02c, attachment 02) | **PASS** | [02 json](attachments/02-farmfilter-02-try-to-select-f3-via.json) [V01](screenshots/02a-V01-start.png) [02b](screenshots/02b-farmfilter-02-options-only-f1.png) [02b](screenshots/02b-farmfilter-02-unknown-farm-id-in-url.png) [02c](screenshots/02c-farmfilter-02-request-edited-to-f3.png) |  |
| 3 | TC-3188-FARMFILTER-03 | Metrics, farm cards, pond list, alerts, devices and activity belong only to F1. | F1 selected: all 8 dashboard requests carry farmId=6facd8c4…; cards 1/2/1/0/1/12/5, ponds Ao Thanh Chiêm 01 + QA-Ao không vụ 01, farm health 'Thanh Chiêm Aqua Farm', devices Online 0/5, activity of QA-Ao không vụ 01 — all F1 | **PASS** | [03](screenshots/03-farmfilter-03-select-f1.png) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3188-FARMFILTER-04 | The Dashboard restores F1+F2 data within O1's scope. | F1 → 'Tất cả trang trại': cards, pond list, farm health, devices and activity identical to the first load | **PASS** | [04](screenshots/04-farmfilter-04-select-tat-ca-trang-trai.png) [V01](screenshots/04a-V01-start.png) [04b](screenshots/04b-farmfilter-04-f1-selected-before.png) |  |
| 5 | TC-3188-FARMFILTER-05 | The filter clears the invalid selection, reloads options and shows a suitable message. | QA farm given 13:02:27 and removed 13:02:43; 'Làm mới': no message, Tổng trang trại 2, farm in options (screenshot 05-farmfilter-05-f1-is-revoked-deleted-locked.png) | **FAIL** | [05](screenshots/05-farmfilter-05-f1-is-revoked-deleted-locked.png) [V01](screenshots/05a-V01-start.png) [05b](screenshots/05b-farmfilter-05-revoke-refused.png) [05c](screenshots/05c-farmfilter-05-qa-farm-selected.png) | BUG-318804-02 |
| 6 | TC-3188-FARMFILTER-06 | Results apply AND logic without exposing other farms' data. | F1 + '7 ngày qua' + 'Ổn định': Tổng hồ 1, Ổn định 1, Nguy cấp 0, Cảnh báo 0, Offline 0; table only QA-Ao không vụ 01; summary request …farmId=…&timePreset=LAST_7D&status=STABLE — AND logic, no other farm | **PASS** | [06](screenshots/06-farmfilter-06-combine-the-f1-filter-with.png) [V01](screenshots/06a-V01-start.png) |  |
| 7 | TC-3188-FARMFILTER-07 | The F1 filter is kept after closing the drawer. | after F5 filters reset to 'Tất cả trang trại / Hôm nay / Tất cả' (screenshot 07-farmfilter-07-open-close-a-drawer-while.png) | **FAIL** | [07](screenshots/07-farmfilter-07-open-close-a-drawer-while.png) [V01](screenshots/07a-V01-start.png) [V03](screenshots/07b-V03-after-reload.png) [07c](screenshots/07c-farmfilter-07-drawer-open.png) | BUG-318804-01 |
| 8 | TC-3188-FARMFILTER-08 | The filter shows error/retry; it does not fall back to all farms in the system. | filters API 500: banner 'Không tải được bộ lọc' + 'Thử lại'; farm dropdown has only 'Tất cả trang trại' (no farm list of the system); metrics O1's | **PASS** | [08 json](attachments/08-farmfilter-08-the-farm-list-api-fails.json) [V01](screenshots/08a-V01-start.png) [08b](screenshots/08b-farmfilter-08-dropdown-while-filters-fail.png) [08c](screenshots/08c-farmfilter-08-page-while-filters-fail.png) |  |

## Step results

### 1. TC-3188-FARMFILTER-01 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.4 Filter by farm. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the Farm dropdown. | Only F1/F2 in O1's scope appear, plus "Tất cả trang trại". | Only O1's farm plus 'Tất cả trang trại' | **PASS** | [01](screenshots/01-farmfilter-01-open-the-farm-dropdown.png) |

### 2. TC-3188-FARMFILTER-02 · Negative · P0 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.4 Filter by farm. | The screen opens with no error message. | O1 web /dashboard opens, no error (17/12) | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Try to select F3 via the query or by editing the DOM/request. | Cannot be selected/the backend rejects it; the Dashboard does not expose F3. | only F1 offered; URL query ignored; edited request → 403, no F3 data (02b, 02c, attachment 02) | **PASS** | [02 json](attachments/02-farmfilter-02-try-to-select-f3-via.json) |

### 3. TC-3188-FARMFILTER-03 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.4 Filter by farm. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Select F1. | Metrics, farm cards, pond list, alerts, devices and activity belong only to F1. | Every section shows F1 data only (F1 is the only farm, so the values equal 'all') | **PASS** | [03](screenshots/03-farmfilter-03-select-f1.png) |

### 4. TC-3188-FARMFILTER-04 · Happy · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.4 Filter by farm. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Select "Tất cả trang trại" again. | The Dashboard restores F1+F2 data within O1's scope. | All-farm view restored (same values as the start) | **PASS** (extra shot 04b with F1 selected before) | [04](screenshots/04-farmfilter-04-select-tat-ca-trang-trai.png) |

### 5. TC-3188-FARMFILTER-05 · Edge · P0 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.4 Filter by farm. | The screen opens with no error message. | O1 web /dashboard opens, no error (17/12) | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | F1 is revoked/deleted/locked while selected. | The filter clears the invalid selection, reloads options and shows a suitable message. | QA farm given 13:02:27 and removed 13:02:43; 'Làm mới': no message, Tổng trang trại 2, farm in options | **FAIL** | [05](screenshots/05-farmfilter-05-f1-is-revoked-deleted-locked.png) |

### 6. TC-3188-FARMFILTER-06 · Edge · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.4 Filter by farm. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | Combine the F1 filter with time/status. | Results apply AND logic without exposing other farms' data. | Combined filters narrow to the one stable pond of F1 | **PASS** | [06](screenshots/06-farmfilter-06-combine-the-f1-filter-with.png) |

### 7. TC-3188-FARMFILTER-07 · Edge · P2 → **FAIL**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.4 Filter by farm. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | Open/close a drawer while F1 is selected. | The F1 filter is kept after closing the drawer. | F1 kept after closing the drawer | **PASS** (extra shot 07c with the drawer open) | [07](screenshots/07-farmfilter-07-open-close-a-drawer-while.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | after F5 filters reset to 'Tất cả trang trại / Hôm nay / Tất cả' | **FAIL** | [V03](screenshots/07b-V03-after-reload.png) |

### 8. TC-3188-FARMFILTER-08 · Negative · P1 → **PASS**

Traces to: US-WM-001 · AC-03 · FR-03-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh web U1`; skip if already logged in as U1) and go to the screen of #3188 §4.4 Filter by farm. | The screen opens with no error message. | O1 on /dashboard, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | The farm list API fails. | The filter shows error/retry; it does not fall back to all farms in the system. | Error + retry shown; no fallback to all farms of the system | **PASS** (screenshots 08b (dropdown), 08c (page)) | [08 json](attachments/08-farmfilter-08-the-farm-list-api-fails.json) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: FARMFILTER-02 and 05 BLOCKED (P0, Q-19 / Q-18); 07 FAIL |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: only O1's farm anywhere; no crash; failed section shows the backend message as is |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-04/`. | **Met** |

- **Video:** [video/TT-3188-04-web-1.mp4](video/TT-3188-04-web-1.mp4) — 9.3 s, 1366×768, 15 fps · [video/TT-3188-04-web-2.mp4](video/TT-3188-04-web-2.mp4) — 8.9 s, 1366×768, 15 fps · [video/TT-3188-04-web-3.mp4](video/TT-3188-04-web-3.mp4) — 11.0 s, 1366×768, 15 fps · [video/TT-3188-04-web-4.mp4](video/TT-3188-04-web-4.mp4) — 9.5 s, 1366×768, 15 fps · [video/TT-3188-04-web-5.mp4](video/TT-3188-04-web-5.mp4) — 8.1 s, 1366×768, 15 fps · [video/TT-3188-04.mp4](video/TT-3188-04.mp4) — 53.1 s, 1366×768, 15 fps — O1 Dashboard: farm dropdown, F1 selected, F1 + 7 days + Ổn định, pond drawer open/close, F5, back to all farms, unknown farmId in the URL, filters API faked 500; URL badge; account email blurred. U1 check (01b) outside the video; 17/12 scope / revoke runs (O1, emails blurred): TT-3188-04-web-1, TT-3188-04-web-2, TT-3188-04-web-3, TT-3188-04-web-4, TT-3188-04-web-5

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-318804-01 | TC-3188-FARMFILTER-07 | Owner Dashboard: selected farm filter is lost after a browser reload (F5) | Low | [V03](screenshots/07b-V03-after-reload.png) | not logged |
| BUG-318804-02 | TC-3188-FARMFILTER-05 | After a farm is revoked, 'Làm mới' keeps the revoked farm in options and counts, with no message | Medium | [05](screenshots/05-farmfilter-05-f1-is-revoked-deleted-locked.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Steps name U1, but MANAGER cannot open the owner Dashboard (/unauthorized): ask BA
- Pond drawer shows 'Ngày nuôi 78' for Ao Thanh Chiêm 01 (start 27/9/26) while the iOS app shows 'Ngày 79' today (15/12/26): day count differs by 1 between web and app
- The page does not read farmId from the URL, so a link to a filtered Dashboard is not possible
- FARMFILTER-02: when every call is 403 the page silently shows O1's own data; consider a message (OBS)
- BA 17/12: Q13 filters must keep values after F5 → BUG-318804-01 stays open; Q24 filters in URL = nice to have
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
