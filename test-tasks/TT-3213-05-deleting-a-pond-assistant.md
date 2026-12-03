# TT-3213-05 — #3213 §4.5 Deleting a pond assistant

| Item | Value |
|---|---|
| Test task | **TT-3213-05** · 12 cases |
| Source | Ticket #3213 – Assign ponds, suspend, activate, delete pond assistant · §4.5 Deleting a pond assistant · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 6 · P1 6 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3213-05/` (Android: `test-reports/android/TT-3213-05/`) |
| Traceability | US-AU-004, US-AU-005 · AC-02 · FR-01-004 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **deleting a pond assistant** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3213-05/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **S3**: another pond assistant · account `AQX_S3_EMAIL` / `AQX_S3_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-DELETE-01 | Negative/UI | P0 | 1. Open Active card S1. | No delete icon is shown and there is no delete action in the menu/tab order. | `screenshots/01-delete-01-open-active-card-s1.png` |
| 2 | TC-3213-DELETE-02 | Negative/API | P0 | 1. Send a delete request directly for Active S1.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects it. S1 stays Active with its assignments and is not deleted. | `attachments/02-delete-02-send-a-delete-request-directly.json`<br>`attachments/03-delete-02-api-response.json` |
| 3 | TC-3213-DELETE-03 | Happy | P1 | 1. Deactivate S1 successfully, then return to the card. | The delete icon appears only after the backend confirms Deactivated. | `screenshots/04-delete-03-deactivate-s1-successfully-then-return.png` |
| 4 | TC-3213-DELETE-04 | Happy | P1 | 1. Tap the delete icon on Deactivated S3. | The backend rechecks the status; if still Deactivated, the pop-up opens for the correct member. | `screenshots/05-delete-04-tap-the-delete-icon-on.png` |
| 5 | TC-3213-DELETE-05 | Happy | P1 | 1. Check the delete pop-up. | Shows the correct name, phone and a warning that the action cannot be undone; has "Hủy" and "Xóa" buttons. | `screenshots/06-delete-05-check-the-delete-pop-up.png` |
| 6 | TC-3213-DELETE-06 | Happy | P1 | 1. Tap "Hủy" in the delete pop-up. | The pop-up closes. The member still exists as Deactivated; assignments/history unchanged. | `screenshots/07-delete-06-tap-huy-in-the-delete.png` |
| 7 | TC-3213-DELETE-07 | Happy | P0 | 1. Tap "Xóa" and the backend confirms success. | The member is removed from the list per policy, cannot log in/access data, and the list count refreshes correctly. | `screenshots/08-delete-07-tap-xoa-and-the-backend.png` |
| 8 | TC-3213-DELETE-08 | Negative | P0 | 1. While the delete pop-up is open, C1 changes the member from Deactivated to Active; O1 taps "Xóa". | The backend rejects the delete. The app shows an error/refreshes and never deletes an Active member. | `screenshots/09-delete-08-while-the-delete-pop-up.png` |
| 9 | TC-3213-DELETE-09 | Negative | P1 | 1. The delete API returns an error/timeout. | The member stays Deactivated; the delete icon may remain for retry; the member is not falsely removed from the list. | `attachments/10-delete-09-the-delete-api-returns-an.json` |
| 10 | TC-3213-DELETE-10 | Edge | P0 | 1. Double-tap "Xóa" or retry after a response timeout. | The delete button shows loading/disabled; only one delete is processed (idempotent). No undefined state. | `screenshots/11-delete-10-double-tap-xoa-or-retry.png` |
| 11 | TC-3213-DELETE-11 | Happy/Audit | P1 | 1. After a successful delete, check account, assignments, credentials and audit/history.<br>2. Open the audit/activity log and find the record of the action just performed. | Credentials/access are handled per policy. Audit/history/tickets are not hard-deleted if retention requires them. | `screenshots/12-delete-11-after-a-successful-delete-check.png`<br>`screenshots/13-delete-11-audit-log.png` |
| 12 | TC-3213-DELETE-12 | Negative | P0 | 1. Try to reopen the card, a deep link, or use a cached token of the deleted member. | The member is no longer in the active list; login/data APIs are rejected; no actions remain on the card. | `screenshots/14-delete-12-try-to-reopen-the-card.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3213-DELETE-01 — Negative/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open Active card S1. | No delete icon is shown and there is no delete action in the menu/tab order. | V02 `screenshots/01-delete-01-open-active-card-s1.png` |

#### 4.2 TC-3213-DELETE-02 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Send a delete request directly for Active S1. | Request done; request and response saved (status + body, token masked). | V02 `attachments/02-delete-02-send-a-delete-request-directly.json` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects it. S1 stays Active with its assignments and is not deleted. | V03 `attachments/03-delete-02-api-response.json` |

#### 4.3 TC-3213-DELETE-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Deactivate S1 successfully, then return to the card. | The delete icon appears only after the backend confirms Deactivated. | V02 `screenshots/04-delete-03-deactivate-s1-successfully-then-return.png` |

#### 4.4 TC-3213-DELETE-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S3** (`./tools/agent-login.sh app S3`; skip if already logged in as S3) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Tap the delete icon on Deactivated S3. | The backend rechecks the status; if still Deactivated, the pop-up opens for the correct member. | V02 `screenshots/05-delete-04-tap-the-delete-icon-on.png` |

#### 4.5 TC-3213-DELETE-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Check the delete pop-up. | Shows the correct name, phone and a warning that the action cannot be undone; has "Hủy" and "Xóa" buttons. | V02 `screenshots/06-delete-05-check-the-delete-pop-up.png` |

