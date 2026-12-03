# TT-3214-03 — #3214 §4.3 Assignment, ticket, alert, report and output

| Item | Value |
|---|---|
| Test task | **TT-3214-03** · 15 cases |
| Source | Ticket #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) · §4.3 Assignment, ticket, alert, report and output · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 12 · P2 3) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/reports** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3214-03/` (Android: `test-reports/android/TT-3214-03/`) |
| Traceability | US-AL-005, US-AU-006, US-RP-006, US-TK-004 · AC-01, AC-07 · FR-01-005, FR-04-005, FR-08-008, FR-09-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove that **assignment, ticket, alert, report and output** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3214-03/`.
5. The web opens without error at **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/reports**.
6. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
7. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
8. Dev / UAT only, never production; never the App Store demo accounts.
9. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
10. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-FLOW-01 | Happy | P1 | 1. Open the farm/pond assignment flow for P1. | The assignee context shows "Hỗ trợ viên"; the assignment payload still uses Manager. | `screenshots/01-flow-01-open-the-farm-pond-assignment.png` |
| 2 | TC-3214-FLOW-02 | Happy | P1 | 1. Open the farm/pond assignment flow for P2. | The context shows "Kỹ thuật tại hồ"; the assignment payload still uses Technician. | `screenshots/02-flow-02-open-the-farm-pond-assignment.png` |
| 3 | TC-3214-FLOW-03 | Happy | P1 | 1. Open an assignment list containing both P1 and P2. | Both roles show the correct new labels, with no mixed or swapped labels. | `screenshots/03-flow-03-open-an-assignment-list-containing.png` |
| 4 | TC-3214-FLOW-04 | Happy | P1 | 1. Open a ticket whose assignee/requester is P1. | Ticket detail, list, timeline and assignee context show "Hỗ trợ viên". | `attachments/04-flow-04-open-a-ticket-whose-assignee.json` |
| 5 | TC-3214-FLOW-05 | Happy | P1 | 1. Open a ticket whose assignee/requester is P2. | Ticket detail, list, timeline and assignee context show "Kỹ thuật tại hồ". | `attachments/05-flow-05-open-a-ticket-whose-assignee.json` |
| 6 | TC-3214-FLOW-06 | Happy | P1 | 1. Open an alert whose actor/owner/assignee is P1 or P2. | The alert context shows the correct new label for the role. | `screenshots/06-flow-06-open-an-alert-whose-actor.png` |
| 7 | TC-3214-FLOW-07 | Happy | P1 | 1. Create or update an assignment/ticket/alert after the release. | New records render with the new label; role key and business logic are unchanged. | `screenshots/07-flow-07-create-or-update-an-assignment.png` |
| 8 | TC-3214-FLOW-08 | Happy | P1 | 1. Open a report with a filter, column or summary by Manager. | The report shows "Hỗ trợ viên" everywhere a role label appears. | `screenshots/08-flow-08-open-a-report-with-a.png` |
| 9 | TC-3214-FLOW-09 | Happy | P1 | 1. Open a report with a filter, column or summary by Technician. | The report shows "Kỹ thuật tại hồ" everywhere a role label appears. | `screenshots/09-flow-09-open-a-report-with-a.png` |
| 10 | TC-3214-FLOW-10 | Happy | P1 | 1. Export a CSV/XLSX/PDF report/file containing Manager/Technician role labels. | The export uses the new labels with correct Vietnamese encoding and contains no raw enum/old label in current content. | `screenshots/10-flow-10-export-a-csv-xlsx-pdf.png` |
| 11 | TC-3214-FLOW-11 | Happy | P1 | 1. Open print preview of a view with role labels. | The print view shows the new labels with no lost diacritics or layout errors. | `screenshots/11-flow-11-open-print-preview-of-a.png` |
| 12 | TC-3214-FLOW-12 | Happy | P2 | 1. Open an audit display/timeline that renders the actor from the role key. | The actor maps to the new label. Timestamp, action and history records are unchanged. | `screenshots/12-flow-12-open-an-audit-display-timeline.png` |
| 13 | TC-3214-FLOW-13 | Edge | P1 | 1. Check HIST containing text snapshots with the old label. | Historical content is kept if policy allows and is clearly distinguished; nothing outside scope is edited. | `screenshots/13-flow-13-check-hist-containing-text-snapshots.png` |
| 14 | TC-3214-FLOW-14 | Happy | P2 | 1. Open a notification/email/in-app notification that mentions a role. | The notification uses the new label if its content is rendered dynamically from the role key. | `screenshots/14-flow-14-open-a-notification-email-in.png` |
| 15 | TC-3214-FLOW-15 | Happy | P2 | 1. Open help content/tooltips on the website that mention a role. | In-scope content uses the new label; no current guidance uses the old names. | `screenshots/15-flow-15-open-help-content-tooltips-on.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3214-FLOW-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the farm/pond assignment flow for P1. | The assignee context shows "Hỗ trợ viên"; the assignment payload still uses Manager. | V02 `screenshots/01-flow-01-open-the-farm-pond-assignment.png` |

