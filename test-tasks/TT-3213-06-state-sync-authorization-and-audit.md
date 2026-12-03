# TT-3213-06 — #3213 §4.6 State sync, authorization and audit

| Item | Value |
|---|---|
| Test task | **TT-3213-06** · 10 cases |
| Source | Ticket #3213 – Assign ponds, suspend, activate, delete pond assistant · §4.6 State sync, authorization and audit · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 3 · P1 7 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3213-06/` (Android: `test-reports/android/TT-3213-06/`) |
| Traceability | US-AU-006, US-AU-008 · AC-01, AC-12 · FR-01-008, NFR-13 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **state sync, authorization and audit** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3213-06/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-SYNC-01 | Happy | P1 | 1. Assign ponds successfully, then refresh the member list. | The card shows assignments, farm/pond counts and status from the latest backend data. | `screenshots/01-sync-01-assign-ponds-successfully-then-refresh.png` |
| 2 | TC-3213-SYNC-02 | Happy | P1 | 1. Deactivate successfully, then refresh/resume the app. | The card shows Deactivated; pond access is revoked per backend/session policy. | `screenshots/02-sync-02-deactivate-successfully-then-refresh-resume.png` |
| 3 | TC-3213-SYNC-03 | Happy | P1 | 1. Reactivate successfully, then refresh/resume the app. | The card shows Active; current assignment access is restored with no duplicates. | `screenshots/03-sync-03-reactivate-successfully-then-refresh-resume.png` |
| 4 | TC-3213-SYNC-04 | Happy | P1 | 1. Delete successfully, then refresh the list. | The member no longer appears in the active list and count/list are updated. | `screenshots/04-sync-04-delete-successfully-then-refresh-the.png` |
| 5 | TC-3213-SYNC-05 | Edge | P0 | 1. Perform each lifecycle action on two devices or two sessions at the same time. | The app handles conflicts by refresh/error; no blind overwrite and no state different from the backend. | `screenshots/05-sync-05-perform-each-lifecycle-action-on.png` |
| 6 | TC-3213-SYNC-06 | Negative/API | P0 | 1. After deactivate/delete, call the farm/pond data APIs with the member's old session. | The backend checks the status and rejects requests that are no longer valid. | `screenshots/06-sync-06-after-deactivate-delete-call-the.png` |
| 7 | TC-3213-SYNC-07 | Edge | P1 | 1. Assign ponds to a Deactivated member where policy allows.<br>2. Then call the data API. | The assignment is saved but the member still cannot access ponds while Deactivated; only activation restores access. | `screenshots/07-sync-07-assign-ponds-to-a-deactivated.png`<br>`attachments/08-sync-07-then-call-the-data-api.json` |
| 8 | TC-3213-SYNC-08 | Edge | P1 | 1. Remove all assignments while the member is Deactivated, then activate. | The member is Active but has no pond access; the card shows this clearly and no assignment is created automatically. | `screenshots/09-sync-08-remove-all-assignments-while-the.png` |
| 9 | TC-3213-SYNC-09 | Happy/Audit | P1 | 1. Check the audit after assign, deactivate, reactivate and delete.<br>2. Open the audit/activity log and find the record of the action just performed. | Records actor, time, member, old/new assignment, before/after status and result per the audit rule. | `screenshots/10-sync-09-check-the-audit-after-assign.png`<br>`screenshots/11-sync-09-audit-log.png` |
| 10 | TC-3213-SYNC-10 | Negative | P0 | 1. Mock a client that changes only the visual state to success while the backend mutation fails. | The app keeps the backend state, shows an error and does not let the UI suggest the action succeeded. | `screenshots/12-sync-10-mock-a-client-that-changes.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3213-SYNC-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Assign ponds successfully, then refresh the member list. | The card shows assignments, farm/pond counts and status from the latest backend data. | V02 `screenshots/01-sync-01-assign-ponds-successfully-then-refresh.png` |

#### 4.2 TC-3213-SYNC-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Deactivate successfully, then refresh/resume the app. | The card shows Deactivated; pond access is revoked per backend/session policy. | V02 `screenshots/02-sync-02-deactivate-successfully-then-refresh-resume.png` |

#### 4.3 TC-3213-SYNC-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Reactivate successfully, then refresh/resume the app. | The card shows Active; current assignment access is restored with no duplicates. | V02 `screenshots/03-sync-03-reactivate-successfully-then-refresh-resume.png` |

#### 4.4 TC-3213-SYNC-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Delete successfully, then refresh the list. | The member no longer appears in the active list and count/list are updated. | V02 `screenshots/04-sync-04-delete-successfully-then-refresh-the.png` |

#### 4.5 TC-3213-SYNC-05 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Perform each lifecycle action on two devices or two sessions at the same time. | The app handles conflicts by refresh/error; no blind overwrite and no state different from the backend. | V02 `screenshots/05-sync-05-perform-each-lifecycle-action-on.png` |

#### 4.6 TC-3213-SYNC-06 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | After deactivate/delete, call the farm/pond data APIs with the member's old session. | The backend checks the status and rejects requests that are no longer valid. | V02 `screenshots/06-sync-06-after-deactivate-delete-call-the.png` |

#### 4.7 TC-3213-SYNC-07 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Assign ponds to a Deactivated member where policy allows. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/07-sync-07-assign-ponds-to-a-deactivated.png` |
| 3 | Then call the data API. | The assignment is saved but the member still cannot access ponds while Deactivated; only activation restores access. | V03 `attachments/08-sync-07-then-call-the-data-api.json` |
| 4 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V04 `screenshots/07b-V04-after-reload.png` |

