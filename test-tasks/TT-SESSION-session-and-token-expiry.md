# TT-SESSION — Session and token expiry

| | |
|---|---|
| Group | Security (cross-ticket, added in test plan v2.0) |
| Verifies | US-AU-009, US-NFR-002 · AC-01 · FR-01-007, NFR-06 |
| Trace fit | Direct |
| Surface | API – Playwright `request` / curl |
| URL | API (Dev): **https://dev-api.aquax.vn** · on UAT: the value of `$AQX_API_BASE` |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 1 · P1 0 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 1 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-SESSION/` |
| Status | pending |

## Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: US-AU-009 / US-NFR-002 (P0) had no boundary case.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-SEC-01 | US-AU-009, US-NFR-002 | AC-01 | FR-01-007, NFR-06 | Direct |

Story and AC text:

- **US-AU-009** — As a product owner, I want backend scope bypasses removed, so that permission acceptance can be trusted.
- **US-NFR-002** — As a security owner, I want sensitive data protected, so that tokens, passwords and private files are not exposed.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

## Test environment

| | |
|---|---|
| API | `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | screen recording of the terminal / API client |

## Test data

- U1's token; token lifetime per environment config.
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-SEC-01 | Boundary | P0 | 1. Call the pond list API with the access token at exp − 5 s.<br>2. Call the same API at exp + 5 s.<br>3. Use the refresh token to get a new token, then use the same old refresh token a second time. | Expired or reused tokens cannot access the API. | `attachments/01-sec-01-call-the-pond-list-api.json`<br>`attachments/02-sec-01-call-the-same-api-at.json`<br>`screenshots/03-sec-01-use-the-refresh-token-to.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-SESSION/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-SESSION.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-SESSION/video/TT-SESSION.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-SEC-01 | Expired or reused tokens cannot access the API. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-SESSION/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 1 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (3 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-SESSION.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-SESSION/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
