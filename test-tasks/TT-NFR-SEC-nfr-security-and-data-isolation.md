# TT-NFR-SEC — NFR – security and data isolation

| | |
|---|---|
| Group | NFR (cross-ticket, added in test plan v2.0) |
| Verifies | US-AU-004, US-AU-006, US-NFR-001, US-NFR-002, US-RP-006, US-TK-002 · AC-01, AC-08 · FR-09-002, NFR-04, NFR-05, NFR-06, NFR-10 |
| Trace fit | Direct |
| Surface | Web – Playwright; API – Playwright `request` / curl |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/** (http:// and https://), **https://dev-admin-portal.aquax.vn/dashboard**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets** (pages taken from the case steps; check on the first run) · API (Dev): **https://dev-api.aquax.vn** · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Phase | Phase 5 |
| Priority | P0 (cases: P0 4 · P1 0 · P2 0) |
| Depends on | screens stable (Phase 2 done) |
| Cases | 4 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-NFR-SEC/` |
| Status | pending |

## Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Measurable NFR without a test case (Test plan v1.5 §6.6, RTM v1.1 gaps).

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-NFR-04 | US-NFR-002 | AC-01 | NFR-04 | Direct |
| TC-NFR-05 | US-NFR-002, US-AU-004 | AC-01 | NFR-06 | Direct |
| TC-NFR-06 | US-NFR-002, US-TK-002 | AC-08 | NFR-06, FR-09-002 | Direct |
| TC-NFR-10 | US-NFR-001, US-AU-006, US-RP-006 | AC-01 | NFR-05, NFR-10 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **US-NFR-002** — As a security owner, I want sensitive data protected, so that tokens, passwords and private files are not exposed.
- **US-RP-006** — As a user, I want Excel export, so that I can share operational data outside AquaX.
- **US-TK-002** — As a user, I want to attach images or videos to tickets, so that on-site technician have evidence.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-08** — Ticket creation with attachments and configured email delivery

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible |

## Test data

- Test accounts; synthetic data.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-04 | Security | P0 | 1. Open the website with http://.<br>2. Call an API with http://. | No data is served over HTTP. | `screenshots/01-nfr-04-open-the-website-with-http.png`<br>`attachments/02-nfr-04-call-an-api-with-http.json` |
| 2 | TC-NFR-05 | Security | P0 | 1. Call the assistant list and detail APIs.<br>2. Search the bodies for password, passwordHash, token, refreshToken fields. | 0 sensitive fields in responses. | `attachments/03-nfr-05-call-the-assistant-list-and.json`<br>`screenshots/04-nfr-05-search-the-bodies-for-password.png` |
| 3 | TC-NFR-06 | Security | P0 | 1. Open the photo URL without a token (private browser window).<br>2. Open the photo URL with the token of a user outside P1's scope.<br>3. Open the photo URL with an in-scope user's token. | Photos are accessible only with authentication and correct scope. | `screenshots/05-nfr-06-open-the-photo-url-without.png`<br>`screenshots/06-nfr-06-open-the-photo-url-with.png`<br>`screenshots/07-nfr-06-open-the-photo-url-with.png` |
| 4 | TC-NFR-10 | Security | P0 | 1. With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB.<br>2. With OA's token export a report with farmId=FB. | 0 data-isolation violations. | `attachments/08-nfr-10-with-oa-s-token-call.json`<br>`screenshots/09-nfr-10-with-oa-s-token-export.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-NFR-SEC/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-NFR-SEC.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-NFR-SEC/video/TT-NFR-SEC.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-NFR-04 | No data is served over HTTP. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-NFR-05 | 0 sensitive fields in responses. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-NFR-06 | Photos are accessible only with authentication and correct scope. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-NFR-10 | 0 data-isolation violations. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-NFR-SEC/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 4 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-NFR-SEC.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-NFR-SEC/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
