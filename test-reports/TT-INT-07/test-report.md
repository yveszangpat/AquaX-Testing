# Test Report — TT-INT-07: Device offline-time threshold at the boundary

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (14:17–14:17, machine time) · **Run:** 2
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/iot-devices, https://dev-admin-portal.aquax.vn/alerts (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** BLOCKED — BLOCKED: Offline threshold X is open (Q-12) and stopping D1's data needs the device / sensor channel (Q-18). Web now: /iot-devices shows 1 device, 'Online' (BLOCKED 1)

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
| 1 | TC-INT-07 | The offline alert appears exactly at the time threshold. | Offline threshold X is open (Q-12) and stopping D1's data needs the device / sensor channel (Q-18). Web now: /iot-devices shows 1 device, 'Online' | **BLOCKED** | `screenshots/01-int-07-stop-data-from-device-d1.png` (missing) `screenshots/02-int-07-check-at-x-1-minute.png` (missing) [01b](screenshots/01b-int-07-web-iot-devices.png) |  |

## Step results

### 1. TC-INT-07 · Boundary · P0 → **BLOCKED**

Traces to: US-AL-002, US-WM-005 · AC-04 · FR-04-002, FR-03-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Device offline-time threshold at the boundary. | The screen opens with no error message. | — | not recorded | `screenshots/01a-V01-start.png` (missing) |
| 2 | Stop data from device D1 (P1); check at X − 1 minute. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/01-int-07-stop-data-from-device-d1.png` (missing) |
| 3 | Check at X + 1 minute. | The offline alert appears exactly at the time threshold. | — | not recorded | `screenshots/02-int-07-check-at-x-1-minute.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: the P0 integration case is BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (flow not run) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-07/`. | **Not met**: 2 evidence file(s) missing |

- **Video:** [video/TT-INT-07.mp4](video/TT-INT-07.mp4) — 6.9 s, 1366×768, 15 fps — Admin web: /iot-devices (read-only); URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| — | — | No bug found in this run. | — | — | — |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
