# AquaX Master Test Plan

## Document control

| Attribute | Value |
|---|---|
| Document ID | AQX-TP-001 |
| Version | 2.1 (Draft – for review) |
| Status | Draft – for review |
| Issue date | 2026-12-01 (revised 2026-12-03, see *Version history*) |
| Classification | Internal |
| Prepared by (owner) | Tester. Name TBD (owner: PM, due: 2026-12-02) |
| Approvers | QA Lead, BA, PM. Names TBD (owner: PM, due: 2026-12-02) |
| Release under test | MVP 1–2 build with the Enhancement Feedback changes. Build number TBD (owner: Dev, due: 2026-12-02) |
| Tested build / environment | Recorded in every `test-reports/<Task-ID>/test-report.md` and in the Test Summary Report |
| Standard | IEEE 829-2008, tailored (§2.5); ISO/IEC/IEEE 29119-3 for test tasks and RTM |
| Templates used | SDLC-Prompt-Checklist `verification/TestPlan_IEEE 829-2008_prompt.md` v2.0, `verification/TestCase_RTM_IEEE_829_Prompt.md` v2.0, `verification/Test_Plan_IEEE_829_Checklist.xlsx` — adapted (§2.5) |
| Previous versions | See *Version history* below |
| Companion documents | [test-tasks/README.md](test-tasks/README.md) (116 test tasks); [test-reports/README.md](test-reports/README.md) (evidence standard); checklist review `AQX-TP-001_Checklist-Review_v2.1.xlsx` (the only Excel file) |

**What changed from v2.0**

1. All deliverables except the review checklist are **Markdown**, so an agent can execute them: this plan, `test-tasks/*.md`, `test-reports/README.md`. The v2.0 Excel workbooks (test cases, RTM, task breakdown) are superseded.
2. The **RTM is part of this plan** (§17): requirement → user story / AC → test tasks, the backward check by user story and AC, and the per-task result table filled during execution.
3. The 1,109 cases are grouped into **116 test tasks** (one per ticket section plus 16 cross-ticket tasks). Each task file holds its cases, steps, expected results, traceability and evidence names (§6.8).
4. The execution pipeline is defined (§6.3): the AI agent runs every case by hand, step by step, in a browser (web), the iOS Simulator or Android emulator (app) and with curl (API), and writes `test-report.md`, screenshots and a video per task. Helper scripts cover only the steps that repeat (revision 2026-12-03).

### Version history

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 2026-11-30 | Tester | First plan (Markdown) |
| 1.1–1.5 | 2026-11-30 – 12-01 | Tester | Review fixes; Excel deliverables |
| 2.0 | 2026-12-01 | Tester | 43 cases added; Excel test cases, RTM and task breakdown |
| 2.1 | 2026-12-01 | Tester | Markdown deliverables, RTM in the plan (§17), 116 test tasks |
| 2.1 rev. 2026-12-03 | 2026-12-03 | Tester | No script per case: the agent runs every case, helpers only for repeated steps (§6.3); task files in the 1–9 layout with steps per case and V-code evidence (§6.8); input document analysis (§2.6); test artifacts (§3.3); feature × test type matrix and feature descriptions (§4.4, §4.5); test data and defect management (§6.9, §6.10); Appendices D and E |

### Executive summary

- **What is tested:** the 12 Enhancement Feedback tickets #3187–#3216 on the Admin web, the iOS app and the back-end API, plus 16 cross-ticket tasks (smoke, NFR, integration, thresholds, session, farming log).
- **How much:** 116 test tasks, 1,109 cases (339 P0 / 638 P1 / 132 P2), split into numbered steps with about 2,376 evidence files and 106 videos.
- **How:** an AI agent runs every case by hand from the task files (`test-tasks/TT-*.md`) on Dev / UAT; a tester supervises, runs real-iPhone cases and reviews every P0 report.
- **Traceability:** every case traces to a user story, an acceptance criterion and a requirement; 57 of 116 user stories, 10 of 12 AC and 64 requirements are covered (§17).
- **Exit:** P0 100 % PASS, P1 ≥ 95 %, no open Critical / High bug (§7). Test window 2026-12-01 to 2027-01-22 (§14).
- **Main risks:** accounts and data codes not yet defined (Q-19), no permission or channel for API and sensor data (Q-18), open High bugs, push limited on the simulator (§15).

### IEEE 829-2008 structure map

| Section | IEEE 829 clause | Where in this plan |
|---|---|---|
| Test plan identifier | 5.1 | §1, Document control |
| Introduction | 5.2 | §2 (purpose, scope, objectives, references, tailoring, input document analysis) |
| Test items | 5.3 | §3 |
| Features to be tested | 5.4 | §4 |
| Features not to be tested | 5.5 | §5 |
| Approach | 5.6 | §6 |
| Item pass / fail criteria | 5.7 | §7, Appendix E |
| Suspension and resumption criteria | 5.8 | §8 |
| Test deliverables | 5.9 | §9 |
| Testing tasks | 5.10 | §10 |
| Environmental needs | 5.11 | §11 |
| Responsibilities | 5.12 | §12 |
| Staffing and training needs | 5.13 | §13 |
| Schedule | 5.14 | §14 |
| Risks and contingencies | 5.15 | §15 |
| Approvals | 5.16 | §16 |
| Traceability (ISO/IEC/IEEE 29119-3) | — | §17 RTM, Appendix A |

---

## 1. Test plan identifier (IEEE 829-2008 §5.1)

