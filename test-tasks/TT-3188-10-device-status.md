# TT-3188-10 — #3188 §4.10 Device status

| | |
|---|---|
| Ticket | #3188 – Farm-owner Dashboard: metrics and filters |
| Section | §4.10 Device status |
| Verifies | US-IOT-001, US-WM-005 · AC-03, AC-05 · FR-03-005, FR-05-001 |
| Trace fit | Direct |
| Surface | Web – Playwright |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3188-10/` |
| Status | pending |

## Goal

Prove that **device status** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-DEVICE-01 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-02 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-03 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-04 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-05 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-06 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-07 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-08 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-WM-005** — As a on-site technician, I want sensor status to show online/offline/error, so that I know whether readings are reliable.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-05** — Device control command lifecycle and immutable command log

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible |

## Test data

- D1: defined by ticket #3188 test data (Test plan Q-19)
- D2: defined by ticket #3188 test data (Test plan Q-19)
- P4: defined by ticket #3188 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-DEVICE-01 | Happy | P1 | 1. D1 Online and D2 Warning/Offline exist. | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | `screenshots/01-device-01-d1-online-and-d2-warning.png` |
| 2 | TC-3188-DEVICE-02 | Happy | P1 | 1. The dataset has no Warning/Offline devices. | Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden. | `screenshots/02-device-02-the-dataset-has-no-warning.png` |
| 3 | TC-3188-DEVICE-03 | Negative | P0 | 1. Out-of-scope devices or devices of P4 are returned. | Not counted/rendered in the section. | `screenshots/03-device-03-out-of-scope-devices-or.png` |
| 4 | TC-3188-DEVICE-04 | Edge | P1 | 1. A device is powered OFF but its connection is Online, or the reverse. | Mapped by connection status; OFF is not assumed to mean Offline. | `screenshots/04-device-04-a-device-is-powered-off.png` |
| 5 | TC-3188-DEVICE-05 | Happy | P1 | 1. Click the metric/card or item D2. | Opens the device status drawer for D2. | `screenshots/05-device-05-click-the-metric-card-or.png` |
| 6 | TC-3188-DEVICE-06 | Happy | P1 | 1. Check the D2 drawer. | Shows name, type, status, heartbeat, last data, latest error/incident and pond. | `screenshots/06-device-06-check-the-d2-drawer.png` |
| 7 | TC-3188-DEVICE-07 | Edge | P2 | 1. No devices in scope. | The section shows 0 metrics/empty per design without breaking the Dashboard. | `screenshots/07-device-07-no-devices-in-scope.png` |
| 8 | TC-3188-DEVICE-08 | Negative | P1 | 1. The device API fails but other sections succeed. | The device section shows error/retry; not fake zeros when real data is unknown. | `attachments/08-device-08-the-device-api-fails-but.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3188-10/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3188-10.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3188-10/video/TT-3188-10.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3188-DEVICE-01 | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-DEVICE-02 | Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-DEVICE-03 | Not counted/rendered in the section. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3188-DEVICE-04 | Mapped by connection status; OFF is not assumed to mean Offline. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-DEVICE-05 | Opens the device status drawer for D2. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-DEVICE-06 | Shows name, type, status, heartbeat, last data, latest error/incident and pond. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-DEVICE-07 | The section shows 0 metrics/empty per design without breaking the Dashboard. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-DEVICE-08 | The device section shows error/retry; not fake zeros when real data is unknown. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3188-10/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-10.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-10/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
