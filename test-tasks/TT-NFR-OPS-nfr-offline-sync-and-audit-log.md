# TT-NFR-OPS — NFR – offline sync and audit log

| | |
|---|---|
| Group | NFR (cross-ticket, added in test plan v2.0) |
| Verifies | US-AU-008, US-FD-001, US-IOT-003, US-NFR-006 · AC-11, AC-12 · FR-01-008, NFR-11, NFR-13 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/activity-logs** (pages taken from the case steps; check on the first run) · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 5 |
| Priority | P1 (cases: P0 0 · P1 2 · P2 0) |
| Depends on | screens stable (Phase 2 done) |
| Cases | 2 |
| Video | one recording of the run (recommended) |
| Evidence folder | `test-reports/TT-NFR-OPS/` |
| Status | pending |

## Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Measurable NFR without a test case (Test plan v1.5 §6.6, RTM v1.1 gaps).

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-NFR-08 | US-NFR-006, US-FD-001 | AC-11 | NFR-11 | Direct |
| TC-NFR-09 | US-AU-008, US-IOT-003 | AC-12 | NFR-13, FR-01-008 | Direct |

Story and AC text:

- **US-AU-008** — As a security owner, I want user and permission changes audited, so that sensitive access changes are traceable.
- **US-FD-001** — As a on-site technician, I want to enter feeding by session, so that daily feed usage is recorded.
- **US-IOT-003** — As an operations owner, I want complete command history, so that device actions are auditable.
- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo` |

## Test data

- Test accounts; synthetic data.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-08 | Reliability | P1 | 1. Turn on Airplane mode and enter 2 feeding records for P1.<br>2. Turn off Airplane mode, wait for sync, open the history in the app and on the web. | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | `screenshots/01-nfr-08-turn-on-airplane-mode-and.png`<br>`screenshots/02-nfr-08-turn-off-airplane-mode-wait.png` |
| 2 | TC-NFR-09 | Audit | P1 | 1. Perform in turn: grant a permission, send a device command, close a crop, change an alert threshold, close an incident.<br>2. Open the audit log and find the 5 matching records. | 5/5 actions have complete audit records. | `screenshots/03-nfr-09-perform-in-turn-grant-a.png`<br>`screenshots/04-nfr-09-open-the-audit-log-and.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-NFR-OPS/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-NFR-OPS.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-NFR-OPS/video/TT-NFR-OPS.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-NFR-08 | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | P1 – main flow / key acceptance criterion |
| 2 | TC-NFR-09 | 5/5 actions have complete audit records. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-NFR-OPS/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 2 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (4 files in total) |
| `video/TT-NFR-OPS.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-NFR-OPS/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