AQX-TP-001 v2.1 — Master Test Plan for the AquaX Admin Portal, the AquaX mobile app and the back-end REST API, Enhancement Feedback round (tickets #3187–#3216).

## 2. Introduction (§5.2)

### 2.1 Purpose

This plan sets out what will be tested in AquaX this round, which requirements and user stories each test covers, the approach, data and environment, and the entry, exit, suspension and resumption criteria. It also defines how an agent executes each test task and what evidence it must produce. The plan is based on the requirements, the user stories and the team's test cases, not on the current implementation.

### 2.2 Scope

In scope:

- Functional testing of the 12 Enhancement Feedback tickets #3187–#3216: 1,066 cases from the team case file plus 5 cases added inside ticket sections, grouped into 100 ticket-section test tasks [Source: Testcase - Feedback.xlsx, tabs 3187–3216].
- 38 cross-ticket cases in 16 test tasks: smoke (1 task, 8 cases), NFR (3 tasks, 10 cases), integration (9 tasks), water thresholds (1 task, 7 cases), session/token (1 task), farming log (1 task, 3 cases).
- Retest of open bugs: the 11 bugs with status New, plus any of the 17 unclassified rows the BA confirms as bugs.
- Regression: `TT-SMOKE` on every build; web regression by module (§4.3).
- Preparation for Sprint 5: test task design for #3030–#3035.

Out of scope: §5.

### 2.3 Objectives

| Objective ID | Objective | Success criteria | Trace to |
|---|---|---|---|
| OBJ-001 | Verify the 12 Enhancement Feedback tickets | Every ticket section has a test task; P0 pass rate 100 %, P1 ≥ 95 % | #3187–#3216; 57 user stories |
| OBJ-002 | Verify permissions and data scope for every role | No case where a user sees, changes or exports data outside their scope | US-AU-006, US-AU-009, US-NFR-001; AC-01; NFR-05 |
| OBJ-003 | Verify alert thresholds and notification delivery | Alerts raised correctly at threshold boundaries; recipients match the notification table | US-AL-001, US-AL-002, US-NO-001, US-NO-002; AC-04, AC-11 |
| OBJ-004 | Verify the 8 App Review flows on every build | `TT-SMOKE` 8 of 8 PASS before App Store submission | TC-SM-01…08 |
| OBJ-005 | Verify the measurable NFRs | Thresholds in §6.6 met | US-NFR-001…006; NFR-01…06, 09, 10, 11, 13 |
| OBJ-006 | Confirm fixed bugs | All High bugs closed or accepted by the PM | Bugs List |
| OBJ-007 | Keep traceability complete both ways | 0 orphan cases; every in-scope story and AC has ≥ 1 test task; every out-of-scope story has a reason (§17) | §17 RTM |

### 2.4 References

| Document | Version | Use |
|---|---|---|
| 06_User Stories — Product Backlog.md | current in `docs/` | US-xx-nnn IDs, story acceptance, FR / AC references |
| 06-testing/test-cases.md | 0.1 | AC-01…AC-12 text |
| 01_PRD, 02_BRD, 03_SRS ([AquaX] SRS v1.0 VN/EN) | 1.0 / current | FR and NFR IDs, default water-quality thresholds (SRS §6.2), business rules |
| 05_Permission Matrix.md | current | Role and scope rules |
| [AquaX] User Flow; Screen List; Danh sách màn hình theo role | — | Flows per role, notification recipient table (§7), screens |
| [AquaX] Testcase - Feedback.xlsx | — | 1,066 source cases (Vietnamese); data-set conventions ("Quy ước"); translated into the task files |
| [AquaX] Bugs List (Enhancement Feedback) | — | Open bugs to retest; where new bugs are logged |
| [AquaX] Deliverables | — | App Review flows, iOS build information |
| DOCUMENTATION-GAPS.md | 0.1 | Known gaps that limit testing |
| IEEE 829-2008; ISO/IEC/IEEE 29119-3 | — | Documentation standards |

### 2.5 Tailoring of the standard and the templates

| # | Decision | Why |
|---|---|---|
| TL-1 | The template's "project parameters" form and generic API/E2E example tables are not copied; their content is in §2.6, §3, §4, §6 and the task files. The feature × test type grid is kept short (§4.4) | Repeating them adds length, not information |
| TL-2 | Deliverables are Markdown for agent execution; only the review checklist is Excel, for human reading. The team case file stays unchanged; its cases are translated into the task files | Agents read Markdown instructions; the team keeps its own file |
| TL-3 | Every case traces case → user story → AC → FR / NFR → ticket section. 74 of 100 sections match the story text directly ("Direct"); 26 use the closest story ("Partial") and need BA confirmation (Q-19) | The plan requires every case to trace to a requirement or user story |
| TL-4 | Cases are grouped into test tasks of one ticket section each (≈10 cases), plus cross-ticket tasks. Inside a task each case has its own numbered steps (*Steps per case*), as in the example card ST-01 | One agent run, one video and one report per task is reviewable; 1,109 single-case files are not |
| TL-5 | The review checklist (Appendix B) has three parts: the team's 18 IEEE 829 items, 6 items from the test-case/RTM template, 10 AquaX-specific checks | The team checklist covers the plan only |
| TL-6 | Source case text is translated, not rewritten. Compound cases are flagged for splitting at first run, not split here | Never weaken or renumber existing cases |
| TL-7 | Video per task, mandatory for tasks containing P0, smoke or integration cases (106 of 116 tasks); one file per step with a V-code (V01, V02 …) for all tasks | Same evidence pattern as the team example ST-01, at task level |
| TL-8 | Results already recorded for #3187 (9 PASS, 1 FAIL) are kept as "copied from team file, no evidence" until re-run | Real results are not dropped, but they are not counted as evidenced |

### 2.6 Input document analysis

#### 2.6.1 Input document inventory

| Document type | Document | Version | Source | Key information used |
|---|---|---|---|---|
| PRD / BRD | 01_PRD, 02_BRD, [AquaX] BRD v1.0 | 1.0 / current | Product / BA | Goals, MVP phases, roles, business value |
| SRS | 03_SRS, [AquaX] SRS v1.0 VN / EN | 1.0 | BA | 97 FR in 13 modules (MOD-01…13), 14 NFR, 17 business rules, 12 AC, default thresholds (§6.2) |
| Architecture (SAD) | 04-architecture: system-architecture, security-architecture, integrations, IoT calibration contract | 0.1 | Architecture / Dev | Components, interfaces, device command and calibration flow |
| API design | 08_API Specification (current-code baseline) | current | Dev | Routes under `/api`, auth (bearer, refresh), guards, known authorization gaps |
| UI / UX | 03-design: screen-list, user-flow, UX-requirements; 07_Design System; [AquaX] User Flow | 0.1 | Design | 13 screen groups, flows per role, notification recipients |
| Permission matrix | 05_Permission Matrix, role-permission-checklist-full | current | BA | Role and data-scope rules |
| User stories | 06_User Stories — Product Backlog | current | Product | 116 stories (US-xx-nnn) with FR / AC references |
| Test cases | [AquaX] Testcase - Feedback.xlsx (one sheet per ticket, "Quy ước") | — | QA team | 1,066 source cases, data codes |
| Bugs | [AquaX] Bugs List | — | QA team | Open bugs to retest |
| Gaps | DOCUMENTATION-GAPS.md | 0.1 | Product / QA | Known gaps that limit testing |
| Development plan | 02-project: milestones, roadmap; tickets #3187–#3216, Sprint 5 #3030–#3035 | current | PM | Scope of this round, App Store date |

#### 2.6.2 Requirements extracted from the SRS

| Module | Requirements (FR) | Covered this round | Test tasks (main) |
|---|---|---|---|
| MOD-01 Authentication and user management | 8 | 8 | TT-3188-01, TT-3211-*, TT-3212-*, TT-3213-*, TT-3214-*, TT-SESSION |
| MOD-02 Farm / pond / crop | 7 | 6 | TT-3215-*, TT-3195-*, TT-FARMLOG |
| MOD-03 Water monitoring dashboard | 7 | 6 | TT-3188-*, TT-3195-05, TT-3196-05 |
| MOD-04 Alert management | 7 | 6 | TT-3216-02, TT-THRESHOLD, TT-INT-01 |
| MOD-05 IoT device control | 7 | 6 | TT-3197-*, TT-INT-02, TT-INT-07, TT-INT-08 |
| MOD-06 Feeding and AI suggestion | 8 | 4 | TT-3216-03 (AI parts: NT-001) |
| MOD-07 Productivity and farming logs | 7 | 2 | TT-FARMLOG |
| MOD-08 Reports and Excel export | 9 | 1 | TT-NFR-PERF (export) |
| MOD-09 Incident / ticket management | 7 | 7 | TT-3198-*, TT-3216-04, TT-INT-03, TT-INT-09 |
| MOD-10 Farming handbook | 7 | 0 | Not in scope (NT-006) |
| MOD-11 AI chatbot | 10 | 0 | Not in scope (NT-001) |
| MOD-12 Notification system | 6 | 6 | TT-3187-* |
| MOD-13 System configuration | 7 | 1 | TT-THRESHOLD |
| **Total** | **97** | **53** | Full list in §17.1 |

Non-functional requirements: 14 (NFR-01…14); 11 covered, NFR-07 skipped (NT-003), NFR-08 and NFR-14 undecided (NT-007) — §6.6.

Business rules used by the cases:

| Rule | Text (SRS §7, short) | Test tasks |
|---|---|---|
| BR-02, BR-03 | Every query and action is filtered by role and scope; no view / export / notification of unauthorized data | TT-*-01, TT-NFR-SEC, TT-3214-04 |
| BR-04 | Disabled accounts cannot log in; history remains | TT-3213-03, TT-3213-04 |
| BR-05, BR-06, BR-07, BR-08 | Device commands are logged; time-outs raise alerts; auto mode does not override a manual command for Y minutes; control follows role and scope | TT-3197-* |
| BR-09, BR-10, BR-11 | Ticket states New → Accepted → In Progress → Closed; creation notifies technical recipients; SLA escalation | TT-3198-*, TT-3216-04, TT-INT-03 |
| BR-12 | Alerts past T1 / T2 escalate per configuration | TT-INT-01, TT-INT-02 |
| BR-13…BR-17 | AI rules | Not in scope (NT-001) |

#### 2.6.3 Design elements (architecture)

| Component (SRS §2.2) | Status in the source | Interfaces tested | Test focus | Test tasks |
|---|---|---|---|---|
| Web frontend (Admin portal) | Confirmed / partial | Browser → `/api` | Dashboard, role names, permissions | TT-3188-*, TT-3214-* |
| Mobile app (Expo, `vn.aquax.app`) | Confirmed / partial | App → `/api`; push | Ticket screens, scope, offline | TT-3187-* … TT-3216-* |
| Back-end API | Confirmed / partial | REST `/api/...`, JWT bearer, refresh token | 401 / 403 / 404, scope filters, no sensitive fields | API cases in TT-*-01, TT-SESSION, TT-NFR-SEC |
| Database (PostgreSQL / TimescaleDB) | Confirmed | through the API only | Data shown matches stored data; no direct DB access | all |
| IoT ingestion, device control | Partial | `/api/iot/v1/telemetry`, command ACK | Thresholds, device status, command history | TT-THRESHOLD, TT-3197-*, TT-INT-02 |
| Notification service | Partial | In-app, push, email | Recipients, do-not-disturb, timing | TT-3187-*, TT-NFR-PERF |
| Object storage | Partial | Ticket photo upload / download | Authorization on file URLs | TT-3198-05, TT-NFR-SEC |
| AI service, reporting (scheduled) | Planned | — | Not in scope | NT-001, NT-006 |

State machines checked: ticket (New → Accepted → In Progress → Closed), alert (new → acknowledged → processing → closed / reopened), support member (active ↔ inactive → deleted), device command (sent → ACK / time-out).

#### 2.6.4 UI / UX elements

| Screen group (screen list) | Platform | States checked | Test tasks |
|---|---|---|---|
| Authentication, profile, sessions | Web + app | login error, expired session, logout | TT-3188-01, TT-3216-05, TT-SESSION |
| Dashboard (farm owner) | Web | loading, empty, filters, data scope | TT-3188-* |
| Home, farm list, farm and pond detail | App | loading, empty, error, refresh, scope | TT-3215-*, TT-3195-*, TT-3196-* |
| Support team (pond assistants) | App | search, empty, conflict (409), disabled actions | TT-3211-*, TT-3212-*, TT-3213-* |
| Alerts, devices, calibration | App | online / offline, command result, validation | TT-3216-02, TT-3197-* |
| Tickets (fault report) | App | form validation, photo limits, lifecycle | TT-3198-*, TT-3216-04 |
| Notification center and settings | App | toggles, do-not-disturb window, push | TT-3187-* |
| Every screen | Web + app | §4.2 checks: scope, loading / empty / error / denied, hidden buttons, Vietnamese text, audit log | all |

Accessibility (WCAG) is not a requirement in the SRS; only the one-hand use of NFR-12 is checked (TT-3214-06).

#### 2.6.5 API elements

| Area | Main endpoints (all under `/api`) | Auth | Test focus |
|---|---|---|---|
| Auth | `POST /auth/login`, `/auth/refresh`, `/auth/logout`, `GET /auth/profile`, `/auth/sessions` | Public / JWT | Expiry, reuse of refresh token, revoked session (TT-SESSION) |
| Support team | `GET/POST /users/owner/support-team`, `PUT …/:id`, `PUT …/:id/assignments`, `PATCH …/:id/status`, `DELETE …/:id`, `POST …/:id/resend-credentials` | Role OWNER | Scope, `409 Conflict` on stale `expectedUpdatedAt`, sessions invalidated (TT-3212-*, TT-3213-*) |
| Farms, ponds, crops | `/farms`, `/ponds`, `/crops` | JWT / partial | Cross-scope access (known `TEMPORARY BYPASS`, §15.1) |
| Alerts | `GET /alerts`, `/alerts/:id`, `POST …/acknowledge`, `/close`, `/reopen`, `/assign`, `PATCH …/mark-read` | JWT | Scope, lifecycle |
| Devices, IoT | `GET /devices`, `POST /devices/:id/commands`, auto-rules, `/iot/v1/telemetry` | JWT / IoT token | Permission, command log, thresholds |
| Tickets | `POST /tickets` (idempotency key), `GET /tickets`, `/tickets/:id`, `POST …/assign` | JWT | Duplicate submit, scope, attachments |
| Notifications | notification list, mark read, delete, settings | JWT | Own notifications only (TT-3187-07) |

Rules for direct API calls (Dev / UAT only, test accounts only, tokens masked): `playwright/API-TESTS.md`. Known code-review findings in the API specification §6.3 (`AdminGuard` always allows, missing `@Roles`, temporary bypasses) are covered by the P0 scope cases.

#### 2.6.6 User stories and acceptance criteria

| Epic (prefix) | Stories | In scope this round | AC |
|---|---|---|---|
| Authentication and users (US-AU) | 9 | yes | AC-01, AC-02, AC-12 |
| Farm / pond (US-FP), water monitoring (US-WM) | 7 + 7 | partly | AC-02, AC-03 |
| Alerts (US-AL), notifications (US-NO) | 7 + 5 | partly | AC-04, AC-11 |
| IoT (US-IOT), sensors and configuration (US-SC) | 8 + 7 | partly | AC-05 |
| Feeding (US-FD), farming logs (US-LOG) | 8 + 7 | partly | AC-06 |
| Reports (US-RP) | 8 | export only | AC-07 |
| Tickets (US-TK) | 7 | yes | AC-08 |
| Handbook (US-HB), AI (US-AI, US-AIP) | 7 + 20 | no | AC-09, AC-10 |
| NFR (US-NFR) | 9 | partly | — |
| **Total** | **116** | **57 covered, 59 not in scope with a reason (§17.2)** | **10 of 12 covered (§17.3)** |

#### 2.6.7 Risk assessment of the inputs

| Risk ID | Input risk | L | I | Score | Mitigation |
|---|---|---|---|---|---|
| IRK-01 | Most SRS modules and rules are PARTIAL / PLANNED; behaviour may differ from the text | 4 | 3 | 12 | Test against the ticket and the story; record differences against §15.2 and mark BLOCKED instead of guessing |
| IRK-02 | API specification is a current-code baseline with known authorization gaps | 4 | 4 | 16 | P0 scope cases on the API and the UI (OBJ-002) |
| IRK-03 | 26 ticket sections fit a story only partly | 3 | 3 | 9 | Report Direct and Partial coverage apart; BA confirms (Q-19) |
| IRK-04 | Data codes outside "Quy ước" are undefined; extra accounts do not exist yet | 3 | 3 | 9 | Glossary in `test-tasks/README.md`; cases that need them stay BLOCKED (Q-19) |
| IRK-05 | Screen list and design are draft (v0.1); exact button permissions unconfirmed | 3 | 2 | 6 | §4.2 checks on every screen; BA confirms |
| IRK-06 | NFR targets are "legacy" and not approved | 3 | 2 | 6 | Thresholds in §6.6 used as test targets until the PM approves others |

## 3. Test items (§5.3)

### 3.1 Software items

| Item ID | Item | Platform | Main users | Executed with |
|---|---|---|---|---|
| SI-001 | AquaX Admin Portal | Web: Chrome, Safari, Edge | Admin; farm owner (Dashboard #3188) | Agent in a browser (Playwright helpers for login and test data) |
| SI-002 | AquaX mobile app | iOS, bundle `vn.aquax.app`; Android TBD (Q-14) | Farm owner, pond assistant, on-site technician, central technical team | Agent on the iOS Simulator / Android emulator (Maestro helpers for start, login, open pond); real iPhone for push / offline / camera |
| SI-003 | Back-end REST API | Used by web and app | All roles | Agent with curl / Playwright `request` |

### 3.2 Roles

| Role (internal key) | Name in the system | Data scope |
|---|---|---|
| ADMIN | "Quản trị hệ thống" (system administrator) | Whole system |
| OWNER | "Chủ hộ tôm" (farm owner) | Own farms and ponds |
| MANAGER | "Hỗ trợ viên" (pond assistant; renamed in #3214, internal key unchanged) | Assigned ponds |
| TECHNICIAN | "Kỹ thuật tại hồ" (on-site technician) | Assigned ponds or tickets |
| — | "KTV đội quản trị" (central technical team) | Assigned tickets and alerts |

### 3.3 Test artifacts provided

| Artifact ID | Artifact | Format | Location | Owner |
|---|---|---|---|---|
| TA-001 | Test tasks with cases and steps per case (116) | Markdown | `test-tasks/TT-*.md`, index `test-tasks/README.md` | Tester |
| TA-002 | Evidence standard and report template | Markdown | `test-reports/README.md` | Tester |
| TA-003 | Test data: data-code glossary, synthetic records `QA-…` | Markdown, Admin web | `test-tasks/README.md` (Data codes), `playwright/tests/data-reset.spec.ts`, `manual/TEST-DATA-RESET.md` | Tester, BA (Q-19) |
| TA-004 | Helper scripts for repeated steps | Bash, YAML, TypeScript | `maestro/step.sh`, `maestro/subflows/`, `tools/agent-login.sh`, `playwright/support/`, `playwright/pages/` | Tester |
| TA-005 | Machine set-up and checks | Bash, PowerShell | `start.sh`, `start.cmd`, `tools/setup.sh`, `tools/preflight.sh`, `docs/setup/setup_prompt.md` | Tester |
| TA-006 | Report tools | Python | `tools/write-reports.py`, `tools/report-lint.py`, `tools/results-to-csv.py`, `tools/pack-evidence.sh` | Tester |
| TA-007 | Agent skills | Markdown | `.claude/skills/test-report-run`, `test-report-check`, `test-report-summary`, `test-round-run` | Tester |
| TA-008 | Environment template | env file | `.env.example` (no secrets); `aquax-accounts.local.env` is private | Tester, QA Lead |

## 4. Features to be tested (§5.4)

### 4.1 Test priority matrix

| Priority | Group | Feature | Platform | Test tasks | Cases (P0 / P1 / P2) | Main user stories |
|---|---|---|---|---|---|---|
| High | #3214 | Rename Manager → "Hỗ trợ viên", Technician → "Kỹ thuật tại hồ" | Web + App | TT-3214-01…07 | 92 (25 / 59 / 8) | US-AU-004, US-AU-006, US-AU-008 |
| High | #3211 | Pond assistant list | App | TT-3211-01…06 | 70 (15 / 45 / 10) | US-AU-004, US-AU-007 |
| High | #3212 | Add / edit pond assistant, send login details | App | TT-3212-01…10 | 101 (30 / 66 / 5) | US-AU-003, US-AU-004 |
| High | #3213 | Assign ponds, suspend, activate, delete assistant | App | TT-3213-01…07 | 81 (28 / 49 / 4) | US-AU-005, US-AU-006 |
| High | #3196 | Pond details for technicians | App | TT-3196-01…09 | 89 (18 / 53 / 18) | US-AU-007, US-WM-002, US-TK-003 |
| High | #3197 | Manual / automatic device control, calibration | App | TT-3197-01…08 | 83 (27 / 47 / 9) | US-IOT-001…004, 006, 007 |
| High | #3198 | Fault report from a device, photo attachment | App | TT-3198-01…07 | 82 (23 / 51 / 8) | US-TK-001, US-TK-002, US-TK-007 |
| High | #3216 | Alerts tab, feeding tab, fault lifecycle, profile | App | TT-3216-01…06 | 76 (28 / 36 / 12) | US-AL-003…005, US-FD-001, US-TK-005 |
| High | Cross-ticket | Water thresholds, session/token, integration flows | API + App + Web | TT-THRESHOLD, TT-SESSION, TT-INT-01…09 | 17 (17 / 0 / 0) | US-AL-001, US-AL-002, US-SC-001, US-AU-009, US-TK-004 |
| Medium | #3215 | Home, farm list, farm details | App | TT-3215-01…06 | 78 (36 / 24 / 18) | US-WM-001, US-FP-001, US-FP-007 |
| Medium | #3188 | Farm-owner Dashboard, metrics and filters | Web | TT-3188-01…13 | 108 (19 / 73 / 16) | US-WM-001, US-WM-003, US-AL-003 |
| Medium | #3195 | Pond details: info, crop, water, devices | App | TT-3195-01…13 | 120 (32 / 73 / 15) | US-FP-003, US-FP-006, US-WM-002 |
| Medium | Cross-ticket | Manual log limits, closed-crop protection | App + API | TT-FARMLOG | 3 (3 / 0 / 0) | US-LOG-001, US-FP-005 |
| Medium | #3187 | Notification settings, do-not-disturb, push | App | TT-3187-01…08 | 91 (26 / 56 / 9) | US-NO-001…003, US-NO-005 |
| Every build | Smoke | 8 App Review flows | App | TT-SMOKE | 8 (8 / 0 / 0) | US-AU-001, US-FP-004, US-TK-001, US-TK-005 … |
| End of round | NFR | Performance, security, offline, audit | Web + App + API | TT-NFR-PERF, -SEC, -OPS | 10 (4 / 6 / 0) | US-NFR-001…006, US-AU-008 |
| | **Total** | | | **116** | **1,109 (339 / 638 / 132)** | **57 user stories, 10 AC** |

### 4.2 Checks on every screen

- Data scope by role: on screen, through links or deep links, and through the API.
- Loading, empty, error and permission-denied states.
- Buttons hidden or disabled when the user lacks permission.
- Vietnamese text and the new role names.
- Audit log for granting permissions, device commands, closing a farming cycle, changing thresholds and closing a ticket (NFR-13, AC-12).

### 4.3 Regression and smoke scope

- **TT-SMOKE, every build:** farm owner logs in and reaches Home; views farms and ponds and opens pond details; creates a farming cycle; records daily activities; views water quality, device status and alerts; reports a fault and sees status New; on-site technician logs in; on-site technician accepts, updates and closes a fault report.
- **Web regression modules:** Authentication, User Management, Farm / Pond / Crop, Water Monitoring, Alerts, IoT Devices, Reports & Excel, Tickets, Handbook, System Configuration — module-level check only; stories the tickets do not change have no task this round (NT-006).

### 4.4 Feature × test type matrix

| Feature (ticket) | Functional | Permission / scope | API | Integration | Regression (smoke) | Performance | Security | Usability | Exploratory (P2) |
|---|---|---|---|---|---|---|---|---|---|
| Role names (#3214) | ✓ | ✓ | ✓ | - | - | - | - | ✓ | ✓ |
| Pond assistant list (#3211) | ✓ | ✓ | ✓ | - | - | - | - | ✓ | ✓ |
| Add / edit assistant (#3212) | ✓ | ✓ | ✓ | - | - | - | ✓ | - | ✓ |
| Assign, suspend, delete assistant (#3213) | ✓ | ✓ | ✓ | ✓ | - | - | ✓ | - | ✓ |
| Home, farm list, farm detail (#3215) | ✓ | ✓ | ✓ | - | ✓ | - | - | - | ✓ |
| Dashboard (#3188) | ✓ | ✓ | - | ✓ | - | ✓ | - | - | ✓ |
| Pond detail (#3195, #3196) | ✓ | ✓ | ✓ | - | ✓ | - | - | - | ✓ |
| Device control, calibration (#3197) | ✓ | ✓ | ✓ | ✓ | - | - | - | - | ✓ |
| Fault report (#3198) | ✓ | ✓ | ✓ | ✓ | ✓ | - | ✓ | - | ✓ |
| Alerts, feeding, faults, profile (#3216) | ✓ | ✓ | - | ✓ | ✓ | - | - | - | ✓ |
| Notifications (#3187) | ✓ | ✓ | ✓ | ✓ | - | ✓ | - | - | ✓ |
| Thresholds, session, farming log (cross-ticket) | ✓ | ✓ | ✓ | ✓ | - | - | ✓ | - | - |

Unit tests are Dev's (NT-005); acceptance testing is the client's (§6.1).

### 4.5 Detailed feature description

| Feature ID | Feature | Description | What is checked | Acceptance criteria |
|---|---|---|---|---|
| F-3214 | Role names | MANAGER shown as "Hỗ trợ viên", TECHNICIAN as "Kỹ thuật tại hồ" on web and app; internal keys unchanged | Labels, titles, tables, exports, fallbacks; permissions unchanged | AC-01, AC-02, AC-12 |
| F-3211 | Pond assistant list | Farm owner sees their support team with search, cards and status | Scope, search, card data, empty / error states | AC-02 |
| F-3212 | Add / edit pond assistant | Create or edit an assistant, assign ponds, send login details by phone / Zalo or email | Validation, channel, delivery, edit, password reset | AC-01, AC-02 |
| F-3213 | Assign, suspend, activate, delete | Change pond assignment and account status | Scope, `409` conflict, session invalidation, audit | AC-01, AC-12 |
| F-3215 | Home, farm list, farm detail | Owner and assistant overview screens | Data scope, metrics, refresh, session | AC-01, AC-03 |
| F-3188 | Farm-owner dashboard (web) | Metrics, filters, farm health, ponds needing action, alerts, devices | Filters, numbers against the API, scope | AC-03, AC-04 |
| F-3195 / F-3196 | Pond detail | Information, crop, water quality, devices, incidents, technician view | Values, thresholds, permissions per role | AC-03 |
| F-3197 | Device control and calibration | Manual / automatic control, calibration values and run | Permission, command result, validation, log | AC-05, AC-12 |
| F-3198 | Fault report | Report a fault from a device with photos | Form validation, photos, submit, link to device | AC-08 |
| F-3216 | Alerts tab, feeding tab, fault lifecycle, profile | Pond-detail tabs and ticket lifecycle | Lists, states, transitions | AC-04, AC-06, AC-08 |
| F-3187 | Notification settings | Global switch, categories, do-not-disturb, push | Delivery rules, time window, recipients | AC-11 |
| F-X | Cross-ticket | Smoke, thresholds, session, integration flows, farming log, NFR | §4.3, §6.4, §6.6 | AC-01, AC-04, AC-06, AC-12 |

## 5. Features not to be tested (§5.5)

| Feature ID | Feature | Reason | Risk | Future plan |
|---|---|---|---|---|
| NT-001 | AI features (MVP 3–4): feed advice, image analysis, growth estimate, energy saving, chatbot (US-AI-*, US-AIP-*, US-IOT-008, AC-10) | Not in this build | Low | Test in MVP 3–4 |
| NT-002 | SMS, Zalo, automatic calls, SSO | Later phase (SRS §11) | Low | Later phase |
| NT-003 | Load test and 99.5 % uptime (NFR-07) | Needs dedicated tools and environment | Medium | Separate performance plan; SKIP in §17 |
| NT-004 | Real devices and sensors | Sprint 5 not started | Medium | Sprint 5 (#3030–#3035); mock data this round |
| NT-005 | Code-level unit tests | Dev responsibility | Low | Dev reports results |
| NT-006 | User stories the tickets do not change (handbook, reports other than export, configuration other than thresholds, other feeding/log stories) — listed with reasons in §17.2 | Not changed in this release; module-level regression only | Medium | Design tasks when these modules change; QA Lead to confirm (due 2026-12-04) |
| NT-007 | Operational NFRs: NFR-08 alerting under load, NFR-14 data retention, monitoring/backup (US-NFR-008) | No approved policy or tooling | Medium | QA Lead decides scope (due 2026-12-04) |

## 6. Approach (§5.6)

### 6.1 Test levels

| Level | Responsible | Tools | Entry criteria | Exit criteria | Focus | Cases |
|---|---|---|---|---|---|---|
| Unit | Dev | Dev's framework | Code complete | Dev reports results | Threshold checks, form validation | — |
| Integration (API) | QA agent | curl / Playwright `request`, by hand | API docs and written permission (Q-18) | All P0 API cases pass | 401 / 403 / 404, scope filters, no sensitive fields | 39 |
| Integration (flows) | QA agent | 2 simulators, browser | Related tasks passed | All flows pass | TT-INT-01…09, stubs for parts not ready | 28 |
| System | QA agent | Simulator / emulator, browser, curl (helpers: `maestro/step.sh`, `tools/agent-login.sh`) | Entry criteria §7.3 | Exit criteria §7.4 | The 12 tickets, functional | 1,028 |
| System (non-functional) | QA agent + tester | DevTools, browser, real iPhone | Screens stable | Thresholds §6.6 | NFRs | 6 + 4 in other levels |
| Regression (smoke) | QA agent | iOS Simulator | New build | 8 of 8 pass | TT-SMOKE | 8 |
| Acceptance (UAT) | Client, QA support | Manual | System testing complete | Client sign-off | End-to-end business flows | — |

### 6.2 Test design techniques

| What is tested | Technique | How | Examples | Cases |
|---|---|---|---|---|
| Number ranges, lengths, times, counts | Boundary value analysis | Values outside the range are rejected with a clear message | pH 7.49 / 7.50 / 8.50 / 8.51; DO 3.99 / 4.00 / 4.01; DND 21:59 / 22:00 / 06:00 / 06:01; photos 0 / 1 / 4 / 5; token exp ± 5 s; incident count N−1 / N / N+1 | 242 |
| Users, data scope, input types | Equivalence partitioning (weak robust; strong robust for P0 permission cases) | Each valid class once, then one invalid class at a time | U1–U5, F1–F3, P1–P3, O1 / O2, T1 / T2 | 813 |
| Rules with several conditions | Decision table | Each remaining rule becomes one case | Device control: role × assigned × permission × auto mode; notifications: event × role × channel × escalation | within #3197, #3187 |
| Cross-module flows | Scenario testing | One step per row, expected result per step | TT-SMOKE, TT-INT-01…09 | 36 |
| Security, audit, offline | Negative security test; audit verification; state transition | Other users' tokens; audit-log lookup; network off/on | TT-NFR-SEC, TT-NFR-OPS | 14 |
| Minor and visual (P2) | Exploratory | 60–90 min per ticket | All tickets | 132 |

### 6.3 Execution pipeline and tools

```text
AquaX docs (PRD, SRS, user stories, tickets)
  → TestPlan_AquaX.md (this plan, RTM in §17)
  → test-tasks/TT-*.md (116 tasks: cases, steps, expected results, trace, evidence names)
  → the agent runs every case by hand, step by step (no script per case)
       web pages                → browser (login session saved by tools/agent-login.sh web)
       API calls                → curl / Playwright request, token masked
       iOS / Android app        → iOS Simulator / Android emulator (maestro/step.sh prepare, launch, open-pond)
       push / offline / camera  → real iPhone, tester assisted
  → test-reports/<Task-ID>/: test-report.md + screenshots/ + video/ (+ attachments/)
  → §17.4 RTM results → Test Summary Report
```

| Area | Tool | Who | Cases |
|---|---|---|---|
| Smoke (TT-SMOKE) | iOS Simulator, every build | Agent | 8 |
| Permission and data-scope API checks | curl / Playwright `request` | Agent | 39 |
| Water thresholds (TT-THRESHOLD) | API / mock sensor data if Dev confirms a channel (Q-18); otherwise BLOCKED | Agent | 7 |
| Web (Dashboard #3188, web part of #3214) | Browser (headed, URL bar visible) | Agent | 196 |
| App screens | iOS Simulator + screenshots | Agent | 834 |
| Push, camera, offline, notification timing | Real iPhone | Tester (agent writes the report) | 32 |

Simulator build: for every release, Dev provides a `.app` built with `-sdk iphonesimulator` for Apple Silicon, zipped, with the build number and environment. An `.ipa` cannot run on the simulator.

Helper scripts cover only steps that repeat across cases: `./maestro/step.sh prepare | launch | open-pond | assert-no-error`, `./tools/agent-login.sh app|web <code>`, `cd playwright && npm run data-reset`, and for "API error / slow / timeout" cases `./tools/net-fault.sh` (Mac, iOS Simulator) or `tools\net-fault.cmd` (Windows, Android emulator or browser), which fake the answer of matching `AQX_API_BASE` calls through mitmproxy and must be turned `off` after the case. A helper that fails or cannot start is not a stop: the agent does that step by hand at once and notes it in `agent-results.json` → `deviations`.

Environment variables used by every task: `AQX_WEB_URL`, `AQX_API_BASE`, `AQX_IOS_APP`; accounts in `aquax-accounts.local.env` (never committed, never printed).

### 6.4 Integration flows

| Flow | Test task |
|---|---|
| Sensor value out of range → alert → notification to the right roles → escalation after T1 | TT-INT-01 |
| Device offline → notification → escalation after T2; offline-time boundary; out-of-scope device | TT-INT-02, TT-INT-07, TT-INT-08 |
| Fault reported → assigned → updated → closed → reporter notified; invalid assignee | TT-INT-03, TT-INT-09 |
| Pond assigned to an assistant → the assistant sees only that pond | TT-INT-04 |
| Data recorded in the app → visible on the web; read status in sync | TT-INT-05 |
| Tapping a push opens the right screen, and not after the user has lost permission | TT-INT-06 |

### 6.5 Order of execution

1. Phase 0: TT-SMOKE on the received build.
2. Phase 1: permission and scope tasks (TT-*-01 and API cases), TT-SESSION, TT-THRESHOLD.
3. Phase 2: ticket tasks in order #3214 → #3211, #3212, #3213 → #3215, #3188 → #3195, #3196, #3216 → #3197, #3198 → #3187; then TT-FARMLOG and TT-INT-01…09.
4. Phase 3: P2 cases (exploratory) inside each task.
5. Retest fixed bugs, related tasks and blocked cases.
6. Phase 4: TT-SMOKE and selected P0 tasks before App Store submission.
7. Phase 5: TT-NFR-PERF, TT-NFR-SEC, TT-NFR-OPS.

### 6.6 Non-functional requirements: measurement and threshold

| NFR | Threshold | Measurement method | Test task | User story |
|---|---|---|---|---|
| NFR-01 | Dashboard loads in ≤ 3 s | DevTools, cache disabled, median of 5 runs, 1 month of data | TT-NFR-PERF | US-NFR-003 |
| NFR-02 | Sensor data API p95 ≤ 1 s | 10 calls per range (24 h, 30 days) | TT-NFR-PERF | US-NFR-004 |
| NFR-03 | One-year Excel export ≤ 30 s, scoped | Stopwatch; open the file and check scope | TT-NFR-PERF | US-NFR-005, US-RP-006 |
| NFR-04 | HTTPS only | http:// to web and API: redirected or refused | TT-NFR-SEC | US-NFR-002 |
| NFR-05 / NFR-10 | No access outside the user's scope or tenant | Permission API checks; 0 violations | TT-*-01 API cases; TT-NFR-SEC | US-NFR-001 |
| NFR-06 | No passwords, hashes or tokens in responses; attachments need authorization | Search response bodies; open file URLs without / with out-of-scope token | TT-NFR-SEC, TT-SESSION | US-NFR-002 |
| NFR-07 | 99.5 % uptime | Not tested this round (NT-003, SKIP) | — | — |
| NFR-09 | Push / in-app within 30 s | Timed on a real phone, 5 runs | TT-NFR-PERF | US-NO-002 |
| NFR-11 | Basic offline use; sync with no duplicates | Airplane mode on/off; compare app and web | TT-NFR-OPS | US-NFR-006 |
| NFR-12 | Pond screens usable with one hand | Scenario on a real phone | TT-3214-06 | US-AU-004 (Partial) |
| NFR-13 | Audit log for 5 key actions | Audit-log lookup after each action | TT-NFR-OPS | US-AU-008 |
| NFR-08, NFR-14 | — | No method yet; scope decision pending | — | — |

### 6.7 Traceability

The full RTM is §17. Summary:

- **Chain:** test case → user story (US-xx-nnn) → AC (AC-01…AC-12) → requirement (FR / NFR) → ticket section → test task.
- **Forward:** every task file has a *Traceability* table showing, for each case, the user story, AC and requirement it was created to verify.
- **Backward:** §17.1 (requirement → tasks), §17.2 (user story → tasks; 57 of 116 stories covered, 59 not in scope with a reason), §17.3 (AC → tasks; 10 of 12 covered).
- **Result:** 0 orphan cases. Every covered P0 story and every P0 ticket section has at least one negative and one boundary case.
- **Trace fit:** 26 of 116 tasks contain Partial-fit sections (closest story); the BA confirms or adds stories (Q-19).

### 6.8 Test tasks and evidence

Each `test-tasks/TT-*.md` file follows the same layout as the team example card ST-01, so an agent can execute it without asking questions:

| Part | Content |
|---|---|
| Header table | Test task, source (ticket section or group), surface, phase, priority, URL, evidence folder, traceability, dependencies, video rule, status |
| 1. Goal | What the task proves |
| 2. Preconditions | Smoke gate, environment and build (`maestro/step.sh prepare`), accounts by data code, log in before recording (`tools/agent-login.sh`), what to do when a helper fails |
| 3. Test data | Data codes with their meaning and account env keys (glossary in `test-tasks/README.md`) |
| 4. Test steps (Cases) | One row per case (type, priority, steps, expected result, evidence), then **Steps per case**: numbered steps (start → actions → check, plus a reload check when the result must be stored), each with an expected result and a V-code evidence file (`screenshots/NNa-V01-….png`; the last step uses `NN-<case>-<step>.png` / `.json`) |
| 5. Overall expected result | Task-level expectations; *Pass when* / *If it fails* per case |
| 6. Agent's mandatory tasks | Evidence folder, continuous video, one file per V-code, API request / response files, report, FAIL / BLOCKED handling, folder tree |
| 7. Pass / Fail criteria | PASS / FAIL / BLOCKED rules and *Done when* |
| 8. Traceability | Case → user story / AC / requirement, with story and AC text |
| 9. test-report.md template | The report the run fills in `test-reports/<Task-ID>/` |

The evidence standard, naming, capture commands and the `test-report.md` template are in [test-reports/README.md](test-reports/README.md). Totals: 116 tasks, 1,109 cases, about 2,376 evidence files named in the task files (2,185 screenshots, 191 API attachments), 106 tasks with mandatory video.

192 source cases combine two actors or alternatives in one step (for example "T2/U1 call the command or calibration API directly"). The rule is one behaviour per case, so the agent runs each actor separately and reports them as `-a` / `-b` rows under the original case ID.

### 6.9 Test data

| Item | Rule | Where |
|---|---|---|
| Accounts | One per data code, from `aquax-accounts.local.env`; reports name the code, never the email or password | §11.1, `test-tasks/README.md` → Data codes |
| Data codes | "Quy ước" codes (U1–U5, F1–F3, P1–P3, H1, H2, D1, D2) and account codes (O1, S1, T1, Admin …); other codes are defined per ticket (Q-19) | Appendix C, section 3 of each task file |
| Synthetic records | Created through the Admin web by `npm run data-reset`; every record starts with `QA-` so it can be found and removed | `playwright/tests/data-reset.spec.ts`, `manual/TEST-DATA-RESET.md` |
| Test data names in the env file | `AQX_DATA_FARM_NAME`, `AQX_DATA_POND_NAME`, `AQX_DATA_POND_NO_CROP`, `AQX_DATA_ASSIGNED_INCIDENT` | `.env.example`, `maestro/README.md` |
| Water metrics | Sample Data – Water Metrics as mock data; boundary values in TT-THRESHOLD | §6.2, TT-THRESHOLD |
| Personal data | Synthetic names, phones and emails only; never real customer data | every task file |
| Data-changing cases | Dedicated test accounts only (RSK-010); one tester per task at a time | §11.1 |

### 6.10 Defect management

| Step | Rule |
|---|---|
| Record | Each FAIL gets a report ID `BUG-<TASK>-NN` (or `OBS-<TASK>-NN` for an observation) in `test-report.md` and §17.4; a bug seen again is reused with "(repeat)" |
| Content | Title, environment and build, role (data code), steps, expected, actual, evidence (screenshot / video time), severity |
| Severity | Critical: data leak across scope, crash, data loss · High: main flow or P0 criterion broken · Medium: P1 behaviour wrong with a work-around · Low: P2, text, layout |
| Team Bugs List | Rows are added to the shared sheet only when the tester asks; the row ID is written back as `bugs_list_id` |
| Lifecycle | New → In progress (Dev) → Fixed → Retest (§6.5 step 5) → Closed, or Reopened with new evidence |
| Not a bug | Test-data or set-up problems are fixed and the case re-run; disagreements between app, ticket and plan go to §15.2 and the case is BLOCKED |

## 7. Item pass / fail criteria (§5.7)

### 7.1 Case and task level

| Status | Meaning |
|---|---|
| PASS | Every step's actual result matches its expected result, and its evidence exists |
| FAIL | At least one step differs; the bug has a report ID (`BUG-<TASK>-NN`) in the report and §17.4 (§6.10) |
| BLOCKED | Cannot run because of another bug, missing data or an open BA question; reason recorded |
| NOT RUN | Not run yet |
| N/A | BA confirmed the case is out of scope; reason recorded |

A task is PASS only when all its cases are PASS and its evidence folder is complete.

### 7.2 Ticket level

- P0: 100 % PASS, unless the team accepts the risk in writing.
- P1: ≥ 95 % PASS, with no Critical or High bug among the failed cases.
- P2: not mandatory; bugs may be fixed in a later round.

### 7.3 Entry criteria

- A build is available on the agreed environment, including the simulator `.app`, and TT-SMOKE passes 8 of 8.
- Test accounts for every role and the data sets are ready; data codes per ticket are defined (Q-19).
- The BA has answered the questions that affect the level being run, or an assumption is recorded (ASM-xxx).
- For API cases: API documentation and written permission to call the API directly (Q-18).

### 7.4 Exit criteria

- All P0 and P1 cases of the 116 tasks have run and meet §7.2.
- No open Critical or High bugs, or the team has accepted the risk.
- The 17 unclassified Bugs List rows are classified by the BA.
- Every executed task has a complete `test-reports/<Task-ID>/` folder and its row in §17.4 is filled.
- The Test Summary Report (IEEE 829 §7, `verification/TestReport_IEEE_829_Prompt.md`) has been sent to the PM and the BA.

## 8. Suspension and resumption criteria (§5.8)

Suspend when:

- The build cannot be used: login fails, or 2 or more smoke flows fail.
- More than 30 % of the cases in a round are BLOCKED.
- A data leak across roles or farms affects several screens — stop the affected tasks and tell the team at once.
- The test environment is down, or test data has been wiped.

Resume when:

- A build with the fix is available and TT-SMOKE passes.
- The bug that caused the suspension passes retest; then run the related BLOCKED cases before new tasks.

## 9. Test deliverables (§5.9)

| Deliverable | Format | When | Location |
|---|---|---|---|
| Test plan AQX-TP-001 v2.1 (this document, includes the RTM) | Markdown | Before testing starts | `TestPlan_AquaX.md` |
| Test tasks (116) and index | Markdown | Before testing starts | `test-tasks/` |
| Evidence standard and report template | Markdown | Before testing starts | `test-reports/README.md` |
| Checklist review of this plan | Excel (human reading) | With this plan | `AQX-TP-001_Checklist-Review_v2.1.xlsx` |
| Test reports with screenshots and videos | Markdown + PNG/JSON + MP4 | Per task run | Text, screenshots and videos in `test-reports/<Task-ID>/` (git, private repository since 2026-12-03); formerly in an evidence pack (`tools/pack-evidence.sh`) in the team's private folder |
| Bugs List | Team sheet | Whenever a bug is found | Drive: TESTING / ENHANCEMENT FEEDBACK |
| Helper scripts for repeated steps (no script per case) | Code | Phase 0, maintained after | `maestro/`, `playwright/`, `tools/` |
| Test Summary Report with metrics (§9.1) | Markdown | End of round | `test-reports/_summary/`, final copy `TEST_REPORT.md` |

### 9.1 Metrics in the Test Summary Report

| Metric | Formula |
|---|---|
| Story coverage | Stories with ≥ 1 executed case ÷ in-scope stories × 100 |
| AC coverage | AC with ≥ 1 executed case ÷ in-scope AC × 100 |
| Pass rate | Separately for P0 and P1, per ticket and group |
| Defect detection effectiveness | Accepted bugs found in testing ÷ (found in testing + found after) × 100 |
| Defect acceptance ratio | Bugs accepted as valid ÷ bugs reported × 100 |
| Productivity / estimation accuracy | Tasks executed ÷ hours; estimated ÷ actual effort × 100 |

## 10. Testing tasks (§5.10)

| Task ID | Task | Responsible | Depends on | Output |
|---|---|---|---|---|
| T-01 | Confirm environment, builds (including simulator `.app`) and build numbers; set `AQX_*` env variables | Dev, Tester | — | Environment record |
| T-02 | Prepare accounts and data sets; write the per-ticket data-code glossary (Q-19) | Tester | T-01 | Test data, glossary |
| T-03 | Send BA questions (§15.2), including Q-19 story fit for the 26 Partial sections | Tester | — | Answers or ASM-xxx |
| T-04 | Set up and check the helper scripts for repeated steps (`tools/preflight.sh`, `npm run selectors`, `maestro/step.sh`) | Tester | T-01 | Ready machine |
| T-05 | Run TT-SMOKE | Agent | T-01, T-04 | Report |
| T-06 | Run Phase 1 tasks (permissions, session, thresholds) | Agent | T-02, T-05, Q-18 | Reports, bugs |
| T-07 | Run Phase 2 ticket tasks, then TT-FARMLOG and TT-INT-* | Agent | T-06 | Reports, bugs |
| T-08 | Exploratory sessions for P2 cases | Tester | T-07 | Session notes, bugs |
| T-09 | Retest fixed bugs and BLOCKED cases | Agent | Dev fixes | Updated reports |
| T-10 | Regression (TT-SMOKE + selected P0 tasks) before App Store submission | Agent | T-09 | Go / no-go input |
| T-11 | NFR tasks; Sprint 5 task design | Agent, Tester | — | Reports, Sprint 5 tasks |
| T-12 | Fill §17.4; write the Test Summary Report | Tester | All | Report |
| T-13 | Acceptance testing with the client | Client, BA, Tester | T-10 | Sign-off |

## 11. Environmental needs (§5.11)

| Need | Detail |
|---|---|
| Test environment | Dev: `AQX_WEB_URL` = https://dev-admin-portal.aquax.vn (login at `/login`); `AQX_API_BASE` TBD (owner: Dev); values in the env files of §11.1 |
| Builds | Simulator `.app` (`AQX_IOS_APP`) for every build; `.apk` if Android is in scope (Q-14) |
| Devices | iOS Simulator on an Apple Silicon Mac (2 instances for two-role flows); at least one real iPhone for push, camera and offline |
| Browsers | Chrome (Playwright), Safari, Edge at 1366×768 and 1920×1080 |
| Accounts | Every role, plus two farm owners for the tenant test; App Store demo accounts are not used for data-changing cases |
| Data | Data sets per ticket; Sample Data – Water Metrics as mock data; ≥ 12 months of data for NFR-03 |
| Tools | Browser (Chrome via Playwright), iOS Simulator (Xcode, `simctl`), Android emulator, Maestro and Playwright for helper steps, curl, screen recorder; set up by `start.sh` / `start.cmd` and `tools/setup.sh` |
| Storage | About 106 videos plus 2,376 screenshots / attachments per full round (RSK-013) |

### 11.1 Environment files and accounts

| File | Content | Shared? |
|---|---|---|
| `.env.example` | Every key, no passwords | Yes, safe to commit |
| `aquax-accounts.local.env` | Dev URL and the demo account for each role | No. Ignored by `.gitignore` (`*.local.env`); never pasted into reports, screenshots or chat |

The agent loads `aquax-accounts.local.env` before each task and reads accounts only by key name. Reports name the role (for example "OWNER"), never the email or password.

| Role (web / app) | Env keys | Data code in test tasks |
|---|---|---|
| ADMIN (web portal) | `AQX_ADMIN_EMAIL`, `AQX_ADMIN_PASSWORD` | Admin |
| OWNER, Chủ hộ tôm (app) | `AQX_OWNER_EMAIL`, `AQX_OWNER_PASSWORD` | O1 |
| MANAGER, Hỗ trợ viên (app) | `AQX_MANAGER_EMAIL`, `AQX_MANAGER_PASSWORD` | U1, S1 |
| TECHNICIAN, Kỹ thuật tại hồ (app) | `AQX_TECHNICIAN_EMAIL`, `AQX_TECHNICIAN_PASSWORD` | T1 |

Every task is run by the AI agent case by case, following section 4 (*Steps per case*) and section 6 of the task file (no script per case since 2026-12-03). Reusable steps are in `maestro/step.sh`, `tools/agent-login.sh` and `playwright/support/`; pre-run check `tools/preflight.sh`. Cases that change data use dedicated test accounts only (RSK-010).

Open items before the first run (owner: PM / BA / Dev, due 2026-12-02):

- `AQX_API_BASE`, `AQX_IOS_APP` and `AQX_BUILD` are empty.
- Accounts for O2 / OB (second owner, TC-NFR-10), T2, U2–U5 and X1 do not exist yet. Tasks that need them stay Blocked.
- The four accounts were given as "Account Demo". If they are also the App Store review accounts, RSK-010 applies: use them for read-only cases and ask for dedicated test accounts before data-changing cases.

## 12. Responsibilities (§5.12)

| Role | Name | Responsibilities |
|---|---|---|
| Tester | TBD (owner: PM, due 2026-12-02) | Prepare data and automation; supervise agent runs; real-device cases; review reports; log and retest bugs; summary report |
| QA agent | — | Run every case by hand from the task files (browser, simulator / emulator, curl), using helper scripts for repeated steps; write reports and evidence exactly as the task files say; never change application code or data |
| QA Lead / Mentor | TBD (owner: PM, due 2026-12-02) | Review the plan, tasks and RTM; decide unclear criteria and NT-006 / NT-007 scope; approve the end of the round |
| BA | TBD (owner: PM, due 2026-12-02) | Answer §15.2 (including Q-19); classify the 17 bug rows; confirm expected results |
| Dev | TBD (owner: PM, due 2026-12-02) | Builds, release notes, fixes, API documentation, token lifetime, unit test results |
| PM | TBD (owner: PM, due 2026-12-02) | Approve the plan and schedule; accept risks; approve SKIP of NFR-07; decide App Store submission |
| Client | TBD (owner: PM, due 2026-12-02) | Acceptance testing and sign-off |

## 13. Staffing and training needs (§5.13)

- Staffing: one tester supervising the agent; a second tester is recommended for real-device cases in Phase 2.
- Training: the helper scripts (`maestro/step.sh`, `tools/agent-login.sh`, `npm run data-reset`) and the set-up guide `docs/setup/setup_prompt.md`; the task-file format (§6.8) and evidence standard; design techniques in §6.2; shrimp-farming basics (water parameters, moulting stage, FCR).

## 14. Schedule (§5.14)

Test window: 2026-12-01 to 2027-01-22, Monday to Friday; holidays 2026-12-31 and 2027-01-01 to be confirmed (owner: PM, due 2026-12-02).

| Phase | Dates | Work | Tasks | Milestone |
|---|---|---|---|---|
| 0 Preparation | 2026-12-01 – 12-02 | T-01 to T-05 | TT-SMOKE | M0 – entry criteria met, BA questions sent |
| 1 Permissions and thresholds | 2026-12-03 – 12-04 | T-06 | permission tasks, TT-SESSION, TT-THRESHOLD | M1 – scope, token and threshold checks done |
| 2 Ticket tasks | 2026-12-07 – 2027-01-08 | T-07, T-09 | 100 ticket tasks, TT-FARMLOG, TT-INT-* | M2 – P0 / P1 run for all tasks |
| 3 Exploratory and retest | 2027-01-11 – 01-13 | T-08, T-09 | P2 cases | M3 – High bugs closed or planned |
| 4 Regression | 2027-01-14 – 01-18 | T-10 | TT-SMOKE + selected P0 tasks | M4 – ready for App Store (2027-01-18) |
| 5 NFR and Sprint 5 | 2027-01-19 – 01-21 | T-11 | TT-NFR-* | NFR results |
| Close | 2027-01-22 | T-12 | — | M5 – Test Summary Report |

## 15. Risks and contingencies (§5.15)

### 15.1 Risk register

Scale 1–5; score = likelihood × impact.

| Risk ID | Risk | L | I | Score | Mitigation |
|---|---|---|---|---|---|
| RSK-001 | 1,099 cases not yet run, one tester | 4 | 4 | 16 | Agent runs the task files; P0 / P1 first; exploratory for P2 |
| RSK-002 | Slow BA answers (Q-12, Q-16, Q-19 …) | 3 | 4 | 12 | Send on day 1 with due dates; documented defaults (ASM-xxx); otherwise BLOCKED |
| RSK-003 | Open High bugs block #3198, #3213, #3216 | 4 | 3 | 12 | Bug list to Dev at the start; these tasks scheduled late |
| RSK-004 | No real devices or sensors | 4 | 3 | 12 | Sample data as mock data; limitation stated in reports |
| RSK-005 | Push limited on the simulator | 4 | 3 | 12 | Real phone for push / offline / camera cases |
| RSK-006 | No permission to call the API, or no sensor-data channel | 3 | 3 | 9 | API steps BLOCKED; UI part of the case still runs |
| RSK-007 | No simulator `.app` from Dev | 3 | 3 | 9 | App tasks run on a real phone with tester assistance |
| RSK-008 | Build changes during the round | 3 | 3 | 9 | TT-SMOKE on every new build; build number in every report |
| RSK-009 | Demo-account passwords in plain text in the Deliverables document | 3 | 3 | 9 | PM restricts access; agents read accounts only from the local env file |
| RSK-010 | Agent misreads a step or mis-captures evidence | 3 | 3 | 9 | Tester reviews every P0 report against its video before accepting |
| RSK-011 | Year-end holidays | 3 | 2 | 6 | Confirm in Phase 0 and adjust §14 |
| RSK-012 | Partial story fit (26 sections) leads to wrong coverage claims | 3 | 3 | 9 | Report coverage separately for Direct and Partial; BA confirms (Q-19) |
| RSK-013 | Evidence volume (106 videos, 2,376 files) fills storage | 3 | 2 | 6 | Compress; upload daily; keep only the latest run per task |
| RSK-014 | 674 cases have no data-set code; codes outside "Quy ước" are undefined | 3 | 3 | 9 | Per-ticket data glossary (T-02, Q-19) before Phase 2 |

### 15.2 Open questions

| ID | Question | Owner | Needed by | Affects |
|---|---|---|---|---|
| OQ-02 | Is "Algae / Tảo (Khí độc)" ORP, and is the unit mV? | BA | 2026-12-02 | Thresholds, US-WM-007 |
| OQ-03 | One threshold for all ponds, or per pond / species / farming stage? | BA | 2026-12-02 | TT-THRESHOLD |
| OQ-04 | Can the system switch devices on its own, or only recommend? Who can enable auto mode? | BA | 2026-12-02 | TT-3197-04 |
| OQ-07 | Which role receives the "Head of Technical" emails? | BA | 2026-12-15 | Notification recipients |
| Q-10 | Impossible values (pH 2 or 12, DO 30) and all-zero rows: faulty sensor or alert? | BA | 2026-12-15 | TT-THRESHOLD |
| Q-12 | Defaults for X, Y, T1, T2, SLA and abnormal-feed % | BA | 2026-12-15 | TT-INT-01, 02, 07; TT-3196-08 |
| Q-13 | Web for Admin only, or for every role? | BA | 2026-12-02 | Web permission cases |
| Q-14 | Is Android in scope this round? | PM | 2026-12-02 | Devices |
| Q-15 | Are the 17 unclassified rows bugs or change requests? | BA | 2027-01-12 | Retest scope |
| Q-16 | Confirm the FR / NFR mapping per section | BA | 2026-12-04 | §17 |
| Q-17 | Any regulatory or data-protection obligations for this release? | PM | 2026-12-02 | Scope, evidence |
| Q-18 | Written permission to call the API directly, and a channel to send sensor data | Dev / PM | 2026-12-02 | Phase 1, thresholds |
| Q-19 | Confirm the story fit for the 26 Partial sections (or add stories); give data-code definitions per ticket | BA | 2026-12-04 | §17, data setup |
| OQ-20 | Maximum number of incidents shown in the pond-detail section (N) | BA / Design | 2026-12-04 | TT-3195-12 |
| OQ-21 | Input limits for manual environment fields (e.g. pH 0–14) and note length | BA | 2026-12-04 | TT-FARMLOG |

### 15.3 Assumptions

| ID | Assumption | Until |
|---|---|---|
| ASM-001 | Alert thresholds use the SRS §6.2 defaults: pH 7.5–8.5, DO > 4 mg/L, salinity 5–30 ‰, temperature 23–32 °C, alkalinity 80–180 mg/L | OQ-03 answered |
| ASM-002 | The tester's section → user story mapping stands for the 26 Partial sections | Q-19 answered |
| ASM-003 | "Quy ước" codes apply only to tickets that use them with that meaning (#3215); other tickets define their own | Q-19 answered |

## 16. Approvals (§5.16)

| Role | Name | Decision | Date | Signature |
|---|---|---|---|---|
| QA Lead | TBD | | | |
| BA | TBD | | | |
| PM | TBD | | | |

The plan is unsigned until the named approvers review it.

---

## 17. Requirements Traceability Matrix (RTM)

Two-way traceability between requirements, user stories, acceptance criteria and test tasks. Case-level trace (each case → user story, AC, requirement) is in the *Traceability* table of every task file.

### 17.0 Coverage summary

| Measure | Value |
|---|---|
| Test tasks / cases | 116 / 1,109 (1,066 from the team file + 43 added) |
| Cases without a user story, AC or requirement (orphans) | 0 |
| Requirements (FR / NFR) with ≥ 1 test task | 64 |
| User stories covered / not in scope (reason in §17.2) | 57 / 59 of 116 |
| Covered P0 stories missing a negative or boundary case | 0 |
| AC covered / not in scope | 10 / 2 (AC-09 handbook, AC-10 chatbot) |
| Ticket sections with a test task | 100 of 100 |
| Tasks with Partial trace fit (BA to confirm, Q-19) | 26 |
| Skipped criterion | NFR-07 (NT-003), approver: PM |
| Results so far | 9 PASS, 1 FAIL copied from the team file for #3187 (no evidence, to re-run); 1,099 NOT RUN |

### 17.1 Requirement → user story / AC → test tasks

| Requirement | User stories | AC | Test tasks | Cases |
|---|---|---|---|---|
| FR-01-001 | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | TT-3188-01, TT-SMOKE | 10 |
| FR-01-002 | US-AU-002 | AC-01 | TT-3216-05 | 6 |
| FR-01-003 | US-AU-003 | AC-01 | TT-3212-09 | 12 |
| FR-01-004 | US-AU-004, US-AU-005, US-NFR-001, US-NFR-006 | AC-01, AC-02, AC-11 | TT-3214-01, TT-3214-02, TT-3214-05, TT-3211-05, TT-3212-01, TT-3212-02, TT-3212-03, TT-3212-04 … (+6) | 152 |
| FR-01-005 | US-AL-005, US-AU-001, US-AU-006, US-AU-007, US-AU-009, US-NFR-001, US-RP-006, US-TK-004 | AC-01, AC-02, AC-07 | TT-3214-03, TT-3214-04, TT-3211-01, TT-3212-05, TT-3213-01, TT-3213-02, TT-3215-01, TT-3188-01 … (+4) | 127 |
| FR-01-006 | US-AU-004, US-AU-005, US-AU-007, US-NFR-006 | AC-02, AC-11 | TT-3211-02, TT-3211-03, TT-3211-04, TT-3211-05, TT-3211-06 | 62 |
| FR-01-007 | US-AU-001, US-AU-002, US-AU-004, US-AU-009, US-NFR-002, US-NFR-006 | AC-01, AC-02, AC-11 | TT-3212-10, TT-3215-05, TT-SESSION | 19 |
| FR-01-008 | US-AU-006, US-AU-008, US-IOT-003 | AC-01, AC-12 | TT-3214-07, TT-3213-06, TT-NFR-OPS | 21 |
| FR-02-001 | US-FP-001, US-FP-007 | AC-03 | TT-3215-03, TT-3215-04 | 34 |
| FR-02-003 | US-FP-003, US-FP-004 | AC-02, AC-03 | TT-3195-03, TT-3195-04, TT-3196-04, TT-SMOKE | 29 |
| FR-02-004 | US-AU-006, US-AU-007 | AC-01, AC-02 | TT-3212-05, TT-3213-02 | 32 |
| FR-02-005 | US-FP-006 | AC-02 | TT-3195-07, TT-3195-08, TT-3195-09 | 34 |
| FR-02-006 | US-FP-001, US-FP-003, US-FP-007, US-NFR-006, US-WM-001 | AC-03, AC-11 | TT-3215-04, TT-3188-08, TT-3195-02, TT-3195-13, TT-3196-02, TT-3196-03, TT-SMOKE | 60 |
| FR-02-007 | US-FP-005, US-LOG-001, US-LOG-005 | AC-01, AC-06, AC-12 | TT-FARMLOG | 2 |
| FR-03-001 | US-AL-003, US-FP-007, US-NFR-003, US-NFR-006, US-WM-001 | AC-03, AC-04, AC-11 | TT-3215-02, TT-3215-03, TT-3215-06, TT-3188-02, TT-3188-03, TT-3188-04, TT-3188-06, TT-3188-07 … (+4) | 113 |
| FR-03-002 | US-AL-001, US-AL-003, US-IOT-001, US-SC-001, US-WM-002, US-WM-004 | AC-03, AC-04 | TT-3195-05, TT-3196-05, TT-SMOKE, TT-THRESHOLD | 39 |
| FR-03-003 | US-WM-003 | AC-03 | TT-3188-05 | 10 |
| FR-03-004 | US-WM-002, US-WM-004 | AC-03 | TT-3195-05, TT-3196-05 | 32 |
| FR-03-005 | US-AL-002, US-IOT-001, US-NFR-006, US-WM-005 | AC-03, AC-04, AC-05, AC-11 | TT-3188-10, TT-3195-06, TT-3196-06, TT-3196-09, TT-3198-02, TT-INT-02, TT-INT-07 | 52 |
| FR-03-007 | US-FP-003, US-FP-004 | AC-02, AC-03 | TT-3195-03, TT-3195-04, TT-3196-04 | 28 |
| FR-04-001 | US-AL-001, US-AL-006, US-NO-001, US-SC-001, US-WM-002 | AC-03, AC-04 | TT-INT-01, TT-THRESHOLD | 7 |
| FR-04-002 | US-AL-002, US-NFR-001, US-WM-005 | AC-01, AC-04 | TT-INT-02, TT-INT-07, TT-INT-08 | 3 |
| FR-04-003 | US-AL-003, US-AL-004, US-AL-005, US-IOT-001, US-WM-001, US-WM-002 | AC-03, AC-04 | TT-3188-06, TT-3188-09, TT-3195-11, TT-3196-07, TT-3216-02, TT-SMOKE | 50 |
| FR-04-004 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | TT-3196-07, TT-3216-02 | 27 |
| FR-04-005 | US-AL-003, US-AL-004, US-AL-005, US-AU-006, US-RP-006, US-TK-004 | AC-01, AC-04, AC-07 | TT-3214-03, TT-3216-02 | 32 |
| FR-04-006 | US-AL-001, US-AL-006, US-NO-001 | AC-04 | TT-INT-01 | 1 |
| FR-05-001 | US-AL-003, US-IOT-001, US-IOT-003, US-WM-002, US-WM-005 | AC-03, AC-04, AC-05, AC-12 | TT-3188-10, TT-3195-06, TT-3195-10, TT-3196-06, TT-3197-02, TT-3197-05, TT-3197-06, TT-3197-07 … (+2) | 97 |
| FR-05-002 | US-IOT-002, US-IOT-003, US-NFR-001 | AC-01, AC-05 | TT-3197-01, TT-3197-03 | 18 |
| FR-05-003 | US-IOT-001, US-IOT-002, US-IOT-003 | AC-05, AC-12 | TT-3197-03, TT-3197-07 | 22 |
| FR-05-004 | US-IOT-004, US-IOT-007 | AC-05 | TT-3197-04 | 6 |
| FR-05-006 | US-IOT-006, US-NFR-006 | AC-05, AC-11 | TT-3197-08 | 8 |
| FR-05-007 | US-IOT-004, US-IOT-007 | AC-05 | TT-3197-04 | 6 |
| FR-06-001 | US-FD-001, US-FD-003, US-FD-004, US-FD-007, US-LOG-001 | AC-06 | TT-3216-03, TT-SMOKE | 17 |
| FR-06-003 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | TT-3216-03 | 16 |
| FR-06-006 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | TT-3216-03 | 16 |
| FR-06-008 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | TT-3216-03 | 16 |
| FR-07-001 | US-FD-001, US-FP-005, US-LOG-001, US-NO-003 | AC-01, AC-06, AC-11 | TT-SMOKE, TT-INT-05, TT-FARMLOG | 4 |
| FR-07-006 | US-FP-005, US-LOG-005 | AC-06, AC-12 | TT-FARMLOG | 1 |
| FR-08-008 | US-AL-005, US-AU-006, US-NFR-005, US-RP-006, US-TK-004 | AC-01, AC-07 | TT-3214-03, TT-NFR-PERF | 16 |
| FR-09-001 | US-TK-001, US-TK-004, US-TK-005, US-TK-007 | AC-08 | TT-3198-03, TT-3198-04, TT-3198-06, TT-3198-07, TT-SMOKE, TT-INT-03 | 50 |
| FR-09-002 | US-NFR-002, US-TK-002 | AC-08 | TT-3198-05, TT-NFR-SEC | 13 |
| FR-09-003 | US-TK-003, US-TK-005, US-TK-006 | AC-08 | TT-3195-12, TT-3196-08, TT-3216-04 | 34 |
| FR-09-004 | US-AL-005, US-AU-006, US-RP-006, US-TK-001, US-TK-004, US-TK-005 | AC-01, AC-07, AC-08 | TT-3214-03, TT-INT-03, TT-INT-09 | 17 |
| FR-09-005 | US-TK-001, US-TK-003, US-TK-004, US-TK-005 | AC-08 | TT-3216-04, TT-SMOKE, TT-INT-03 | 20 |
| FR-09-006 | US-TK-003, US-TK-006 | AC-08 | TT-3196-08 | 1 |
| FR-09-007 | US-TK-001, US-TK-007 | AC-08 | TT-3198-06 | 14 |
| FR-12-001 | US-AL-001, US-AL-006, US-NO-001 | AC-04 | TT-INT-01 | 1 |
| FR-12-002 | US-NO-001, US-NO-002, US-NO-005 | AC-01, AC-04, AC-11 | TT-3187-04, TT-3187-06, TT-INT-06 | 33 |
| FR-12-003 | US-AU-003, US-AU-004 | AC-02 | TT-3212-04, TT-3212-07 | 20 |
| FR-12-004 | US-LOG-001, US-NFR-001, US-NFR-006, US-NO-001, US-NO-003 | AC-01, AC-06, AC-11 | TT-3187-01, TT-3187-07, TT-3187-08, TT-INT-05 | 30 |
| FR-12-005 | US-NO-002, US-NO-003 | AC-11 | TT-3187-02, TT-3187-03, TT-3187-04, TT-3187-05 | 46 |
| FR-12-006 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | TT-3187-06 | 16 |
| FR-13-001 | US-AL-001, US-SC-001, US-WM-002 | AC-02, AC-03, AC-04 | TT-THRESHOLD | 6 |
| NFR-01 | US-NFR-003, US-WM-001 | AC-03 | TT-3188-13, TT-NFR-PERF | 9 |
| NFR-02 | US-NFR-004, US-WM-003 | AC-03 | TT-NFR-PERF | 1 |
| NFR-03 | US-NFR-005, US-RP-006 | AC-07 | TT-NFR-PERF | 1 |
| NFR-04 | US-NFR-002 | AC-01 | TT-NFR-SEC | 1 |
| NFR-05 | US-AL-002, US-AU-001, US-AU-004, US-AU-006, US-AU-007, US-AU-009, US-IOT-002, US-NFR-001, US-NO-001, US-NO-003, US-RP-006 | AC-01, AC-02, AC-04, AC-05, AC-11 | TT-3214-04, TT-3211-01, TT-3212-01, TT-3213-01, TT-3215-01, TT-3188-01, TT-3195-01, TT-3196-01 … (+6) | 106 |
| NFR-06 | US-AU-004, US-AU-009, US-NFR-002, US-TK-002 | AC-01, AC-08 | TT-NFR-SEC, TT-SESSION | 3 |
| NFR-09 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | TT-3187-06, TT-NFR-PERF | 17 |
| NFR-10 | US-AU-006, US-NFR-001, US-RP-006 | AC-01 | TT-NFR-SEC | 1 |
| NFR-11 | US-AU-004, US-FD-001, US-FP-007, US-IOT-006, US-NFR-006, US-NO-003, US-WM-001, US-WM-005 | AC-02, AC-03, AC-05, AC-11 | TT-3211-06, TT-3212-10, TT-3213-07, TT-3215-06, TT-3195-13, TT-3196-09, TT-3216-06, TT-3197-08 … (+2) | 80 |
| NFR-12 | US-AU-004 | AC-02, AC-11 | TT-3214-06 | 8 |
| NFR-13 | US-AU-006, US-AU-008, US-IOT-003 | AC-01, AC-12 | TT-3214-07, TT-3213-06, TT-NFR-OPS | 21 |

### 17.2 User story → test tasks (backward check)

| User story | Priority | Test tasks | Cases | P0 | Negative | Boundary | Status |
|---|---|---|---|---|---|---|---|
| US-AU-001 | P0 | TT-3215-05, TT-3188-01, TT-SMOKE | 20 | 14 | 7 | 5 | Covered |
| US-AU-002 | P0 | TT-3215-05, TT-3216-05 | 16 | 5 | 4 | 5 | Covered |
| US-AU-003 | P1 | TT-3212-07, TT-3212-09 | 22 | 6 | 6 | 4 | Covered |
| US-AU-004 | P0 | TT-3214-01, TT-3214-02, TT-3214-05, TT-3214-06, TT-3211-02, TT-3211-03 … (+14) | 209 | 50 | 49 | 42 | Covered |
| US-AU-005 | P0 | TT-3211-05, TT-3213-03, TT-3213-04, TT-3213-05 | 44 | 15 | 10 | 9 | Covered |
| US-AU-006 | P0 | TT-3214-03, TT-3214-04, TT-3211-01, TT-3212-05, TT-3213-01, TT-3213-02 … (+9) | 146 | 82 | 51 | 23 | Covered |
| US-AU-007 | P1 | TT-3211-02, TT-3211-03, TT-3211-04, TT-3212-05, TT-3213-02, TT-3196-01 … (+1) | 83 | 19 | 17 | 14 | Covered |
| US-AU-008 | P0 | TT-3214-07, TT-3213-06, TT-NFR-OPS | 21 | 7 | 4 | 8 | Covered |
| US-AU-009 | P0 | TT-3214-04, TT-SESSION | 19 | 9 | 2 | 1 | Covered |
| US-FP-001 | P0 | TT-3215-04 | 19 | 9 | 8 | 4 | Covered |
| US-FP-002 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-FP-003 | P0 | TT-3195-03, TT-3195-04, TT-3196-03, TT-3196-04, TT-SMOKE | 37 | 5 | 4 | 12 | Covered |
| US-FP-004 | P1 | TT-3195-04, TT-SMOKE | 11 | 3 | 2 | 3 | Covered |
| US-FP-005 | P0 | TT-FARMLOG | 2 | 2 | 1 | 1 | Covered |
| US-FP-006 | P0 | TT-3195-07, TT-3195-08, TT-3195-09 | 34 | 12 | 13 | 5 | Covered |
| US-FP-007 | P0 | TT-3215-03, TT-3215-04, TT-3188-08, TT-3195-02, TT-3195-13, TT-3196-02 … (+2) | 75 | 22 | 20 | 23 | Covered |
| US-WM-001 | P0 | TT-3215-02, TT-3215-06, TT-3188-02, TT-3188-03, TT-3188-04, TT-3188-06 … (+6) | 99 | 19 | 21 | 25 | Covered |
| US-WM-002 | P0 | TT-3195-05, TT-3196-05, TT-SMOKE, TT-THRESHOLD | 39 | 9 | 5 | 15 | Covered |
| US-WM-003 | P1 | TT-3188-05, TT-NFR-PERF | 11 | 0 | 2 | 3 | Covered |
| US-WM-004 | P1 | TT-3195-05, TT-3196-05 | 32 | 2 | 4 | 10 | Covered |
| US-WM-005 | P0 | TT-3188-10, TT-3195-06, TT-3196-06, TT-3196-09, TT-3198-02, TT-INT-02 … (+1) | 52 | 10 | 9 | 18 | Covered |
| US-WM-006 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-WM-007 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: OQ-02 product decision pending |
| US-AL-001 | P0 | TT-INT-01, TT-THRESHOLD | 7 | 7 | 1 | 5 | Covered |
| US-AL-002 | P0 | TT-INT-02, TT-INT-07, TT-INT-08 | 3 | 3 | 1 | 1 | Covered |
| US-AL-003 | P1 | TT-3188-06, TT-3188-09, TT-3195-11, TT-3196-07, TT-3216-02, TT-SMOKE | 50 | 10 | 16 | 6 | Covered |
| US-AL-004 | P0 | TT-3195-11, TT-3196-07, TT-3216-02 | 35 | 8 | 14 | 3 | Covered |
| US-AL-005 | P1 | TT-3214-03, TT-3216-02 | 32 | 6 | 7 | 2 | Covered |
| US-AL-006 | P1 | TT-INT-01 | 1 | 1 | 0 | 0 | Covered |
| US-AL-007 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-FD-001 | P0 | TT-3216-03, TT-SMOKE, TT-NFR-OPS | 18 | 5 | 5 | 4 | Covered |
| US-FD-002 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-FD-003 | P1 | TT-3216-03 | 16 | 4 | 5 | 4 | Covered |
| US-FD-004 | P0 | TT-3216-03 | 16 | 4 | 5 | 4 | Covered |
| US-FD-005 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-FD-006 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-FD-007 | P1 | TT-3216-03 | 16 | 4 | 5 | 4 | Covered |
| US-FD-008 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: FCR formula not approved (OQ-01) |
| US-LOG-001 | P0 | TT-SMOKE, TT-INT-05, TT-FARMLOG | 4 | 4 | 1 | 1 | Covered |
| US-LOG-002 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-LOG-003 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-LOG-004 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-LOG-005 | P1 | TT-FARMLOG | 1 | 1 | 0 | 1 | Covered |
| US-LOG-006 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: documentation story (formula approval, OQ-08) |
| US-LOG-007 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-RP-001 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 reports not changed by the tickets |
| US-RP-002 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 reports not changed by the tickets |
| US-RP-003 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 reports not changed by the tickets |
| US-RP-004 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 reports not changed by the tickets |
| US-RP-005 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 reports not changed by the tickets |
| US-RP-006 | P0 | TT-3214-03, TT-NFR-PERF, TT-NFR-SEC | 17 | 1 | 1 | 1 | Covered |
| US-RP-007 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: scheduled report not implemented |
| US-RP-008 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: OQ-13 export strategy not decided |
| US-TK-001 | P0 | TT-3198-03, TT-3198-04, TT-3198-06, TT-3198-07, TT-SMOKE, TT-INT-03 | 50 | 15 | 14 | 9 | Covered |
| US-TK-002 | P1 | TT-3198-05, TT-NFR-SEC | 13 | 2 | 6 | 2 | Covered |
| US-TK-003 | P1 | TT-3195-12, TT-3196-08, TT-3216-04 | 34 | 8 | 8 | 5 | Covered |
| US-TK-004 | P0 | TT-3214-03, TT-INT-03, TT-INT-09 | 17 | 2 | 1 | 1 | Covered |
| US-TK-005 | P0 | TT-3216-04, TT-SMOKE, TT-INT-03 | 20 | 8 | 5 | 3 | Covered |
| US-TK-006 | P1 | TT-3196-08 | 1 | 0 | 0 | 1 | Covered |
| US-TK-007 | P0 | TT-3198-06 | 14 | 8 | 4 | 3 | Covered |
| US-IOT-001 | P0 | TT-3188-10, TT-3195-06, TT-3195-10, TT-3196-06, TT-3197-02, TT-3197-05 … (+4) | 97 | 19 | 25 | 23 | Covered |
| US-IOT-002 | P0 | TT-3197-01, TT-3197-03 | 18 | 11 | 7 | 3 | Covered |
| US-IOT-003 | P0 | TT-3197-03, TT-3197-07, TT-NFR-OPS | 23 | 8 | 6 | 4 | Covered |
| US-IOT-004 | P1 | TT-3197-04 | 6 | 2 | 2 | 2 | Covered |
| US-IOT-005 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-004 real devices / Sprint 5 |
| US-IOT-006 | P0 | TT-3197-08 | 8 | 3 | 3 | 3 | Covered |
| US-IOT-007 | P1 | TT-3197-04 | 6 | 2 | 2 | 2 | Covered |
| US-IOT-008 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI-06 |
| US-HB-001 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 handbook not changed by the tickets |
| US-HB-002 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 handbook not changed by the tickets |
| US-HB-003 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 handbook not changed by the tickets |
| US-HB-004 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 handbook not changed by the tickets |
| US-HB-005 | P3 | — | 0 | 0 | 0 | 0 | Not in scope: P3 future |
| US-HB-006 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 handbook not changed by the tickets |
| US-HB-007 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 handbook not changed by the tickets |
| US-NO-001 | P0 | TT-3187-06, TT-3187-07, TT-NFR-PERF, TT-INT-01 | 29 | 11 | 7 | 6 | Covered |
| US-NO-002 | P1 | TT-3187-02, TT-3187-03, TT-3187-04, TT-3187-05, TT-3187-06, TT-NFR-PERF … (+1) | 64 | 19 | 15 | 16 | Covered |
| US-NO-003 | P1 | TT-3187-01, TT-3187-05, TT-3187-07, TT-3187-08, TT-INT-05 | 40 | 11 | 8 | 11 | Covered |
| US-NO-004 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 not changed by the tickets |
| US-NO-005 | P2 | TT-3187-06 | 16 | 6 | 6 | 5 | Covered |
| US-SC-001 | P0 | TT-THRESHOLD | 6 | 6 | 1 | 5 | Covered |
| US-SC-002 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 system configuration not changed by the tickets |
| US-SC-003 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 system configuration not changed by the tickets |
| US-SC-004 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 system configuration not changed by the tickets |
| US-SC-005 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 system configuration not changed by the tickets |
| US-SC-006 | P3 | — | 0 | 0 | 0 | 0 | Not in scope: P3, conditional on SaaS model |
| US-SC-007 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-006 system configuration not changed by the tickets |
| US-NFR-001 | P0 | TT-3214-04, TT-3211-01, TT-3212-01, TT-3213-01, TT-3215-01, TT-3188-01 … (+8) | 106 | 88 | 55 | 17 | Covered |
| US-NFR-002 | P0 | TT-NFR-SEC, TT-SESSION | 4 | 4 | 3 | 1 | Covered |
| US-NFR-003 | P1 | TT-3188-13, TT-NFR-PERF | 9 | 2 | 2 | 3 | Covered |
| US-NFR-004 | P1 | TT-NFR-PERF | 1 | 0 | 0 | 0 | Covered |
| US-NFR-005 | P1 | TT-NFR-PERF | 1 | 0 | 0 | 0 | Covered |
| US-NFR-006 | P1 | TT-3211-06, TT-3212-10, TT-3213-07, TT-3215-06, TT-3195-13, TT-3196-09 … (+4) | 80 | 17 | 25 | 32 | Covered |
| US-NFR-007 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: met by the regression set (§4.3) |
| US-NFR-008 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-007 monitoring/backup not decided |
| US-NFR-009 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: documentation story – document review |
| US-AI-001 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-002 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-003 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-004 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-005 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-006 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-007 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-008 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-009 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-010 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-011 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AI-012 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AIP-001 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AIP-002 | P1 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AIP-003 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AIP-004 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AIP-005 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AIP-006 | P3 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AIP-007 | P2 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |
| US-AIP-008 | P0 | — | 0 | 0 | 0 | 0 | Not in scope: NT-001 AI features not in this build |

### 17.3 Acceptance criterion → test tasks

| AC | Criterion | Test tasks | Cases | Status |
|---|---|---|---|---|
| AC-01 | Role login, route guards, API authorization and data-scope denial | TT-3214-03, TT-3214-04, TT-3211-01, TT-3212-01, TT-3212-05, TT-3212-09 … (+22) | 212 | Covered |
| AC-02 | Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows | TT-3214-01, TT-3214-02, TT-3214-05, TT-3214-06, TT-3211-02, TT-3211-03 … (+23) | 307 | Covered |
| AC-03 | Pond dashboard six metrics, status color, timestamp, sensor status and history chart | TT-3215-02, TT-3215-03, TT-3215-04, TT-3215-06, TT-3188-02, TT-3188-03 … (+23) | 276 | Covered |
| AC-04 | Environmental/device alert creation, recipient routing and notification delivery | TT-3188-06, TT-3188-09, TT-3195-11, TT-3196-07, TT-3216-02, TT-3187-06 … (+7) | 77 | Covered |
| AC-05 | Device control command lifecycle and immutable command log | TT-3188-10, TT-3195-10, TT-3197-01, TT-3197-02, TT-3197-03, TT-3197-04 … (+4) | 96 | Covered |
| AC-06 | Feeding, manual environment, mineral, siphon and productivity entry in allowed scope | TT-3216-03, TT-SMOKE, TT-INT-05, TT-FARMLOG | 21 | Covered |
| AC-07 | Report filters and Excel export scope enforcement | TT-3214-03, TT-NFR-PERF | 16 | Covered |
| AC-08 | Ticket creation with attachments and configured email delivery | TT-3195-12, TT-3196-08, TT-3216-04, TT-3198-03, TT-3198-04, TT-3198-05 … (+6) | 99 | Covered |
| AC-09 | Handbook article approval, versioning and reader visibility | — | 0 | Not in scope (NT-006) |
| AC-10 | Chatbot authorization, sources, confidence and image disclaimer | — | 0 | Not in scope (NT-001) |
| AC-11 | Mobile notifications, quick field entry, device control and offline cache/sync | TT-3214-06, TT-3211-06, TT-3212-10, TT-3213-07, TT-3215-06, TT-3195-13 … (+15) | 174 | Covered |
| AC-12 | Activity/audit logs for permissions, device control, crop close, threshold change and ticket close | TT-3214-07, TT-3213-06, TT-3197-07, TT-NFR-OPS, TT-FARMLOG | 34 | Covered |

### 17.4 Test task → requirement and results (filled during execution)

| Test task | Scope | User stories | AC | Requirements | Cases | PASS | FAIL | BLOCKED | Bugs | Evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| [TT-3214-01](test-tasks/TT-3214-01-role-mapping-and-internal-data.md) | #3214 §4.1 Role mapping and internal data | US-AU-004 | AC-02 | FR-01-004 | 10 | – | – | – | – | `test-reports/TT-3214-01/` |
| [TT-3214-02](test-tasks/TT-3214-02-navigation-page-titles-tables-and-detail.md) | #3214 §4.2 Navigation, page titles, tables and detail UI | US-AU-004 | AC-02 | FR-01-004 | 20 | – | – | – | – | `test-reports/TT-3214-02/` |
| [TT-3214-03](test-tasks/TT-3214-03-assignment-ticket-alert-report-and-output.md) | #3214 §4.3 Assignment, ticket, alert, report and output | US-AL-005, US-AU-006, US-RP-006, US-TK-004 | AC-01, AC-07 | FR-01-005, FR-04-005, FR-08-008, FR-09-004 | 15 | – | – | – | – | `test-reports/TT-3214-03/` |
| [TT-3214-04](test-tasks/TT-3214-04-logic-permission-and-backward-compatibility-preserved.md) | #3214 §4.4 Logic, permission and backward compatibility preserved | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | 19 | – | – | – | – | `test-reports/TT-3214-04/` |
| [TT-3214-05](test-tasks/TT-3214-05-consistency-spelling-and-wording.md) | #3214 §4.5 Consistency, spelling and wording | US-AU-004 | AC-02 | FR-01-004 | 10 | – | – | – | – | `test-reports/TT-3214-05/` |
| [TT-3214-06](test-tasks/TT-3214-06-responsive-and-localization.md) | #3214 §4.6 Responsive and localization | US-AU-004 | AC-02, AC-11 | NFR-12 | 8 | – | – | – | – | `test-reports/TT-3214-06/` |
| [TT-3214-07](test-tasks/TT-3214-07-error-handling-fallback-history-and-regression.md) | #3214 §4.7 Error handling, fallback, history and regression output | US-AU-008 | AC-12 | FR-01-008, NFR-13 | 10 | – | – | – | – | `test-reports/TT-3214-07/` |
| [TT-3211-01](test-tasks/TT-3211-01-access-rights-and-data-scope.md) | #3211 §4.1 Access rights and data scope | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | 8 | – | – | – | – | `test-reports/TT-3211-01/` |
| [TT-3211-02](test-tasks/TT-3211-02-layout-header-navigation-and-tabs.md) | #3211 §4.2 Layout, header, navigation and tabs | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | 12 | – | – | – | – | `test-reports/TT-3211-02/` |
| [TT-3211-03](test-tasks/TT-3211-03-member-search.md) | #3211 §4.3 Member search | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | 12 | – | – | – | – | `test-reports/TT-3211-03/` |
| [TT-3211-04](test-tasks/TT-3211-04-member-card-and-displayed-data.md) | #3211 §4.4 Member card and displayed data | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | 18 | – | – | – | – | `test-reports/TT-3211-04/` |
| [TT-3211-05](test-tasks/TT-3211-05-status-change-and-action-entry-points.md) | #3211 §4.5 Status change and action entry points | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | 10 | – | – | – | – | `test-reports/TT-3211-05/` |
| [TT-3211-06](test-tasks/TT-3211-06-loading-empty-state-refresh-and-errors.md) | #3211 §4.6 Loading, empty state, refresh and errors | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | 10 | – | – | – | – | `test-reports/TT-3211-06/` |
| [TT-3212-01](test-tasks/TT-3212-01-permission-opening-the-form-fixed-role.md) | #3212 §4.1 Permission, opening the form, fixed role | US-AU-004, US-NFR-001 | AC-01, AC-02 | FR-01-004, NFR-05 | 8 | – | – | – | – | `test-reports/TT-3212-01/` |
| [TT-3212-02](test-tasks/TT-3212-02-form-and-personal-information.md) | #3212 §4.2 Form and personal information | US-AU-004 | AC-02 | FR-01-004 | 7 | – | – | – | – | `test-reports/TT-3212-02/` |
| [TT-3212-03](test-tasks/TT-3212-03-personal-information-validation.md) | #3212 §4.3 Personal information validation | US-AU-004 | AC-02 | FR-01-004 | 12 | – | – | – | – | `test-reports/TT-3212-03/` |
| [TT-3212-04](test-tasks/TT-3212-04-choosing-the-channel-to-send-login.md) | #3212 §4.4 Choosing the channel to send login details | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | 10 | – | – | – | – | `test-reports/TT-3212-04/` |
| [TT-3212-05](test-tasks/TT-3212-05-pond-assignment-in-the-form.md) | #3212 §4.5 Pond assignment in the form | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | 12 | – | – | – | – | `test-reports/TT-3212-05/` |
| [TT-3212-06](test-tasks/TT-3212-06-creating-a-pond-assistant-account.md) | #3212 §4.6 Creating a pond assistant account | US-AU-004 | AC-02 | FR-01-004 | 12 | – | – | – | – | `test-reports/TT-3212-06/` |
| [TT-3212-07](test-tasks/TT-3212-07-delivery-content-and-deep-link.md) | #3212 §4.7 Delivery content and deep link | US-AU-003, US-AU-004 | AC-02 | FR-12-003 | 10 | – | – | – | – | `test-reports/TT-3212-07/` |
| [TT-3212-08](test-tasks/TT-3212-08-editing-a-pond-assistant.md) | #3212 §4.8 Editing a pond assistant | US-AU-004 | AC-02 | FR-01-004 | 10 | – | – | – | – | `test-reports/TT-3212-08/` |
| [TT-3212-09](test-tasks/TT-3212-09-resending-login-details-and-password-reset.md) | #3212 §4.9 Resending login details and password reset | US-AU-003 | AC-01 | FR-01-003 | 12 | – | – | – | – | `test-reports/TT-3212-09/` |
| [TT-3212-10](test-tasks/TT-3212-10-loading-conflict-session-and-recovery.md) | #3212 §4.10 Loading, conflict, session and recovery | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | 8 | – | – | – | – | `test-reports/TT-3212-10/` |
| [TT-3213-01](test-tasks/TT-3213-01-permission-and-data-scope.md) | #3213 §4.1 Permission and data scope | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | 8 | – | – | – | – | `test-reports/TT-3213-01/` |
| [TT-3213-02](test-tasks/TT-3213-02-pond-assignment.md) | #3213 §4.2 Pond assignment | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | 20 | – | – | – | – | `test-reports/TT-3213-02/` |
| [TT-3213-03](test-tasks/TT-3213-03-suspending-a-pond-assistant.md) | #3213 §4.3 Suspending a pond assistant | US-AU-005 | AC-01, AC-02 | FR-01-004 | 12 | – | – | – | – | `test-reports/TT-3213-03/` |
| [TT-3213-04](test-tasks/TT-3213-04-activating-a-pond-assistant.md) | #3213 §4.4 Activating a pond assistant | US-AU-005 | AC-02 | FR-01-004 | 10 | – | – | – | – | `test-reports/TT-3213-04/` |
| [TT-3213-05](test-tasks/TT-3213-05-deleting-a-pond-assistant.md) | #3213 §4.5 Deleting a pond assistant | US-AU-004, US-AU-005 | AC-02 | FR-01-004 | 12 | – | – | – | – | `test-reports/TT-3213-05/` |
| [TT-3213-06](test-tasks/TT-3213-06-state-sync-authorization-and-audit.md) | #3213 §4.6 State sync, authorization and audit | US-AU-006, US-AU-008 | AC-01, AC-12 | FR-01-008, NFR-13 | 10 | – | – | – | – | `test-reports/TT-3213-06/` |
| [TT-3213-07](test-tasks/TT-3213-07-loading-empty-state-retry-and-error.md) | #3213 §4.7 Loading, empty state, retry and error handling | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-004, NFR-11 | 9 | – | – | – | – | `test-reports/TT-3213-07/` |
| [TT-3215-01](test-tasks/TT-3215-01-access-role-and-data-scope.md) | #3215 §4.1 Access, role and data scope | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | 10 | – | – | – | – | `test-reports/TT-3215-01/` |
| [TT-3215-02](test-tasks/TT-3215-02-home-screen.md) | #3215 §4.2 Home screen | US-WM-001 | AC-03 | FR-03-001 | 15 | – | – | – | – | `test-reports/TT-3215-02/` |
| [TT-3215-03](test-tasks/TT-3215-03-farm-list-screen.md) | #3215 §4.3 Farm list screen | US-FP-007 | AC-03 | FR-02-001, FR-03-001 | 15 | – | – | – | – | `test-reports/TT-3215-03/` |
| [TT-3215-04](test-tasks/TT-3215-04-farm-detail-screen.md) | #3215 §4.4 Farm detail screen | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | 19 | – | – | – | – | `test-reports/TT-3215-04/` |
| [TT-3215-05](test-tasks/TT-3215-05-navigation-refresh-and-session.md) | #3215 §4.5 Navigation, refresh and session | US-AU-001, US-AU-002 | AC-01 | FR-01-007 | 10 | – | – | – | – | `test-reports/TT-3215-05/` |
| [TT-3215-06](test-tasks/TT-3215-06-loading-empty-state-error-and-data.md) | #3215 §4.6 Loading, empty state, error and data freshness | US-NFR-006, US-WM-001 | AC-03, AC-11 | FR-03-001, NFR-11 | 9 | – | – | – | – | `test-reports/TT-3215-06/` |
| [TT-3188-01](test-tasks/TT-3188-01-login-role-and-data-scope.md) | #3188 §4.1 Login, role and data scope | US-AU-001, US-AU-006, US-NFR-001 | AC-01 | FR-01-001, FR-01-005, NFR-05 | 8 | – | – | – | – | `test-reports/TT-3188-01/` |
| [TT-3188-02](test-tasks/TT-3188-02-layout-header-and-sections.md) | #3188 §4.2 Layout, header and sections | US-WM-001 | AC-03 | FR-03-001 | 8 | – | – | – | – | `test-reports/TT-3188-02/` |
| [TT-3188-03](test-tasks/TT-3188-03-overview-metrics.md) | #3188 §4.3 Overview metrics | US-WM-001 | AC-03 | FR-03-001 | 10 | – | – | – | – | `test-reports/TT-3188-03/` |
| [TT-3188-04](test-tasks/TT-3188-04-filter-by-farm.md) | #3188 §4.4 Filter by farm | US-WM-001 | AC-03 | FR-03-001 | 8 | – | – | – | – | `test-reports/TT-3188-04/` |
| [TT-3188-05](test-tasks/TT-3188-05-filter-by-time.md) | #3188 §4.5 Filter by time | US-WM-003 | AC-03 | FR-03-003 | 10 | – | – | – | – | `test-reports/TT-3188-05/` |
| [TT-3188-06](test-tasks/TT-3188-06-filter-by-status-and-combined-filters.md) | #3188 §4.6 Filter by status and combined filters | US-AL-003, US-WM-001 | AC-03, AC-04 | FR-03-001, FR-04-003 | 6 | – | – | – | – | `test-reports/TT-3188-06/` |
| [TT-3188-07](test-tasks/TT-3188-07-farm-health.md) | #3188 §4.7 Farm health | US-WM-001 | AC-03 | FR-03-001 | 8 | – | – | – | – | `test-reports/TT-3188-07/` |
| [TT-3188-08](test-tasks/TT-3188-08-ponds-needing-action.md) | #3188 §4.8 Ponds needing action | US-FP-007, US-WM-001 | AC-03 | FR-02-006, FR-03-001 | 8 | – | – | – | – | `test-reports/TT-3188-08/` |
| [TT-3188-09](test-tasks/TT-3188-09-alerts.md) | #3188 §4.9 Alerts | US-AL-003 | AC-04 | FR-04-003 | 8 | – | – | – | – | `test-reports/TT-3188-09/` |
| [TT-3188-10](test-tasks/TT-3188-10-device-status.md) | #3188 §4.10 Device status | US-IOT-001, US-WM-005 | AC-03, AC-05 | FR-03-005, FR-05-001 | 8 | – | – | – | – | `test-reports/TT-3188-10/` |
| [TT-3188-11](test-tasks/TT-3188-11-recent-activity.md) | #3188 §4.11 Recent activity | US-WM-001 | AC-03 | FR-03-001 | 8 | – | – | – | – | `test-reports/TT-3188-11/` |
| [TT-3188-12](test-tasks/TT-3188-12-detail-drawers.md) | #3188 §4.12 Detail drawers | US-WM-001 | AC-03 | FR-03-001 | 10 | – | – | – | – | `test-reports/TT-3188-12/` |
| [TT-3188-13](test-tasks/TT-3188-13-loading-empty-state-error-and-refresh.md) | #3188 §4.13 Loading, empty state, error and refresh | US-NFR-003, US-WM-001 | AC-03 | FR-03-001, NFR-01 | 8 | – | – | – | – | `test-reports/TT-3188-13/` |
| [TT-3195-01](test-tasks/TT-3195-01-permission-scope-and-navigation.md) | #3195 §4.1 Permission, scope and navigation | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | 8 | – | – | – | – | `test-reports/TT-3195-01/` |
| [TT-3195-02](test-tasks/TT-3195-02-navigation-and-pond-identification.md) | #3195 §4.2 Navigation and pond identification | US-FP-007 | AC-03 | FR-02-006 | 8 | – | – | – | – | `test-reports/TT-3195-02/` |
| [TT-3195-03](test-tasks/TT-3195-03-header-crop-and-overview.md) | #3195 §4.3 Header, crop and overview | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | 8 | – | – | – | – | `test-reports/TT-3195-03/` |
| [TT-3195-04](test-tasks/TT-3195-04-current-farming-cycle.md) | #3195 §4.4 Current farming cycle | US-FP-003, US-FP-004 | AC-02 | FR-02-003, FR-03-007 | 10 | – | – | – | – | `test-reports/TT-3195-04/` |
| [TT-3195-05](test-tasks/TT-3195-05-water-quality-indicators.md) | #3195 §4.5 Water quality indicators | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | 16 | – | – | – | – | `test-reports/TT-3195-05/` |
| [TT-3195-06](test-tasks/TT-3195-06-devices-and-displayed-status.md) | #3195 §4.6 Devices and displayed status | US-IOT-001, US-WM-005 | AC-03 | FR-03-005, FR-05-001 | 8 | – | – | – | – | `test-reports/TT-3195-06/` |
| [TT-3195-07](test-tasks/TT-3195-07-renaming-a-device.md) | #3195 §4.7 Renaming a device | US-FP-006 | AC-02 | FR-02-005 | 10 | – | – | – | – | `test-reports/TT-3195-07/` |
| [TT-3195-08](test-tasks/TT-3195-08-adding-a-device.md) | #3195 §4.8 Adding a device | US-FP-006 | AC-02 | FR-02-005 | 12 | – | – | – | – | `test-reports/TT-3195-08/` |
| [TT-3195-09](test-tasks/TT-3195-09-deleting-a-device-by-swiping-left.md) | #3195 §4.9 Deleting a device by swiping left | US-FP-006 | AC-02 | FR-02-005 | 12 | – | – | – | – | `test-reports/TT-3195-09/` |
| [TT-3195-10](test-tasks/TT-3195-10-sensor-calibration-and-related-section.md) | #3195 §4.10 Sensor calibration and related section | US-IOT-001 | AC-05 | FR-05-001 | 5 | – | – | – | – | `test-reports/TT-3195-10/` |
| [TT-3195-11](test-tasks/TT-3195-11-alerts-and-incidents.md) | #3195 §4.11 Alerts and incidents | US-AL-003, US-AL-004 | AC-04 | FR-04-003 | 8 | – | – | – | – | `test-reports/TT-3195-11/` |
| [TT-3195-12](test-tasks/TT-3195-12-incident-ticket.md) | #3195 §4.12 Incident / ticket | US-TK-003 | AC-08 | FR-09-003 | 7 | – | – | – | – | `test-reports/TT-3195-12/` |
| [TT-3195-13](test-tasks/TT-3195-13-loading-refresh-error-and-sync.md) | #3195 §4.13 Loading, refresh, error and sync | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | 8 | – | – | – | – | `test-reports/TT-3195-13/` |
| [TT-3196-01](test-tasks/TT-3196-01-permission-and-data-scope.md) | #3196 §4.1 Permission and data scope | US-AU-006, US-AU-007, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | 8 | – | – | – | – | `test-reports/TT-3196-01/` |
| [TT-3196-02](test-tasks/TT-3196-02-navigation-and-header.md) | #3196 §4.2 Navigation and header | US-FP-007 | AC-03 | FR-02-006 | 8 | – | – | – | – | `test-reports/TT-3196-02/` |
| [TT-3196-03](test-tasks/TT-3196-03-pond-identification-and-overall-status.md) | #3196 §4.3 Pond identification and overall status | US-FP-003, US-FP-007 | AC-03 | FR-02-006 | 8 | – | – | – | – | `test-reports/TT-3196-03/` |
| [TT-3196-04](test-tasks/TT-3196-04-current-farming-cycle.md) | #3196 §4.4 Current farming cycle | US-FP-003 | AC-03 | FR-02-003, FR-03-007 | 10 | – | – | – | – | `test-reports/TT-3196-04/` |
| [TT-3196-05](test-tasks/TT-3196-05-water-quality-indicators.md) | #3196 §4.5 Water quality indicators | US-WM-002, US-WM-004 | AC-03 | FR-03-002, FR-03-004 | 16 | – | – | – | – | `test-reports/TT-3196-05/` |
| [TT-3196-06](test-tasks/TT-3196-06-devices.md) | #3196 §4.6 Devices | US-IOT-001, US-WM-005 | AC-03 | FR-03-005, FR-05-001 | 10 | – | – | – | – | `test-reports/TT-3196-06/` |
| [TT-3196-07](test-tasks/TT-3196-07-active-alerts.md) | #3196 §4.7 Active alerts | US-AL-003, US-AL-004 | AC-04 | FR-04-003, FR-04-004 | 10 | – | – | – | – | `test-reports/TT-3196-07/` |
| [TT-3196-08](test-tasks/TT-3196-08-related-incidents-tickets.md) | #3196 §4.8 Related incidents / tickets | US-TK-003, US-TK-006 | AC-08 | FR-09-003, FR-09-006 | 9 | – | – | – | – | `test-reports/TT-3196-08/` |
| [TT-3196-09](test-tasks/TT-3196-09-loading-refresh-and-faulty-data.md) | #3196 §4.9 Loading, refresh and faulty data | US-NFR-006, US-WM-005 | AC-03, AC-11 | FR-03-005, NFR-11 | 10 | – | – | – | – | `test-reports/TT-3196-09/` |
| [TT-3216-01](test-tasks/TT-3216-01-access-authorization-and-data-scope.md) | #3216 §4.1 Access, authorization and data scope | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | 10 | – | – | – | – | `test-reports/TT-3216-01/` |
| [TT-3216-02](test-tasks/TT-3216-02-pond-detail-alerts-tab.md) | #3216 §4.2 Pond detail – Alerts tab | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | 17 | – | – | – | – | `test-reports/TT-3216-02/` |
| [TT-3216-03](test-tasks/TT-3216-03-pond-detail-feeding-tab.md) | #3216 §4.3 Pond detail – Feeding tab | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | 16 | – | – | – | – | `test-reports/TT-3216-03/` |
| [TT-3216-04](test-tasks/TT-3216-04-incident-list-and-lifecycle.md) | #3216 §4.4 Incident list and lifecycle | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | 18 | – | – | – | – | `test-reports/TT-3216-04/` |
| [TT-3216-05](test-tasks/TT-3216-05-profile-screen.md) | #3216 §4.5 Profile screen | US-AU-002 | AC-01 | FR-01-002 | 6 | – | – | – | – | `test-reports/TT-3216-05/` |
| [TT-3216-06](test-tasks/TT-3216-06-loading-empty-error-freshness-and-recovery.md) | #3216 §4.6 Loading, empty, error, freshness and recovery | US-NFR-006 | AC-11 | NFR-11 | 9 | – | – | – | – | `test-reports/TT-3216-06/` |
| [TT-3197-01](test-tasks/TT-3197-01-permission-and-scope-of-actions.md) | #3197 §4.1 Permission and scope of actions | US-IOT-002, US-NFR-001 | AC-01, AC-05 | FR-05-002, NFR-05 | 8 | – | – | – | – | `test-reports/TT-3197-01/` |
| [TT-3197-02](test-tasks/TT-3197-02-device-display-and-control-status.md) | #3197 §4.2 Device display and control status | US-IOT-001 | AC-05 | FR-05-001 | 16 | – | – | – | – | `test-reports/TT-3197-02/` |
| [TT-3197-03](test-tasks/TT-3197-03-confirmation-modal-and-manual-command.md) | #3197 §4.3 Confirmation modal and manual command | US-IOT-002, US-IOT-003 | AC-05 | FR-05-002, FR-05-003 | 10 | – | – | – | – | `test-reports/TT-3197-03/` |
| [TT-3197-04](test-tasks/TT-3197-04-auto-mode-and-manual-override.md) | #3197 §4.4 Auto mode and manual override | US-IOT-004, US-IOT-007 | AC-05 | FR-05-004, FR-05-007 | 6 | – | – | – | – | `test-reports/TT-3197-04/` |
| [TT-3197-05](test-tasks/TT-3197-05-sensor-calibration-modal.md) | #3197 §4.5 Sensor calibration modal | US-IOT-001 | AC-05 | FR-05-001 | 8 | – | – | – | – | `test-reports/TT-3197-05/` |
| [TT-3197-06](test-tasks/TT-3197-06-calibration-value-validation.md) | #3197 §4.6 Calibration value validation | US-IOT-001 | AC-05 | FR-05-001 | 15 | – | – | – | – | `test-reports/TT-3197-06/` |
| [TT-3197-07](test-tasks/TT-3197-07-running-calibration-and-refreshing-data.md) | #3197 §4.7 Running calibration and refreshing data | US-IOT-001, US-IOT-003 | AC-05, AC-12 | FR-05-001, FR-05-003 | 12 | – | – | – | – | `test-reports/TT-3197-07/` |
| [TT-3197-08](test-tasks/TT-3197-08-loading-error-session-and-recovery.md) | #3197 §4.8 Loading, error, session and recovery | US-IOT-006, US-NFR-006 | AC-05, AC-11 | FR-05-006, NFR-11 | 8 | – | – | – | – | `test-reports/TT-3197-08/` |
| [TT-3198-01](test-tasks/TT-3198-01-scope-data-loading-and-screen-preserved.md) | #3198 §4.1 Scope, data loading and screen preserved | US-AU-006, US-NFR-001 | AC-01 | NFR-05 | 8 | – | – | – | – | `test-reports/TT-3198-01/` |
| [TT-3198-02](test-tasks/TT-3198-02-devices-and-sensors-section-and-online.md) | #3198 §4.2 Devices & Sensors section and online overview | US-IOT-001, US-WM-005 | AC-03 | FR-03-005, FR-05-001 | 14 | – | – | – | – | `test-reports/TT-3198-02/` |
| [TT-3198-03](test-tasks/TT-3198-03-opening-the-modal-and-device-context.md) | #3198 §4.3 Opening the modal and device context | US-TK-001 | AC-08 | FR-09-001 | 12 | – | – | – | – | `test-reports/TT-3198-03/` |
| [TT-3198-04](test-tasks/TT-3198-04-validation-of-incident-type-title-severity.md) | #3198 §4.4 Validation of incident type, title, severity and description | US-TK-001 | AC-08 | FR-09-001 | 14 | – | – | – | – | `test-reports/TT-3198-04/` |
| [TT-3198-05](test-tasks/TT-3198-05-attached-photos.md) | #3198 §4.5 Attached photos | US-TK-002 | AC-08 | FR-09-002 | 12 | – | – | – | – | `test-reports/TT-3198-05/` |
| [TT-3198-06](test-tasks/TT-3198-06-submitting-the-report-and-linking-the.md) | #3198 §4.6 Submitting the report and linking the ticket | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | 14 | – | – | – | – | `test-reports/TT-3198-06/` |
| [TT-3198-07](test-tasks/TT-3198-07-cancel-close-modal-and-refresh-error.md) | #3198 §4.7 Cancel, close modal and refresh / error | US-TK-001 | AC-08 | FR-09-001 | 8 | – | – | – | – | `test-reports/TT-3198-07/` |
| [TT-3187-01](test-tasks/TT-3187-01-access-to-notification-list-and-settings.md) | #3187 §4.1 Access to Notification List and Settings | US-NO-003 | AC-11 | FR-12-004 | 10 | – | – | – | – | `test-reports/TT-3187-01/` |
| [TT-3187-02](test-tasks/TT-3187-02-global-notifications-switch.md) | #3187 §4.2 Global notifications switch | US-NO-002 | AC-11 | FR-12-005 | 8 | – | – | – | – | `test-reports/TT-3187-02/` |
| [TT-3187-03](test-tasks/TT-3187-03-settings-per-notification-category.md) | #3187 §4.3 Settings per notification category | US-NO-002 | AC-11 | FR-12-005 | 12 | – | – | – | – | `test-reports/TT-3187-03/` |
| [TT-3187-04](test-tasks/TT-3187-04-do-not-disturb-time-window.md) | #3187 §4.4 Do-not-disturb time window | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | 16 | – | – | – | – | `test-reports/TT-3187-04/` |
| [TT-3187-05](test-tasks/TT-3187-05-saving-sync-and-when-settings-take.md) | #3187 §4.5 Saving, sync and when settings take effect | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | 10 | – | – | – | – | `test-reports/TT-3187-05/` |
| [TT-3187-06](test-tasks/TT-3187-06-push-delivery-and-recipient-evaluation.md) | #3187 §4.6 Push delivery and recipient evaluation | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | 16 | – | – | – | – | `test-reports/TT-3187-06/` |
| [TT-3187-07](test-tasks/TT-3187-07-notification-list-and-existing-actions-preserved.md) | #3187 §4.7 Notification List and existing actions preserved | US-NFR-001, US-NO-001, US-NO-003 | AC-01, AC-11 | FR-12-004, NFR-05 | 11 | – | – | – | – | `test-reports/TT-3187-07/` |
| [TT-3187-08](test-tasks/TT-3187-08-loading-errors-and-sync.md) | #3187 §4.8 Loading, errors and sync | US-NFR-006, US-NO-003 | AC-11 | FR-12-004, NFR-11 | 8 | – | – | – | – | `test-reports/TT-3187-08/` |
| [TT-SMOKE](test-tasks/TT-SMOKE-smoke-app-review-flows-every-build.md) | Smoke – App Review flows (every build) | US-AL-003, US-AU-001, US-FD-001, US-FP-003, US-FP-004, US-FP-007, US-IOT-001, US-LOG-001, US-TK-001, US-TK-005, US-WM-002 | AC-01, AC-02, AC-03, AC-04, AC-06, AC-08 | FR-01-001, FR-02-003, FR-02-006, FR-03-002, FR-04-003, FR-05-001, FR-06-001, FR-07-001, FR-09-001, FR-09-005 | 8 | – | – | – | – | `test-reports/TT-SMOKE/` |
| [TT-NFR-PERF](test-tasks/TT-NFR-PERF-nfr-performance-and-delivery-time.md) | NFR – performance and delivery time | US-NFR-003, US-NFR-004, US-NFR-005, US-NO-001, US-NO-002, US-RP-006, US-WM-001, US-WM-003 | AC-03, AC-04, AC-07, AC-11 | FR-08-008, NFR-01, NFR-02, NFR-03, NFR-09 | 4 | – | – | – | – | `test-reports/TT-NFR-PERF/` |
| [TT-NFR-SEC](test-tasks/TT-NFR-SEC-nfr-security-and-data-isolation.md) | NFR – security and data isolation | US-AU-004, US-AU-006, US-NFR-001, US-NFR-002, US-RP-006, US-TK-002 | AC-01, AC-08 | FR-09-002, NFR-04, NFR-05, NFR-06, NFR-10 | 4 | – | – | – | – | `test-reports/TT-NFR-SEC/` |
| [TT-NFR-OPS](test-tasks/TT-NFR-OPS-nfr-offline-sync-and-audit-log.md) | NFR – offline sync and audit log | US-AU-008, US-FD-001, US-IOT-003, US-NFR-006 | AC-11, AC-12 | FR-01-008, NFR-11, NFR-13 | 2 | – | – | – | – | `test-reports/TT-NFR-OPS/` |
| [TT-INT-01](test-tasks/TT-INT-01-metric-out-of-range-alert-notification.md) | Metric out of range → alert → notification to the right roles → escalation after T1 | US-AL-001, US-AL-006, US-NO-001 | AC-04 | FR-04-001, FR-04-006, FR-12-001 | 1 | – | – | – | – | `test-reports/TT-INT-01/` |
| [TT-INT-02](test-tasks/TT-INT-02-device-offline-notification-escalation-after-t2.md) | Device offline → notification → escalation after T2 | US-AL-002, US-WM-005 | AC-04 | FR-03-005, FR-04-002 | 1 | – | – | – | – | `test-reports/TT-INT-02/` |
| [TT-INT-03](test-tasks/TT-INT-03-incident-report-assign-update-close-reporter.md) | Incident: report → assign → update → close → reporter notified | US-TK-001, US-TK-004, US-TK-005 | AC-08 | FR-09-001, FR-09-004, FR-09-005 | 1 | – | – | – | – | `test-reports/TT-INT-03/` |
| [TT-INT-04](test-tasks/TT-INT-04-assign-a-pond-to-an-assistant.md) | Assign a pond to an assistant → they see only that pond | US-AU-006, US-AU-007 | AC-01 | FR-01-005 | 1 | – | – | – | – | `test-reports/TT-INT-04/` |
| [TT-INT-05](test-tasks/TT-INT-05-record-on-the-app-visible-on.md) | Record on the app → visible on the web; read status in sync | US-LOG-001, US-NO-003 | AC-06, AC-11 | FR-07-001, FR-12-004 | 1 | – | – | – | – | `test-reports/TT-INT-05/` |
| [TT-INT-06](test-tasks/TT-INT-06-tapping-a-push-after-losing-permission.md) | Tapping a push after losing permission does not open the detail | US-NO-002 | AC-01, AC-11 | FR-12-002 | 1 | – | – | – | – | `test-reports/TT-INT-06/` |
| [TT-THRESHOLD](test-tasks/TT-THRESHOLD-water-quality-alert-thresholds-boundary-values.md) | Water-quality alert thresholds (boundary values) | US-AL-001, US-SC-001, US-WM-002 | AC-02, AC-03, AC-04 | FR-03-002, FR-04-001, FR-13-001 | 7 | – | – | – | – | `test-reports/TT-THRESHOLD/` |
| [TT-SESSION](test-tasks/TT-SESSION-session-and-token-expiry.md) | Session and token expiry | US-AU-009, US-NFR-002 | AC-01 | FR-01-007, NFR-06 | 1 | – | – | – | – | `test-reports/TT-SESSION/` |
| [TT-INT-07](test-tasks/TT-INT-07-device-offline-time-threshold-at-the.md) | Device offline-time threshold at the boundary | US-AL-002, US-WM-005 | AC-04 | FR-03-005, FR-04-002 | 1 | – | – | – | – | `test-reports/TT-INT-07/` |
| [TT-INT-08](test-tasks/TT-INT-08-an-out-of-scope-device-going.md) | An out-of-scope device going offline does not notify out-of-scope users | US-AL-002, US-NFR-001 | AC-01, AC-04 | FR-04-002, NFR-05 | 1 | – | – | – | – | `test-reports/TT-INT-08/` |
| [TT-INT-09](test-tasks/TT-INT-09-assigning-an-incident-to-an-invalid.md) | Assigning an incident to an invalid person is rejected | US-TK-004 | AC-01, AC-08 | FR-09-004 | 1 | – | – | – | – | `test-reports/TT-INT-09/` |
| [TT-FARMLOG](test-tasks/TT-FARMLOG-manual-farming-log-limits-and-closed.md) | Manual farming log: limits and closed-crop protection | US-FP-005, US-LOG-001, US-LOG-005 | AC-01, AC-06, AC-12 | FR-02-007, FR-07-001, FR-07-006 | 3 | – | – | – | – | `test-reports/TT-FARMLOG/` |

---

## Appendix A – Cases added in v2.0 (43)

| Group | Cases | Test task | Gap closed |
|---|---|---|---|
| Ticket sections | TC-3214-LOGIC-19, TC-3212-AUTH-08, TC-3195-INCIDENT-07, TC-3196-INCIDENT-09, TC-3187-LIST-11 | TT-3214-04, TT-3212-01, TT-3195-12, TT-3196-08, TT-3187-07 | P0 sections without a boundary or negative case |
| Smoke | TC-SM-01…08 | TT-SMOKE | App Review flows had no case |
| NFR | TC-NFR-01…10 | TT-NFR-PERF, -SEC, -OPS | Measurable NFRs had no case |
| Integration | TC-INT-01…09 | TT-INT-01…09 | Cross-module flows; US-AL-002, US-TK-004 lacked boundary / negative cases |
| Threshold | TC-THR-01…07 | TT-THRESHOLD | Water thresholds; US-AL-001, US-SC-001 lacked negative cases |
| Security | TC-SEC-01 | TT-SESSION | US-AU-009 / US-NFR-002 lacked a boundary case |
| Farming log | TC-LOG-01…03 | TT-FARMLOG | US-LOG-001, US-FP-005 lacked boundary / negative cases |

## Appendix B – Checklist review of this plan

The team checklist `Test_Plan_IEEE_829_Checklist.xlsx` was adapted (TL-5): Part A its 18 items, Part B the self-check items of `TestCase_RTM_IEEE_829_Prompt.md`, Part C AquaX-specific checks. Full table with evidence: `AQX-TP-001_Checklist-Review_v2.1.xlsx`. The reviewer is the plan author; the QA Lead repeats the review independently.

| Part | Items | Pass | Partial | Fail |
|---|---|---|---|---|
| A. IEEE 829 test plan (team checklist) | 18 | 15 | 3 | 0 |
| B. Test cases and RTM (template self-check + RTM in plan) | 7 | 5 | 2 | 0 |
| C. AquaX-specific | 10 | 7 | 3 | 0 |
| **Total** | **35** | **27** | **8** | **0** |

Partial items, each with an owner and a due date:

| # | Item | Why Partial | Owner, due |
|---|---|---|---|
| A12 | Responsibilities | Names are TBD | PM, 2026-12-02 |
| A13 | Staffing & training | Second tester not confirmed | PM, 2026-12-02 |
| A16 | Schedule | Phase split and holidays not confirmed | PM, 2026-12-02 |
| B3 | Concrete data in every case | 674 cases have no data-set code; codes outside "Quy ước" are undefined | Tester / BA (Q-19), 2026-12-04 |
| B4 | Observable expected result, one behaviour per case | 42 expected results are vague; 192 cases are compound (run as -a / -b rows, §6.8) | Tester, 2026-12-11 |
| C2 | Story / AC IDs confirmed | 26 sections Partial; FR mapping proposed by the tester | BA (Q-16, Q-19), 2026-12-04 |
| C8 | Executed cases have evidence | 10 #3187 results copied from the team file have no evidence; re-run in TT-3187-* | Tester, 2026-12-04 |
| C9 | NFR scope decided | NFR-08, NFR-14 undecided | QA Lead, 2026-12-04 |

The v2.0 review finding "the test plan does not show the RTM" is closed by §17 (item B7).

## Appendix C – Data-set codes

From the team case file, sheet "Quy ước" (applies to #3215, ASM-003): U1 active pond assistant with P1, P2 of F1 · U2 partial assignment · U3 no assignment · U4 not a pond assistant or no permission · U5 deactivated or session expired · F1 farm in U1's scope · F2 farm with no pond assigned to U1 · F3 farm outside U1's scope · P1 / P2 assigned ponds of F1 · P3 pond not assigned to U1 · H1 Home data of P1 / P2 · H2 adds P3 data for leakage checks · D1 farm card data · D2 farm detail with P1 / P2.

Codes used in other tickets (O1, O2, S1–S4, T1, T2, A1–A5, C1–C6, D3, D4, I1–I4, W1, W2, X1, E1, E2, P4) are defined per ticket and must be written into the data glossary (T-02, Q-19). The glossary is in `test-tasks/README.md` (Data codes); section 3 of each task file gives the meaning and the account env keys, and marks codes still undefined.

## Appendix D – Checklist before closing the round

| # | Check | Done |
|---|---|---|
| D1 | Every task in §17.4 has a verdict; no case NOT RUN without a reason | ☐ |
| D2 | P0 100 % PASS (or each FAIL accepted in writing by the PM); P1 ≥ 95 % (§7.2) | ☐ |
| D3 | `python3 -I tools/report-lint.py --all` shows no error | ☐ |
| D4 | Every FAIL has a bug ID; every BLOCKED has a reason and an owner | ☐ |
| D5 | Fixed bugs retested; related BLOCKED cases re-run | ☐ |
| D6 | TT-SMOKE PASS on the final build; build number in every report | ☐ |
| D7 | Evidence packs uploaded to the team folder; no screenshot, video, trace or secret in git | ☐ |
| D8 | The 17 unclassified Bugs List rows classified by the BA (Q-15) | ☐ |
| D9 | Test Summary Report with §9.1 metrics sent to the PM and the BA | ☐ |
| D10 | Test data `QA-…` removed or kept on purpose; temporary accounts disabled | ☐ |

## Appendix E – Status definitions

Case status (in `test-report.md` and §17.4):

| Status | Meaning |
|---|---|
| PASS | Every step's actual result matches its expected result, and every V-code file exists |
| FAIL | At least one step differs; bug ID recorded (§6.10) |
| BLOCKED | Cannot run: missing account or data, open BA question, blocking bug, environment down; reason recorded. A failing helper script is not a reason (§6.3) |
| N/A | BA confirmed the case is out of scope; reason recorded |
| NOT RUN | Not run yet |

Task status (task file header and `test-tasks/README.md`):

| Status | Meaning |
|---|---|
| pending | Not started |
| in_progress | Started; some cases have a verdict |
| done | Every case has a verdict and `test-reports/<Task-ID>/` is complete |
| blocked | The whole task cannot run; reason recorded |
