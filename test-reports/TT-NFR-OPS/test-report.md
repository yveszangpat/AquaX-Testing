# Test Report — TT-NFR-OPS: NFR – offline sync and audit log

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (14:12–14:13, machine time) · **Run:** 5
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/activity-logs (pages taken from the case steps; check on the first run) · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — Both cases BLOCKED: offline sync needs the app in Airplane mode; the audit check needs 5 actions that change shared Dev data (permission, device command, crop close, threshold, incident close) (FAIL 1 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) steps were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| API reads | call the API directly (Q-18) | no direct API call (Q-18 open); responses are the page's own requests captured in the test browser, token never stored |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| NFR-09 (17/12) | five actions in one run | tester approved data changes; grant and crop close were done in TT-3214-04 / TT-FARMLOG the same morning (QA user, QA pond); device command sent to P1's Đèn (offline, state stays OFF); DO threshold changed and put back; incident close tried on the QA ticket TCK-f7a91899 |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-08 | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | Airplane mode and offline feeding records are app steps (real iPhone); not in this web run | **BLOCKED** | `screenshots/01-nfr-08-turn-on-airplane-mode-and.png` (missing) `screenshots/02-nfr-08-turn-off-airplane-mode-wait.png` (missing) [V01](screenshots/01a-V01-start.png) |  |
| 2 | TC-NFR-09 | 5/5 actions have complete audit records. | grant 13:02:27, revoke 13:02:43, DO threshold 13:02:59 / 13:03:09: none in Nhật ký hoạt động (screenshot 04-nfr-09-open-the-audit-log-and.png) | **FAIL** | [03](screenshots/03-nfr-09-perform-in-turn-grant-a.png) [04](screenshots/04-nfr-09-open-the-audit-log-and.png) [V01](screenshots/03a-V01-start.png) [03b](screenshots/03b-nfr-09-device-command.png) [03c](screenshots/03c-nfr-09-threshold-changed.png) [03d](screenshots/03d-nfr-09-close-ticket-form.png) [03e](screenshots/03e-nfr-09-close-confirm.png) | BUG-NFROPS-01 |

## Step results

### 1. TC-NFR-08 · Reliability · P1 → **BLOCKED**

Traces to: US-NFR-006, US-FD-001 · AC-11 · NFR-11

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of NFR – offline sync and audit log. | The screen opens with no error message. | — | not recorded | [V01](screenshots/01a-V01-start.png) |
| 2 | Turn on Airplane mode and enter 2 feeding records for P1. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/01-nfr-08-turn-on-airplane-mode-and.png` (missing) |
| 3 | Turn off Airplane mode, wait for sync, open the history in the app and on the web. | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | — | not recorded | `screenshots/02-nfr-08-turn-off-airplane-mode-wait.png` (missing) |

### 2. TC-NFR-09 · Audit · P1 → **FAIL**

Traces to: US-AU-008, US-IOT-003 · AC-12 · NFR-13, FR-01-008

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of NFR – offline sync and audit log. | The screen opens with no error message. | Admin P1 'Ao Thanh Chiêm 01' page, no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Perform in turn: grant a permission, send a device command, close a crop, change an alert threshold, close an incident. | Done with no error message; the screen shows the result of this action. | grant 13:02:27, revoke 13:02:43, DO threshold 13:02:59 / 13:03:09: none in Nhật ký hoạt động | **FAIL** | [03](screenshots/03-nfr-09-perform-in-turn-grant-a.png) |
| 3 | Open the audit log and find the 5 matching records. | 5/5 actions have complete audit records. | grant 13:02:27, revoke 13:02:43, DO threshold 13:02:59 / 13:03:09: none in Nhật ký hoạt động | **FAIL** | [04](screenshots/04-nfr-09-open-the-audit-log-and.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: 2 BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | not assessed |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-OPS/`. | **Not met**: 2 evidence file(s) missing |

- **Video:** [video/TT-NFR-OPS-web-1.mp4](video/TT-NFR-OPS-web-1.mp4) — 8.7 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-10.mp4](video/TT-NFR-OPS-web-10.mp4) — 18.8 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-2.mp4](video/TT-NFR-OPS-web-2.mp4) — 19.7 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-3.mp4](video/TT-NFR-OPS-web-3.mp4) — 18.9 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-4.mp4](video/TT-NFR-OPS-web-4.mp4) — 7.9 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-5.mp4](video/TT-NFR-OPS-web-5.mp4) — 20.3 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-6.mp4](video/TT-NFR-OPS-web-6.mp4) — 17.3 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-7.mp4](video/TT-NFR-OPS-web-7.mp4) — 14.3 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-8.mp4](video/TT-NFR-OPS-web-8.mp4) — 18.2 s, 1366×768, 15 fps · [video/TT-NFR-OPS-web-9.mp4](video/TT-NFR-OPS-web-9.mp4) — 18.1 s, 1366×768, 15 fps · [video/TT-NFR-OPS.mp4](video/TT-NFR-OPS.mp4) — 7.9 s, 1366×768, 15 fps — Admin web 14:12–14:13: activity log (read-only); URL badge bottom left; email blurred; web (Playwright, emails blurred): TT-NFR-OPS-web-1.webm, TT-NFR-OPS-web-2.webm, TT-NFR-OPS-web-3.webm, TT-NFR-OPS-web-4.webm, TT-NFR-OPS-web-5.webm, TT-NFR-OPS-web-6.webm, TT-NFR-OPS-web-7.webm, TT-NFR-OPS-web-8.webm, TT-NFR-OPS-web-9.webm, TT-NFR-OPS-web-10.webm

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-NFROPS-01 | TC-NFR-09 | Activity / audit log misses permission grant, crop close and alert-threshold change | High | [04](screenshots/04-nfr-09-open-the-audit-log-and.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: 17/12: TURN_ON command for P1 Đèn pending (device offline); DO threshold back to 4–7; TCK-f7a91899 still open (cannot be closed).
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
