# TT-3188-13 — #3188 §4.13 Loading, empty state, error and refresh

| Item | Value |
|---|---|
| Test task | **TT-3188-13** · 8 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.13 Loading, empty state, error and refresh · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 4 · P2 2) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-13/` |
| Traceability | US-NFR-003, US-WM-001 · AC-03 · FR-03-001, NFR-01 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, empty state, error and refresh** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. The web opens without error at **https://dev-admin-portal.aquax.vn/dashboard**.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-COMMON-01 | Happy | P2 | 1. Open the Dashboard while APIs are pending. | A loading state is shown; old numbers are not shown as new data when freshness is missing. | `screenshots/01-common-01-open-the-dashboard-while-apis.png` |
| 2 | TC-3188-COMMON-02 | Happy | P2 | 1. One section finishes loading before others. | Successful sections display independently; the whole Dashboard does not go blank. | `screenshots/02-common-02-one-section-finishes-loading-before.png` |
| 3 | TC-3188-COMMON-03 | Negative | P0 | 1. All APIs fail. | An overall error state with Retry; no fallback to mock/another account. | `screenshots/03-common-03-all-apis-fail.png` |
| 4 | TC-3188-COMMON-04 | Edge | P1 | 1. The water/activity/alert API fails on its own. | Only the failing section shows an error; successful metrics/sections remain usable. | `attachments/04-common-04-the-water-activity-alert-api.json` |
| 5 | TC-3188-COMMON-05 | Happy | P1 | 1. Retry of the failed section succeeds. | Data is in the correct scope/filter, without duplicates and without losing filter choices. | `screenshots/05-common-05-retry-of-the-failed-section.png` |
| 6 | TC-3188-COMMON-06 | Edge | P1 | 1. Refresh after the backend updated data. | Metrics/lists/activity/status update with the new data; valid filters are kept. | `screenshots/06-common-06-refresh-after-the-backend-updated.png` |
| 7 | TC-3188-COMMON-07 | Edge | P0 | 1. API responses arrive out of order or stale. | The Dashboard uses the latest version/timestamp; old responses do not overwrite new data. | `attachments/07-common-07-api-responses-arrive-out-of.json` |
| 8 | TC-3188-COMMON-08 | Negative | P1 | 1. A null/invalid value in one metric/card. | A suitable placeholder; other metrics are not affected and the UI does not crash. | `screenshots/08-common-08-a-null-invalid-value-in.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-COMMON-01 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the Dashboard while APIs are pending. | A loading state is shown; old numbers are not shown as new data when freshness is missing. | V02 `screenshots/01-common-01-open-the-dashboard-while-apis.png` |

#### 4.2 TC-3188-COMMON-02 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | One section finishes loading before others. | Successful sections display independently; the whole Dashboard does not go blank. | V02 `screenshots/02-common-02-one-section-finishes-loading-before.png` |

#### 4.3 TC-3188-COMMON-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | All APIs fail. | An overall error state with Retry; no fallback to mock/another account. | V02 `screenshots/03-common-03-all-apis-fail.png` |

#### 4.4 TC-3188-COMMON-04 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The water/activity/alert API fails on its own. | Only the failing section shows an error; successful metrics/sections remain usable. | V02 `attachments/04-common-04-the-water-activity-alert-api.json` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/04b-V03-after-reload.png` |

#### 4.5 TC-3188-COMMON-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Retry of the failed section succeeds. | Data is in the correct scope/filter, without duplicates and without losing filter choices. | V02 `screenshots/05-common-05-retry-of-the-failed-section.png` |

#### 4.6 TC-3188-COMMON-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Refresh after the backend updated data. | Metrics/lists/activity/status update with the new data; valid filters are kept. | V02 `screenshots/06-common-06-refresh-after-the-backend-updated.png` |

#### 4.7 TC-3188-COMMON-07 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | API responses arrive out of order or stale. | The Dashboard uses the latest version/timestamp; old responses do not overwrite new data. | V02 `attachments/07-common-07-api-responses-arrive-out-of.json` |

#### 4.8 TC-3188-COMMON-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | A null/invalid value in one metric/card. | A suitable placeholder; other metrics are not affected and the UI does not crash. | V02 `screenshots/08-common-08-a-null-invalid-value-in.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-13/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-COMMON-01 | A loading state is shown; old numbers are not shown as new data when freshness is missing. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3188-COMMON-02 | Successful sections display independently; the whole Dashboard does not go blank. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3188-COMMON-03 | An overall error state with Retry; no fallback to mock/another account. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3188-COMMON-04 | Only the failing section shows an error; successful metrics/sections remain usable. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-COMMON-05 | Data is in the correct scope/filter, without duplicates and without losing filter choices. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-COMMON-06 | Metrics/lists/activity/status update with the new data; valid filters are kept. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-COMMON-07 | The Dashboard uses the latest version/timestamp; old responses do not overwrite new data. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3188-COMMON-08 | A suitable placeholder; other metrics are not affected and the UI does not crash. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-13/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-13.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-13/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-13/
├── test-report.md
├── video/TT-3188-13.mp4
├── attachments/
│   ├── 04-common-04-the-water-activity-alert-api.json
│   ├── 07-common-07-api-responses-arrive-out-of.json
└── screenshots/
    ├── 01-common-01-open-the-dashboard-while-apis.png
    ├── 02-common-02-one-section-finishes-loading-before.png
    ├── 03-common-03-all-apis-fail.png
    └── ...
```

Every file the task must produce (15 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-13.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-13/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-13/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-COMMON-01 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-02 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-03 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-04 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-05 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-06 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-07 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |
| TC-3188-COMMON-08 | US-WM-001, US-NFR-003 | AC-03 | FR-03-001, NFR-01 | Direct |

Story and AC text:

- **US-NFR-003** — As a product owner, I want dashboard performance targets, so that users can work during daily operations.
- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-13/test-report.md`)

```markdown
# Test Report — TT-3188-13: #3188 §4.13 Loading, empty state, error and refresh

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 8)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-COMMON-01 | A loading state is shown; old numbers are not shown as new data when freshness is missing. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-common-01-open-the-dashboard-while-apis.png) | |

## Step results

### 1. TC-3188-COMMON-01 · Happy · P2 → …

Traces to: US-WM-001, US-NFR-003 · AC-03 · FR-03-001, NFR-01

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.13 Loading, empty state, error and refresh. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the Dashboard while APIs are pending. | A loading state is shown; old numbers are not shown as new data when freshness is missing. | … | … | [01](screenshots/01-common-01-open-the-dashboard-while-apis.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-13/`. | Met / Not met: … |

- **Video:** [video/TT-3188-13.mp4](video/TT-3188-13.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
