# Test Report — TT-INT-04: Assign a pond to an assistant → they see only that pond

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (14:17–14:17, machine time) · **Run:** 2
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** BLOCKED — BLOCKED: Account S1 does not exist (Q-19) (BLOCKED 1)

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
| 1 | TC-INT-04 | The cross-module flow completes with consistent data at every step. | Account S1 does not exist (Q-19); O1 cannot assign on the web (O1 /users → /unauthorized; only /dashboard opens), and the S1 check is in the app. Web now (Admin): assignments 'Lê Thanh Quản: Ao Thanh Chiêm 01, QA-Ao không vụ 01', 'Trần Minh Kỹ: Ao Thanh Chiêm 01' | **BLOCKED** | `screenshots/01-int-04-o1-assigns-only-p1-to.png` (missing) `screenshots/02-int-04-s1-logs-in-and-opens.png` (missing) `screenshots/03-int-04-o1-revokes-p1-s1-refreshes.png` (missing) [01b](screenshots/01b-int-04-web-assign-page-admin.png) [01c](screenshots/01c-int-04-o1-users-unauthorized.png) |  |

## Step results

### 1. TC-INT-04 · Integration · P0 → **BLOCKED**

Traces to: US-AU-006, US-AU-007 · AC-01 · FR-01-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1` (app) or `web O1` (web), as the step needs; skip if already logged in as O1) and go to the screen of Assign a pond to an assistant → they see only that pond. | The screen opens with no error message. | — | not recorded | `screenshots/01a-V01-start.png` (missing) |
| 2 | O1 assigns only P1 to S1. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/01-int-04-o1-assigns-only-p1-to.png` (missing) |
| 3 | S1 logs in and opens the pond list. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/02-int-04-s1-logs-in-and-opens.png` (missing) |
| 4 | O1 revokes P1; S1 refreshes. | The cross-module flow completes with consistent data at every step. | — | not recorded | `screenshots/03-int-04-o1-revokes-p1-s1-refreshes.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: the P0 integration case is BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (flow not run) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-04/`. | **Not met**: 3 evidence file(s) missing |

- **Video:** [video/TT-INT-04.mp4](video/TT-INT-04.mp4) — 12.3 s, 1366×768, 15 fps — Admin web: assign page; O1 /unauthorized shot (01c) in a second browser; URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| — | — | No bug found in this run. | — | — | — |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