#### 4.6 TC-3213-DELETE-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Tap "Hủy" in the delete pop-up. | The pop-up closes. The member still exists as Deactivated; assignments/history unchanged. | V02 `screenshots/07-delete-06-tap-huy-in-the-delete.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/07b-V03-after-reload.png` |

#### 4.7 TC-3213-DELETE-07 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Tap "Xóa" and the backend confirms success. | The member is removed from the list per policy, cannot log in/access data, and the list count refreshes correctly. | V02 `screenshots/08-delete-07-tap-xoa-and-the-backend.png` |

#### 4.8 TC-3213-DELETE-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | While the delete pop-up is open, C1 changes the member from Deactivated to Active; O1 taps "Xóa". | The backend rejects the delete. The app shows an error/refreshes and never deletes an Active member. | V02 `screenshots/09-delete-08-while-the-delete-pop-up.png` |

#### 4.9 TC-3213-DELETE-09 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **S1** (login API, or the session saved by `./tools/agent-login.sh web S1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The delete API returns an error/timeout. | The member stays Deactivated; the delete icon may remain for retry; the member is not falsely removed from the list. | V01 `attachments/10-delete-09-the-delete-api-returns-an.json` |
| 3 | Send the matching read (GET) request again. | The response still matches the expected result above. | V02 `attachments/10a-V02-read-again.json` |

#### 4.10 TC-3213-DELETE-10 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Double-tap "Xóa" or retry after a response timeout. | The delete button shows loading/disabled; only one delete is processed (idempotent). No undefined state. | V02 `screenshots/11-delete-10-double-tap-xoa-or-retry.png` |

#### 4.11 TC-3213-DELETE-11 — Happy/Audit · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | After a successful delete, check account, assignments, credentials and audit/history. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/12-delete-11-after-a-successful-delete-check.png` |
| 3 | Open the audit/activity log and find the record of the action just performed. | Credentials/access are handled per policy. Audit/history/tickets are not hard-deleted if retention requires them. | V03 `screenshots/13-delete-11-audit-log.png` |

#### 4.12 TC-3213-DELETE-12 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **S1** (login API, or the session saved by `./tools/agent-login.sh web S1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Try to reopen the card, a deep link, or use a cached token of the deleted member. | The member is no longer in the active list; login/data APIs are rejected; no actions remain on the card. | V01 `screenshots/14-delete-12-try-to-reopen-the-card.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3213-DELETE-01 | No delete icon is shown and there is no delete action in the menu/tab order. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3213-DELETE-02 | The backend rejects it. S1 stays Active with its assignments and is not deleted. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3213-DELETE-03 | The delete icon appears only after the backend confirms Deactivated. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-DELETE-04 | The backend rechecks the status; if still Deactivated, the pop-up opens for the correct member. | P1 – main flow / key acceptance criterion |
| 5 | TC-3213-DELETE-05 | Shows the correct name, phone and a warning that the action cannot be undone; has "Hủy" and "Xóa" buttons. | P1 – main flow / key acceptance criterion |
| 6 | TC-3213-DELETE-06 | The pop-up closes. The member still exists as Deactivated; assignments/history unchanged. | P1 – main flow / key acceptance criterion |
| 7 | TC-3213-DELETE-07 | The member is removed from the list per policy, cannot log in/access data, and the list count refreshes correctly. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3213-DELETE-08 | The backend rejects the delete. The app shows an error/refreshes and never deletes an Active member. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3213-DELETE-09 | The member stays Deactivated; the delete icon may remain for retry; the member is not falsely removed from the list. | P1 – main flow / key acceptance criterion |
| 10 | TC-3213-DELETE-10 | The delete button shows loading/disabled; only one delete is processed (idempotent). No undefined state. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3213-DELETE-11 | Credentials/access are handled per policy. Audit/history/tickets are not hard-deleted if retention requires them. | P1 – main flow / key acceptance criterion |
| 12 | TC-3213-DELETE-12 | The member is no longer in the active list; login/data APIs are rejected; no actions remain on the card. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3213-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3213-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3213-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3213-05/
├── test-report.md
├── video/TT-3213-05.mp4
├── attachments/
│   ├── 02-delete-02-send-a-delete-request-directly.json
│   ├── 03-delete-02-api-response.json
│   ├── 10-delete-09-the-delete-api-returns-an.json
└── screenshots/
    ├── 01-delete-01-open-active-card-s1.png
    ├── 04-delete-03-deactivate-s1-successfully-then-return.png
    ├── 05-delete-04-tap-the-delete-icon-on.png
    └── ...
```

Every file the task must produce (22 screenshots, 4 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (22 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3213-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-DELETE-01 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-02 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-03 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-04 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-05 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-06 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-07 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-08 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-09 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-10 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-11 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |
| TC-3213-DELETE-12 | US-AU-005, US-AU-004 | AC-02 | FR-01-004 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-005** — As an admin, I want to disable users instead of deleting history, so that operational traceability is preserved.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3213-05/test-report.md`)

```markdown
# Test Report — TT-3213-05: #3213 §4.5 Deleting a pond assistant

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 12)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3213-DELETE-01 | No delete icon is shown and there is no delete action in the menu/tab order. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-delete-01-open-active-card-s1.png) | |

## Step results

### 1. TC-3213-DELETE-01 · Negative/UI · P0 → …

Traces to: US-AU-005, US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.5 Deleting a pond assistant. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open Active card S1. | No delete icon is shown and there is no delete action in the menu/tab order. | … | … | [01](screenshots/01-delete-01-open-active-card-s1.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-05/`. | Met / Not met: … |

- **Video:** [video/TT-3213-05.mp4](video/TT-3213-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
