# TT-NFR-PERF — NFR – performance and delivery time

| Item | Value |
|---|---|
| Test task | **TT-NFR-PERF** · 4 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | NFR (cross-ticket, added in test plan v2.0) |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 5 |
| Priority | P1 (cases: P0 0 · P1 4 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-NFR-PERF/` (Android: `test-reports/android/TT-NFR-PERF/`) |
| Traceability | US-NFR-003, US-NFR-004, US-NFR-005, US-NO-001, US-NO-002, US-RP-006, US-WM-001, US-WM-003 · AC-03, AC-04, AC-07, AC-11 · FR-08-008, NFR-01, NFR-02, NFR-03, NFR-09 · fit: Direct |
| Depends on | screens stable (Phase 2 done) |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Measurable NFR without a test case (Test plan v1.5 §6.6, RTM v1.1 gaps).

## 2. Preconditions

1. screens stable (Phase 2 done) has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
4. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
5. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-NFR-PERF/`.
6. The web opens without error at **https://dev-admin-portal.aquax.vn/dashboard**.
7. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
8. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
9. Dev / UAT only, never production; never the App Store demo accounts.
10. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
11. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Test accounts; synthetic data.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-01 | Performance | P1 | 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.<br>2. Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times. | Dashboard ≤ 3 s (median of 5 runs). | `screenshots/01-nfr-01-open-devtools-network-enable-disable.png`<br>`attachments/02-nfr-01-record-the-time-from-navigation.json` |
| 2 | TC-NFR-02 | Performance | P1 | 1. Call the sensor history API for P1, 24-hour range; repeat 10 times.<br>2. Call again with a 30-day range; repeat 10 times.<br>3. Calculate the p95 response time for each batch. | p95 ≤ 1 s. | `attachments/03-nfr-02-call-the-sensor-history-api.json`<br>`screenshots/04-nfr-02-call-again-with-a-30.png`<br>`screenshots/05-nfr-02-calculate-the-p95-response-time.png` |
| 3 | TC-NFR-03 | Performance | P1 | 1. Choose a report for 1 pond, 12-month range, click Export Excel; time it.<br>2. Open the file and check the ponds/farms in it. | ≤ 30 s; no out-of-scope data. | `screenshots/06-nfr-03-choose-a-report-for-1.png`<br>`screenshots/07-nfr-03-open-the-file-and-check.png` |
| 4 | TC-NFR-07 | Performance | P1 | 1. Create an event that notifies U1 (e.g. create an incident for P1); note time t0.<br>2. Note when the push appears on the iPhone (t1) and the in-app item (t2); repeat 5 times. | Push and in-app ≤ 30 s. | `screenshots/08-nfr-07-create-an-event-that-notifies.png`<br>`screenshots/09-nfr-07-note-when-the-push-appears.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-NFR-01 — Performance · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for NFR – performance and delivery time. | The login screen shows with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open DevTools > Network, enable Disable cache, log in and open the Dashboard. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/01-nfr-01-open-devtools-network-enable-disable.png` |
| 3 | Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times. | Dashboard ≤ 3 s (median of 5 runs). | V03 `attachments/02-nfr-01-record-the-time-from-navigation.json` |

#### 4.2 TC-NFR-02 — Performance · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for the account the case names (section 3) (login API, or the session saved by `./tools/agent-login.sh web <code>`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Call the sensor history API for P1, 24-hour range; repeat 10 times. | Request done; request and response saved (status + body, token masked). | V01 `attachments/03-nfr-02-call-the-sensor-history-api.json` |
| 3 | Call again with a 30-day range; repeat 10 times. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/04-nfr-02-call-again-with-a-30.png` |
| 4 | Calculate the p95 response time for each batch. | p95 ≤ 1 s. | V03 `screenshots/05-nfr-02-calculate-the-p95-response-time.png` |

#### 4.3 TC-NFR-03 — Performance · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of NFR – performance and delivery time. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Choose a report for 1 pond, 12-month range, click Export Excel; time it. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/06-nfr-03-choose-a-report-for-1.png` |
| 3 | Open the file and check the ponds/farms in it. | ≤ 30 s; no out-of-scope data. | V03 `screenshots/07-nfr-03-open-the-file-and-check.png` |

#### 4.4 TC-NFR-07 — Performance · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of NFR – performance and delivery time. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Create an event that notifies U1 (e.g. create an incident for P1); note time t0. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/08-nfr-07-create-an-event-that-notifies.png` |
| 3 | Note when the push appears on the iPhone (t1) and the in-app item (t2); repeat 5 times. | Push and in-app ≤ 30 s. | V03 `screenshots/09-nfr-07-note-when-the-push-appears.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-PERF/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-NFR-01 | Dashboard ≤ 3 s (median of 5 runs). | P1 – main flow / key acceptance criterion |
| 2 | TC-NFR-02 | p95 ≤ 1 s. | P1 – main flow / key acceptance criterion |
| 3 | TC-NFR-03 | ≤ 30 s; no out-of-scope data. | P1 – main flow / key acceptance criterion |
| 4 | TC-NFR-07 | Push and in-app ≤ 30 s. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-NFR-PERF/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-NFR-PERF.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-NFR-PERF/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-NFR-PERF/
├── test-report.md
├── video/TT-NFR-PERF.mp4
├── attachments/
│   ├── 02-nfr-01-record-the-time-from-navigation.json
│   ├── 03-nfr-02-call-the-sensor-history-api.json
└── screenshots/
    ├── 01-nfr-01-open-devtools-network-enable-disable.png
    ├── 04-nfr-02-call-again-with-a-30.png
    ├── 05-nfr-02-calculate-the-p95-response-time.png
    └── ...
```

Every file the task must produce (10 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 4 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-NFR-PERF.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-NFR-PERF/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-NFR-PERF/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-NFR-01 | US-NFR-003, US-WM-001 | AC-03 | NFR-01 | Direct |
| TC-NFR-02 | US-NFR-004, US-WM-003 | AC-03 | NFR-02 | Direct |
| TC-NFR-03 | US-NFR-005, US-RP-006 | AC-07 | NFR-03, FR-08-008 | Direct |
| TC-NFR-07 | US-NO-002, US-NO-001 | AC-11, AC-04 | NFR-09 | Direct |

Story and AC text:

- **US-NFR-003** — As a product owner, I want dashboard performance targets, so that users can work during daily operations.
- **US-NFR-004** — As an operations owner, I want sensor API performance targets, so that telemetry views stay responsive.
- **US-NFR-005** — As an operations owner, I want export performance strategy, so that long exports do not degrade the system.
- **US-NO-001** — As a user, I want in-app notifications for alerts, tickets and important updates, so that I can follow operational events.
- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **US-RP-006** — As a user, I want Excel export, so that I can share operational data outside AquaX.
- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **US-WM-003** — As an operator, I want historical charts by 24h, 7d, 30d and custom range, so that I can spot trends.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery
- **AC-07** — Report filters and Excel export scope enforcement
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-NFR-PERF/test-report.md`)

```markdown
# Test Report — TT-NFR-PERF: NFR – performance and delivery time

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 4)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-01 | Dashboard ≤ 3 s (median of 5 runs). | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-nfr-01-open-devtools-network-enable-disable.png) [02](attachments/02-nfr-01-record-the-time-from-navigation.json) | |

## Step results

### 1. TC-NFR-01 · Performance · P1 → …

Traces to: US-NFR-003, US-WM-001 · AC-03 · NFR-01

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for NFR – performance and delivery time. | The login screen shows with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open DevTools > Network, enable Disable cache, log in and open the Dashboard. | Done with no error message; the screen shows the result of this action. | … | … | [01](screenshots/01-nfr-01-open-devtools-network-enable-disable.png) |
| 3 | Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times. | Dashboard ≤ 3 s (median of 5 runs). | … | … | [02](attachments/02-nfr-01-record-the-time-from-navigation.json) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-PERF/`. | Met / Not met: … |

- **Video:** [video/TT-NFR-PERF.mp4](video/TT-NFR-PERF.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
