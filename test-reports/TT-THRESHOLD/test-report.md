# Test Report — TT-THRESHOLD: Water-quality alert thresholds (boundary values)

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (14:07–14:08, machine time) · **Run:** 2
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard, https://dev-admin-portal.aquax.vn/alerts (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** BLOCKED — All 7 cases BLOCKED: readings can only be sent through the sensor channel / API (Q-18) and U1's app is out of this web run. The web threshold form rejects min > max; the web's ranges differ from the test data for temperature, salinity and alkalinity (BA question) (BLOCKED 7)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) steps were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| API reads | call the API directly (Q-18) | no direct API call (Q-18 open); responses are the page's own requests captured in the test browser, token never stored |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| Threshold form (THR-07) | enter invalid thresholds and save | entered on P1's 'Cài ngưỡng' form as Admin; any save request was intercepted and aborted in the test browser, so nothing was saved (ranges unchanged after F5) |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-THR-01 | 7.49 and 8.51 create an alert; 7.50, 7.51, 8.00, 8.49, 8.50 do not | Sending pH readings needs the sensor data channel or a mock (Q-18); the web has no way to send a reading. Ranges shown for P1 on the web (pond detail 'Chỉ số nước'): pH 7.5–8.5, DO 4–7 mg/L, Temp 24–32 °C, Mặn 8–25 ppt, ORP 200–300 mV, Kiềm 80–160 mg/L — pH matches the test data (7.50–8.50) | **BLOCKED** | `screenshots/01-thr-01-send-these-ph-values-for.png` (missing) `screenshots/02-thr-01-after-each-value-check-the.png` (missing) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-thr-01-current-ranges-p1.png) |  |
| 2 | TC-THR-02 | 3.99 and 4.00 create an alert (threshold DO > 4); 4.01 and 6.00 do not | Same as THR-01 (no way to send DO readings, Q-18). Web DO range 4–7 mg/L; the test data expects an alert at 4.00 ('DO > 4'), while the web shows 4 as inside the range — BA to confirm | **BLOCKED** | `screenshots/03-thr-02-send-these-do-mg-l.png` (missing) `screenshots/04-thr-02-after-each-value-check-the.png` (missing) [V01](screenshots/03a-V01-start.png) |  |
| 3 | TC-THR-03 | 4.9 and 30.1 create an alert; the others do not | Same as THR-01 (Q-18). Web salinity range 8–25 ppt, but the test data uses 5.0–30.0 ‰ — BA to confirm which limits are right | **BLOCKED** | `screenshots/05-thr-03-send-these-salinity-values-for.png` (missing) `screenshots/06-thr-03-after-each-value-check-the.png` (missing) [V01](screenshots/05a-V01-start.png) |  |
| 4 | TC-THR-04 | 22.9 and 32.1 create an alert; the others do not | Same as THR-01 (Q-18). Web temperature range 24–32 °C, but the test data uses 23.0–32.0 °C — BA to confirm | **BLOCKED** | `screenshots/07-thr-04-send-these-temperature-c-values.png` (missing) `screenshots/08-thr-04-after-each-value-check-the.png` (missing) [V01](screenshots/07a-V01-start.png) |  |
| 5 | TC-THR-05 | 79 and 181 create an alert; the others do not | Same as THR-01 (Q-18). Web alkalinity range 80–160 mg/L, but the test data uses 80–180 — BA to confirm | **BLOCKED** | `screenshots/09-thr-05-send-these-alkalinity-mg-l.png` (missing) `screenshots/10-thr-05-after-each-value-check-the.png` (missing) [V01](screenshots/09a-V01-start.png) |  |
| 6 | TC-THR-06 | Bad data creates no false alerts and no out-of-scope alerts leak. | Bad readings (null, 'abc', pH 2, DO 30, all zero) and a pH 9.0 reading for P3 need the sensor channel / API (Q-18); P3 does not exist on Dev (Q-19); the U1 check is in the app | **BLOCKED** | `screenshots/11-thr-06-send-for-p1-a-reading.png` (missing) `screenshots/12-thr-06-send-for-p1-ph-2.png` (missing) `screenshots/13-thr-06-send-ph-9-0-for.png` (missing) [V01](screenshots/11a-V01-start.png) [V01](screenshots/13a-V01-start.png) |  |
| 7 | TC-THR-07 | Only valid configurations by authorised users are saved. | Steps 2–3 seen: pH min 8.5 / max 7.5 → 'Ngưỡng Min không được lớn hơn Max', no request sent; DO min 'abc' → the number field takes no letters, stays empty, and 'Lưu ngưỡng' sends {parameter: 'DO', minValue: null, maxValue: 7} (aborted, nothing saved) — an empty field clears the minimum, as the help text 'Để trống nếu không dùng ngưỡng' says. After F5 ranges unchanged. Step 4 (assistant's token on the update API) needs Q-18 | **BLOCKED** | [14](screenshots/14-thr-07-enter-ph-min-8-5.png) [15](screenshots/15-thr-07-enter-do-min-abc-and.png) `attachments/16-thr-07-with-an-assistant-s-token.json` (missing) [V01](screenshots/14a-V01-start.png) [V05](screenshots/14b-V05-after-reload.png) |  |

## Step results

### 1. TC-THR-01 · Boundary · P0 → **BLOCKED**

Traces to: US-AL-001, US-WM-002, US-SC-001 · AC-04, AC-03 · FR-04-001, FR-03-002, FR-13-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | — | not recorded | [V01](screenshots/01a-V01-start.png) |
| 2 | Send these pH values for P1 one reading at a time: 7.49 / 7.50 / 7.51 / 8.00 / 8.49 / 8.50 / 8.51. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/01-thr-01-send-these-ph-values-for.png` (missing) |
| 3 | After each value, check the status colour and the Alerts tab. | 7.49 and 8.51 create an alert; 7.50, 7.51, 8.00, 8.49, 8.50 do not | — | not recorded | `screenshots/02-thr-01-after-each-value-check-the.png` (missing) |

### 2. TC-THR-02 · Boundary · P0 → **BLOCKED**

Traces to: US-AL-001, US-WM-002, US-SC-001 · AC-04, AC-03 · FR-04-001, FR-03-002, FR-13-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | — | not recorded | [V01](screenshots/03a-V01-start.png) |
| 2 | Send these DO (mg/L) values for P1 one reading at a time: 3.99 / 4.00 / 4.01 / 6.00. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/03-thr-02-send-these-do-mg-l.png` (missing) |
| 3 | After each value, check the status colour and the Alerts tab. | 3.99 and 4.00 create an alert (threshold DO > 4); 4.01 and 6.00 do not | — | not recorded | `screenshots/04-thr-02-after-each-value-check-the.png` (missing) |

### 3. TC-THR-03 · Boundary · P0 → **BLOCKED**

Traces to: US-AL-001, US-WM-002, US-SC-001 · AC-04, AC-03 · FR-04-001, FR-03-002, FR-13-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | — | not recorded | [V01](screenshots/05a-V01-start.png) |
| 2 | Send these Salinity (‰) values for P1 one reading at a time: 4.9 / 5.0 / 5.1 / 29.9 / 30.0 / 30.1. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/05-thr-03-send-these-salinity-values-for.png` (missing) |
| 3 | After each value, check the status colour and the Alerts tab. | 4.9 and 30.1 create an alert; the others do not | — | not recorded | `screenshots/06-thr-03-after-each-value-check-the.png` (missing) |

### 4. TC-THR-04 · Boundary · P0 → **BLOCKED**

Traces to: US-AL-001, US-WM-002, US-SC-001 · AC-04, AC-03 · FR-04-001, FR-03-002, FR-13-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | — | not recorded | [V01](screenshots/07a-V01-start.png) |
| 2 | Send these Temperature (°C) values for P1 one reading at a time: 22.9 / 23.0 / 23.1 / 31.9 / 32.0 / 32.1. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/07-thr-04-send-these-temperature-c-values.png` (missing) |
| 3 | After each value, check the status colour and the Alerts tab. | 22.9 and 32.1 create an alert; the others do not | — | not recorded | `screenshots/08-thr-04-after-each-value-check-the.png` (missing) |

### 5. TC-THR-05 · Boundary · P0 → **BLOCKED**

Traces to: US-AL-001, US-WM-002, US-SC-001 · AC-04, AC-03 · FR-04-001, FR-03-002, FR-13-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | — | not recorded | [V01](screenshots/09a-V01-start.png) |
| 2 | Send these Alkalinity (mg/L) values for P1 one reading at a time: 79 / 80 / 81 / 179 / 180 / 181. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/09-thr-05-send-these-alkalinity-mg-l.png` (missing) |
| 3 | After each value, check the status colour and the Alerts tab. | 79 and 181 create an alert; the others do not | — | not recorded | `screenshots/10-thr-05-after-each-value-check-the.png` (missing) |

### 6. TC-THR-06 · Negative · P0 → **BLOCKED**

Traces to: US-AL-001, US-WM-002 · AC-04, AC-03 · FR-04-001, FR-03-002

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | — | not recorded | [V01](screenshots/11a-V01-start.png) |
| 2 | Send for P1: a reading with pH missing (null) and a reading with pH = 'abc'. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/11-thr-06-send-for-p1-a-reading.png` (missing) |
| 3 | Send for P1: pH 2, DO 30 and an all-zero row. | Done with no error message; the screen shows the result of this action. | — | not recorded | `screenshots/12-thr-06-send-for-p1-ph-2.png` (missing) |
| 4 | Send pH 9.0 for P3 (outside U1's scope) and open the app as U1. | Bad data creates no false alerts and no out-of-scope alerts leak. | — | not recorded | `screenshots/13-thr-06-send-ph-9-0-for.png` (missing) |

### 7. TC-THR-07 · Negative · P0 → **BLOCKED**

Traces to: US-SC-001 · AC-02 · FR-13-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | — | not recorded | [V01](screenshots/14a-V01-start.png) |
| 2 | Enter pH min = 8.5, max = 7.5 and save. | Done with no error message; the screen shows the result of this action. | — | not recorded | [14](screenshots/14-thr-07-enter-ph-min-8-5.png) |
| 3 | Enter DO min = 'abc' and save. | Done with no error message; the screen shows the result of this action. | — | not recorded | [15](screenshots/15-thr-07-enter-do-min-abc-and.png) |
| 4 | With an assistant's token, call the update-threshold API. | Only valid configurations by authorised users are saved. | — | not recorded | `attachments/16-thr-07-with-an-assistant-s-token.json` (missing) |
| 5 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | — | not recorded | [V05](screenshots/14b-V05-after-reload.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: 7 BLOCKED (P0) |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met for what was seen: no false alert, no out-of-scope data |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-THRESHOLD/`. | **Not met**: 14 evidence file(s) missing |

- **Video:** [video/TT-THRESHOLD.mp4](video/TT-THRESHOLD.mp4) — 30.9 s, 1366×768, 15 fps — Admin web 14:07–14:08: P1 pond detail ranges, pH and DO threshold forms with aborted save, reload; URL badge bottom left; email blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| — | — | No bug found in this run. | — | — | — |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
