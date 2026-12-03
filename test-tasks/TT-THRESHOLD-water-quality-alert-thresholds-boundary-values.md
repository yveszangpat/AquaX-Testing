# TT-THRESHOLD — Water-quality alert thresholds (boundary values)

| Item | Value |
|---|---|
| Test task | **TT-THRESHOLD** · 7 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | Threshold (cross-ticket, added in test plan v2.0) |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 7 · P1 0 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard**, **https://dev-admin-portal.aquax.vn/alerts** (pages taken from the case steps; check on the first run) · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-THRESHOLD/` (Android: `test-reports/android/TT-THRESHOLD/`) |
| Traceability | US-AL-001, US-SC-001, US-WM-002 · AC-02, AC-03, AC-04 · FR-03-002, FR-04-001, FR-13-001 · fit: Direct |
| Depends on | sensor-data channel (Q-18) |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Water thresholds had BVA only in the plan, with no data-driven case (T-07).

## 2. Preconditions

1. sensor-data channel (Q-18) has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
4. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
5. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-THRESHOLD/`.
6. The web opens without error at **https://dev-admin-portal.aquax.vn/dashboard**, **https://dev-admin-portal.aquax.vn/alerts**.
7. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
8. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
9. Dev / UAT only, never production; never the App Store demo accounts.
10. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
11. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **pH**: 7.49 / 7.50 / 7.51 / 8.00 / 8.49 / 8.50 / 8.51.
- DO (mg/L): 3.99 / 4.00 / 4.01 / 6.00.
- Salinity (‰): 4.9 / 5.0 / 5.1 / 29.9 / 30.0 / 30.1.
- Temperature (°C): 22.9 / 23.0 / 23.1 / 31.9 / 32.0 / 32.1.
- Alkalinity (mg/L): 79 / 80 / 81 / 179 / 180 / 181.
- P1, P3; null, 'abc', pH 2, DO 30, all-zero row.
- Admin account; assistant U1's token.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-THR-01 | Boundary | P0 | 1. Send these pH values for P1 one reading at a time: 7.49 / 7.50 / 7.51 / 8.00 / 8.49 / 8.50 / 8.51.<br>2. After each value, check the status colour and the Alerts tab. | 7.49 and 8.51 create an alert; 7.50, 7.51, 8.00, 8.49, 8.50 do not | `screenshots/01-thr-01-send-these-ph-values-for.png`<br>`screenshots/02-thr-01-after-each-value-check-the.png` |
| 2 | TC-THR-02 | Boundary | P0 | 1. Send these DO (mg/L) values for P1 one reading at a time: 3.99 / 4.00 / 4.01 / 6.00.<br>2. After each value, check the status colour and the Alerts tab. | 3.99 and 4.00 create an alert (threshold DO > 4); 4.01 and 6.00 do not | `screenshots/03-thr-02-send-these-do-mg-l.png`<br>`screenshots/04-thr-02-after-each-value-check-the.png` |
| 3 | TC-THR-03 | Boundary | P0 | 1. Send these Salinity (‰) values for P1 one reading at a time: 4.9 / 5.0 / 5.1 / 29.9 / 30.0 / 30.1.<br>2. After each value, check the status colour and the Alerts tab. | 4.9 and 30.1 create an alert; the others do not | `screenshots/05-thr-03-send-these-salinity-values-for.png`<br>`screenshots/06-thr-03-after-each-value-check-the.png` |
| 4 | TC-THR-04 | Boundary | P0 | 1. Send these Temperature (°C) values for P1 one reading at a time: 22.9 / 23.0 / 23.1 / 31.9 / 32.0 / 32.1.<br>2. After each value, check the status colour and the Alerts tab. | 22.9 and 32.1 create an alert; the others do not | `screenshots/07-thr-04-send-these-temperature-c-values.png`<br>`screenshots/08-thr-04-after-each-value-check-the.png` |
| 5 | TC-THR-05 | Boundary | P0 | 1. Send these Alkalinity (mg/L) values for P1 one reading at a time: 79 / 80 / 81 / 179 / 180 / 181.<br>2. After each value, check the status colour and the Alerts tab. | 79 and 181 create an alert; the others do not | `screenshots/09-thr-05-send-these-alkalinity-mg-l.png`<br>`screenshots/10-thr-05-after-each-value-check-the.png` |
| 6 | TC-THR-06 | Negative | P0 | 1. Send for P1: a reading with pH missing (null) and a reading with pH = 'abc'.<br>2. Send for P1: pH 2, DO 30 and an all-zero row.<br>3. Send pH 9.0 for P3 (outside U1's scope) and open the app as U1. | Bad data creates no false alerts and no out-of-scope alerts leak. | `screenshots/11-thr-06-send-for-p1-a-reading.png`<br>`screenshots/12-thr-06-send-for-p1-ph-2.png`<br>`screenshots/13-thr-06-send-ph-9-0-for.png` |
| 7 | TC-THR-07 | Negative | P0 | 1. Enter pH min = 8.5, max = 7.5 and save.<br>2. Enter DO min = 'abc' and save.<br>3. With an assistant's token, call the update-threshold API. | Only valid configurations by authorised users are saved. | `screenshots/14-thr-07-enter-ph-min-8-5.png`<br>`screenshots/15-thr-07-enter-do-min-abc-and.png`<br>`attachments/16-thr-07-with-an-assistant-s-token.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-THR-01 — Boundary · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Send these pH values for P1 one reading at a time: 7.49 / 7.50 / 7.51 / 8.00 / 8.49 / 8.50 / 8.51. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/01-thr-01-send-these-ph-values-for.png` |
| 3 | After each value, check the status colour and the Alerts tab. | 7.49 and 8.51 create an alert; 7.50, 7.51, 8.00, 8.49, 8.50 do not | V03 `screenshots/02-thr-01-after-each-value-check-the.png` |

#### 4.2 TC-THR-02 — Boundary · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Send these DO (mg/L) values for P1 one reading at a time: 3.99 / 4.00 / 4.01 / 6.00. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/03-thr-02-send-these-do-mg-l.png` |
| 3 | After each value, check the status colour and the Alerts tab. | 3.99 and 4.00 create an alert (threshold DO > 4); 4.01 and 6.00 do not | V03 `screenshots/04-thr-02-after-each-value-check-the.png` |

