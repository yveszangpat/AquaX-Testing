# TT-3214-01 — #3214 §4.1 Role mapping and internal data

| Item | Value |
|---|---|
| Test task | **TT-3214-01** · 10 cases |
| Source | Ticket #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) · §4.1 Role mapping and internal data · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 7 · P1 3 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users** · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3214-01/` (Android: `test-reports/android/TT-3214-01/`) |
| Traceability | US-AU-004 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **role mapping and internal data** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
4. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
5. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3214-01/`.
6. The web opens without error at **https://dev-admin-portal.aquax.vn/users**.
7. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
8. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
9. Dev / UAT only, never production; never the App Store demo accounts.
10. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
11. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **H1**: Home data (overview, metrics, status, alerts) of P1 / P2.
- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-MAP-01 | Happy | P0 | 1. Render a user/role with internal key Manager in the UI. | The label reads exactly **Hỗ trợ viên**. | `screenshots/01-map-01-render-a-user-role-with.png` |
| 2 | TC-3214-MAP-02 | Happy | P0 | 1. Render a user/role with internal key Technician in the UI. | The label reads exactly **Kỹ thuật tại hồ**. | `screenshots/02-map-02-render-a-user-role-with.png` |
| 3 | TC-3214-MAP-03 | Negative | P0 | 1. Search the H1 screens for the old Manager label "Quản lý". | "Quản lý" no longer appears as a current role label, except in clearly marked history/changelog content. | `screenshots/03-map-03-search-the-h1-screens-for.png` |
| 4 | TC-3214-MAP-04 | Negative | P0 | 1. Search H1 for the Technician variants "KTV" and "Kỹ thuật viên". | Neither old label appears in the current UI/output, except history/changelog exempted by policy. | `screenshots/04-map-04-search-h1-for-the-technician.png` |
| 5 | TC-3214-MAP-05 | Happy/API | P0 | 1. Call the API before and after the release and check P1's role key. | The internal role key is still Manager. The API contract and query values are unchanged. | `attachments/05-map-05-call-the-api-before-and.json` |
| 6 | TC-3214-MAP-06 | Happy/API | P0 | 1. Call the API before and after the release and check P2's role key. | The internal role key is still Technician. The API contract and query values are unchanged. | `attachments/06-map-06-call-the-api-before-and.json` |
| 7 | TC-3214-MAP-07 | Happy/DB | P0 | 1. Check the database enum, role records, permission keys and assignments of P1/P2. | No migration changes a key or enum just because the display label changed. Stored data is not rewritten outside scope. | `screenshots/07-map-07-check-the-database-enum-role.png` |
| 8 | TC-3214-MAP-08 | Happy | P1 | 1. Check the label mapping in the i18n/role-label configuration and the screens that use it. | There is a single source of truth. Screens do not hard-code different versions of the label. | `screenshots/08-map-08-check-the-label-mapping-in.png` |
| 9 | TC-3214-MAP-09 | Edge | P1 | 1. The API returns raw values Manager and Technician from several endpoints. | The UI maps to the new label for every endpoint and never shows the raw enum. | `attachments/09-map-09-the-api-returns-raw-values.json` |
| 10 | TC-3214-MAP-10 | Edge | P1 | 1. The API returns legacy values compatible with Manager/Technician, including data with the old display text. | The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope. | `attachments/10-map-10-the-api-returns-legacy-values.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3214-MAP-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Render a user/role with internal key Manager in the UI. | The label reads exactly **Hỗ trợ viên**. | V02 `screenshots/01-map-01-render-a-user-role-with.png` |

#### 4.2 TC-3214-MAP-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Render a user/role with internal key Technician in the UI. | The label reads exactly **Kỹ thuật tại hồ**. | V02 `screenshots/02-map-02-render-a-user-role-with.png` |

#### 4.3 TC-3214-MAP-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Search the H1 screens for the old Manager label "Quản lý". | "Quản lý" no longer appears as a current role label, except in clearly marked history/changelog content. | V02 `screenshots/03-map-03-search-the-h1-screens-for.png` |

#### 4.4 TC-3214-MAP-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Search H1 for the Technician variants "KTV" and "Kỹ thuật viên". | Neither old label appears in the current UI/output, except history/changelog exempted by policy. | V02 `screenshots/04-map-04-search-h1-for-the-technician.png` |

