# TT-3188-01 — #3188 §4.1 Login, role and data scope

| Item | Value |
|---|---|
| Test task | **TT-3188-01** · 8 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.1 Login, role and data scope · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 7 · P1 0 · P2 1) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/** (login), **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-01/` |
| Traceability | US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **login, role and data scope** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. The web opens without error at **https://dev-admin-portal.aquax.vn/**, **https://dev-admin-portal.aquax.vn/dashboard**.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **O2**: second farm owner: another farm, no permission on O1's farm · account `AQX_O2_EMAIL` / `AQX_O2_PASSWORD`, role OWNER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **F1**: farm in U1's scope, with P1 and P2 assigned.
- **F2**: farm that exists but has no pond assigned to U1.
- **F3**: farm outside U1's assignment.
- **P4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P1**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-AUTH-01 | Happy | P0 | 1. Log in to the website as O1. | Login succeeds and the user lands on the Dashboard. | `screenshots/01-auth-01-log-in-to-the-website.png` |
| 2 | TC-3188-AUTH-02 | Negative | P0 | 1. Log in as O2, who is not a farm owner. | The farm-owner Dashboard is not accessible; a suitable error/redirect is shown. | `screenshots/02-auth-02-log-in-as-o2-who.png` |
| 3 | TC-3188-AUTH-03 | Negative | P0 | 1. O2 changes the URL/query to open the Dashboard. | Backend/UI block access; no Dashboard data is rendered. | `screenshots/03-auth-03-o2-changes-the-url-query.png` |
| 4 | TC-3188-AUTH-04 | Happy | P0 | 1. O1 opens the Dashboard with F1/F2. | Only farms, ponds, devices, alerts and activity in O1's scope are shown. | `screenshots/04-auth-04-o1-opens-the-dashboard-with.png` |
| 5 | TC-3188-AUTH-05 | Negative | P0 | 1. Modify the filter/query/API request to fetch F3/P4. | The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers. | `attachments/05-auth-05-modify-the-filter-query-api.json` |
| 6 | TC-3188-AUTH-06 | Edge | P0 | 1. Revoke access to F1 or P1, then reload the Dashboard. | Data no longer permitted is removed on the next load; filters/lists/counts follow the new scope. | `screenshots/06-auth-06-revoke-access-to-f1-or.png` |
| 7 | TC-3188-AUTH-07 | Negative | P0 | 1. The session expires while viewing the Dashboard. | Asks to log in again; no other user's cache or old data outside policy is shown. | `screenshots/07-auth-07-the-session-expires-while-viewing.png` |
| 8 | TC-3188-AUTH-08 | Happy | P2 | 1. O1 has no assigned farm/pond. | The Dashboard shows a suitable empty state, without mock data or another account's data. | `screenshots/08-auth-08-o1-has-no-assigned-farm.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-AUTH-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (web: a new private window at the login page) for #3188 §4.1 Login, role and data scope. | The login screen shows with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Log in to the website as O1. | Login succeeds and the user lands on the Dashboard. | V02 `screenshots/01-auth-01-log-in-to-the-website.png` |

#### 4.2 TC-3188-AUTH-02 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (web: a new private window at the login page) for #3188 §4.1 Login, role and data scope. | The login screen shows with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Log in as O2, who is not a farm owner. | The farm-owner Dashboard is not accessible; a suitable error/redirect is shown. | V02 `screenshots/02-auth-02-log-in-as-o2-who.png` |

#### 4.3 TC-3188-AUTH-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O2** (`./tools/agent-login.sh web O2`; skip if already logged in as O2) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | O2 changes the URL/query to open the Dashboard. | Backend/UI block access; no Dashboard data is rendered. | V02 `screenshots/03-auth-03-o2-changes-the-url-query.png` |

#### 4.4 TC-3188-AUTH-04 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | O1 opens the Dashboard with F1/F2. | Only farms, ponds, devices, alerts and activity in O1's scope are shown. | V02 `screenshots/04-auth-04-o1-opens-the-dashboard-with.png` |

#### 4.5 TC-3188-AUTH-05 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Modify the filter/query/API request to fetch F3/P4. | The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers. | V02 `attachments/05-auth-05-modify-the-filter-query-api.json` |

#### 4.6 TC-3188-AUTH-06 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Revoke access to F1 or P1, then reload the Dashboard. | Data no longer permitted is removed on the next load; filters/lists/counts follow the new scope. | V02 `screenshots/06-auth-06-revoke-access-to-f1-or.png` |

#### 4.7 TC-3188-AUTH-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | The session expires while viewing the Dashboard. | Asks to log in again; no other user's cache or old data outside policy is shown. | V02 `screenshots/07-auth-07-the-session-expires-while-viewing.png` |

#### 4.8 TC-3188-AUTH-08 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh web O1`; skip if already logged in as O1) and go to the screen of #3188 §4.1 Login, role and data scope. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | O1 has no assigned farm/pond. | The Dashboard shows a suitable empty state, without mock data or another account's data. | V02 `screenshots/08-auth-08-o1-has-no-assigned-farm.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-AUTH-01 | Login succeeds and the user lands on the Dashboard. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3188-AUTH-02 | The farm-owner Dashboard is not accessible; a suitable error/redirect is shown. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3188-AUTH-03 | Backend/UI block access; no Dashboard data is rendered. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3188-AUTH-04 | Only farms, ponds, devices, alerts and activity in O1's scope are shown. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3188-AUTH-05 | The backend rejects/filters; no data leaks in metrics, lists, search, cache or drawers. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3188-AUTH-06 | Data no longer permitted is removed on the next load; filters/lists/counts follow the new scope. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3188-AUTH-07 | Asks to log in again; no other user's cache or old data outside policy is shown. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3188-AUTH-08 | The Dashboard shows a suitable empty state, without mock data or another account's data. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/**, **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-01/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-01/
├── test-report.md
├── video/TT-3188-01.mp4
├── attachments/
│   ├── 05-auth-05-modify-the-filter-query-api.json
└── screenshots/
    ├── 01-auth-01-log-in-to-the-website.png
    ├── 02-auth-02-log-in-as-o2-who.png
    ├── 03-auth-03-o2-changes-the-url-query.png
    └── ...
```

Every file the task must produce (15 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-01/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-AUTH-01 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-02 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-03 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-04 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-05 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-06 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-07 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |
| TC-3188-AUTH-08 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-001** — As a user, I want to log in with email and password, so that I can access role-appropriate AquaX features.
- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-01/test-report.md`)

```markdown
# Test Report — TT-3188-01: #3188 §4.1 Login, role and data scope

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/ (login), https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 8)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-AUTH-01 | Login succeeds and the user lands on the Dashboard. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-auth-01-log-in-to-the-website.png) | |

## Step results

### 1. TC-3188-AUTH-01 · Happy · P0 → …

Traces to: US-AU-001, US-AU-006, US-NFR-001 · AC-01 · FR-01-001, FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (web: a new private window at the login page) for #3188 §4.1 Login, role and data scope. | The login screen shows with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Log in to the website as O1. | Login succeeds and the user lands on the Dashboard. | … | … | [01](screenshots/01-auth-01-log-in-to-the-website.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-01/`. | Met / Not met: … |

- **Video:** [video/TT-3188-01.mp4](video/TT-3188-01.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
