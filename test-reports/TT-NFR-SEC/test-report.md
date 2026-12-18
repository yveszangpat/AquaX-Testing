# Test Report — TT-NFR-SEC: NFR – security and data isolation

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (14:10–14:13, machine time) · **Run:** 5
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/ (http:// and https://), https://dev-admin-portal.aquax.vn/dashboard, https://dev-admin-portal.aquax.vn/reports, https://dev-admin-portal.aquax.vn/tickets (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — NFR-04 PASS (http:// → 301 to https:// for web and API); NFR-05 PASS (0 sensitive fields in 12 user / assignment responses); NFR-06 BLOCKED (no photo on any ticket); NFR-10 BLOCKED (no second owner / farm FB, Q-19, Q-18) (PASS 2 · FAIL 1 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) steps were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| API reads | call the API directly (Q-18) | no direct API call (Q-18 open); responses are the page's own requests captured in the test browser, token never stored |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| API over http (NFR-04) | call an API with http:// | opened http://dev-api.aquax.vn/api/users in a browser with no login (no token sent) to see how plain HTTP is answered |
| NFR-10 (17/12) | OA with farm FA, FB of another owner (Q-19) | BA 17/12 Q-18 approval; OA = O1, FB = QA farm 'Trại thử Operator' (no owner, not O1's); writes only on the QA farm (2 export jobs); signed download query removed from evidence; file not downloaded |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-04 | No data is served over HTTP. | http://dev-admin-portal.aquax.vn/users → 301 → https://…/users (200); http://dev-api.aquax.vn/api/users → 301 → https://…/api/users (401 without token). Nothing served over HTTP | **PASS** | [01](screenshots/01-nfr-04-open-the-website-with-http.png) [02 json](attachments/02-nfr-04-call-an-api-with-http.json) [V01](screenshots/01a-V01-start.png) |  |
| 2 | TC-NFR-05 | 0 sensitive fields in responses. | 12 responses (users list, user detail, summary, pond assignments, technician list) hold 48 field names; none is password, passwordHash, token, refreshToken, secret or OTP. They do hold email and phone of the users (Admin view) | **PASS** | [03 json](attachments/03-nfr-05-call-the-assistant-list-and.json) [04](screenshots/04-nfr-05-search-the-bodies-for-password.png) [V01](screenshots/03a-V01-start.png) |  |
| 3 | TC-NFR-06 | Photos are accessible only with authentication and correct scope. | No photo on Dev: the 4 tickets have 'Chưa có file đính kèm' and no image URL in their detail responses; also no user outside P1's scope (Q-19) | **BLOCKED** | [05](screenshots/05-nfr-06-open-the-photo-url-without.png) `screenshots/06-nfr-06-open-the-photo-url-with.png` (missing) `screenshots/07-nfr-06-open-the-photo-url-with.png` (missing) |  |
| 4 | TC-NFR-10 | 0 data-isolation violations. | O1 export farmId=FB → 202 (job 48367a7b…) | **FAIL** | [08 json](attachments/08-nfr-10-with-oa-s-token-call.json) [09](screenshots/09-nfr-10-with-oa-s-token-export.png) | BUG-NFRSEC-01 |

## Step results

### 1. TC-NFR-04 · Security · P0 → **PASS**

Traces to: US-NFR-002 · AC-01 · NFR-04

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of NFR – security and data isolation. | The screen opens with no error message. | Admin on /users | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the website with http://. | Done with no error message; the screen shows the result of this action. | Web redirected to https | **PASS** | [01](screenshots/01-nfr-04-open-the-website-with-http.png) |
| 3 | Call an API with http://. | No data is served over HTTP. | API redirected to https, no data on http | **PASS** | [02 json](attachments/02-nfr-04-call-an-api-with-http.json) |

### 2. TC-NFR-05 · Security · P0 → **PASS**

Traces to: US-NFR-002, US-AU-004 · AC-01 · NFR-06

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of NFR – security and data isolation. | The screen opens with no error message. | Admin on /users | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Call the assistant list and detail APIs. | Request done; request and response saved (status + body, token masked). | Responses saved | **PASS** (page's own requests, no direct call (Q-18)) | [03 json](attachments/03-nfr-05-call-the-assistant-list-and.json) |
| 3 | Search the bodies for password, passwordHash, token, refreshToken fields. | 0 sensitive fields in responses. | 0 sensitive fields | **PASS** | [04](screenshots/04-nfr-05-search-the-bodies-for-password.png) |

### 3. TC-NFR-06 · Security · P0 → **BLOCKED**

Traces to: US-NFR-002, US-TK-002 · AC-08 · NFR-06, FR-09-002

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **Admin** (login API, or the session saved by `./tools/agent-login.sh web Admin`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — | not recorded |  |
| 2 | Open the photo URL without a token (private browser window). | Request done; request and response saved (status + body, token masked). | — | not recorded | [05](screenshots/05-nfr-06-open-the-photo-url-without.png) |
| 3 | Open the photo URL with the token of a user outside P1's scope. | Request done; request and response saved (status + body, token masked). | — | not recorded | `screenshots/06-nfr-06-open-the-photo-url-with.png` (missing) |
| 4 | Open the photo URL with an in-scope user's token. | Photos are accessible only with authentication and correct scope. | — | not recorded | `screenshots/07-nfr-06-open-the-photo-url-with.png` (missing) |

### 4. TC-NFR-10 · Security · P0 → **FAIL**

Traces to: US-NFR-001, US-AU-006, US-RP-006 · AC-01 · NFR-05, NFR-10

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **Admin** (login API, or the session saved by `./tools/agent-login.sh web Admin`). Never print the token. | Token received; nothing secret shown on screen or in logs. | O1 token from the saved web session (case names Admin; OA must be an owner), not printed | **PASS** |  |
| 2 | With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB. | Request done; request and response saved (status + body, token masked). | 14 GET calls on FB / PB → 403; control calls on FA → 200 (attachment 08) | **PASS** | [08 json](attachments/08-nfr-10-with-oa-s-token-call.json) |
| 3 | With OA's token export a report with farmId=FB. | 0 data-isolation violations. | O1 export farmId=FB → 202 (job 48367a7b…) | **FAIL** | [09](screenshots/09-nfr-10-with-oa-s-token-export.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: 2 P0 cases BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: no sensitive field; HTTPS enforced |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-SEC/`. | **Not met**: 2 evidence file(s) missing |

- **Video:** [video/TT-NFR-SEC.mp4](video/TT-NFR-SEC.mp4) — 52.7 s, 1366×768, 15 fps — Admin web 14:11–14:13: http:// redirect, users list and detail, assign page, tickets; the no-login API check ran in a second browser; URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-NFRSEC-01 | TC-NFR-10 | Report export ignores farm scope: an owner can export another farm's report | Critical | `attachments/08-nfr-10-with-oa-s-token-call.json, screenshots/09-nfr-10-with-oa-s-token-export.png` (missing) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: 17/12: 2 export jobs (dc9a09a6…, 314ed0be…) for the QA farm, made with O1's token; 1 export job for the QA farm made as Admin while finding the endpoint. 17/12 13:03: 1 more export job (48367a7b…) for the QA farm with O1's token.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
