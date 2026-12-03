# TT-3198-06 — #3198 §4.6 Submitting the report and linking the ticket

| Item | Value |
|---|---|
| Test task | **TT-3198-06** · 14 cases |
| Source | Ticket #3198 – Fault report from a device, photo attachments · §4.6 Submitting the report and linking the ticket · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 8 · P1 6 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3198-06/` |
| Traceability | US-TK-001, US-TK-007 · AC-08 · FR-09-001, FR-09-007 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **submitting the report and linking the ticket** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- D1: defined by ticket #3198 test data (Test plan Q-19)
- A1: defined by ticket #3198 test data (Test plan Q-19)
- A2: defined by ticket #3198 test data (Test plan Q-19)
- D2: defined by ticket #3198 test data (Test plan Q-19)
- U1: defined by ticket #3198 test data (Test plan Q-19)
- D3: defined by ticket #3198 test data (Test plan Q-19)
- P1: defined by ticket #3198 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-CREATE-01 | Happy | P0 | 1. Fill in a valid form for D1 with no photos and tap "Gửi phiếu" once. | Exactly one ticket/incident is created. | `screenshots/01-create-01-fill-in-a-valid-form.png` |
| 2 | TC-3198-CREATE-02 | Happy | P0 | 1. Fill in a valid form for D2 with A1/A2. | The ticket has the correct farm/pond/device D2, issue, title, severity, description and attachments. | `screenshots/02-create-02-fill-in-a-valid-form.png` |
| 3 | TC-3198-CREATE-03 | Happy/API | P0 | 1. Check the ticket after creation.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The requester is the logged-in U1; creation time and initial status follow the workflow. | `screenshots/03-create-03-check-the-ticket-after-creation.png`<br>`attachments/04-create-03-api-response.json` |
| 4 | TC-3198-CREATE-04 | Happy | P1 | 1. Check the button while the create request is pending. | "Gửi phiếu" shows loading/disabled; no double submit. | `attachments/05-create-04-check-the-button-while-the.json` |
| 5 | TC-3198-CREATE-05 | Edge | P0 | 1. Double-tap "Gửi phiếu" or retry after a timeout when the first request succeeded. | Only one ticket is created (idempotent); no duplicate attachments/tickets. | `attachments/06-create-05-double-tap-gui-phieu-or.json` |
| 6 | TC-3198-CREATE-06 | Negative | P1 | 1. The create API returns validation/permission/5xx. | The modal keeps the entered data, shows an error, does not report fake success and allows retry where suitable. | `attachments/07-create-06-the-create-api-returns-validation.json` |
| 7 | TC-3198-CREATE-07 | Edge | P0 | 1. The server creates the ticket but the response is lost. | The app does not resubmit immediately; it checks request status/idempotency before retry. | `screenshots/08-create-07-the-server-creates-the-ticket.png` |
| 8 | TC-3198-CREATE-08 | Happy | P1 | 1. After a successful create, check the UI. | A success message shows; the modal closes or moves to a success state per design. | `screenshots/09-create-08-after-a-successful-create-check.png` |
| 9 | TC-3198-CREATE-09 | Happy | P1 | 1. The screen has an incident section/list; check it after create. | The new ticket appears or the count/list refreshes correctly, linked to the correct device/pond. | `screenshots/10-create-09-the-screen-has-an-incident.png` |
| 10 | TC-3198-CREATE-10 | Negative | P0 | 1. D3 becomes unavailable just before submit. | The backend rejects the create; no ticket is created for a device out of scope/no longer existing. | `screenshots/11-create-10-d3-becomes-unavailable-just-before.png` |
| 11 | TC-3198-CREATE-11 | Negative | P0 | 1. Choose device D1 but the request sends a different pondId/P1 or a wrong farmId. | The backend validates the hierarchy and rejects it; no wrong-context ticket is saved. | `attachments/12-create-11-choose-device-d1-but-the.json` |
| 12 | TC-3198-CREATE-12 | Happy | P1 | 1. Check a ticket without photos and a ticket with photos. | Both can be created when required fields are valid; optional attachments do not block a ticket without photos. | `screenshots/13-create-12-check-a-ticket-without-photos.png` |
| 13 | TC-3198-CREATE-13 | Negative/Security | P0 | 1. Check logs/DB/responses after create. | No sensitive data exposed outside policy; requester/context/audit are saved correctly. | `screenshots/14-create-13-check-logs-db-responses-after.png` |
| 14 | TC-3198-CREATE-14 | Edge | P1 | 1. The backend returns different initial ticket statuses depending on workflow config. | The UI shows the backend status; it does not assign Closed/Resolved just because creation succeeded. | `screenshots/15-create-14-the-backend-returns-different-initial.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3198-CREATE-01 | Exactly one ticket/incident is created. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3198-CREATE-02 | The ticket has the correct farm/pond/device D2, issue, title, severity, description and attachments. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3198-CREATE-03 | The requester is the logged-in U1; creation time and initial status follow the workflow. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3198-CREATE-04 | "Gửi phiếu" shows loading/disabled; no double submit. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-CREATE-05 | Only one ticket is created (idempotent); no duplicate attachments/tickets. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3198-CREATE-06 | The modal keeps the entered data, shows an error, does not report fake success and allows retry where suitable. | P1 – main flow / key acceptance criterion |
| 7 | TC-3198-CREATE-07 | The app does not resubmit immediately; it checks request status/idempotency before retry. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3198-CREATE-08 | A success message shows; the modal closes or moves to a success state per design. | P1 – main flow / key acceptance criterion |
| 9 | TC-3198-CREATE-09 | The new ticket appears or the count/list refreshes correctly, linked to the correct device/pond. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-CREATE-10 | The backend rejects the create; no ticket is created for a device out of scope/no longer existing. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3198-CREATE-11 | The backend validates the hierarchy and rejects it; no wrong-context ticket is saved. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3198-CREATE-12 | Both can be created when required fields are valid; optional attachments do not block a ticket without photos. | P1 – main flow / key acceptance criterion |
| 13 | TC-3198-CREATE-13 | No sensitive data exposed outside policy; requester/context/audit are saved correctly. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3198-CREATE-14 | The UI shows the backend status; it does not assign Closed/Resolved just because creation succeeded. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3198-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3198-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3198-06/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3198-06/
├── test-report.md
├── video/TT-3198-06.mp4
├── attachments/
│   ├── 04-create-03-api-response.json
│   ├── 05-create-04-check-the-button-while-the.json
│   ├── 06-create-05-double-tap-gui-phieu-or.json
│   └── ...
└── screenshots/
    ├── 01-create-01-fill-in-a-valid-form.png
    ├── 02-create-02-fill-in-a-valid-form.png
    ├── 03-create-03-check-the-ticket-after-creation.png
    └── ...
```

Every file the task must produce (10 screenshots, 5 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 14 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3198-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-CREATE-01 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-02 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-03 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-04 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-05 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-06 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-07 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-08 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-09 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-10 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-11 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-12 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-13 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |
| TC-3198-CREATE-14 | US-TK-001, US-TK-007 | AC-08 | FR-09-001, FR-09-007 | Direct |

Story and AC text:

- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **US-TK-007** — As the technical team, I want email notification on ticket creation/escalation, so that issues are not missed.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3198-06/test-report.md`)

```markdown
# Test Report — TT-3198-06: #3198 §4.6 Submitting the report and linking the ticket

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 14)
- **Video:** video/TT-3198-06.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3198-CREATE-01 | … | Exactly one ticket/incident is created.… | … | PASS | screenshots/01-create-01-fill-in-a-valid-form.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
