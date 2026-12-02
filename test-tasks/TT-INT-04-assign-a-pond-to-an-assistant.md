# TT-INT-04 — Assign a pond to an assistant → they see only that pond

| | |
|---|---|
| Group | Integration (cross-ticket, added in test plan v2.0) |
| Verifies | US-AU-006, US-AU-007 · AC-01 · FR-01-005 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users** (pages taken from the case steps; check on the first run) · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 0 · P2 0) |
| Depends on | TT-3213-02, TT-3196-01 (related screens passed) |
| Cases | 1 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-INT-04/` |
| Status | pending |

## Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Integration flows in Test plan v1.5 §6.4 had no test case.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-INT-04 | US-AU-006, US-AU-007 | AC-01 | FR-01-005 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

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

- U1, S1, T1, O1; F1, P1.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-INT-04 | Integration | P0 | 1. O1 assigns only P1 to S1.<br>2. S1 logs in and opens the pond list.<br>3. O1 revokes P1; S1 refreshes. | The cross-module flow completes with consistent data at every step. | `screenshots/01-int-04-o1-assigns-only-p1-to.png`<br>`screenshots/02-int-04-s1-logs-in-and-opens.png`<br>`screenshots/03-int-04-o1-revokes-p1-s1-refreshes.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-INT-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-INT-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-INT-04/video/TT-INT-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-INT-04 | The cross-module flow completes with consistent data at every step. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-INT-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 1 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (3 files in total) |
| `video/TT-INT-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-INT-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
