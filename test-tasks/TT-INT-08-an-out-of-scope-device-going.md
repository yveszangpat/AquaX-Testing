# TT-INT-08 — An out-of-scope device going offline does not notify out-of-scope users

| | |
|---|---|
| Group | Integration (cross-ticket, added in test plan v2.0) |
| Verifies | US-AL-002, US-NFR-001 · AC-01, AC-04 · FR-04-002, NFR-05 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera); API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 0 · P2 0) |
| Depends on | TT-3196-01 (related screens passed) |
| Cases | 1 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-INT-08/` |
| Status | pending |

## Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: US-AL-002 (P0) had no negative case.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-INT-08 | US-AL-002, US-NFR-001 | AC-04, AC-01 | FR-04-002, NFR-05 | Direct |

Story and AC text:

- **US-AL-002** — As an operator, I want alerts for sensor/device connectivity issues, so that missing telemetry or failed equipment is visible.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- U1, D3, P3.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-INT-08 | Negative | P0 | 1. Stop D3's data beyond the offline time.<br>2. Open the notification list and Alerts tab as U1. | Connection-alert recipients are limited to the scope. | `screenshots/01-int-08-stop-d3-s-data-beyond.png`<br>`screenshots/02-int-08-open-the-notification-list-and.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-INT-08/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-INT-08.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-INT-08/video/TT-INT-08.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-INT-08 | Connection-alert recipients are limited to the scope. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-INT-08/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 1 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (2 files in total) |
| `video/TT-INT-08.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-INT-08/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
