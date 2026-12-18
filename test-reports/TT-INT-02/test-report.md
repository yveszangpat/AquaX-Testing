# Test Report — TT-INT-02: Device offline → notification → escalation after T2

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (14:16–14:16, machine time) · **Run:** 2
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/iot-devices, https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/notifications (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** BLOCKED — BLOCKED: Account T2 does not exist (Q-19) (BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) steps were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| API reads | call the API directly (Q-18) | no direct API call (Q-18 open); responses are the page's own requests captured in the test browser, token never stored |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-INT-02 | The cross-module flow completes with consistent data at every step. | Account T2 does not exist (Q-19); stopping a P1 device's data needs the device / sensor channel (Q-18); T2 minutes open (Q-12). Web now: /iot-devices 'TỔNG THIẾT BỊ 1 · ONLINE 1' while /alerts lists 'Thiết bị mất kết nối' for dev1–dev5 of Ao Thanh Chiêm 01 since 29/10/2026, all 'Mới' with no sign of escalation (raw time '2026-10-29T04:38:17.112Z' as in BUG-318809-01) | **BLOCKED** | `screenshots/01-int-02-stop-a-p1-device-s.png` (missing) `screenshots/02-int-02-do-not-handle-it-within.png` (missing) [01b](screenshots/01b-int-02-web-iot-devices.png) [02b](screenshots/02b-int-02-web-offline-alerts.png) |  |

## Step results

### 1. TC-INT-02 · Integration · P0 → **BLOCKED**

Traces to: US-AL-002, US-WM-005 · AC-04 · FR-04-002, FR-03-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T2** (`./tools/agent-login.sh app T2` (app) or `web T2` (web), as the step needs; skip if already logged in as T2) and go to the screen of Device offline → notification → escalation after T2. | The screen opens with no error message. | — | not recorded | `screenshots/01a-V01-start.png` (missing) |
| 2 | Stop a P1 device's data beyond the offline time. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/01-int-02-stop-a-p1-device-s.png` (missing) |
| 3 | Do not handle it within T2 minutes. | The cross-module flow completes with consistent data at every step. | — | not recorded | `screenshots/02-int-02-do-not-handle-it-within.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: the P0 integration case is BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (flow not run) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-02/`. | **Not met**: 2 evidence file(s) missing |

- **Video:** [video/TT-INT-02.mp4](video/TT-INT-02.mp4) — 13.2 s, 1366×768, 15 fps — Admin web: /iot-devices and offline alerts (read-only); URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| — | — | No bug found in this run. | — | — | — |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
