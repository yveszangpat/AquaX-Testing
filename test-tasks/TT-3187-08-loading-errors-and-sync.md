# TT-3187-08 — #3187 §4.8 Loading, errors and sync

| Item | Value |
|---|---|
| Test task | **TT-3187-08** · 8 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.8 Loading, errors and sync · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 4 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3187-08/` |
| Traceability | US-NFR-006, US-NO-003 · AC-11 · FR-12-004, NFR-11 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, errors and sync** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-COMMON-01 | Happy | P2 | 1. Open the list while the notification API is pending. | A loading state shows; another user's list is not shown. | `attachments/01-common-01-open-the-list-while-the.json` |
| 2 | TC-3187-COMMON-02 | Negative | P1 | 1. The notification list API fails. | Error/retry per the existing flow; the settings icon does not open wrong data. | `attachments/02-common-02-the-notification-list-api-fails.json` |
| 3 | TC-3187-COMMON-03 | Edge | P1 | 1. Settings load succeeds but the notification list fails, or the reverse. | The two flows are handled independently; saved configuration is not lost. | `screenshots/03-common-03-settings-load-succeeds-but-the.png` |
| 4 | TC-3187-COMMON-04 | Negative | P0 | 1. The save success response is lost but the backend already saved. | The app checks/reloads status before retry, without a duplicate update or a false error. | `screenshots/04-common-04-the-save-success-response-is.png` |
| 5 | TC-3187-COMMON-05 | Edge | P2 | 1. The app goes to background/resumes after settings were changed on another device. | Settings reload per user and are not overwritten by stale local values. | `screenshots/05-common-05-the-app-goes-to-background.png` |
| 6 | TC-3187-COMMON-06 | Edge | P1 | 1. Settings data returns a null/unknown category/time. | Fallback/error per the contract; no risky push policy is silently applied. | `screenshots/06-common-06-settings-data-returns-a-null.png` |
| 7 | TC-3187-COMMON-07 | Negative | P1 | 1. The user loses permission to receive a category/scope after settings were saved. | Recipient/permission are rechecked; no notification is sent outside scope. | `screenshots/07-common-07-the-user-loses-permission-to.png` |
| 8 | TC-3187-COMMON-08 | Edge | P2 | 1. Make many quick changes in the modal, then open/close it repeatedly. | The UI state is consistent; only successfully saved config takes effect. | `screenshots/08-common-08-make-many-quick-changes-in.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-08/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-COMMON-01 | A loading state shows; another user's list is not shown. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3187-COMMON-02 | Error/retry per the existing flow; the settings icon does not open wrong data. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-COMMON-03 | The two flows are handled independently; saved configuration is not lost. | P1 – main flow / key acceptance criterion |
| 4 | TC-3187-COMMON-04 | The app checks/reloads status before retry, without a duplicate update or a false error. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3187-COMMON-05 | Settings reload per user and are not overwritten by stale local values. | P2 – UI, recovery or minor behaviour |
| 6 | TC-3187-COMMON-06 | Fallback/error per the contract; no risky push policy is silently applied. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-COMMON-07 | Recipient/permission are rechecked; no notification is sent outside scope. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-COMMON-08 | The UI state is consistent; only successfully saved config takes effect. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-08/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-08.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3187-08/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-08/
├── test-report.md
├── video/TT-3187-08.mp4
├── attachments/
│   ├── 01-common-01-open-the-list-while-the.json
│   ├── 02-common-02-the-notification-list-api-fails.json
└── screenshots/
    ├── 03-common-03-settings-load-succeeds-but-the.png
    ├── 04-common-04-the-save-success-response-is.png
    ├── 05-common-05-the-app-goes-to-background.png
    └── ...
```

Every file the task must produce (6 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-08.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-08/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-08/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-COMMON-01 | US-NO-003, US-NFR-006 | AC-11 | FR-12-004, NFR-11 | Partial |
| TC-3187-COMMON-02 | US-NO-003, US-NFR-006 | AC-11 | FR-12-004, NFR-11 | Partial |
| TC-3187-COMMON-03 | US-NO-003, US-NFR-006 | AC-11 | FR-12-004, NFR-11 | Partial |
| TC-3187-COMMON-04 | US-NO-003, US-NFR-006 | AC-11 | FR-12-004, NFR-11 | Partial |
| TC-3187-COMMON-05 | US-NO-003, US-NFR-006 | AC-11 | FR-12-004, NFR-11 | Partial |
| TC-3187-COMMON-06 | US-NO-003, US-NFR-006 | AC-11 | FR-12-004, NFR-11 | Partial |
| TC-3187-COMMON-07 | US-NO-003, US-NFR-006 | AC-11 | FR-12-004, NFR-11 | Partial |
| TC-3187-COMMON-08 | US-NO-003, US-NFR-006 | AC-11 | FR-12-004, NFR-11 | Partial |

Story and AC text:

- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **US-NO-003** — As a user, I want to view, filter, mark read and delete notifications, so that notification center stays manageable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3187-08/test-report.md`)

```markdown
# Test Report — TT-3187-08: #3187 §4.8 Loading, errors and sync

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3187-08.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3187-COMMON-01 | … | A loading state shows; another user's list is not shown.… | … | PASS | attachments/01-common-01-open-the-list-while-the.json | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