#### 4.3 TC-THR-03 — Boundary · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Send these Salinity (‰) values for P1 one reading at a time: 4.9 / 5.0 / 5.1 / 29.9 / 30.0 / 30.1. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/05-thr-03-send-these-salinity-values-for.png` |
| 3 | After each value, check the status colour and the Alerts tab. | 4.9 and 30.1 create an alert; the others do not | V03 `screenshots/06-thr-03-after-each-value-check-the.png` |

#### 4.4 TC-THR-04 — Boundary · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Send these Temperature (°C) values for P1 one reading at a time: 22.9 / 23.0 / 23.1 / 31.9 / 32.0 / 32.1. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/07-thr-04-send-these-temperature-c-values.png` |
| 3 | After each value, check the status colour and the Alerts tab. | 22.9 and 32.1 create an alert; the others do not | V03 `screenshots/08-thr-04-after-each-value-check-the.png` |

#### 4.5 TC-THR-05 — Boundary · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Send these Alkalinity (mg/L) values for P1 one reading at a time: 79 / 80 / 81 / 179 / 180 / 181. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/09-thr-05-send-these-alkalinity-mg-l.png` |
| 3 | After each value, check the status colour and the Alerts tab. | 79 and 181 create an alert; the others do not | V03 `screenshots/10-thr-05-after-each-value-check-the.png` |

