# TT-FARMLOG — Manual farming log: limits and closed-crop protection

| | |
|---|---|
| Group | Farming log (cross-ticket, added in test plan v2.0) |
| Verifies | US-FP-005, US-LOG-001, US-LOG-005 · AC-01, AC-06, AC-12 · FR-02-007, FR-07-001, FR-07-006 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/ponds** (pages taken from the case steps; check on the first run) · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 3 · P1 0 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 3 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-FARMLOG/` |
| Status | pending |

## Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: US-LOG-001 (P0) had no boundary case.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-LOG-01 | US-LOG-001 | AC-06 | FR-07-001 | Direct |
| TC-LOG-02 | US-LOG-001, US-FP-005 | AC-06, AC-01 | FR-07-001, FR-02-007 | Direct |
| TC-LOG-03 | US-FP-005, US-LOG-005 | AC-06, AC-12 | FR-02-007, FR-07-006 | Direct |

Story and AC text:

- **US-FP-005** — As a business owner, I want closed crop data protected, so that historical production data is not accidentally changed.
- **US-LOG-001** — As a on-site technician, I want to enter manual environmental values, so that non-sensor observations are preserved.
- **US-LOG-005** — As an operator, I want same-day edits before finalization, so that entry mistakes can be corrected.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-06** — Feeding, manual environment, mineral, siphon and productivity entry in allowed scope
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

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

- P1; limits per OQ-21.
- U1, P2, P3.
- P1, U1, today's environment record.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-LOG-01 | Boundary | P0 | 1. Enter pH = min − 0.01, min, max, max + 0.01 (one record each).<br>2. Enter a note exactly at the character limit and at limit + 1. | Field boundaries are enforced correctly. | `screenshots/01-log-01-enter-ph-min-0-01.png`<br>`screenshots/02-log-01-enter-a-note-exactly-at.png` |
| 2 | TC-LOG-02 | Negative | P0 | 1. With U1's token, call the API to create an environment record for P3.<br>2. Open P2 (closed crop) and try to enter an environment record. | Logs cannot be written out of scope or into a closed crop. | `attachments/03-log-02-with-u1-s-token-call.json`<br>`screenshots/04-log-02-open-p2-closed-crop-and.png` |
| 3 | TC-LOG-03 | Boundary | P0 | 1. U1 edits today's record while the crop is active.<br>2. Close P1's crop.<br>3. U1 edits the same record again (UI and API). | Closed-crop data is protected from the moment of closing. | `screenshots/05-log-03-u1-edits-today-s-record.png`<br>`screenshots/06-log-03-close-p1-s-crop.png`<br>`attachments/07-log-03-u1-edits-the-same-record.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-FARMLOG/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-FARMLOG.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-FARMLOG/video/TT-FARMLOG.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-LOG-01 | Field boundaries are enforced correctly. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-LOG-02 | Logs cannot be written out of scope or into a closed crop. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-LOG-03 | Closed-crop data is protected from the moment of closing. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-FARMLOG/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 3 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (7 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-FARMLOG.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-FARMLOG/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
