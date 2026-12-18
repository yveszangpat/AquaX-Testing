# Test Report — TT-NFR-PERF: NFR – performance and delivery time

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-18 (14:10–14:15, machine time) · **Run:** 6
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** BLOCKED — NFR-01 PASS (Dashboard data done in 976 ms median of 5); NFR-02 BLOCKED (direct API, Q-18); NFR-03 BLOCKED (export runs as a background job, file not opened); NFR-07 BLOCKED (push on iPhone / app) (PASS 3 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) steps were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| API reads | call the API directly (Q-18) | no direct API call (Q-18 open); responses are the page's own requests captured in the test browser, token never stored |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| Disable cache (NFR-01) | DevTools > Network > Disable cache | each of the 5 runs in a new headless browser context (empty cache); times measured in the page (navigation start → last /api/dashboard response, LCP) from this Mac on the office network |
| NFR-02 (17/12) | sensor history API | BA 17/12 Q-18 approval (GET only); endpoint found from the web: /api/ponds/<id>/water-timeseries?range=24H/30D; timed from the test Mac with node fetch |
| Export (NFR-03) | click Export Excel and time it; open the file | 'Xuất file' starts a background job; time measured from the click to job 'completed' (page's own API poll), file downloaded from 'Báo cáo gần đây' after the tester's OK (18/12). Dev has 1 reading in the range, so the file is 7 KB |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-01 | Dashboard ≤ 3 s (median of 5 runs). | O1, 5 cold loads of /dashboard: last data request done at 1000 / 976 / 900 / 1081 / 918 ms (median 976 ms); LCP median 680 ms; load event median 367 ms; 8 dashboard requests each | **PASS** | [01](screenshots/01-nfr-01-open-devtools-network-enable-disable.png) [02 json](attachments/02-nfr-01-record-the-time-from-navigation.json) [V01](screenshots/01a-V01-start.png) |  |
| 2 | TC-NFR-02 | p95 ≤ 1 s. | GET /api/ponds/<P1>/water-timeseries, U1 token, 10 calls each: 24H p95 183 ms (98–183), 30D p95 141 ms (97–141), all 200 — target p95 ≤ 1 s met. Caveat: P1 has one sensor reading (29/10/2026), so every series holds 1 point and the response is 1356 bytes for both ranges; rerun when real sensor data exists | **PASS** | [03 json](attachments/03-nfr-02-call-the-sensor-history-api.json) [04](screenshots/04-nfr-02-call-again-with-a-30.png) [05](screenshots/05-nfr-02-calculate-the-p95-response-time.png) |  |
| 3 | TC-NFR-03 | ≤ 30 s; no out-of-scope data. | O1, 18/12/2026 13:40: export form, farm Thanh Chiêm Aqua Farm, pond Ao Thanh Chiêm 01, 18/12/2025–18/12/2026 (366 ngày), 11/11 columns, XLSX. 'Xuất file' → POST /api/reports/excel 202, job status 'completed' after 2.9 s; list row RPT-20261218-DCDDAE98 'Hoàn thành 7 KB'; download confirm → file in 0.7 s. File bao-cao-moi-truong-nuoc_2025-12-18.xlsx, sheet 'Water Monitoring': only Ao Thanh Chiêm 01 (1 row, 2026-10-29), no other pond or farm. Dev has only this one reading in the 12 months, so the time is for a 7 KB file, not the '~3.7 MB' the form estimates (screenshot 07-nfr-03-open-the-file-and | **PASS** | [06](screenshots/06-nfr-03-choose-a-report-for-1.png) [07](screenshots/07-nfr-03-open-the-file-and-check.png) [V01](screenshots/06a-V01-start.png) [06b](screenshots/06b-nfr-03-job-completed.png) [07d](screenshots/07d-nfr-03-web-report-time.png) | BUG-NFRPERF-01 |
| 4 | TC-NFR-07 | Push and in-app ≤ 30 s. | Push timing needs the iPhone app (real iPhone for push); not in this web run | **BLOCKED** | `screenshots/08-nfr-07-create-an-event-that-notifies.png` (missing) `screenshots/09-nfr-07-note-when-the-push-appears.png` (missing) |  |

## Step results

### 1. TC-NFR-01 · Performance · P1 → **PASS**

Traces to: US-NFR-003, US-WM-001 · AC-03 · NFR-01

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for NFR – performance and delivery time. | The login screen shows with no error message. | Login page, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open DevTools > Network, enable Disable cache, log in and open the Dashboard. | Done with no error message; the screen shows the result of this action. | Dashboard 'Tổng quan giám sát' loaded, no error | **PASS** | [01](screenshots/01-nfr-01-open-devtools-network-enable-disable.png) |
| 3 | Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times. | Dashboard ≤ 3 s (median of 5 runs). | Median 0.98 s ≤ 3 s | **PASS** (attachment 02 (all runs)) | [02 json](attachments/02-nfr-01-record-the-time-from-navigation.json) |

### 2. TC-NFR-02 · Performance · P1 → **PASS**

Traces to: US-NFR-004, US-WM-003 · AC-03 · NFR-02

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for the account the case names (section 3) (login API, or the session saved by `./tools/agent-login.sh web <code>`). Never print the token. | Token received; nothing secret shown on screen or in logs. | U1 (MANAGER) token from the saved web session, not printed | **PASS** |  |
| 2 | Call the sensor history API for P1, 24-hour range; repeat 10 times. | Request done; request and response saved (status + body, token masked). | 24H × 10: all 200, attachment 03 | **PASS** | [03 json](attachments/03-nfr-02-call-the-sensor-history-api.json) |
| 3 | Call again with a 30-day range; repeat 10 times. | Done with no error message; the screen shows the result of this action. | 30D × 10: all 200; web 'Chỉ số nước' → '30 ngày' (04) | **PASS** | [04](screenshots/04-nfr-02-call-again-with-a-30.png) |
| 4 | Calculate the p95 response time for each batch. | p95 ≤ 1 s. | p95 24H 183 ms, 30D 141 ms (nearest-rank), table 05 | **PASS** | [05](screenshots/05-nfr-02-calculate-the-p95-response-time.png) |

### 3. TC-NFR-03 · Performance · P1 → **PASS**

Traces to: US-NFR-005, US-RP-006 · AC-07 · NFR-03, FR-08-008

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of NFR – performance and delivery time. | The screen opens with no error message. | O1 opens /reports/export?type=water; form shows with no error | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | Choose a report for 1 pond, 12-month range, click Export Excel; time it. | Done with no error message; the screen shows the result of this action. | Pond Ao Thanh Chiêm 01, 18/12/2025–18/12/2026, XLSX; 'Xuất file' → job completed in 2.9 s (POST 202 → GET 'completed'), row 'Hoàn thành 7 KB' (screenshot 06b-nfr-03-job-completed.png) | **PASS** | [06](screenshots/06-nfr-03-choose-a-report-for-1.png) |
| 3 | Open the file and check the ponds/farms in it. | ≤ 30 s; no out-of-scope data. | File opened: 1 row, pond Ao Thanh Chiêm 01 only; total time from 'Xuất file' to file ≈ 3.6 s ≤ 30 s; no out-of-scope data | **PASS** | [07](screenshots/07-nfr-03-open-the-file-and-check.png) |

### 4. TC-NFR-07 · Performance · P1 → **BLOCKED**

Traces to: US-NO-002, US-NO-001 · AC-11, AC-04 · NFR-09

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of NFR – performance and delivery time. | The screen opens with no error message. | — | not recorded | `screenshots/08a-V01-start.png` (missing) |
| 2 | Create an event that notifies U1 (e.g. create an incident for P1); note time t0. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/08-nfr-07-create-an-event-that-notifies.png` (missing) |
| 3 | Note when the push appears on the iPhone (t1) and the in-app item (t2); repeat 5 times. | Push and in-app ≤ 30 s. | — | not recorded | `screenshots/09-nfr-07-note-when-the-push-appears.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: 3 BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: O1 sees only F1 |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-PERF/`. | **Not met**: 2 evidence file(s) missing |

- **Video:** [video/TT-NFR-PERF-part2.mp4](video/TT-NFR-PERF-part2.mp4) — 56.1 s, 1366×768, 15 fps · [video/TT-NFR-PERF.mp4](video/TT-NFR-PERF.mp4) — 108.8 s, 1366×768, 15 fps — Part 1 (14:10–14:13): Admin report pages; the 5 timed O1 loads ran in separate browsers (screenshot 01 = run 5). Part 2 (18/12 13:40–13:42): export form, 'Xuất file', job completed, download confirm. URL and time badge at the top; email replaced by <email>

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-NFRPERF-01 | TC-NFR-03 | Water-quality report shows the same reading at 04:00 on the web but 11:00 in the exported Excel file | Medium | `screenshots/07d-nfr-03-web-report-time.png, screenshots/07-nfr-03-open-the-file-and-check.png, attachments/06-nfr-03-export-job-timing.json` (missing) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- NFR-02: range=24H returns the 29/10 reading although it is outside the last 24 hours (series falls back to the last value) — ask BA / BE (OBS)
- Data left on Dev: reports RPT-20261218-9230EBEB and RPT-20261218-DCDDAE98 (water quality, Ao Thanh Chiêm 01, 18/12/2025–18/12/2026) in 'Báo cáo gần đây'; the older RPT-20261215-5878B985 is also still there
- NFR-03 file kept as attachments/07-nfr-03-export-file.xlsx (Dev data of P1, no personal data)
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
