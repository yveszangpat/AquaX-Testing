# TT-SMOKE — Smoke – App Review flows (every build)

| | |
|---|---|
| Group | Smoke (cross-ticket, added in test plan v2.0) |
| Verifies | US-AL-003, US-AU-001, US-FD-001, US-FP-003, US-FP-004, US-FP-007, US-IOT-001, US-LOG-001, US-TK-001, US-TK-005, US-WM-002 · AC-01, AC-02, AC-03, AC-04, AC-06, AC-08 · FR-01-001, FR-02-003, FR-02-006, FR-03-002, FR-04-003, FR-05-001, FR-06-001, FR-07-001, FR-09-001, FR-09-005 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 0 |
| Priority | P0 (cases: P0 8 · P1 0 · P2 0) |
| Depends on | build available (entry criteria §7.3) |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-SMOKE/` |
| Status | pending |

## Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: The 8 App Review flows had no test case (RTM v1.1 gaps SM-01..SM-08).

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-SM-01 | US-AU-001 | AC-01 | FR-01-001 | Direct |
| TC-SM-02 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-SM-03 | US-FP-004 | AC-02 | FR-02-003 | Direct |
| TC-SM-04 | US-LOG-001, US-FD-001 | AC-06 | FR-07-001, FR-06-001 | Direct |
| TC-SM-05 | US-WM-002, US-IOT-001, US-AL-003 | AC-03, AC-04 | FR-03-002, FR-05-001, FR-04-003 | Direct |
| TC-SM-06 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-SM-07 | US-AU-001 | AC-01 | FR-01-001 | Direct |
| TC-SM-08 | US-TK-005 | AC-08 | FR-09-005 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **US-AU-001** — As a user, I want to log in with email and password, so that I can access role-appropriate AquaX features.
- **US-FD-001** — As a on-site technician, I want to enter feeding by session, so that daily feed usage is recorded.
- **US-FP-003** — As an operator, I want pond detail to show current crop context, so that daily decisions use the active crop.
- **US-FP-004** — As an admin, I want to manage crop cycles per pond, so that each production cycle is traceable.
- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-LOG-001** — As a on-site technician, I want to enter manual environmental values, so that non-sensor observations are preserved.
- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **US-TK-005** — As a on-site technician, I want to accept, update and close tickets, so that progress is visible.
- **US-WM-002** — As an operator, I want to view pH, DO, salinity, algae/ORP, alkalinity and temperature, so that I can assess pond conditions.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery
- **AC-06** — Feeding, manual environment, mineral, siphon and productivity entry in allowed scope
- **AC-08** — Ticket creation with attachments and configured email delivery

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- Test accounts per role; test farm/pond data.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-SM-01 | Smoke | P0 | 1. Open the app and enter the farm-owner test account's email/password.<br>2. Look at the screen after login. | The flow completes without errors on the build under test. | `screenshots/01-sm-01-open-the-app-and-enter.png`<br>`screenshots/02-sm-01-look-at-the-screen-after.png` |
| 2 | TC-SM-02 | Smoke | P0 | 1. Open the farm list.<br>2. Open a farm, then a pond. | The flow completes without errors on the build under test. | `screenshots/03-sm-02-open-the-farm-list.png`<br>`screenshots/04-sm-02-open-a-farm-then-a.png` |
| 3 | TC-SM-03 | Smoke | P0 | 1. In a pond detail with no active crop, choose create crop and enter valid data.<br>2. Save. | The flow completes without errors on the build under test. | `screenshots/05-sm-03-in-a-pond-detail-with.png`<br>`screenshots/06-sm-03-save.png` |
| 4 | TC-SM-04 | Smoke | P0 | 1. Open a pond and enter one feeding record and one manual environment record.<br>2. Save and open the history. | The flow completes without errors on the build under test. | `screenshots/07-sm-04-open-a-pond-and-enter.png`<br>`screenshots/08-sm-04-save-and-open-the-history.png` |
| 5 | TC-SM-05 | Smoke | P0 | 1. Open a pond detail with sensor data.<br>2. Open the devices section and the Alerts tab. | The flow completes without errors on the build under test. | `screenshots/09-sm-05-open-a-pond-detail-with.png`<br>`screenshots/10-sm-05-open-the-devices-section-and.png` |
| 6 | TC-SM-06 | Smoke | P0 | 1. Create a valid fault report for a pond.<br>2. Open the incident list. | The flow completes without errors on the build under test. | `screenshots/11-sm-06-create-a-valid-fault-report.png`<br>`screenshots/12-sm-06-open-the-incident-list.png` |
| 7 | TC-SM-07 | Smoke | P0 | 1. Log in with the on-site technician test account.<br>2. Look at the screen after login. | The flow completes without errors on the build under test. | `screenshots/13-sm-07-log-in-with-the-on.png`<br>`screenshots/14-sm-07-look-at-the-screen-after.png` |
| 8 | TC-SM-08 | Smoke | P0 | 1. Open an assigned incident and tap Accept.<br>2. Update the note and tap Complete. | The flow completes without errors on the build under test. | `screenshots/15-sm-08-open-an-assigned-incident-and.png`<br>`screenshots/16-sm-08-update-the-note-and-tap.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-SMOKE/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-SMOKE.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-SMOKE/video/TT-SMOKE.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-SM-01 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-SM-02 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-SM-03 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-SM-04 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-SM-05 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-SM-06 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-SM-07 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-SM-08 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-SMOKE/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (16 files in total) |
| `video/TT-SMOKE.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-SMOKE/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
