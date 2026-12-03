# TT-3187-05 — #3187 §4.5 Saving, sync and when settings take effect

| Item | Value |
|---|---|
| Test task | **TT-3187-05** · 10 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.5 Saving, sync and when settings take effect · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 7 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3187-05/` |
| Traceability | US-NO-002, US-NO-003 · AC-11 · FR-12-005 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **saving, sync and when settings take effect** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- U1: defined by ticket #3187 test data (Test plan Q-19)
- U2: defined by ticket #3187 test data (Test plan Q-19)
- U3: defined by ticket #3187 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-SAVE-01 | Happy | P1 | 1. Change global, category, DND and time, then tap "Lưu" (save). | One submit saves the whole configuration together. | `screenshots/01-save-01-change-global-category-dnd-and.png` |
| 2 | TC-3187-SAVE-02 | Happy | P1 | 1. Save succeeds. | Shows success, closes/keeps the modal per design, and applies the new config to later events. | `screenshots/02-save-02-save-succeeds.png` |
| 3 | TC-3187-SAVE-03 | Happy | P1 | 1. Close/reopen the modal after success. | Shows the configuration just saved. | `screenshots/03-save-03-close-reopen-the-modal-after.png` |
| 4 | TC-3187-SAVE-04 | Negative | P1 | 1. The save API returns a validation error. | An error is shown, no fake success, and the user's input is kept. | `attachments/04-save-04-the-save-api-returns-a.json` |
| 5 | TC-3187-SAVE-05 | Negative | P1 | 1. The save API times out/returns 5xx. | The modal keeps the values, allows retry and does not apply a partial config. | `attachments/05-save-05-the-save-api-times-out.json` |
| 6 | TC-3187-SAVE-06 | Edge | P1 | 1. Double-tap Save or submit several times. | Only one valid update; the button shows loading/disabled, with no competing states. | `screenshots/06-save-06-double-tap-save-or-submit.png` |
| 7 | TC-3187-SAVE-07 | Happy | P0 | 1. U1 saves their config; open as U2/another user. | Settings are per user; U1's config does not change U2/U3. | `screenshots/07-save-07-u1-saves-their-config-open.png` |
| 8 | TC-3187-SAVE-08 | Edge | P2 | 1. Open the account on another device after saving. | Config syncs per user if multi-device is supported. | `screenshots/08-save-08-open-the-account-on-another.png` |
| 9 | TC-3187-SAVE-09 | Edge | P0 | 1. Turn global back on after a blocked period. | Old pushes are not sent in bulk afterwards, unless there is a digest/missed requirement. | `screenshots/09-save-09-turn-global-back-on-after.png` |
| 10 | TC-3187-SAVE-10 | Edge | P1 | 1. Events occur just before/after the save. | Only events after the successful save use the new config; earlier events use the old config. | `screenshots/10-save-10-events-occur-just-before-after.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-SAVE-01 | One submit saves the whole configuration together. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-SAVE-02 | Shows success, closes/keeps the modal per design, and applies the new config to later events. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-SAVE-03 | Shows the configuration just saved. | P1 – main flow / key acceptance criterion |
| 4 | TC-3187-SAVE-04 | An error is shown, no fake success, and the user's input is kept. | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-SAVE-05 | The modal keeps the values, allows retry and does not apply a partial config. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-SAVE-06 | Only one valid update; the button shows loading/disabled, with no competing states. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-SAVE-07 | Settings are per user; U1's config does not change U2/U3. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3187-SAVE-08 | Config syncs per user if multi-device is supported. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3187-SAVE-09 | Old pushes are not sent in bulk afterwards, unless there is a digest/missed requirement. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3187-SAVE-10 | Only events after the successful save use the new config; earlier events use the old config. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3187-05/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-05/
├── test-report.md
├── video/TT-3187-05.mp4
├── attachments/
│   ├── 04-save-04-the-save-api-returns-a.json
│   ├── 05-save-05-the-save-api-times-out.json
└── screenshots/
    ├── 01-save-01-change-global-category-dnd-and.png
    ├── 02-save-02-save-succeeds.png
    ├── 03-save-03-close-reopen-the-modal-after.png
    └── ...
```

Every file the task must produce (8 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-SAVE-01 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-02 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-03 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-04 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-05 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-06 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-07 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-08 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-09 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |
| TC-3187-SAVE-10 | US-NO-002, US-NO-003 | AC-11 | FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **US-NO-003** — As a user, I want to view, filter, mark read and delete notifications, so that notification center stays manageable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3187-05/test-report.md`)

```markdown
# Test Report — TT-3187-05: #3187 §4.5 Saving, sync and when settings take effect

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3187-05.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3187-SAVE-01 | … | One submit saves the whole configuration together.… | … | PASS | screenshots/01-save-01-change-global-category-dnd-and.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
