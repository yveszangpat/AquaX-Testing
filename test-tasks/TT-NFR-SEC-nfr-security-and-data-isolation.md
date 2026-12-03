# TT-NFR-SEC — NFR – security and data isolation

| Item | Value |
|---|---|
| Test task | **TT-NFR-SEC** · 4 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | NFR (cross-ticket, added in test plan v2.0) |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 5 |
| Priority | P0 (cases: P0 4 · P1 0 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/** (http:// and https://), **https://dev-admin-portal.aquax.vn/dashboard**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets** (pages taken from the case steps; check on the first run) · API (Dev): **https://dev-api.aquax.vn** · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-NFR-SEC/` |
| Traceability | US-AU-004, US-AU-006, US-NFR-001, US-NFR-002, US-RP-006, US-TK-002 · AC-01, AC-08 · FR-09-002, NFR-04, NFR-05, NFR-06, NFR-10 · fit: Direct |
| Depends on | screens stable (Phase 2 done) |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Measurable NFR without a test case (Test plan v1.5 §6.6, RTM v1.1 gaps).

## 2. Preconditions

1. screens stable (Phase 2 done) has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
4. The web opens without error at **https://dev-admin-portal.aquax.vn/**, **https://dev-admin-portal.aquax.vn/dashboard**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Test accounts; synthetic data.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-04 | Security | P0 | 1. Open the website with http://.<br>2. Call an API with http://. | No data is served over HTTP. | `screenshots/01-nfr-04-open-the-website-with-http.png`<br>`attachments/02-nfr-04-call-an-api-with-http.json` |
| 2 | TC-NFR-05 | Security | P0 | 1. Call the assistant list and detail APIs.<br>2. Search the bodies for password, passwordHash, token, refreshToken fields. | 0 sensitive fields in responses. | `attachments/03-nfr-05-call-the-assistant-list-and.json`<br>`screenshots/04-nfr-05-search-the-bodies-for-password.png` |
| 3 | TC-NFR-06 | Security | P0 | 1. Open the photo URL without a token (private browser window).<br>2. Open the photo URL with the token of a user outside P1's scope.<br>3. Open the photo URL with an in-scope user's token. | Photos are accessible only with authentication and correct scope. | `screenshots/05-nfr-06-open-the-photo-url-without.png`<br>`screenshots/06-nfr-06-open-the-photo-url-with.png`<br>`screenshots/07-nfr-06-open-the-photo-url-with.png` |
| 4 | TC-NFR-10 | Security | P0 | 1. With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB.<br>2. With OA's token export a report with farmId=FB. | 0 data-isolation violations. | `attachments/08-nfr-10-with-oa-s-token-call.json`<br>`screenshots/09-nfr-10-with-oa-s-token-export.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-NFR-04 — Security · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of NFR – security and data isolation. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the website with http://. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/01-nfr-04-open-the-website-with-http.png` |
| 3 | Call an API with http://. | No data is served over HTTP. | V03 `attachments/02-nfr-04-call-an-api-with-http.json` |

#### 4.2 TC-NFR-05 — Security · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of NFR – security and data isolation. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Call the assistant list and detail APIs. | Request done; request and response saved (status + body, token masked). | V02 `attachments/03-nfr-05-call-the-assistant-list-and.json` |
| 3 | Search the bodies for password, passwordHash, token, refreshToken fields. | 0 sensitive fields in responses. | V03 `screenshots/04-nfr-05-search-the-bodies-for-password.png` |

#### 4.3 TC-NFR-06 — Security · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **Admin** (login API, or the session saved by `./tools/agent-login.sh web Admin`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Open the photo URL without a token (private browser window). | Request done; request and response saved (status + body, token masked). | V01 `screenshots/05-nfr-06-open-the-photo-url-without.png` |
| 3 | Open the photo URL with the token of a user outside P1's scope. | Request done; request and response saved (status + body, token masked). | V02 `screenshots/06-nfr-06-open-the-photo-url-with.png` |
| 4 | Open the photo URL with an in-scope user's token. | Photos are accessible only with authentication and correct scope. | V03 `screenshots/07-nfr-06-open-the-photo-url-with.png` |

#### 4.4 TC-NFR-10 — Security · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **Admin** (login API, or the session saved by `./tools/agent-login.sh web Admin`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | With OA's token call the FB farm detail API, FB's pond list, and the dashboard with farmId=FB. | Request done; request and response saved (status + body, token masked). | V01 `attachments/08-nfr-10-with-oa-s-token-call.json` |
| 3 | With OA's token export a report with farmId=FB. | 0 data-isolation violations. | V02 `screenshots/09-nfr-10-with-oa-s-token-export.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-SEC/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-NFR-04 | No data is served over HTTP. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-NFR-05 | 0 sensitive fields in responses. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-NFR-06 | Photos are accessible only with authentication and correct scope. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-NFR-10 | 0 data-isolation violations. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-NFR-SEC/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/**, **https://dev-admin-portal.aquax.vn/dashboard**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-NFR-SEC.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-NFR-SEC/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-NFR-SEC/
├── test-report.md
├── video/TT-NFR-SEC.mp4
├── attachments/
│   ├── 02-nfr-04-call-an-api-with-http.json
│   ├── 03-nfr-05-call-the-assistant-list-and.json
│   ├── 08-nfr-10-with-oa-s-token-call.json
└── screenshots/
    ├── 01-nfr-04-open-the-website-with-http.png
    ├── 04-nfr-05-search-the-bodies-for-password.png
    ├── 05-nfr-06-open-the-photo-url-without.png
    └── ...
```

Every file the task must produce (8 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 4 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-NFR-SEC.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-NFR-SEC/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-NFR-SEC/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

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

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-NFR-SEC/test-report.md`)

```markdown
# Test Report — TT-NFR-SEC: NFR – security and data isolation

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/ (http:// and https://), https://dev-admin-portal.aquax.vn/dashboard, https://dev-admin-portal.aquax.vn/reports, https://dev-admin-portal.aquax.vn/tickets (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 4)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-04 | No data is served over HTTP. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-nfr-04-open-the-website-with-http.png) [02](attachments/02-nfr-04-call-an-api-with-http.json) | |

## Step results

### 1. TC-NFR-04 · Security · P0 → …

Traces to: US-NFR-002 · AC-01 · NFR-04

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of NFR – security and data isolation. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the website with http://. | Done with no error message; the screen shows the result of this action. | … | … | [01](screenshots/01-nfr-04-open-the-website-with-http.png) |
| 3 | Call an API with http://. | No data is served over HTTP. | … | … | [02](attachments/02-nfr-04-call-an-api-with-http.json) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-SEC/`. | Met / Not met: … |

- **Video:** [video/TT-NFR-SEC.mp4](video/TT-NFR-SEC.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