#### 4.8 TC-3213-SYNC-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Remove all assignments while the member is Deactivated, then activate. | The member is Active but has no pond access; the card shows this clearly and no assignment is created automatically. | V02 `screenshots/09-sync-08-remove-all-assignments-while-the.png` |

#### 4.9 TC-3213-SYNC-09 — Happy/Audit · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Check the audit after assign, deactivate, reactivate and delete. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/10-sync-09-check-the-audit-after-assign.png` |
| 3 | Open the audit/activity log and find the record of the action just performed. | Records actor, time, member, old/new assignment, before/after status and result per the audit rule. | V03 `screenshots/11-sync-09-audit-log.png` |

#### 4.10 TC-3213-SYNC-10 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Mock a client that changes only the visual state to success while the backend mutation fails. | The app keeps the backend state, shows an error and does not let the UI suggest the action succeeded. | V02 `screenshots/12-sync-10-mock-a-client-that-changes.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3213-SYNC-01 | The card shows assignments, farm/pond counts and status from the latest backend data. | P1 – main flow / key acceptance criterion |
| 2 | TC-3213-SYNC-02 | The card shows Deactivated; pond access is revoked per backend/session policy. | P1 – main flow / key acceptance criterion |
| 3 | TC-3213-SYNC-03 | The card shows Active; current assignment access is restored with no duplicates. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-SYNC-04 | The member no longer appears in the active list and count/list are updated. | P1 – main flow / key acceptance criterion |
| 5 | TC-3213-SYNC-05 | The app handles conflicts by refresh/error; no blind overwrite and no state different from the backend. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3213-SYNC-06 | The backend checks the status and rejects requests that are no longer valid. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3213-SYNC-07 | The assignment is saved but the member still cannot access ponds while Deactivated; only activation restores access. | P1 – main flow / key acceptance criterion |
| 8 | TC-3213-SYNC-08 | The member is Active but has no pond access; the card shows this clearly and no assignment is created automatically. | P1 – main flow / key acceptance criterion |
| 9 | TC-3213-SYNC-09 | Records actor, time, member, old/new assignment, before/after status and result per the audit rule. | P1 – main flow / key acceptance criterion |
| 10 | TC-3213-SYNC-10 | The app keeps the backend state, shows an error and does not let the UI suggest the action succeeded. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3213-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3213-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3213-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3213-06/
├── test-report.md
├── video/TT-3213-06.mp4
├── attachments/
│   ├── 08-sync-07-then-call-the-data-api.json
└── screenshots/
    ├── 01-sync-01-assign-ponds-successfully-then-refresh.png
    ├── 02-sync-02-deactivate-successfully-then-refresh-resume.png
    ├── 03-sync-03-reactivate-successfully-then-refresh-resume.png
    └── ...
```

Every file the task must produce (22 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (22 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3213-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-SYNC-01 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-02 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-03 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-04 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-05 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-06 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-07 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-08 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-09 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3213-SYNC-10 | US-AU-008, US-AU-006 | AC-01, AC-12 | FR-01-008, NFR-13 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-008** — As a security owner, I want user and permission changes audited, so that sensitive access changes are traceable.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3213-06/test-report.md`)

```markdown
# Test Report — TT-3213-06: #3213 §4.6 State sync, authorization and audit

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3213-SYNC-01 | The card shows assignments, farm/pond counts and status from the latest backend data. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-sync-01-assign-ponds-successfully-then-refresh.png) | |

## Step results

### 1. TC-3213-SYNC-01 · Happy · P1 → …

Traces to: US-AU-008, US-AU-006 · AC-01, AC-12 · FR-01-008, NFR-13

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3213 §4.6 State sync, authorization and audit. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Assign ponds successfully, then refresh the member list. | The card shows assignments, farm/pond counts and status from the latest backend data. | … | … | [01](screenshots/01-sync-01-assign-ponds-successfully-then-refresh.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-06/`. | Met / Not met: … |

- **Video:** [video/TT-3213-06.mp4](video/TT-3213-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
