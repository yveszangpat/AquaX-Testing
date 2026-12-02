# TT-NFR-PERF — NFR – performance and delivery time

| | |
|---|---|
| Group | NFR (cross-ticket, added in test plan v2.0) |
| Verifies | US-NFR-003, US-NFR-004, US-NFR-005, US-NO-001, US-NO-002, US-RP-006, US-WM-001, US-WM-003 · AC-03, AC-04, AC-07, AC-11 · FR-08-008, NFR-01, NFR-02, NFR-03, NFR-09 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera); API – Playwright `request` / curl |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Phase | Phase 5 |
| Priority | P1 (cases: P0 0 · P1 4 · P2 0) |
| Depends on | screens stable (Phase 2 done) |
| Cases | 4 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-NFR-PERF/` |
| Status | pending |

## Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Measurable NFR without a test case (Test plan v1.5 §6.6, RTM v1.1 gaps).

## Traceability (why each case exists)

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

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo` |

## Test data

- Test accounts; synthetic data.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-01 | Performance | P1 | 1. Open DevTools > Network, enable Disable cache, log in and open the Dashboard.<br>2. Record the time from navigation until the last data request completes (Load/LCP); repeat 5 times. | Dashboard ≤ 3 s (median of 5 runs). | `screenshots/01-nfr-01-open-devtools-network-enable-disable.png`<br>`attachments/02-nfr-01-record-the-time-from-navigation.json` |
| 2 | TC-NFR-02 | Performance | P1 | 1. Call the sensor history API for P1, 24-hour range; repeat 10 times.<br>2. Call again with a 30-day range; repeat 10 times.<br>3. Calculate the p95 response time for each batch. | p95 ≤ 1 s. | `attachments/03-nfr-02-call-the-sensor-history-api.json`<br>`screenshots/04-nfr-02-call-again-with-a-30.png`<br>`screenshots/05-nfr-02-calculate-the-p95-response-time.png` |
| 3 | TC-NFR-03 | Performance | P1 | 1. Choose a report for 1 pond, 12-month range, click Export Excel; time it.<br>2. Open the file and check the ponds/farms in it. | ≤ 30 s; no out-of-scope data. | `screenshots/06-nfr-03-choose-a-report-for-1.png`<br>`screenshots/07-nfr-03-open-the-file-and-check.png` |
| 4 | TC-NFR-07 | Performance | P1 | 1. Create an event that notifies U1 (e.g. create an incident for P1); note time t0.<br>2. Note when the push appears on the iPhone (t1) and the in-app item (t2); repeat 5 times. | Push and in-app ≤ 30 s. | `screenshots/08-nfr-07-create-an-event-that-notifies.png`<br>`screenshots/09-nfr-07-note-when-the-push-appears.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-NFR-PERF/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-NFR-PERF.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-NFR-PERF/video/TT-NFR-PERF.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
4. For each row in **Cases**, in order: log in / switch to the account the case names, perform the numbered steps, then save the evidence file named in the row at the moment the expected result is (or is not) visible.
   - Screenshots show the whole screen (web: URL bar visible).
   - API steps: save request and response (status + body, token masked) as the `.json` in `attachments/`.
   - A step that cannot run (missing data, open BA question, blocking bug) → mark the case **BLOCKED** with the reason; continue with the next case.
5. Stop the recording after the last case; the video ends on the summary of results.
6. Write `test-report.md` from the template in `test-reports/README.md`: one row per case, embedded screenshots, video link, bug table.
7. For each FAIL: log the bug in the team Bugs List and write its ID in the report row; update the case result in the RTM (test plan §17) via the report. **Never change application code or data to make a case pass.**

## Expected results

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-NFR-01 | Dashboard ≤ 3 s (median of 5 runs). | P1 – main flow / key acceptance criterion |
| 2 | TC-NFR-02 | p95 ≤ 1 s. | P1 – main flow / key acceptance criterion |
| 3 | TC-NFR-03 | ≤ 30 s; no out-of-scope data. | P1 – main flow / key acceptance criterion |
| 4 | TC-NFR-07 | Push and in-app ≤ 30 s. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-NFR-PERF/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 4 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-NFR-PERF.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-NFR-PERF/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
