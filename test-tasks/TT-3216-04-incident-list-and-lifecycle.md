# TT-3216-04 — #3216 §4.4 Incident list and lifecycle

| Item | Value |
|---|---|
| Test task | **TT-3216-04** · 18 cases |
| Source | Ticket #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile · §4.4 Incident list and lifecycle · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 6 · P1 11 · P2 1) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3216-04/` |
| Traceability | US-TK-003, US-TK-005 · AC-08 · FR-09-003, FR-09-005 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **incident list and lifecycle** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- P2: defined by ticket #3216 test data (Test plan Q-19)
- P3: defined by ticket #3216 test data (Test plan Q-19)
- U1: defined by ticket #3216 test data (Test plan Q-19)
- I1: defined by ticket #3216 test data (Test plan Q-19)
- P1: defined by ticket #3216 test data (Test plan Q-19)
- I2: defined by ticket #3216 test data (Test plan Q-19)
- I3: defined by ticket #3216 test data (Test plan Q-19)
- U2: defined by ticket #3216 test data (Test plan Q-19)
- I4: defined by ticket #3216 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-INC-01 | Happy/UI | P0 | 1. Open the "Sự cố" (incidents) area as U1. | The list shows only incidents/tickets in U1's permitted scope. No tickets of P2/P3. | `screenshots/01-inc-01-open-the-su-co-incidents.png` |
| 2 | TC-3216-INC-02 | Happy/UI | P2 | 1. Filter the list by status, severity, pond, device, assignee or SLA if supported. | Results match the filter. Clearing the filter restores the correct in-scope list. | `screenshots/02-inc-02-filter-the-list-by-status.png` |
| 3 | TC-3216-INC-03 | Happy/UI | P1 | 1. Open I1 or a valid ticket from the list. | The detail shows the correct code, pond/device/issue, title, description, attachments, status, timeline, handler and SLA if any. | `screenshots/03-inc-03-open-i1-or-a-valid.png` |
| 4 | TC-3216-INC-04 | Happy/UI | P1 | 1. From P1's detail, tap "Tạo mới sự cố" (new incident). | The form opens with P1 preselected as the pond context. The user cannot switch to an unassigned pond. | `screenshots/04-inc-04-from-p1-s-detail-tap.png` |
| 5 | TC-3216-INC-05 | Happy/UI | P1 | 1. From the incident list, tap create new.<br>2. Open the pond dropdown. | Only P1 and currently assigned ponds can be chosen. P2/P3 do not appear and cannot be chosen by editing the request. | `screenshots/05-inc-05-from-the-incident-list-tap.png`<br>`screenshots/06-inc-05-open-the-pond-dropdown.png` |
| 6 | TC-3216-INC-06 | Negative/UI | P1 | 1. Leave title, description, pond context or another required field empty in turn and submit. | Submit is blocked. Errors show at the fields. No ticket is created. | `screenshots/07-inc-06-leave-title-description-pond-context.png` |
| 7 | TC-3216-INC-07 | Happy/E2E | P1 | 1. Create an incident with a valid pond, a valid linked device/issue if any, and no attachment. | Created successfully. Optional links are saved when given and cause no errors when left empty. | `screenshots/08-inc-07-create-an-incident-with-a.png` |
| 8 | TC-3216-INC-08 | Happy/E2E | P1 | 1. Attach a valid file within the module limits, then create the incident. | The file uploads, shows correctly in the form/detail and is linked to the right ticket. | `screenshots/09-inc-08-attach-a-valid-file-within.png` |
| 9 | TC-3216-INC-09 | Edge/UI | P1 | 1. Upload a wrong file type, an oversized file, an upload with a network error; remove the failed file and retry with a valid one. | The bad file is detected. The user can remove/retry per design. The ticket is not submitted with a broken attachment if attachments are required. | `screenshots/10-inc-09-upload-a-wrong-file-type.png` |
| 10 | TC-3216-INC-10 | Happy/E2E | P1 | 1. Submit a valid incident once.<br>2. Check the detail, list and audit. | The ticket has the correct pond, device/issue, title, description, creator U1, creation time and rule-based info. Notification/escalation use the current behaviour; no new out-of-scope flow. | `screenshots/11-inc-10-submit-a-valid-incident-once.png`<br>`screenshots/12-inc-10-check-the-detail-list-and.png` |
| 11 | TC-3216-INC-11 | Edge/E2E | P0 | 1. Tap Submit several times, or retry after a timeout when the first request already succeeded. | Only one ticket is created. The submit button has loading/disabled and retry creates no duplicate. | `attachments/13-inc-11-tap-submit-several-times-or.json` |
| 12 | TC-3216-INC-12 | Happy/E2E | P1 | 1. Open I1, tap "Đóng sự cố" (close incident), enter a note/result if the rule requires, and confirm. | The ticket becomes Closed. The list shows the correct status. The audit stores actor, time, before/after status and note per the rule. | `screenshots/14-inc-12-open-i1-tap-dong-su.png` |
| 13 | TC-3216-INC-13 | Negative/UI+API | P0 | 1. Open I2, which is not eligible to close, try to close it via the UI, then call the API directly. | The UI hides/disables it or shows the reason. The backend rejects it. I2's status is unchanged. | `attachments/15-inc-13-open-i2-which-is-not.json` |
| 14 | TC-3216-INC-14 | Negative/UI+API | P0 | 1. Use U2 without permission to close I3.<br>2. Try via UI and API. | The action is hidden/disabled. The backend returns a permission error. No successful close is audited and the status is unchanged. | `screenshots/16-inc-14-use-u2-without-permission-to.png`<br>`attachments/17-inc-14-try-via-ui-and-api.json` |
| 15 | TC-3216-INC-15 | Edge/E2E | P0 | 1. Open I4 in two sessions/users.<br>2. Both see the old status; A closes first, then B. | Session B receives a conflict/stale-state. The status is not silently overwritten. The UI asks to refresh or shows the new status. No wrong audit record. | `screenshots/18-inc-15-open-i4-in-two-sessions.png`<br>`screenshots/19-inc-15-both-see-the-old-status.png` |
| 16 | TC-3216-INC-16 | Happy/E2E | P1 | 1. Create or close an incident successfully.<br>2. Return to the list and check counts/filters/status. | The list, counts by status and detail refresh correctly, without logging in again or force-closing the app. | `screenshots/20-inc-16-create-or-close-an-incident.png`<br>`screenshots/21-inc-16-return-to-the-list-and.png` |
| 17 | TC-3216-INC-17 | Negative/API | P0 | 1. Call the close-incident API for P1 with a user without permission, an out-of-scope incident, or an ineligible status. | The backend distinguishes permission/scope/business-rule errors per the contract. Data is unchanged if the request fails. | `attachments/22-inc-17-call-the-close-incident-api.json` |
| 18 | TC-3216-INC-18 | Negative/UI | P1 | 1. Check the incident detail for Assign, Accept, Process, Resolve actions when the role configuration does not grant them. | Only actions permitted in the current status are shown. The assistant is not assumed to have all owner permissions. | `screenshots/23-inc-18-check-the-incident-detail-for.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3216-INC-01 | The list shows only incidents/tickets in U1's permitted scope. No tickets of P2/P3. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3216-INC-02 | Results match the filter. Clearing the filter restores the correct in-scope list. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3216-INC-03 | The detail shows the correct code, pond/device/issue, title, description, attachments, status, timeline, handler and SLA if any. | P1 – main flow / key acceptance criterion |
| 4 | TC-3216-INC-04 | The form opens with P1 preselected as the pond context. The user cannot switch to an unassigned pond. | P1 – main flow / key acceptance criterion |
| 5 | TC-3216-INC-05 | Only P1 and currently assigned ponds can be chosen. P2/P3 do not appear and cannot be chosen by editing the request. | P1 – main flow / key acceptance criterion |
| 6 | TC-3216-INC-06 | Submit is blocked. Errors show at the fields. No ticket is created. | P1 – main flow / key acceptance criterion |
| 7 | TC-3216-INC-07 | Created successfully. Optional links are saved when given and cause no errors when left empty. | P1 – main flow / key acceptance criterion |
| 8 | TC-3216-INC-08 | The file uploads, shows correctly in the form/detail and is linked to the right ticket. | P1 – main flow / key acceptance criterion |
| 9 | TC-3216-INC-09 | The bad file is detected. The user can remove/retry per design. The ticket is not submitted with a broken attachment if attachments are required. | P1 – main flow / key acceptance criterion |
| 10 | TC-3216-INC-10 | The ticket has the correct pond, device/issue, title, description, creator U1, creation time and rule-based info. Notification/escalation use the current behaviour; no new out-of-scope flow. | P1 – main flow / key acceptance criterion |
| 11 | TC-3216-INC-11 | Only one ticket is created. The submit button has loading/disabled and retry creates no duplicate. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3216-INC-12 | The ticket becomes Closed. The list shows the correct status. The audit stores actor, time, before/after status and note per the rule. | P1 – main flow / key acceptance criterion |
| 13 | TC-3216-INC-13 | The UI hides/disables it or shows the reason. The backend rejects it. I2's status is unchanged. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3216-INC-14 | The action is hidden/disabled. The backend returns a permission error. No successful close is audited and the status is unchanged. | P0 – blocks access or exposes out-of-scope data |
| 15 | TC-3216-INC-15 | Session B receives a conflict/stale-state. The status is not silently overwritten. The UI asks to refresh or shows the new status. No wrong audit record. | P0 – blocks access or exposes out-of-scope data |
| 16 | TC-3216-INC-16 | The list, counts by status and detail refresh correctly, without logging in again or force-closing the app. | P1 – main flow / key acceptance criterion |
| 17 | TC-3216-INC-17 | The backend distinguishes permission/scope/business-rule errors per the contract. Data is unchanged if the request fails. | P0 – blocks access or exposes out-of-scope data |
| 18 | TC-3216-INC-18 | Only actions permitted in the current status are shown. The assistant is not assumed to have all owner permissions. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3216-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3216-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3216-04/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3216-04/
├── test-report.md
├── video/TT-3216-04.mp4
├── attachments/
│   ├── 13-inc-11-tap-submit-several-times-or.json
│   ├── 15-inc-13-open-i2-which-is-not.json
│   ├── 17-inc-14-try-via-ui-and-api.json
│   └── ...
└── screenshots/
    ├── 01-inc-01-open-the-su-co-incidents.png
    ├── 02-inc-02-filter-the-list-by-status.png
    ├── 03-inc-03-open-i1-or-a-valid.png
    └── ...
```

Every file the task must produce (19 screenshots, 4 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 18 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (23 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3216-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3216-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-INC-01 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-02 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-03 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-04 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-05 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-06 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-07 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-08 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-09 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-10 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-11 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-12 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-13 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-14 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-15 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-16 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-17 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |
| TC-3216-INC-18 | US-TK-003, US-TK-005 | AC-08 | FR-09-003, FR-09-005 | Direct |

Story and AC text:

- **US-TK-003** — As a user, I want ticket filters, so that I can find issues by status, type, assignee, pond and time.
- **US-TK-005** — As a on-site technician, I want to accept, update and close tickets, so that progress is visible.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3216-04/test-report.md`)

```markdown
# Test Report — TT-3216-04: #3216 §4.4 Incident list and lifecycle

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 18)
- **Video:** video/TT-3216-04.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3216-INC-01 | … | The list shows only incidents/tickets in U1's permitted scope. No tickets of P2/… | … | PASS | screenshots/01-inc-01-open-the-su-co-incidents.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
