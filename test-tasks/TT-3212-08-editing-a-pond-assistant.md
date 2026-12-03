# TT-3212-08 — #3212 §4.8 Editing a pond assistant

| Item | Value |
|---|---|
| Test task | **TT-3212-08** · 10 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.8 Editing a pond assistant · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 8 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3212-08/` |
| Traceability | US-AU-004 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **editing a pond assistant** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- S1: defined by ticket #3212 test data (Test plan Q-19)
- P1: defined by ticket #3212 test data (Test plan Q-19)
- P2: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-EDIT-01 | Happy | P1 | 1. Open the Edit form of S1. | Personal info, email, notes, assignments and resend-capable channels are preloaded correctly. | `screenshots/01-edit-01-open-the-edit-form-of.png` |
| 2 | TC-3212-EDIT-02 | Happy | P1 | 1. Change the full name and save. | Profile/card update correctly; the password is not reset and no credentials are sent. | `screenshots/02-edit-02-change-the-full-name-and.png` |
| 3 | TC-3212-EDIT-03 | Happy | P1 | 1. Change to a valid phone number and save. | The phone updates per policy; nothing is reset/sent automatically without tapping resend. | `screenshots/03-edit-03-change-to-a-valid-phone.png` |
| 4 | TC-3212-EDIT-04 | Happy | P1 | 1. Change to a valid email without choosing Email resend, and save. | The email updates; credentials are not sent by email automatically and the password is not reset. | `screenshots/04-edit-04-change-to-a-valid-email.png` |
| 5 | TC-3212-EDIT-05 | Happy | P1 | 1. Change the note and save. | The note updates; role, password and assignments are not affected. | `screenshots/05-edit-05-change-the-note-and-save.png` |
| 6 | TC-3212-EDIT-06 | Happy | P1 | 1. Change the assignment from P1 to P2 and save. | The new assignment applies; P1 access is removed and P2 access granted per policy. | `screenshots/06-edit-06-change-the-assignment-from-p1.png` |
| 7 | TC-3212-EDIT-07 | Happy | P1 | 1. Deselect all ponds on the Edit form and save. | The update succeeds if policy allows; the member loses pond access but activity history is kept. | `screenshots/07-edit-07-deselect-all-ponds-on-the.png` |
| 8 | TC-3212-EDIT-08 | Negative | P1 | 1. Enter an invalid name/phone/email and save. | No update; errors show at the fields and the old data is kept. | `screenshots/08-edit-08-enter-an-invalid-name-phone.png` |
| 9 | TC-3212-EDIT-09 | Negative | P0 | 1. The update API returns an error/timeout. | Card/form do not show fake updated data; an error is shown and the current backend data is kept. | `attachments/09-edit-09-the-update-api-returns-an.json` |
| 10 | TC-3212-EDIT-10 | Edge | P0 | 1. Edit profile/assignments successfully while watching the password hash, reset events and delivery log. | No unintended reset/send; only the fields the user edited change. | `screenshots/10-edit-10-edit-profile-assignments-successfully-while.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-08/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-EDIT-01 | Personal info, email, notes, assignments and resend-capable channels are preloaded correctly. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-EDIT-02 | Profile/card update correctly; the password is not reset and no credentials are sent. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-EDIT-03 | The phone updates per policy; nothing is reset/sent automatically without tapping resend. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-EDIT-04 | The email updates; credentials are not sent by email automatically and the password is not reset. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-EDIT-05 | The note updates; role, password and assignments are not affected. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-EDIT-06 | The new assignment applies; P1 access is removed and P2 access granted per policy. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-EDIT-07 | The update succeeds if policy allows; the member loses pond access but activity history is kept. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-EDIT-08 | No update; errors show at the fields and the old data is kept. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-EDIT-09 | Card/form do not show fake updated data; an error is shown and the current backend data is kept. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3212-EDIT-10 | No unintended reset/send; only the fields the user edited change. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-08/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-08.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-08/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-08/
├── test-report.md
├── video/TT-3212-08.mp4
├── attachments/
│   ├── 09-edit-09-the-update-api-returns-an.json
└── screenshots/
    ├── 01-edit-01-open-the-edit-form-of.png
    ├── 02-edit-02-change-the-full-name-and.png
    ├── 03-edit-03-change-to-a-valid-phone.png
    └── ...
```

Every file the task must produce (9 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-08.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-08/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-08/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-EDIT-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-EDIT-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3212-08/test-report.md`)

```markdown
# Test Report — TT-3212-08: #3212 §4.8 Editing a pond assistant

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3212-08.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3212-EDIT-01 | … | Personal info, email, notes, assignments and resend-capable channels are preload… | … | PASS | screenshots/01-edit-01-open-the-edit-form-of.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