#### 4.2 TC-3214-FLOW-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Open the farm/pond assignment flow for P2. | The context shows "Kỹ thuật tại hồ"; the assignment payload still uses Technician. | V02 `screenshots/02-flow-02-open-the-farm-pond-assignment.png` |

#### 4.3 TC-3214-FLOW-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Open an assignment list containing both P1 and P2. | Both roles show the correct new labels, with no mixed or swapped labels. | V02 `screenshots/03-flow-03-open-an-assignment-list-containing.png` |

#### 4.4 TC-3214-FLOW-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Open a ticket whose assignee/requester is P1. | Ticket detail, list, timeline and assignee context show "Hỗ trợ viên". | V02 `attachments/04-flow-04-open-a-ticket-whose-assignee.json` |

#### 4.5 TC-3214-FLOW-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Open a ticket whose assignee/requester is P2. | Ticket detail, list, timeline and assignee context show "Kỹ thuật tại hồ". | V02 `attachments/05-flow-05-open-a-ticket-whose-assignee.json` |

#### 4.6 TC-3214-FLOW-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Open an alert whose actor/owner/assignee is P1 or P2. | The alert context shows the correct new label for the role. | V02 `screenshots/06-flow-06-open-an-alert-whose-actor.png` |

#### 4.7 TC-3214-FLOW-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Create or update an assignment/ticket/alert after the release. | New records render with the new label; role key and business logic are unchanged. | V02 `screenshots/07-flow-07-create-or-update-an-assignment.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/07b-V03-after-reload.png` |

#### 4.8 TC-3214-FLOW-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Open a report with a filter, column or summary by Manager. | The report shows "Hỗ trợ viên" everywhere a role label appears. | V02 `screenshots/08-flow-08-open-a-report-with-a.png` |

#### 4.9 TC-3214-FLOW-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Open a report with a filter, column or summary by Technician. | The report shows "Kỹ thuật tại hồ" everywhere a role label appears. | V02 `screenshots/09-flow-09-open-a-report-with-a.png` |

#### 4.10 TC-3214-FLOW-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Export a CSV/XLSX/PDF report/file containing Manager/Technician role labels. | The export uses the new labels with correct Vietnamese encoding and contains no raw enum/old label in current content. | V02 `screenshots/10-flow-10-export-a-csv-xlsx-pdf.png` |

#### 4.11 TC-3214-FLOW-11 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Open print preview of a view with role labels. | The print view shows the new labels with no lost diacritics or layout errors. | V02 `screenshots/11-flow-11-open-print-preview-of-a.png` |

#### 4.12 TC-3214-FLOW-12 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Open an audit display/timeline that renders the actor from the role key. | The actor maps to the new label. Timestamp, action and history records are unchanged. | V02 `screenshots/12-flow-12-open-an-audit-display-timeline.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/12b-V03-after-reload.png` |

#### 4.13 TC-3214-FLOW-13 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Check HIST containing text snapshots with the old label. | Historical content is kept if policy allows and is clearly distinguished; nothing outside scope is edited. | V02 `screenshots/13-flow-13-check-hist-containing-text-snapshots.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/13b-V03-after-reload.png` |

#### 4.14 TC-3214-FLOW-14 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Open a notification/email/in-app notification that mentions a role. | The notification uses the new label if its content is rendered dynamically from the role key. | V02 `screenshots/14-flow-14-open-a-notification-email-in.png` |

