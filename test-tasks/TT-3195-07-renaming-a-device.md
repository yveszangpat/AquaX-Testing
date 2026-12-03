# TT-3195-07 — #3195 §4.7 Renaming a device

| Item | Value |
|---|---|
| Test task | **TT-3195-07** · 10 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.7 Renaming a device · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 3 · P1 7 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3195-07/` |
| Traceability | US-FP-006 · AC-02 · FR-02-005 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **renaming a device** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- D1: defined by ticket #3195 test data (Test plan Q-19)
- D2: defined by ticket #3195 test data (Test plan Q-19)
- C1: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-RENAME-01 | Happy | P1 | 1. Check each device item. | The edit icon is in the right position per design. | `screenshots/01-rename-01-check-each-device-item.png` |
| 2 | TC-3195-RENAME-02 | Happy | P0 | 1. Tap D1's edit icon. | Opens the "Đặt tên thiết bị" (name device) modal for D1, prefilled with its current name. | `screenshots/02-rename-02-tap-d1-s-edit-icon.png` |
| 3 | TC-3195-RENAME-03 | Negative | P0 | 1. Tap D1's icon but the request/modal context uses D2. | Backend/client keep D1; the wrong device is not renamed. | `attachments/03-rename-03-tap-d1-s-icon-but.json` |
| 4 | TC-3195-RENAME-04 | Happy | P1 | 1. Change D1's name to a valid name, then tap "Hủy". | The modal closes, D1's name is unchanged and no update is called. | `screenshots/04-rename-04-change-d1-s-name-to.png` |
| 5 | TC-3195-RENAME-05 | Happy | P1 | 1. Enter a valid name, then tap "Xác nhận" (confirm). | The backend updates D1's display name; the list changes only after a successful response. | `screenshots/05-rename-05-enter-a-valid-name-then.png` |
| 6 | TC-3195-RENAME-06 | Negative | P1 | 1. Enter an empty name or only spaces. | Validation at the field; no submit. | `screenshots/06-rename-06-enter-an-empty-name-or.png` |
| 7 | TC-3195-RENAME-07 | Edge | P1 | 1. Enter a name with Unicode, Vietnamese diacritics, leading/trailing spaces and boundary length. | Trimmed/validated per the rule; correct encoding and no broken layout. | `screenshots/07-rename-07-enter-a-name-with-unicode.png` |
| 8 | TC-3195-RENAME-08 | Negative | P1 | 1. Enter a name over the character limit or with invalid characters. | An error/limit per config is shown; bad data is not saved. | `screenshots/08-rename-08-enter-a-name-over-the.png` |
| 9 | TC-3195-RENAME-09 | Negative | P1 | 1. The rename API fails/times out. | The old name stays in the list, the new input stays in the modal, and retry is allowed. | `attachments/09-rename-09-the-rename-api-fails-times.json` |
| 10 | TC-3195-RENAME-10 | Edge | P0 | 1. C1 renames D1 on another device while the modal is open. | The conflict/stale state is handled; no blind overwrite, and a reload is requested if needed. | `screenshots/10-rename-10-c1-renames-d1-on-another.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-RENAME-01 | The edit icon is in the right position per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-RENAME-02 | Opens the "Đặt tên thiết bị" (name device) modal for D1, prefilled with its current name. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3195-RENAME-03 | Backend/client keep D1; the wrong device is not renamed. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3195-RENAME-04 | The modal closes, D1's name is unchanged and no update is called. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-RENAME-05 | The backend updates D1's display name; the list changes only after a successful response. | P1 – main flow / key acceptance criterion |
| 6 | TC-3195-RENAME-06 | Validation at the field; no submit. | P1 – main flow / key acceptance criterion |
| 7 | TC-3195-RENAME-07 | Trimmed/validated per the rule; correct encoding and no broken layout. | P1 – main flow / key acceptance criterion |
| 8 | TC-3195-RENAME-08 | An error/limit per config is shown; bad data is not saved. | P1 – main flow / key acceptance criterion |
| 9 | TC-3195-RENAME-09 | The old name stays in the list, the new input stays in the modal, and retry is allowed. | P1 – main flow / key acceptance criterion |
| 10 | TC-3195-RENAME-10 | The conflict/stale state is handled; no blind overwrite, and a reload is requested if needed. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3195-07/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-07/
├── test-report.md
├── video/TT-3195-07.mp4
├── attachments/
│   ├── 03-rename-03-tap-d1-s-icon-but.json
│   ├── 09-rename-09-the-rename-api-fails-times.json
└── screenshots/
    ├── 01-rename-01-check-each-device-item.png
    ├── 02-rename-02-tap-d1-s-edit-icon.png
    ├── 04-rename-04-change-d1-s-name-to.png
    └── ...
```

Every file the task must produce (8 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-RENAME-01 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-02 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-03 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-04 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-05 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-06 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-07 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-08 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-09 | US-FP-006 | AC-02 | FR-02-005 | Partial |
| TC-3195-RENAME-10 | US-FP-006 | AC-02 | FR-02-005 | Partial |

Story and AC text:

- **US-FP-006** — As an admin, I want to assign sensors and devices to ponds, so that monitoring and commands are linked to the right pond.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3195-07/test-report.md`)

```markdown
# Test Report — TT-3195-07: #3195 §4.7 Renaming a device

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3195-07.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3195-RENAME-01 | … | The edit icon is in the right position per design.… | … | PASS | screenshots/01-rename-01-check-each-device-item.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
