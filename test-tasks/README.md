# Test task breakdown — AquaX (Enhancement Feedback round)

Agent-executable test work packages derived from [../TestPlan_AquaX.md](../TestPlan_AquaX.md) (AQX-TP-001 v2.1).
Each `TT-*` file is one work package: a ticket section or a cross-ticket group, with its cases, steps, expected results,
traceability to user stories / acceptance criteria / requirements, and the evidence the run must produce.

## Conventions

- **IDs** — `TT-<ticket>-<section>` for ticket sections (e.g. `TT-3197-01` = #3197 §4.1); `TT-SMOKE`, `TT-NFR-*`, `TT-INT-01…09`, `TT-THRESHOLD`, `TT-SESSION`, `TT-FARMLOG` for cross-ticket groups. Case IDs inside a task are `TC-<ticket>-<original ID>` (unchanged from the team case file).
- **Status** — `pending` → `in_progress` → `done`; `blocked` with a reason. Update the row below and the task file together.
- **Done** — a task is `done` only when every case has a verdict and `test-reports/<Task-ID>/` is complete (report, screenshots, video).
- **No production changes** — a test task never changes application code or data to make a case pass.
- **Disagreements** — when the app, the ticket and the plan disagree, record it against the open question in the test plan §15.2 and mark the case BLOCKED instead of guessing.

## Pipeline

```text
AquaX docs (PRD, SRS, user stories, tickets)
  → TestPlan_AquaX.md (IEEE 829, RTM in §17)
  → test-tasks/TT-*.md (this folder)
  → agent runs every case by hand: browser (web), iOS Simulator / Android emulator (app), curl (API);
    helper scripts only for repeated steps (login, app start, open pond, test data)
  → test-reports/<Task-ID>/: test-report.md + screenshots/ + video/ (+ attachments/)
  → RTM results (plan §17.4) → Test Summary Report
```

## Task file layout

Every `TT-*` file has the same layout (modelled on the team's example task EV-02):

| Part | What it holds |
|---|---|
| Header table | Test task, Source (ticket / group), Surface, Phase, Priority, **URL** (pages the task opens), Evidence folder, Traceability, Depends on, Video, Status |
| 1. Goal | What the task proves |
| 2. Preconditions | Smoke gate, environment URLs, build and how to prepare it (`maestro/step.sh`), accounts (data codes only), log in before recording (`tools/agent-login.sh`), what to do when a helper fails |
| 3. Test data | Data codes used (`- **CODE**: meaning · account env keys`), from the glossary below |
| 4. Test steps (Cases) | One row per case: steps, expected result, evidence file names. Then **Steps per case**: each case split into numbered steps (start → actions → check, plus a reload check when the result must be stored), each with its expected result and a V-code evidence file, like the example card ST-01 |
| 5. Overall expected result | Task-level expectations + *Pass when* / *If it fails* per case |
| 6. Agent's mandatory tasks | Evidence folder, continuous video (URL bar visible), one screenshot per evidence name, report, FAIL / BLOCKED handling, folder tree |
| 7. Pass / Fail criteria | PASS / FAIL / BLOCKED rules and *Done when* |
| 8. Traceability | Case → user story / AC / requirement, with story text |
| 9. test-report.md template | The report the run fills in `test-reports/<Task-ID>/` |

Tools find sections by keyword (`Cases`, `Test data`, `Traceability`), so keep those words in the headings.

What is the same in every task is written once in [COMMON.md](COMMON.md): the standard preconditions (iOS app,
Android app, accounts, login, no script per case), the standard items of section 6 (one file per V-code step, API
steps, report, FAIL / BLOCKED) and section 7. Each task keeps every section and its numbering, with a short line and a
link to COMMON.md for each standard part; task-specific items (smoke gate, URLs, video, report folder, file table)
stay in full. Change a standard rule in COMMON.md only.

## Running tasks

There is **no script per case**: the AI agent runs every case by hand, step by step, from section 4 (*Steps per case*)
and section 6 (*Agent's mandatory tasks*) of each task file, with the skill `.claude/skills/test-report-run` (results
in `agent-results.json`, report by `tools/write-reports.py agent <Task-ID>`); `test-report-check` reviews reports and
`test-report-summary` writes the round summary. Cases that need a real iPhone go to a tester
(`../manual/REAL-IPHONE-CASES.md`).

Helper scripts cover only the steps that repeat across cases (see `../README.md` → "Reusable steps"):
`./maestro/step.sh prepare | launch | open-pond | assert-no-error`, `./tools/agent-login.sh app|web <code>`,
`cd playwright && npm run data-reset` (changes Dev data). A helper that fails or cannot start is not a stop: the agent
does that step by hand at once and notes it in `agent-results.json` → `deviations`.

Bugs get report IDs `BUG-<TASK>-NN` in the report; rows go into the team Bugs List only when the user asks.

## Data codes

From the team case file, sheet "Quy ước" (test plan Appendix C and §11.1). Accounts come from
`aquax-accounts.local.env`; reports name the code, never the email or password.

| Code | Meaning | Account (env keys) |
|---|---|---|
| Admin | Admin web portal account | `AQX_ADMIN_*` (ADMIN) |
| O1 | Farm owner (Chủ hộ tôm) | `AQX_OWNER_*` (OWNER) |
| O2 | Second farm owner: another farm, no permission on O1's farm | `AQX_O2_*` — not created yet (Q-19) |
| U1 | Active pond assistant who can view the screens, assigned P1, P2 of F1 | `AQX_MANAGER_*` (MANAGER) |
| U2 | Active pond assistant assigned only some ponds of F1 | `AQX_U2_*` — not created yet (Q-19) |
| U3 | Active pond assistant with no farm / pond assignment | `AQX_U3_*` — not created yet (Q-19) |
| U4 | User who is not a pond assistant or has no matching permission | `AQX_U4_*` — not created yet (Q-19) |
| U5 | Deactivated pond assistant, or one whose session has expired | `AQX_U5_*` — not created yet (Q-19) |
| S1 | Pond assistant (same base account as U1) | `AQX_MANAGER_*` (MANAGER) |
| S2–S4 | Other pond assistants | `AQX_S2_*` … `AQX_S4_*` — not created yet (Q-19) |
| T1 | Pond technician (Kỹ thuật tại hồ) | `AQX_TECHNICIAN_*` (TECHNICIAN) |
| T2, T3 | Other pond technicians | `AQX_T2_*`, `AQX_T3_*` — not created yet (Q-19) |
| F1 | Farm in U1's scope, with P1 and P2 assigned | — |
| F2 | Farm that exists but has no pond assigned to U1 | — |
| F3 | Farm outside U1's assignment | — |
| P1, P2 | Ponds of F1 assigned to U1 | — |
| P3 | Pond of F1 or another farm, not assigned to U1 | — |
| H1 | Home data (overview, metrics, status, alerts) of P1 / P2 | — |
| H2 | H1 plus data of P3, to check for data leakage | — |
| D1 | Farm card with name, status, area, size and pond count per the data contract | — |
| D2 | Farm detail with the farm info and the pond list P1 / P2 | — |
| A1–A5, C1–C6, D3, D4, E1, E2, I1–I4, P4, W1, W2, X1 | Defined per ticket; not in the glossary yet (BA, Q-19). The task file says so; read the meaning from the case steps, or mark the case BLOCKED | — |

## Task list

| Task | Scope | Cases (P0/P1/P2) | Surface | Phase | Verifies (user stories) | Fit | Status |
|---|---|---|---|---|---|---|---|
| [TT-3214-01](TT-3214-01-role-mapping-and-internal-data.md) | #3214 §4.1 Role mapping and internal data | 10 (7/3/0) | Web, iOS app, API | Phase 2 | US-AU-004 | Direct | pending |
| [TT-3214-02](TT-3214-02-navigation-page-titles-tables-and-detail.md) | #3214 §4.2 Navigation, page titles, tables and detail UI | 20 (0/17/3) | Web, iOS app | Phase 2 | US-AU-004 | Direct | pending |
| [TT-3214-03](TT-3214-03-assignment-ticket-alert-report-and-output.md) | #3214 §4.3 Assignment, ticket, alert, report and output | 15 (0/12/3) | Web, iOS app | Phase 2 | US-AL-005, US-AU-006, US-RP-006, US-TK-004 | Direct | pending |
| [TT-3214-04](TT-3214-04-logic-permission-and-backward-compatibility-preserved.md) | #3214 §4.4 Logic, permission and backward compatibility preserved | 19 (9/10/0) | Web, iOS app, API | Phase 1 | US-AU-006, US-AU-009, US-NFR-001 | Direct | pending |
| [TT-3214-05](TT-3214-05-consistency-spelling-and-wording.md) | #3214 §4.5 Consistency, spelling and wording | 10 (4/6/0) | Web, iOS app | Phase 2 | US-AU-004 | Direct | pending |
| [TT-3214-06](TT-3214-06-responsive-and-localization.md) | #3214 §4.6 Responsive and localization | 8 (1/5/2) | Web, iOS app | Phase 2 | US-AU-004 | Partial | pending |
| [TT-3214-07](TT-3214-07-error-handling-fallback-history-and-regression.md) | #3214 §4.7 Error handling, fallback, history and regression output | 10 (4/6/0) | Web, iOS app | Phase 2 | US-AU-008 | Direct | pending |
| [TT-3211-01](TT-3211-01-access-rights-and-data-scope.md) | #3211 §4.1 Access rights and data scope | 8 (8/0/0) | iOS app, API | Phase 1 | US-AU-006, US-NFR-001 | Direct | pending |
| [TT-3211-02](TT-3211-02-layout-header-navigation-and-tabs.md) | #3211 §4.2 Layout, header, navigation and tabs | 12 (0/10/2) | iOS app | Phase 2 | US-AU-004, US-AU-007 | Partial | pending |
| [TT-3211-03](TT-3211-03-member-search.md) | #3211 §4.3 Member search | 12 (1/10/1) | iOS app | Phase 2 | US-AU-004, US-AU-007 | Partial | pending |
| [TT-3211-04](TT-3211-04-member-card-and-displayed-data.md) | #3211 §4.4 Member card and displayed data | 18 (4/13/1) | iOS app | Phase 2 | US-AU-004, US-AU-007 | Partial | pending |
| [TT-3211-05](TT-3211-05-status-change-and-action-entry-points.md) | #3211 §4.5 Status change and action entry points | 10 (1/8/1) | iOS app | Phase 2 | US-AU-004, US-AU-005 | Direct | pending |
| [TT-3211-06](TT-3211-06-loading-empty-state-refresh-and-errors.md) | #3211 §4.6 Loading, empty state, refresh and errors | 10 (1/4/5) | iOS app | Phase 2 | US-AU-004, US-NFR-006 | Partial | pending |
| [TT-3212-01](TT-3212-01-permission-opening-the-form-fixed-role.md) | #3212 §4.1 Permission, opening the form, fixed role | 8 (6/2/0) | iOS app, API | Phase 1 | US-AU-004, US-NFR-001 | Direct | pending |
| [TT-3212-02](TT-3212-02-form-and-personal-information.md) | #3212 §4.2 Form and personal information | 7 (2/5/0) | iOS app | Phase 2 | US-AU-004 | Direct | pending |
| [TT-3212-03](TT-3212-03-personal-information-validation.md) | #3212 §4.3 Personal information validation | 12 (2/10/0) | iOS app | Phase 2 | US-AU-004 | Direct | pending |
| [TT-3212-04](TT-3212-04-choosing-the-channel-to-send-login.md) | #3212 §4.4 Choosing the channel to send login details | 10 (1/9/0) | iOS app | Phase 2 | US-AU-004 | Partial | pending |
| [TT-3212-05](TT-3212-05-pond-assignment-in-the-form.md) | #3212 §4.5 Pond assignment in the form | 12 (2/10/0) | iOS app | Phase 2 | US-AU-006, US-AU-007 | Direct | pending |
| [TT-3212-06](TT-3212-06-creating-a-pond-assistant-account.md) | #3212 §4.6 Creating a pond assistant account | 12 (7/5/0) | iOS app, API | Phase 2 | US-AU-004 | Direct | pending |
| [TT-3212-07](TT-3212-07-delivery-content-and-deep-link.md) | #3212 §4.7 Delivery content and deep link | 10 (1/7/2) | iOS app | Phase 2 | US-AU-003, US-AU-004 | Partial | pending |
| [TT-3212-08](TT-3212-08-editing-a-pond-assistant.md) | #3212 §4.8 Editing a pond assistant | 10 (2/8/0) | iOS app | Phase 2 | US-AU-004 | Direct | pending |
| [TT-3212-09](TT-3212-09-resending-login-details-and-password-reset.md) | #3212 §4.9 Resending login details and password reset | 12 (5/7/0) | iOS app, API | Phase 2 | US-AU-003 | Direct | pending |
| [TT-3212-10](TT-3212-10-loading-conflict-session-and-recovery.md) | #3212 §4.10 Loading, conflict, session and recovery | 8 (2/3/3) | iOS app | Phase 2 | US-AU-004, US-NFR-006 | Partial | pending |
| [TT-3213-01](TT-3213-01-permission-and-data-scope.md) | #3213 §4.1 Permission and data scope | 8 (7/1/0) | iOS app, API | Phase 1 | US-AU-006, US-NFR-001 | Direct | pending |
| [TT-3213-02](TT-3213-02-pond-assignment.md) | #3213 §4.2 Pond assignment | 20 (3/17/0) | iOS app, API | Phase 2 | US-AU-006, US-AU-007 | Direct | pending |
| [TT-3213-03](TT-3213-03-suspending-a-pond-assistant.md) | #3213 §4.3 Suspending a pond assistant | 12 (5/7/0) | iOS app, API | Phase 2 | US-AU-005 | Direct | pending |
| [TT-3213-04](TT-3213-04-activating-a-pond-assistant.md) | #3213 §4.4 Activating a pond assistant | 10 (3/7/0) | iOS app | Phase 2 | US-AU-005 | Direct | pending |
| [TT-3213-05](TT-3213-05-deleting-a-pond-assistant.md) | #3213 §4.5 Deleting a pond assistant | 12 (6/6/0) | iOS app, API | Phase 2 | US-AU-004, US-AU-005 | Partial | pending |
| [TT-3213-06](TT-3213-06-state-sync-authorization-and-audit.md) | #3213 §4.6 State sync, authorization and audit | 10 (3/7/0) | iOS app, API | Phase 2 | US-AU-006, US-AU-008 | Direct | pending |
| [TT-3213-07](TT-3213-07-loading-empty-state-retry-and-error.md) | #3213 §4.7 Loading, empty state, retry and error handling | 9 (1/4/4) | iOS app | Phase 2 | US-AU-004, US-NFR-006 | Partial | pending |
| [TT-3215-01](TT-3215-01-access-role-and-data-scope.md) | #3215 §4.1 Access, role and data scope | 10 (9/1/0) | iOS app, API | Phase 1 | US-AU-006, US-NFR-001 | Direct | pending |
| [TT-3215-02](TT-3215-02-home-screen.md) | #3215 §4.2 Home screen | 15 (6/4/5) | iOS app, API | Phase 2 | US-WM-001 | Direct | pending |
| [TT-3215-03](TT-3215-03-farm-list-screen.md) | #3215 §4.3 Farm list screen | 15 (4/7/4) | iOS app | Phase 2 | US-FP-007 | Direct | pending |
| [TT-3215-04](TT-3215-04-farm-detail-screen.md) | #3215 §4.4 Farm detail screen | 19 (9/7/3) | iOS app, API | Phase 2 | US-FP-001, US-FP-007 | Direct | pending |
| [TT-3215-05](TT-3215-05-navigation-refresh-and-session.md) | #3215 §4.5 Navigation, refresh and session | 10 (5/2/3) | iOS app | Phase 2 | US-AU-001, US-AU-002 | Direct | pending |
| [TT-3215-06](TT-3215-06-loading-empty-state-error-and-data.md) | #3215 §4.6 Loading, empty state, error and data freshness | 9 (3/3/3) | iOS app | Phase 2 | US-NFR-006, US-WM-001 | Partial | pending |
| [TT-3188-01](TT-3188-01-login-role-and-data-scope.md) | #3188 §4.1 Login, role and data scope | 8 (7/0/1) | Web | Phase 1 | US-AU-001, US-AU-006, US-NFR-001 | Direct | pending |
| [TT-3188-02](TT-3188-02-layout-header-and-sections.md) | #3188 §4.2 Layout, header and sections | 8 (0/6/2) | Web | Phase 2 | US-WM-001 | Direct | pending |
| [TT-3188-03](TT-3188-03-overview-metrics.md) | #3188 §4.3 Overview metrics | 10 (1/9/0) | Web | Phase 2 | US-WM-001 | Direct | pending |
| [TT-3188-04](TT-3188-04-filter-by-farm.md) | #3188 §4.4 Filter by farm | 8 (2/5/1) | Web | Phase 2 | US-WM-001 | Direct | pending |
| [TT-3188-05](TT-3188-05-filter-by-time.md) | #3188 §4.5 Filter by time | 10 (0/10/0) | Web | Phase 2 | US-WM-003 | Direct | pending |
| [TT-3188-06](TT-3188-06-filter-by-status-and-combined-filters.md) | #3188 §4.6 Filter by status and combined filters | 6 (0/5/1) | Web | Phase 2 | US-AL-003, US-WM-001 | Direct | pending |
| [TT-3188-07](TT-3188-07-farm-health.md) | #3188 §4.7 Farm health | 8 (1/5/2) | Web | Phase 2 | US-WM-001 | Direct | pending |
| [TT-3188-08](TT-3188-08-ponds-needing-action.md) | #3188 §4.8 Ponds needing action | 8 (1/4/3) | Web | Phase 2 | US-FP-007, US-WM-001 | Direct | pending |
| [TT-3188-09](TT-3188-09-alerts.md) | #3188 §4.9 Alerts | 8 (1/6/1) | Web | Phase 2 | US-AL-003 | Direct | pending |
| [TT-3188-10](TT-3188-10-device-status.md) | #3188 §4.10 Device status | 8 (1/6/1) | Web | Phase 2 | US-IOT-001, US-WM-005 | Direct | pending |
| [TT-3188-11](TT-3188-11-recent-activity.md) | #3188 §4.11 Recent activity | 8 (1/6/1) | Web | Phase 2 | US-WM-001 | Partial | pending |
| [TT-3188-12](TT-3188-12-detail-drawers.md) | #3188 §4.12 Detail drawers | 10 (2/7/1) | Web | Phase 2 | US-WM-001 | Direct | pending |
| [TT-3188-13](TT-3188-13-loading-empty-state-error-and-refresh.md) | #3188 §4.13 Loading, empty state, error and refresh | 8 (2/4/2) | Web | Phase 2 | US-NFR-003, US-WM-001 | Direct | pending |
| [TT-3195-01](TT-3195-01-permission-scope-and-navigation.md) | #3195 §4.1 Permission, scope and navigation | 8 (8/0/0) | iOS app, API | Phase 1 | US-AU-006, US-NFR-001 | Direct | pending |
| [TT-3195-02](TT-3195-02-navigation-and-pond-identification.md) | #3195 §4.2 Navigation and pond identification | 8 (2/4/2) | iOS app | Phase 2 | US-FP-007 | Direct | pending |
| [TT-3195-03](TT-3195-03-header-crop-and-overview.md) | #3195 §4.3 Header, crop and overview | 8 (1/5/2) | iOS app | Phase 2 | US-FP-003 | Direct | pending |
| [TT-3195-04](TT-3195-04-current-farming-cycle.md) | #3195 §4.4 Current farming cycle | 10 (2/6/2) | iOS app | Phase 2 | US-FP-003, US-FP-004 | Direct | pending |
| [TT-3195-05](TT-3195-05-water-quality-indicators.md) | #3195 §4.5 Water quality indicators | 16 (1/12/3) | iOS app | Phase 2 | US-WM-002, US-WM-004 | Direct | pending |
| [TT-3195-06](TT-3195-06-devices-and-displayed-status.md) | #3195 §4.6 Devices and displayed status | 8 (1/6/1) | iOS app | Phase 2 | US-IOT-001, US-WM-005 | Direct | pending |
| [TT-3195-07](TT-3195-07-renaming-a-device.md) | #3195 §4.7 Renaming a device | 10 (3/7/0) | iOS app | Phase 2 | US-FP-006 | Partial | pending |
| [TT-3195-08](TT-3195-08-adding-a-device.md) | #3195 §4.8 Adding a device | 12 (5/7/0) | iOS app | Phase 2 | US-FP-006 | Direct | pending |
| [TT-3195-09](TT-3195-09-deleting-a-device-by-swiping-left.md) | #3195 §4.9 Deleting a device by swiping left | 12 (4/8/0) | iOS app | Phase 2 | US-FP-006 | Direct | pending |
| [TT-3195-10](TT-3195-10-sensor-calibration-and-related-section.md) | #3195 §4.10 Sensor calibration and related section | 5 (1/4/0) | iOS app | Phase 2 | US-IOT-001 | Partial | pending |
| [TT-3195-11](TT-3195-11-alerts-and-incidents.md) | #3195 §4.11 Alerts and incidents | 8 (1/6/1) | iOS app | Phase 2 | US-AL-003, US-AL-004 | Direct | pending |
| [TT-3195-12](TT-3195-12-incident-ticket.md) | #3195 §4.12 Incident / ticket | 7 (1/5/1) | iOS app | Phase 2 | US-TK-003 | Direct | pending |
| [TT-3195-13](TT-3195-13-loading-refresh-error-and-sync.md) | #3195 §4.13 Loading, refresh, error and sync | 8 (2/3/3) | iOS app | Phase 2 | US-FP-007, US-NFR-006 | Partial | pending |
| [TT-3196-01](TT-3196-01-permission-and-data-scope.md) | #3196 §4.1 Permission and data scope | 8 (8/0/0) | iOS app | Phase 1 | US-AU-006, US-AU-007, US-NFR-001 | Direct | pending |
| [TT-3196-02](TT-3196-02-navigation-and-header.md) | #3196 §4.2 Navigation and header | 8 (3/3/2) | iOS app | Phase 2 | US-FP-007 | Direct | pending |
| [TT-3196-03](TT-3196-03-pond-identification-and-overall-status.md) | #3196 §4.3 Pond identification and overall status | 8 (0/6/2) | iOS app | Phase 2 | US-FP-003, US-FP-007 | Direct | pending |
| [TT-3196-04](TT-3196-04-current-farming-cycle.md) | #3196 §4.4 Current farming cycle | 10 (1/7/2) | iOS app | Phase 2 | US-FP-003 | Direct | pending |
| [TT-3196-05](TT-3196-05-water-quality-indicators.md) | #3196 §4.5 Water quality indicators | 16 (1/12/3) | iOS app | Phase 2 | US-WM-002, US-WM-004 | Direct | pending |
| [TT-3196-06](TT-3196-06-devices.md) | #3196 §4.6 Devices | 10 (1/6/3) | iOS app | Phase 2 | US-IOT-001, US-WM-005 | Direct | pending |
| [TT-3196-07](TT-3196-07-active-alerts.md) | #3196 §4.7 Active alerts | 10 (1/7/2) | iOS app | Phase 2 | US-AL-003, US-AL-004 | Direct | pending |
| [TT-3196-08](TT-3196-08-related-incidents-tickets.md) | #3196 §4.8 Related incidents / tickets | 9 (1/7/1) | iOS app | Phase 2 | US-TK-003, US-TK-006 | Direct | pending |
| [TT-3196-09](TT-3196-09-loading-refresh-and-faulty-data.md) | #3196 §4.9 Loading, refresh and faulty data | 10 (2/5/3) | iOS app | Phase 2 | US-NFR-006, US-WM-005 | Partial | pending |
| [TT-3216-01](TT-3216-01-access-authorization-and-data-scope.md) | #3216 §4.1 Access, authorization and data scope | 10 (10/0/0) | iOS app, API | Phase 1 | US-AU-006, US-NFR-001 | Direct | pending |
| [TT-3216-02](TT-3216-02-pond-detail-alerts-tab.md) | #3216 §4.2 Pond detail – Alerts tab | 17 (6/7/4) | iOS app, API | Phase 2 | US-AL-003, US-AL-004, US-AL-005 | Direct | pending |
| [TT-3216-03](TT-3216-03-pond-detail-feeding-tab.md) | #3216 §4.3 Pond detail – Feeding tab | 16 (4/10/2) | iOS app, API | Phase 2 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | Direct | pending |
| [TT-3216-04](TT-3216-04-incident-list-and-lifecycle.md) | #3216 §4.4 Incident list and lifecycle | 18 (6/11/1) | iOS app, API | Phase 2 | US-TK-003, US-TK-005 | Direct | pending |
| [TT-3216-05](TT-3216-05-profile-screen.md) | #3216 §4.5 Profile screen | 6 (0/4/2) | iOS app | Phase 2 | US-AU-002 | Partial | pending |
| [TT-3216-06](TT-3216-06-loading-empty-error-freshness-and-recovery.md) | #3216 §4.6 Loading, empty, error, freshness and recovery | 9 (2/4/3) | iOS app | Phase 2 | US-NFR-006 | Partial | pending |
| [TT-3197-01](TT-3197-01-permission-and-scope-of-actions.md) | #3197 §4.1 Permission and scope of actions | 8 (7/1/0) | iOS app, API | Phase 1 | US-IOT-002, US-NFR-001 | Direct | pending |
| [TT-3197-02](TT-3197-02-device-display-and-control-status.md) | #3197 §4.2 Device display and control status | 16 (4/8/4) | iOS app | Phase 2 | US-IOT-001 | Direct | pending |
| [TT-3197-03](TT-3197-03-confirmation-modal-and-manual-command.md) | #3197 §4.3 Confirmation modal and manual command | 10 (4/6/0) | iOS app | Phase 2 | US-IOT-002, US-IOT-003 | Direct | pending |
| [TT-3197-04](TT-3197-04-auto-mode-and-manual-override.md) | #3197 §4.4 Auto mode and manual override | 6 (2/4/0) | iOS app | Phase 2 | US-IOT-004, US-IOT-007 | Direct | pending |
| [TT-3197-05](TT-3197-05-sensor-calibration-modal.md) | #3197 §4.5 Sensor calibration modal | 8 (1/6/1) | iOS app | Phase 2 | US-IOT-001 | Partial | pending |
| [TT-3197-06](TT-3197-06-calibration-value-validation.md) | #3197 §4.6 Calibration value validation | 15 (2/13/0) | iOS app | Phase 2 | US-IOT-001 | Partial | pending |
| [TT-3197-07](TT-3197-07-running-calibration-and-refreshing-data.md) | #3197 §4.7 Running calibration and refreshing data | 12 (4/7/1) | iOS app | Phase 2 | US-IOT-001, US-IOT-003 | Partial | pending |
| [TT-3197-08](TT-3197-08-loading-error-session-and-recovery.md) | #3197 §4.8 Loading, error, session and recovery | 8 (3/2/3) | iOS app | Phase 2 | US-IOT-006, US-NFR-006 | Direct | pending |
| [TT-3198-01](TT-3198-01-scope-data-loading-and-screen-preserved.md) | #3198 §4.1 Scope, data loading and screen preserved | 8 (6/2/0) | iOS app | Phase 1 | US-AU-006, US-NFR-001 | Direct | pending |
| [TT-3198-02](TT-3198-02-devices-and-sensors-section-and-online.md) | #3198 §4.2 Devices & Sensors section and online overview | 14 (3/9/2) | iOS app | Phase 2 | US-IOT-001, US-WM-005 | Direct | pending |
| [TT-3198-03](TT-3198-03-opening-the-modal-and-device-context.md) | #3198 §4.3 Opening the modal and device context | 12 (3/7/2) | iOS app | Phase 2 | US-TK-001 | Direct | pending |
| [TT-3198-04](TT-3198-04-validation-of-incident-type-title-severity.md) | #3198 §4.4 Validation of incident type, title, severity and description | 14 (1/13/0) | iOS app | Phase 2 | US-TK-001 | Direct | pending |
| [TT-3198-05](TT-3198-05-attached-photos.md) | #3198 §4.5 Attached photos | 12 (1/8/3) | iOS app | Phase 2 | US-TK-002 | Direct | pending |
| [TT-3198-06](TT-3198-06-submitting-the-report-and-linking-the.md) | #3198 §4.6 Submitting the report and linking the ticket | 14 (8/6/0) | iOS app, API | Phase 2 | US-TK-001, US-TK-007 | Direct | pending |
| [TT-3198-07](TT-3198-07-cancel-close-modal-and-refresh-error.md) | #3198 §4.7 Cancel, close modal and refresh / error | 8 (1/6/1) | iOS app | Phase 2 | US-TK-001 | Direct | pending |
| [TT-3187-01](TT-3187-01-access-to-notification-list-and-settings.md) | #3187 §4.1 Access to Notification List and Settings | 10 (3/5/2) | iOS app | Phase 2 | US-NO-003 | Direct | pending |
| [TT-3187-02](TT-3187-02-global-notifications-switch.md) | #3187 §4.2 Global notifications switch | 8 (3/5/0) | iOS app | Phase 2 | US-NO-002 | Partial | pending |
| [TT-3187-03](TT-3187-03-settings-per-notification-category.md) | #3187 §4.3 Settings per notification category | 12 (3/8/1) | iOS app | Phase 2 | US-NO-002 | Partial | pending |
| [TT-3187-04](TT-3187-04-do-not-disturb-time-window.md) | #3187 §4.4 Do-not-disturb time window | 16 (4/12/0) | iOS app | Phase 2 | US-NO-002 | Partial | pending |
| [TT-3187-05](TT-3187-05-saving-sync-and-when-settings-take.md) | #3187 §4.5 Saving, sync and when settings take effect | 10 (2/7/1) | iOS app | Phase 2 | US-NO-002, US-NO-003 | Partial | pending |
| [TT-3187-06](TT-3187-06-push-delivery-and-recipient-evaluation.md) | #3187 §4.6 Push delivery and recipient evaluation | 16 (6/9/1) | iOS app | Phase 2 | US-NO-001, US-NO-002, US-NO-005 | Direct | pending |
| [TT-3187-07](TT-3187-07-notification-list-and-existing-actions-preserved.md) | #3187 §4.7 Notification List and existing actions preserved | 11 (4/6/1) | iOS app, API | Phase 2 | US-NFR-001, US-NO-001, US-NO-003 | Direct | pending |
| [TT-3187-08](TT-3187-08-loading-errors-and-sync.md) | #3187 §4.8 Loading, errors and sync | 8 (1/4/3) | iOS app | Phase 2 | US-NFR-006, US-NO-003 | Partial | pending |
| [TT-SMOKE](TT-SMOKE-smoke-app-review-flows-every-build.md) | Smoke – App Review flows (every build) | 8 (8/0/0) | iOS app | Phase 0 | US-AL-003, US-AU-001, US-FD-001, US-FP-003, US-FP-004, US-FP-007, US-IOT-001, US-LOG-001, US-TK-001, US-TK-005, US-WM-002 | Direct | pending |
| [TT-NFR-PERF](TT-NFR-PERF-nfr-performance-and-delivery-time.md) | NFR – performance and delivery time | 4 (0/4/0) | Web, iOS app, API | Phase 5 | US-NFR-003, US-NFR-004, US-NFR-005, US-NO-001, US-NO-002, US-RP-006, US-WM-001, US-WM-003 | Direct | pending |
| [TT-NFR-SEC](TT-NFR-SEC-nfr-security-and-data-isolation.md) | NFR – security and data isolation | 4 (4/0/0) | Web, API | Phase 5 | US-AU-004, US-AU-006, US-NFR-001, US-NFR-002, US-RP-006, US-TK-002 | Direct | pending |
| [TT-NFR-OPS](TT-NFR-OPS-nfr-offline-sync-and-audit-log.md) | NFR – offline sync and audit log | 2 (0/2/0) | Web, iOS app | Phase 5 | US-AU-008, US-FD-001, US-IOT-003, US-NFR-006 | Direct | pending |
| [TT-INT-01](TT-INT-01-metric-out-of-range-alert-notification.md) | Metric out of range → alert → notification to the right roles → escalation after T1 | 1 (1/0/0) | Web, iOS app, API | Phase 2 | US-AL-001, US-AL-006, US-NO-001 | Direct | pending |
| [TT-INT-02](TT-INT-02-device-offline-notification-escalation-after-t2.md) | Device offline → notification → escalation after T2 | 1 (1/0/0) | Web, iOS app, API | Phase 2 | US-AL-002, US-WM-005 | Direct | pending |
| [TT-INT-03](TT-INT-03-incident-report-assign-update-close-reporter.md) | Incident: report → assign → update → close → reporter notified | 1 (1/0/0) | Web, iOS app, API | Phase 2 | US-TK-001, US-TK-004, US-TK-005 | Direct | pending |
| [TT-INT-04](TT-INT-04-assign-a-pond-to-an-assistant.md) | Assign a pond to an assistant → they see only that pond | 1 (1/0/0) | Web, iOS app, API | Phase 2 | US-AU-006, US-AU-007 | Direct | pending |
| [TT-INT-05](TT-INT-05-record-on-the-app-visible-on.md) | Record on the app → visible on the web; read status in sync | 1 (1/0/0) | Web, iOS app, API | Phase 2 | US-LOG-001, US-NO-003 | Direct | pending |
| [TT-INT-06](TT-INT-06-tapping-a-push-after-losing-permission.md) | Tapping a push after losing permission does not open the detail | 1 (1/0/0) | Web, iOS app, API | Phase 2 | US-NO-002 | Direct | pending |
| [TT-THRESHOLD](TT-THRESHOLD-water-quality-alert-thresholds-boundary-values.md) | Water-quality alert thresholds (boundary values) | 7 (7/0/0) | Web, iOS app, API | Phase 1 | US-AL-001, US-SC-001, US-WM-002 | Direct | pending |
| [TT-SESSION](TT-SESSION-session-and-token-expiry.md) | Session and token expiry | 1 (1/0/0) | API | Phase 1 | US-AU-009, US-NFR-002 | Direct | pending |
| [TT-INT-07](TT-INT-07-device-offline-time-threshold-at-the.md) | Device offline-time threshold at the boundary | 1 (1/0/0) | Web, iOS app, API | Phase 2 | US-AL-002, US-WM-005 | Direct | pending |
| [TT-INT-08](TT-INT-08-an-out-of-scope-device-going.md) | An out-of-scope device going offline does not notify out-of-scope users | 1 (1/0/0) | iOS app, API | Phase 2 | US-AL-002, US-NFR-001 | Direct | pending |
| [TT-INT-09](TT-INT-09-assigning-an-incident-to-an-invalid.md) | Assigning an incident to an invalid person is rejected | 1 (1/0/0) | iOS app, API | Phase 2 | US-TK-004 | Direct | pending |
| [TT-FARMLOG](TT-FARMLOG-manual-farming-log-limits-and-closed.md) | Manual farming log: limits and closed-crop protection | 3 (3/0/0) | Web, iOS app, API | Phase 2 | US-FP-005, US-LOG-001, US-LOG-005 | Direct | pending |
| **Total** | **116 tasks** | **1109 (339/638/132)** | | | | | |

## Execution order

```text
Phase 0: TT-SMOKE (every build)
Phase 1: TT-*-01 permission/scope tasks, TT-SESSION, TT-THRESHOLD
Phase 2: ticket tasks in order #3214 → #3211, #3212, #3213 → #3215, #3188 → #3195, #3196, #3216 → #3197, #3198 → #3187; then TT-FARMLOG, TT-INT-01…09
Phase 3: P2 cases inside each task (exploratory sessions)
Phase 4: TT-SMOKE + selected P0 tasks before App Store submission
Phase 5: TT-NFR-PERF, TT-NFR-SEC, TT-NFR-OPS
```

## Scope not turned into task files

- Unit tests (Dev), load test / 99.5 % uptime (NFR-07, SKIP), AI features (MVP 3–4), real devices and sensors (Sprint 5) — see the test plan §5.
- 60 user stories the tickets do not change — listed with reasons in the test plan §17.2.