#### 4.5 TC-3214-MAP-05 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Call the API before and after the release and check P1's role key. | The internal role key is still Manager. The API contract and query values are unchanged. | V01 `attachments/05-map-05-call-the-api-before-and.json` |
| 3 | Send the matching read (GET) request again. | The response still matches the expected result above. | V02 `attachments/05a-V02-read-again.json` |

#### 4.6 TC-3214-MAP-06 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Call the API before and after the release and check P2's role key. | The internal role key is still Technician. The API contract and query values are unchanged. | V01 `attachments/06-map-06-call-the-api-before-and.json` |
| 3 | Send the matching read (GET) request again. | The response still matches the expected result above. | V02 `attachments/06a-V02-read-again.json` |

#### 4.7 TC-3214-MAP-07 — Happy/DB · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Check the database enum, role records, permission keys and assignments of P1/P2. | No migration changes a key or enum just because the display label changed. Stored data is not rewritten outside scope. | V02 `screenshots/07-map-07-check-the-database-enum-role.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/07b-V03-after-reload.png` |

#### 4.8 TC-3214-MAP-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Check the label mapping in the i18n/role-label configuration and the screens that use it. | There is a single source of truth. Screens do not hard-code different versions of the label. | V02 `screenshots/08-map-08-check-the-label-mapping-in.png` |

#### 4.9 TC-3214-MAP-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The API returns raw values Manager and Technician from several endpoints. | The UI maps to the new label for every endpoint and never shows the raw enum. | V01 `attachments/09-map-09-the-api-returns-raw-values.json` |

#### 4.10 TC-3214-MAP-10 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The API returns legacy values compatible with Manager/Technician, including data with the old display text. | The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope. | V01 `attachments/10-map-10-the-api-returns-legacy-values.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-01/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3214-MAP-01 | The label reads exactly **Hỗ trợ viên**. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3214-MAP-02 | The label reads exactly **Kỹ thuật tại hồ**. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3214-MAP-03 | "Quản lý" no longer appears as a current role label, except in clearly marked history/changelog content. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3214-MAP-04 | Neither old label appears in the current UI/output, except history/changelog exempted by policy. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3214-MAP-05 | The internal role key is still Manager. The API contract and query values are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3214-MAP-06 | The internal role key is still Technician. The API contract and query values are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3214-MAP-07 | No migration changes a key or enum just because the display label changed. Stored data is not rewritten outside scope. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3214-MAP-08 | There is a single source of truth. Screens do not hard-code different versions of the label. | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-MAP-09 | The UI maps to the new label for every endpoint and never shows the raw enum. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-MAP-10 | The UI maps to the new label by internal role key; "Quản lý", "KTV" or "Kỹ thuật viên" are not shown anywhere in scope. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3214-01/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/users**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3214-01.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3214-01/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3214-01/
├── test-report.md
├── video/TT-3214-01.mp4
├── attachments/
│   ├── 05-map-05-call-the-api-before-and.json
│   ├── 06-map-06-call-the-api-before-and.json
│   ├── 09-map-09-the-api-returns-raw-values.json
│   └── ...
└── screenshots/
    ├── 01-map-01-render-a-user-role-with.png
    ├── 02-map-02-render-a-user-role-with.png
    ├── 03-map-03-search-the-h1-screens-for.png
    └── ...
```

Every file the task must produce (13 screenshots, 6 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (13 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3214-01.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3214-01/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-01/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-MAP-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-MAP-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3214-01/test-report.md`)

```markdown
# Test Report — TT-3214-01: #3214 §4.1 Role mapping and internal data

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-MAP-01 | The label reads exactly **Hỗ trợ viên**. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-map-01-render-a-user-role-with.png) | |

## Step results

### 1. TC-3214-MAP-01 · Happy · P0 → …

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.1 Role mapping and internal data. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Render a user/role with internal key Manager in the UI. | The label reads exactly **Hỗ trợ viên**. | … | … | [01](screenshots/01-map-01-render-a-user-role-with.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-01/`. | Met / Not met: … |

- **Video:** [video/TT-3214-01.mp4](video/TT-3214-01.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
