# Test Report — TT-INT-06: Tapping a push after losing permission does not open the detail

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (14:17–14:17, machine time) · **Run:** 2
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** BLOCKED — BLOCKED: Push and tapping it happen on the iPhone app (real iPhone for push) (BLOCKED 1)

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
| 1 | TC-INT-06 | The cross-module flow completes with consistent data at every step. | Push and tapping it happen on the iPhone app (real iPhone for push); revoking P1 from U1 changes the shared assignment. Not in this web run | **BLOCKED** | `screenshots/01-int-06-create-an-event-for-p1.png` (missing) `screenshots/02-int-06-o1-revokes-p1-from-u1.png` (missing) `screenshots/03-int-06-u1-taps-the-push.png` (missing) [01b](screenshots/01b-int-06-web-users.png) |  |

## Step results

### 1. TC-INT-06 · Integration · P0 → **BLOCKED**

Traces to: US-NO-002 · AC-11, AC-01 · FR-12-002

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Tapping a push after losing permission does not open the detail. | The screen opens with no error message. | — | not recorded | `screenshots/01a-V01-start.png` (missing) |
| 2 | Create an event for P1 so U1 gets a push; do not open it. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/01-int-06-create-an-event-for-p1.png` (missing) |
| 3 | O1 revokes P1 from U1. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/02-int-06-o1-revokes-p1-from-u1.png` (missing) |
| 4 | U1 taps the push. | The cross-module flow completes with consistent data at every step. | — | not recorded | `screenshots/03-int-06-u1-taps-the-push.png` (missing) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: the P0 integration case is BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed (flow not run) |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-06/`. | **Not met**: 3 evidence file(s) missing |

- **Video:** [video/TT-INT-06.mp4](video/TT-INT-06.mp4) — 6.9 s, 1366×768, 15 fps — Admin web: /users (read-only); URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| — | — | No bug found in this run. | — | — | — |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
