# TT-3212-02 — #3212 §4.2 Form and personal information

| Item | Value |
|---|---|
| Test task | **TT-3212-02** · 7 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.2 Form and personal information · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 5 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3212-02/` |
| Traceability | US-AU-004 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **form and personal information** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- S1: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-FORM-01 | Happy | P1 | 1. Open the Add form. | No pond selected by default; the form shows the fixed role, the default channel per design and the "Tạo hỗ trợ viên" (create assistant) button. | `screenshots/01-form-01-open-the-add-form.png` |
| 2 | TC-3212-FORM-02 | Happy | P1 | 1. Open the Edit form of S1. | Name, phone, email, notes, assignments and the resend-login section are preloaded correctly. | `screenshots/02-form-02-open-the-edit-form-of.png` |
| 3 | TC-3212-FORM-03 | Negative | P0 | 1. Look for the current password on the Edit form, in the DOM, responses or UI logs. | The current password is not shown in plaintext anywhere. | `screenshots/03-form-03-look-for-the-current-password.png` |
| 4 | TC-3212-FORM-04 | Happy | P1 | 1. Enter a valid note, and leave the note empty. | Both are valid; the note is saved when given and does not block submit when empty. | `screenshots/04-form-04-enter-a-valid-note-and.png` |
| 5 | TC-3212-FORM-05 | Edge | P1 | 1. Enter leading/trailing spaces, Unicode characters and long strings in the personal fields. | The system trims/validates per the rule. Layout is not broken and no out-of-policy value is saved. | `screenshots/05-form-05-enter-leading-trailing-spaces-unicode.png` |
| 6 | TC-3212-FORM-06 | Edge | P1 | 1. Leave the form after unsaved changes. | A discard confirmation per the design system appears; "Hủy" keeps the form, "Bỏ thay đổi" leaves without saving. | `screenshots/06-form-06-leave-the-form-after-unsaved.png` |
| 7 | TC-3212-FORM-07 | Negative | P0 | 1. Mock preload data with missing/null fields or a failing preload API. | The form shows loading/error, does not take another member's data, and allows retry if supported. | `attachments/07-form-07-mock-preload-data-with-missing.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-FORM-01 | No pond selected by default; the form shows the fixed role, the default channel per design and the "Tạo hỗ trợ viên" (create assistant) button. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-FORM-02 | Name, phone, email, notes, assignments and the resend-login section are preloaded correctly. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-FORM-03 | The current password is not shown in plaintext anywhere. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3212-FORM-04 | Both are valid; the note is saved when given and does not block submit when empty. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-FORM-05 | The system trims/validates per the rule. Layout is not broken and no out-of-policy value is saved. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-FORM-06 | A discard confirmation per the design system appears; "Hủy" keeps the form, "Bỏ thay đổi" leaves without saving. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-FORM-07 | The form shows loading/error, does not take another member's data, and allows retry if supported. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-02/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-02/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-02/
├── test-report.md
├── video/TT-3212-02.mp4
├── attachments/
│   ├── 07-form-07-mock-preload-data-with-missing.json
└── screenshots/
    ├── 01-form-01-open-the-add-form.png
    ├── 02-form-02-open-the-edit-form-of.png
    ├── 03-form-03-look-for-the-current-password.png
    └── ...
```

Every file the task must produce (6 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 7 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (7 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-FORM-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3212-02/test-report.md`)

```markdown
# Test Report — TT-3212-02: #3212 §4.2 Form and personal information

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 7)
- **Video:** video/TT-3212-02.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3212-FORM-01 | … | No pond selected by default; the form shows the fixed role, the default channel … | … | PASS | screenshots/01-form-01-open-the-add-form.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
