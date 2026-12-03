# TT-3212-10 — #3212 §4.10 Loading, conflict, session and recovery

| Item | Value |
|---|---|
| Test task | **TT-3212-10** · 8 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.10 Loading, conflict, session and recovery · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 3 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3212-10/` (Android: `test-reports/android/TT-3212-10/`) |
| Traceability | US-AU-004, US-NFR-006 · AC-02, AC-11 · FR-01-007, NFR-11 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, conflict, session and recovery** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-10/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-COMMON-01 | Happy | P2 | 1. Open the form while the preload/pond list API is loading. | Shows a loading state; submit is blocked until the required data is ready. | `attachments/01-common-01-open-the-form-while-the.json` |
| 2 | TC-3212-COMMON-02 | Happy | P2 | 1. Open the form when O1 has no pond in scope. | The section shows an empty state/"Chưa chọn hồ"; the account can still be created if required fields are valid. | `screenshots/02-common-02-open-the-form-when-o1.png` |
| 3 | TC-3212-COMMON-03 | Negative | P1 | 1. The preload, create, update or resend API returns timeout/5xx. | Shows a suitable error state/retry; no other member's data is used and nothing is falsely created/reset. | `attachments/03-common-03-the-preload-create-update-or.json` |
| 4 | TC-3212-COMMON-04 | Edge | P0 | 1. C1 updates profile/assignments/member status while O1 is editing the form. | The backend returns a conflict or asks to refresh; C1's data is not blindly overwritten. | `screenshots/04-common-04-c1-updates-profile-assignments-member.png` |
| 5 | TC-3212-COMMON-05 | Negative | P0 | 1. O1 loses permission/session while the form is open, then submits. | The backend rejects it; no create/update/assignment/resend, and the app asks to refresh/log in again per policy. | `screenshots/05-common-05-o1-loses-permission-session-while.png` |
| 6 | TC-3212-COMMON-06 | Edge | P1 | 1. The network drops after create/reset but before the response arrives. | The app does not retry blindly; it checks request status/idempotency first to avoid duplicate accounts/resets. | `screenshots/06-common-06-the-network-drops-after-create.png` |
| 7 | TC-3212-COMMON-07 | Edge | P2 | 1. Switch tabs, go back or resume the app while create/resend is pending. | The result is not lost, nothing is sent twice, and the UI ends in sync with the backend. | `screenshots/07-common-07-switch-tabs-go-back-or.png` |
| 8 | TC-3212-COMMON-08 | Happy/Audit | P1 | 1. Check the audit for create, profile update, assignment and resend.<br>2. Open the audit/activity log and find the record of the action just performed. | Records requester, time, member, old/new values, channel and result per the audit policy. | `screenshots/08-common-08-check-the-audit-for-create.png`<br>`screenshots/09-common-08-audit-log.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-COMMON-01 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the form while the preload/pond list API is loading. | Shows a loading state; submit is blocked until the required data is ready. | V02 `attachments/01-common-01-open-the-form-while-the.json` |

#### 4.2 TC-3212-COMMON-02 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Open the form when O1 has no pond in scope. | The section shows an empty state/"Chưa chọn hồ"; the account can still be created if required fields are valid. | V02 `screenshots/02-common-02-open-the-form-when-o1.png` |

#### 4.3 TC-3212-COMMON-03 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | The preload, create, update or resend API returns timeout/5xx. | Shows a suitable error state/retry; no other member's data is used and nothing is falsely created/reset. | V02 `attachments/03-common-03-the-preload-create-update-or.json` |

#### 4.4 TC-3212-COMMON-04 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | C1 updates profile/assignments/member status while O1 is editing the form. | The backend returns a conflict or asks to refresh; C1's data is not blindly overwritten. | V02 `screenshots/04-common-04-c1-updates-profile-assignments-member.png` |

#### 4.5 TC-3212-COMMON-05 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | O1 loses permission/session while the form is open, then submits. | The backend rejects it; no create/update/assignment/resend, and the app asks to refresh/log in again per policy. | V02 `screenshots/05-common-05-o1-loses-permission-session-while.png` |

#### 4.6 TC-3212-COMMON-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The network drops after create/reset but before the response arrives. | The app does not retry blindly; it checks request status/idempotency first to avoid duplicate accounts/resets. | V02 `screenshots/06-common-06-the-network-drops-after-create.png` |

#### 4.7 TC-3212-COMMON-07 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Switch tabs, go back or resume the app while create/resend is pending. | The result is not lost, nothing is sent twice, and the UI ends in sync with the backend. | V02 `screenshots/07-common-07-switch-tabs-go-back-or.png` |

#### 4.8 TC-3212-COMMON-08 — Happy/Audit · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Check the audit for create, profile update, assignment and resend. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/08-common-08-check-the-audit-for-create.png` |
| 3 | Open the audit/activity log and find the record of the action just performed. | Records requester, time, member, old/new values, channel and result per the audit policy. | V03 `screenshots/09-common-08-audit-log.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-10/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-COMMON-01 | Shows a loading state; submit is blocked until the required data is ready. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3212-COMMON-02 | The section shows an empty state/"Chưa chọn hồ"; the account can still be created if required fields are valid. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3212-COMMON-03 | Shows a suitable error state/retry; no other member's data is used and nothing is falsely created/reset. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-COMMON-04 | The backend returns a conflict or asks to refresh; C1's data is not blindly overwritten. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3212-COMMON-05 | The backend rejects it; no create/update/assignment/resend, and the app asks to refresh/log in again per policy. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3212-COMMON-06 | The app does not retry blindly; it checks request status/idempotency first to avoid duplicate accounts/resets. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-COMMON-07 | The result is not lost, nothing is sent twice, and the UI ends in sync with the backend. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3212-COMMON-08 | Records requester, time, member, old/new values, channel and result per the audit policy. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-10/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-10.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-10/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-10/
├── test-report.md
├── video/TT-3212-10.mp4
├── attachments/
│   ├── 01-common-01-open-the-form-while-the.json
│   ├── 03-common-03-the-preload-create-update-or.json
└── screenshots/
    ├── 02-common-02-open-the-form-when-o1.png
    ├── 04-common-04-c1-updates-profile-assignments-member.png
    ├── 05-common-05-o1-loses-permission-session-while.png
    └── ...
```

Every file the task must produce (15 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-10.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-10/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-10/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-COMMON-01 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-02 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-03 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-04 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-05 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-06 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-07 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |
| TC-3212-COMMON-08 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-007, NFR-11 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-10/test-report.md`)

```markdown
# Test Report — TT-3212-10: #3212 §4.10 Loading, conflict, session and recovery

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 8)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3212-COMMON-01 | Shows a loading state; submit is blocked until the required data is ready. | … | **PASS** / **FAIL** / **BLOCKED** | [01](attachments/01-common-01-open-the-form-while-the.json) | |

## Step results

### 1. TC-3212-COMMON-01 · Happy · P2 → …

Traces to: US-AU-004, US-NFR-006 · AC-02, AC-11 · FR-01-007, NFR-11

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.10 Loading, conflict, session and recovery. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the form while the preload/pond list API is loading. | Shows a loading state; submit is blocked until the required data is ready. | … | … | [01](attachments/01-common-01-open-the-form-while-the.json) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-10/`. | Met / Not met: … |

- **Video:** [video/TT-3212-10.mp4](video/TT-3212-10.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
