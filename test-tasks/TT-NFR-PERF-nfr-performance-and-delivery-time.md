# TT-NFR-PERF — NFR – performance and delivery time

| Item | Value |
|---|---|
| Test task | **TT-NFR-PERF** · 4 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | NFR (cross-ticket, added in test plan v2.0) |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera); API – Playwright `request` / curl |
| Phase | Phase 5 |
| Priority | P1 (cases: P0 0 · P1 4 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-NFR-PERF/` |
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
4. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
5. The web opens without error at **https://dev-admin-portal.aquax.vn/dashboard**.
6. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
7. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
8. Dev / UAT only, never production; never the App Store demo accounts.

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
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen (web: URL bar visible).
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-NFR-PERF/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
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

Every file the task must produce (7 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 4 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-NFR-PERF.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-NFR-PERF/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-NFR-PERF/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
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

## 9. test-report.md template (filled into `test-reports/TT-NFR-PERF/test-report.md`)

```markdown
# Test Report — TT-NFR-PERF: NFR – performance and delivery time

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 4)
- **Video:** video/TT-NFR-PERF.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-NFR-01 | … | Dashboard ≤ 3 s (median of 5 runs).… | … | PASS | screenshots/01-nfr-01-open-devtools-network-enable-disable.png<br>attachments/02-nfr-01-record-the-time-from-navigation.json | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
