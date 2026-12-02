# TT-3213-03 — #3213 §4.3 Suspending a pond assistant

| | |
|---|---|
| Ticket | #3213 – Assign ponds, suspend, activate, delete pond assistant |
| Section | §4.3 Suspending a pond assistant |
| Verifies | US-AU-005 · AC-01, AC-02 · FR-01-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 5 · P1 7 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3213-03/` |
| Status | pending |

## Goal

Prove that **suspending a pond assistant** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-DEACT-01 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-02 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-03 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-04 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-05 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-06 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-07 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-08 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-09 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-10 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-11 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |
| TC-3213-DEACT-12 | US-AU-005 | AC-01, AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-005** — As an admin, I want to disable users instead of deleting history, so that operational traceability is preserved.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- O1: defined by ticket #3213 test data (Test plan Q-19)
- S1: defined by ticket #3213 test data (Test plan Q-19)
- A1: defined by ticket #3213 test data (Test plan Q-19)
- S2: defined by ticket #3213 test data (Test plan Q-19)
- C1: defined by ticket #3213 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-DEACT-01 | Happy | P1 | 1. O1 opens Active card S1 and taps the "Tạm dừng" switch/action. | Opens the "Tạm dừng Hỗ trợ viên" (suspend assistant) pop-up. | `screenshots/01-deact-01-o1-opens-active-card-s1.png` |
| 2 | TC-3213-DEACT-02 | Happy | P1 | 1. Check the content of the suspend pop-up. | Shows S1's name and phone and a warning that the member will lose access to assigned ponds. | `screenshots/02-deact-02-check-the-content-of-the.png` |
| 3 | TC-3213-DEACT-03 | Happy | P1 | 1. Tap "Hủy" in the pop-up. | The pop-up closes. S1 stays Active with the switch on; assignments and permissions are unchanged. | `screenshots/03-deact-03-tap-huy-in-the-pop.png` |
| 4 | TC-3213-DEACT-04 | Happy | P0 | 1. Tap "Tạm dừng" and the API succeeds. | S1 moves Active → Deactivated. The card shows "Không HĐ"/switch off and the delete icon appears. | `attachments/04-deact-04-tap-tam-dung-and-the.json` |
| 5 | TC-3213-DEACT-05 | Happy | P1 | 1. After a successful deactivate, check assignments and history. | Assignment A1 and history are kept; ponds are not removed and member info is not reset. | `screenshots/05-deact-05-after-a-successful-deactivate-check.png` |
| 6 | TC-3213-DEACT-06 | Happy/API | P0 | 1. Use S1's session/token after deactivation to call the pond data API. | The authorization policy denies pond access or the session/token revocation works correctly. Not just a UI change. | `attachments/06-deact-06-use-s1-s-session-token.json` |
| 7 | TC-3213-DEACT-07 | Negative | P0 | 1. From Deactivated card S2, try the suspend action. | The action is absent/disabled. The backend rejects Deactivated → Deactivated if not allowed. | `screenshots/07-deact-07-from-deactivated-card-s2-try.png` |
| 8 | TC-3213-DEACT-08 | Negative | P1 | 1. The deactivate API returns an error or timeout. | The card stays Active, switch on, delete icon absent. An error is shown with retry. | `attachments/08-deact-08-the-deactivate-api-returns-an.json` |
| 9 | TC-3213-DEACT-09 | Edge | P0 | 1. S1 is deactivated by C1 while O1's suspend pop-up is open. | The app refreshes/closes the pop-up or shows the new state; no duplicate action causing inconsistent state. | `screenshots/09-deact-09-s1-is-deactivated-by-c1.png` |
| 10 | TC-3213-DEACT-10 | Edge | P0 | 1. Double-tap "Tạm dừng" or retry after a timeout. | The button shows loading/disabled; only one transition is made and no duplicate request is sent. | `screenshots/10-deact-10-double-tap-tam-dung-or.png` |
| 11 | TC-3213-DEACT-11 | Edge | P1 | 1. The API sets Deactivated but revoking pond access partly fails. | The app does not report full success if access was not revoked; it shows a retry/compensate state per contract. | `attachments/11-deact-11-the-api-sets-deactivated-but.json` |
| 12 | TC-3213-DEACT-12 | Happy/Audit | P1 | 1. After a successful deactivate, check audit and credentials.<br>2. Open the audit/activity log and find the record of the action just performed. | The audit records actor, time, member, before/after status and result. The password is not reset and credentials are not resent. | `screenshots/12-deact-12-after-a-successful-deactivate-check.png`<br>`screenshots/13-deact-12-audit-log.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3213-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3213-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3213-03/video/TT-3213-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3213-DEACT-01 | Opens the "Tạm dừng Hỗ trợ viên" (suspend assistant) pop-up. | P1 – main flow / key acceptance criterion |
| 2 | TC-3213-DEACT-02 | Shows S1's name and phone and a warning that the member will lose access to assigned ponds. | P1 – main flow / key acceptance criterion |
| 3 | TC-3213-DEACT-03 | The pop-up closes. S1 stays Active with the switch on; assignments and permissions are unchanged. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-DEACT-04 | S1 moves Active → Deactivated. The card shows "Không HĐ"/switch off and the delete icon appears. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3213-DEACT-05 | Assignment A1 and history are kept; ponds are not removed and member info is not reset. | P1 – main flow / key acceptance criterion |
| 6 | TC-3213-DEACT-06 | The authorization policy denies pond access or the session/token revocation works correctly. Not just a UI change. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3213-DEACT-07 | The action is absent/disabled. The backend rejects Deactivated → Deactivated if not allowed. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3213-DEACT-08 | The card stays Active, switch on, delete icon absent. An error is shown with retry. | P1 – main flow / key acceptance criterion |
| 9 | TC-3213-DEACT-09 | The app refreshes/closes the pop-up or shows the new state; no duplicate action causing inconsistent state. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3213-DEACT-10 | The button shows loading/disabled; only one transition is made and no duplicate request is sent. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3213-DEACT-11 | The app does not report full success if access was not revoked; it shows a retry/compensate state per contract. | P1 – main flow / key acceptance criterion |
| 12 | TC-3213-DEACT-12 | The audit records actor, time, member, before/after status and result. The password is not reset and credentials are not resent. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3213-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (13 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
