# TT-3211-03 — #3211 §4.3 Member search

| | |
|---|---|
| Ticket | #3211 – Pond assistant & technician list |
| Section | §4.3 Member search |
| Verifies | US-AU-004, US-AU-007 · AC-02 · FR-01-006 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 10 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3211-03/` |
| Status | pending |

## Goal

Prove that **member search** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-SEARCH-01 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-02 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-03 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-04 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-05 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-06 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-07 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-08 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-09 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-10 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-11 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-12 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- A1: defined by ticket #3211 test data (Test plan Q-19)
- T1: defined by ticket #3211 test data (Test plan Q-19)
- X1: defined by ticket #3211 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-SEARCH-01 | Happy | P1 | 1. Check the search box when the screen opens. | The placeholder shows "Tìm theo tên hoặc số điện thoại..." (search by name or phone) or equivalent. | `screenshots/01-search-01-check-the-search-box-when.png` |
| 2 | TC-3211-SEARCH-02 | Happy | P1 | 1. On the "Hỗ trợ viên" tab, search for A1's exact name. | Returns A1 and only members of the current tab/scope. | `screenshots/02-search-02-on-the-ho-tro-vien.png` |
| 3 | TC-3211-SEARCH-03 | Happy | P1 | 1. Search for part of A1's name. | Matching results are returned per the current search behaviour. | `screenshots/03-search-03-search-for-part-of-a1.png` |
| 4 | TC-3211-SEARCH-04 | Happy | P1 | 1. Search for a name ignoring case. | Results do not depend on casing, per the rule. | `screenshots/04-search-04-search-for-a-name-ignoring.png` |
| 5 | TC-3211-SEARCH-05 | Edge | P1 | 1. Enter leading/trailing spaces around a name. | The UI trims/handles per the rule; members are not wrongly excluded because of extra spaces. | `screenshots/05-search-05-enter-leading-trailing-spaces-around.png` |
| 6 | TC-3211-SEARCH-06 | Happy | P1 | 1. Search by A1/T1's full phone number. | Returns the member with that phone number. | `screenshots/06-search-06-search-by-a1-t1-s.png` |
| 7 | TC-3211-SEARCH-07 | Edge | P1 | 1. Search a phone with a different format, country code or partial number. | Results follow the normalise/search policy; no wrong member is returned. | `screenshots/07-search-07-search-a-phone-with-a.png` |
| 8 | TC-3211-SEARCH-08 | Negative | P0 | 1. Search for X1's name/phone (out of scope). | No results, and X1's contact/assignment is not exposed. | `screenshots/08-search-08-search-for-x1-s-name.png` |
| 9 | TC-3211-SEARCH-09 | Happy | P1 | 1. Clear the keyword after a successful search. | The list returns to all members of the current tab, without resetting to another tab. | `screenshots/09-search-09-clear-the-keyword-after-a.png` |
| 10 | TC-3211-SEARCH-10 | Happy | P1 | 1. Enter a keyword that matches no member. | Shows the empty state "Không tìm thấy thành viên phù hợp" (no matching member), distinct from an API error. | `screenshots/10-search-10-enter-a-keyword-that-matches.png` |
| 11 | TC-3211-SEARCH-11 | Edge | P2 | 1. Search while the API is pending, switch tabs, or type new keywords rapidly. | The final response matches the current keyword/tab; old results are not rendered or appended twice. | `attachments/11-search-11-search-while-the-api-is.json` |
| 12 | TC-3211-SEARCH-12 | Negative | P1 | 1. The search API returns a timeout/5xx. | Shows an error state with Retry; no mock data or other users' data is shown. | `attachments/12-search-12-the-search-api-returns-a.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3211-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3211-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3211-03/video/TT-3211-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3211-SEARCH-01 | The placeholder shows "Tìm theo tên hoặc số điện thoại..." (search by name or phone) or equivalent. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-SEARCH-02 | Returns A1 and only members of the current tab/scope. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-SEARCH-03 | Matching results are returned per the current search behaviour. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-SEARCH-04 | Results do not depend on casing, per the rule. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-SEARCH-05 | The UI trims/handles per the rule; members are not wrongly excluded because of extra spaces. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-SEARCH-06 | Returns the member with that phone number. | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-SEARCH-07 | Results follow the normalise/search policy; no wrong member is returned. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-SEARCH-08 | No results, and X1's contact/assignment is not exposed. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3211-SEARCH-09 | The list returns to all members of the current tab, without resetting to another tab. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-SEARCH-10 | Shows the empty state "Không tìm thấy thành viên phù hợp" (no matching member), distinct from an API error. | P1 – main flow / key acceptance criterion |
| 11 | TC-3211-SEARCH-11 | The final response matches the current keyword/tab; old results are not rendered or appended twice. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3211-SEARCH-12 | Shows an error state with Retry; no mock data or other users' data is shown. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3211-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
