# TT-3198-06 — #3198 §4.6 Submitting the report and linking the ticket

| Item | Value |
|---|---|
| Test task | **TT-3198-06** · 14 cases |
| Source | Ticket #3198 – Fault report from a device, photo attachments · §4.6 Submitting the report and linking the ticket · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 8 · P1 6 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3198-06/` (Android: `test-reports/android/TT-3198-06/`) |
| Traceability | US-TK-001, US-TK-007 · AC-08 · FR-09-001, FR-09-007 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **submitting the report and linking the ticket** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3198-06/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **D1**: farm card with name, status, area, size and pond count per the data contract.
- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **A2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **D2**: farm detail with the farm info and the pond list P1 / P2.
- **U1**: active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **D3**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P1**: pond of F1 assigned to U1.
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

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3198-CREATE-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Fill in a valid form for D1 with no photos and tap "Gửi phiếu" once. | Exactly one ticket/incident is created. | V02 `screenshots/01-create-01-fill-in-a-valid-form.png` |

#### 4.2 TC-3198-CREATE-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Fill in a valid form for D2 with A1/A2. | The ticket has the correct farm/pond/device D2, issue, title, severity, description and attachments. | V02 `screenshots/02-create-02-fill-in-a-valid-form.png` |

#### 4.3 TC-3198-CREATE-03 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check the ticket after creation. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/03-create-03-check-the-ticket-after-creation.png` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The requester is the logged-in U1; creation time and initial status follow the workflow. | V03 `attachments/04-create-03-api-response.json` |

#### 4.4 TC-3198-CREATE-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Check the button while the create request is pending. | "Gửi phiếu" shows loading/disabled; no double submit. | V02 `attachments/05-create-04-check-the-button-while-the.json` |

#### 4.5 TC-3198-CREATE-05 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Double-tap "Gửi phiếu" or retry after a timeout when the first request succeeded. | Only one ticket is created (idempotent); no duplicate attachments/tickets. | V02 `attachments/06-create-05-double-tap-gui-phieu-or.json` |

#### 4.6 TC-3198-CREATE-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The create API returns validation/permission/5xx. | The modal keeps the entered data, shows an error, does not report fake success and allows retry where suitable. | V01 `attachments/07-create-06-the-create-api-returns-validation.json` |

#### 4.7 TC-3198-CREATE-07 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The server creates the ticket but the response is lost. | The app does not resubmit immediately; it checks request status/idempotency before retry. | V02 `screenshots/08-create-07-the-server-creates-the-ticket.png` |

#### 4.8 TC-3198-CREATE-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | After a successful create, check the UI. | A success message shows; the modal closes or moves to a success state per design. | V02 `screenshots/09-create-08-after-a-successful-create-check.png` |

#### 4.9 TC-3198-CREATE-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The screen has an incident section/list; check it after create. | The new ticket appears or the count/list refreshes correctly, linked to the correct device/pond. | V02 `screenshots/10-create-09-the-screen-has-an-incident.png` |

#### 4.10 TC-3198-CREATE-10 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | D3 becomes unavailable just before submit. | The backend rejects the create; no ticket is created for a device out of scope/no longer existing. | V02 `screenshots/11-create-10-d3-becomes-unavailable-just-before.png` |

#### 4.11 TC-3198-CREATE-11 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Choose device D1 but the request sends a different pondId/P1 or a wrong farmId. | The backend validates the hierarchy and rejects it; no wrong-context ticket is saved. | V02 `attachments/12-create-11-choose-device-d1-but-the.json` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/12b-V03-after-reload.png` |

#### 4.12 TC-3198-CREATE-12 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Check a ticket without photos and a ticket with photos. | Both can be created when required fields are valid; optional attachments do not block a ticket without photos. | V02 `screenshots/13-create-12-check-a-ticket-without-photos.png` |

#### 4.13 TC-3198-CREATE-13 — Negative/Security · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Check logs/DB/responses after create. | No sensitive data exposed outside policy; requester/context/audit are saved correctly. | V02 `screenshots/14-create-13-check-logs-db-responses-after.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/14b-V03-after-reload.png` |

#### 4.14 TC-3198-CREATE-14 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | The backend returns different initial ticket statuses depending on workflow config. | The UI shows the backend status; it does not assign Closed/Resolved just because creation succeeded. | V02 `screenshots/15-create-14-the-backend-returns-different-initial.png` |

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
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3198-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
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

Every file the task must produce (25 screenshots, 5 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 14 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (25 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3198-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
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

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3198-06/test-report.md`)

```markdown
# Test Report — TT-3198-06: #3198 §4.6 Submitting the report and linking the ticket

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 14)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3198-CREATE-01 | Exactly one ticket/incident is created. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-create-01-fill-in-a-valid-form.png) | |

## Step results

### 1. TC-3198-CREATE-01 · Happy · P0 → …

Traces to: US-TK-001, US-TK-007 · AC-08 · FR-09-001, FR-09-007

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3198 §4.6 Submitting the report and linking the ticket. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Fill in a valid form for D1 with no photos and tap "Gửi phiếu" once. | Exactly one ticket/incident is created. | … | … | [01](screenshots/01-create-01-fill-in-a-valid-form.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-06/`. | Met / Not met: … |

- **Video:** [video/TT-3198-06.mp4](video/TT-3198-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