#### 4.6 TC-THR-06 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Send for P1: a reading with pH missing (null) and a reading with pH = 'abc'. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/11-thr-06-send-for-p1-a-reading.png` |
| 3 | Send for P1: pH 2, DO 30 and an all-zero row. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/12-thr-06-send-for-p1-ph-2.png` |
| 4 | Send pH 9.0 for P3 (outside U1's scope) and open the app as U1. | Bad data creates no false alerts and no out-of-scope alerts leak. | V04 `screenshots/13-thr-06-send-ph-9-0-for.png` |

#### 4.7 TC-THR-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Enter pH min = 8.5, max = 7.5 and save. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/14-thr-07-enter-ph-min-8-5.png` |
| 3 | Enter DO min = 'abc' and save. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/15-thr-07-enter-do-min-abc-and.png` |
| 4 | With an assistant's token, call the update-threshold API. | Only valid configurations by authorised users are saved. | V04 `attachments/16-thr-07-with-an-assistant-s-token.json` |
| 5 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V05 `screenshots/14b-V05-after-reload.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-THRESHOLD/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-THR-01 | 7.49 and 8.51 create an alert; 7.50, 7.51, 8.00, 8.49, 8.50 do not | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-THR-02 | 3.99 and 4.00 create an alert (threshold DO > 4); 4.01 and 6.00 do not | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-THR-03 | 4.9 and 30.1 create an alert; the others do not | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-THR-04 | 22.9 and 32.1 create an alert; the others do not | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-THR-05 | 79 and 181 create an alert; the others do not | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-THR-06 | Bad data creates no false alerts and no out-of-scope alerts leak. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-THR-07 | Only valid configurations by authorised users are saved. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-THRESHOLD/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**, **https://dev-admin-portal.aquax.vn/alerts**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-THRESHOLD.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-THRESHOLD/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-THRESHOLD/
├── test-report.md
├── video/TT-THRESHOLD.mp4
├── attachments/
│   ├── 16-thr-07-with-an-assistant-s-token.json
└── screenshots/
    ├── 01-thr-01-send-these-ph-values-for.png
    ├── 02-thr-01-after-each-value-check-the.png
    ├── 03-thr-02-send-these-do-mg-l.png
    └── ...
```

Every file the task must produce (23 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 7 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (23 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-THRESHOLD.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-THRESHOLD/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-THRESHOLD/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-THR-01 | US-AL-001, US-WM-002, US-SC-001 | AC-04, AC-03 | FR-04-001, FR-03-002, FR-13-001 | Direct |
| TC-THR-02 | US-AL-001, US-WM-002, US-SC-001 | AC-04, AC-03 | FR-04-001, FR-03-002, FR-13-001 | Direct |
| TC-THR-03 | US-AL-001, US-WM-002, US-SC-001 | AC-04, AC-03 | FR-04-001, FR-03-002, FR-13-001 | Direct |
| TC-THR-04 | US-AL-001, US-WM-002, US-SC-001 | AC-04, AC-03 | FR-04-001, FR-03-002, FR-13-001 | Direct |
| TC-THR-05 | US-AL-001, US-WM-002, US-SC-001 | AC-04, AC-03 | FR-04-001, FR-03-002, FR-13-001 | Direct |
| TC-THR-06 | US-AL-001, US-WM-002 | AC-04, AC-03 | FR-04-001, FR-03-002 | Direct |
| TC-THR-07 | US-SC-001 | AC-02 | FR-13-001 | Direct |

Story and AC text:

- **US-AL-001** — As an operator, I want alerts created when water metrics exceed thresholds, so that abnormal ponds are surfaced automatically.
- **US-SC-001** — As an admin, I want to configure alert thresholds by metric and scope, so that alerts match operational policy.
- **US-WM-002** — As an operator, I want to view pH, DO, salinity, algae/ORP, alkalinity and temperature, so that I can assess pond conditions.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-THRESHOLD/test-report.md`)

```markdown
# Test Report — TT-THRESHOLD: Water-quality alert thresholds (boundary values)

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard, https://dev-admin-portal.aquax.vn/alerts (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 7)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-THR-01 | 7.49 and 8.51 create an alert; 7.50, 7.51, 8.00, 8.49, 8.50 do not | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-thr-01-send-these-ph-values-for.png) [02](screenshots/02-thr-01-after-each-value-check-the.png) | |

## Step results

### 1. TC-THR-01 · Boundary · P0 → …

Traces to: US-AL-001, US-WM-002, US-SC-001 · AC-04, AC-03 · FR-04-001, FR-03-002, FR-13-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of Water-quality alert thresholds (boundary values). | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Send these pH values for P1 one reading at a time: 7.49 / 7.50 / 7.51 / 8.00 / 8.49 / 8.50 / 8.51. | Done with no error message; the screen shows the result of this action. | … | … | [01](screenshots/01-thr-01-send-these-ph-values-for.png) |
| 3 | After each value, check the status colour and the Alerts tab. | 7.49 and 8.51 create an alert; 7.50, 7.51, 8.00, 8.49, 8.50 do not | … | … | [02](screenshots/02-thr-01-after-each-value-check-the.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-THRESHOLD/`. | Met / Not met: … |

- **Video:** [video/TT-THRESHOLD.mp4](video/TT-THRESHOLD.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