#### 4.15 TC-3214-FLOW-15 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Open help content/tooltips on the website that mention a role. | In-scope content uses the new label; no current guidance uses the old names. | V02 `screenshots/15-flow-15-open-help-content-tooltips-on.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3214-FLOW-01 | The assignee context shows "Hỗ trợ viên"; the assignment payload still uses Manager. | P1 – main flow / key acceptance criterion |
| 2 | TC-3214-FLOW-02 | The context shows "Kỹ thuật tại hồ"; the assignment payload still uses Technician. | P1 – main flow / key acceptance criterion |
| 3 | TC-3214-FLOW-03 | Both roles show the correct new labels, with no mixed or swapped labels. | P1 – main flow / key acceptance criterion |
| 4 | TC-3214-FLOW-04 | Ticket detail, list, timeline and assignee context show "Hỗ trợ viên". | P1 – main flow / key acceptance criterion |
| 5 | TC-3214-FLOW-05 | Ticket detail, list, timeline and assignee context show "Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-FLOW-06 | The alert context shows the correct new label for the role. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-FLOW-07 | New records render with the new label; role key and business logic are unchanged. | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-FLOW-08 | The report shows "Hỗ trợ viên" everywhere a role label appears. | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-FLOW-09 | The report shows "Kỹ thuật tại hồ" everywhere a role label appears. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-FLOW-10 | The export uses the new labels with correct Vietnamese encoding and contains no raw enum/old label in current content. | P1 – main flow / key acceptance criterion |
| 11 | TC-3214-FLOW-11 | The print view shows the new labels with no lost diacritics or layout errors. | P1 – main flow / key acceptance criterion |
| 12 | TC-3214-FLOW-12 | The actor maps to the new label. Timestamp, action and history records are unchanged. | P2 – UI, recovery or minor behaviour |
| 13 | TC-3214-FLOW-13 | Historical content is kept if policy allows and is clearly distinguished; nothing outside scope is edited. | P1 – main flow / key acceptance criterion |
| 14 | TC-3214-FLOW-14 | The notification uses the new label if its content is rendered dynamically from the role key. | P2 – UI, recovery or minor behaviour |
| 15 | TC-3214-FLOW-15 | In-scope content uses the new label; no current guidance uses the old names. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3214-03/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/reports**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3214-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3214-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3214-03/
├── test-report.md
├── video/TT-3214-03.mp4
├── attachments/
│   ├── 04-flow-04-open-a-ticket-whose-assignee.json
│   ├── 05-flow-05-open-a-ticket-whose-assignee.json
└── screenshots/
    ├── 01-flow-01-open-the-farm-pond-assignment.png
    ├── 02-flow-02-open-the-farm-pond-assignment.png
    ├── 03-flow-03-open-an-assignment-list-containing.png
    └── ...
```

Every file the task must produce (31 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 15 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (31 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3214-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3214-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-FLOW-01 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-02 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-03 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-04 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-05 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-06 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-07 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-08 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-09 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-10 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-11 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-12 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-13 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-14 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |
| TC-3214-FLOW-15 | US-AU-006, US-TK-004, US-AL-005, US-RP-006 | AC-01, AC-07 | FR-01-005, FR-09-004, FR-04-005, FR-08-008 | Direct |

Story and AC text:

- **US-AL-005** — As a on-site technician, I want to acknowledge alerts, so that others know I am handling the issue.
- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-RP-006** — As a user, I want Excel export, so that I can share operational data outside AquaX.
- **US-TK-004** — As an admin, I want to assign/reassign support on-site technician, so that each ticket has a responsible handler.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-07** — Report filters and Excel export scope enforcement

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3214-03/test-report.md`)

```markdown
# Test Report — TT-3214-03: #3214 §4.3 Assignment, ticket, alert, report and output

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users, https://dev-admin-portal.aquax.vn/tickets, https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/reports · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 15)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-FLOW-01 | The assignee context shows "Hỗ trợ viên"; the assignment payload still uses Manager. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-flow-01-open-the-farm-pond-assignment.png) | |

## Step results

### 1. TC-3214-FLOW-01 · Happy · P1 → …

Traces to: US-AU-006, US-TK-004, US-AL-005, US-RP-006 · AC-01, AC-07 · FR-01-005, FR-09-004, FR-04-005, FR-08-008

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.3 Assignment, ticket, alert, report and output. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the farm/pond assignment flow for P1. | The assignee context shows "Hỗ trợ viên"; the assignment payload still uses Manager. | … | … | [01](screenshots/01-flow-01-open-the-farm-pond-assignment.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-03/`. | Met / Not met: … |

- **Video:** [video/TT-3214-03.mp4](video/TT-3214-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
