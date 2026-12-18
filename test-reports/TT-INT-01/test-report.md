# Test Report — TT-INT-01: Metric out of range → alert → notification to the right roles → escalation after T1

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (14:16–14:16, machine time) · **Run:** 2
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/notifications (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** BLOCKED — BLOCKED: Sending pH 9.0 for P1 needs the sensor data channel or a mock (Q-18) (BLOCKED 1)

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
| 1 | TC-INT-01 | The cross-module flow completes with consistent data at every step. | Sending pH 9.0 for P1 needs the sensor data channel or a mock (Q-18); the recipient check covers the app roles U1 / S1 / T1 (app, not in this web run) and T1 minutes is open (Q-12). Web now: /alerts 'MỞ 12 · NGUY CẤP 11 · CHƯA ĐỌC 12', no pH alert | **BLOCKED** | `screenshots/01-int-01-send-ph-9-0-for.png` (missing) `screenshots/02-int-01-check-each-role-s-notifications.png` (missing) `screenshots/03-int-01-do-not-handle-the-alert.png` (missing) [01b](screenshots/01b-int-01-web-alerts.png) [02b](screenshots/02b-int-01-web-notifications.png) |  |

## Step results

### 1. TC-INT-01 · Integration · P0 → **BLOCKED**

Traces to: US-AL-001, US-AL-006, US-NO-001 · AC-04 · FR-04-001, FR-04-006, FR-12-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1` (app) or `web T1` (web), as the step needs; skip if already logged in as T1) and go to the screen of Metric out of range → alert → notification to the right roles → escalation after T1. | The screen opens with no error message. | — | not recorded | `screenshots/01a-V01-start.png` (missing) |
| 2 | Send pH 9.0 for P1 (via the sensor data channel/mock, Q-18). | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/01-int-01-send-ph-9-0-for.png` (missing) |
| 3 | Check each role's notifications against the recipient table (User Flow §7). | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/02-int-01-check-each-role-s-notifications.png` (missing) |
| 4 | Do not handle the alert within T1 minutes (Q-12). | The cross-module flow completes with consistent data at every step. | — | not recorded | `screenshots/03-int-01-do-not-handle-the-alert.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: the P0 integration case is BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (flow not run) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-01/`. | **Not met**: 3 evidence file(s) missing |

- **Video:** [video/TT-INT-01.mp4](video/TT-INT-01.mp4) — 13.1 s, 1366×768, 15 fps — Admin web: /alerts and /notifications (read-only); URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| — | — | No bug found in this run. | — | — | — |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
