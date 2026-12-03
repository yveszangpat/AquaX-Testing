# TT-3198-07 — #3198 §4.7 Cancel, close modal and refresh / error

| Item | Value |
|---|---|
| Test task | **TT-3198-07** · 8 cases |
| Source | Ticket #3198 – Fault report from a device, photo attachments · §4.7 Cancel, close modal and refresh / error · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3198-07/` |
| Traceability | US-TK-001 · AC-08 · FR-09-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **cancel, close modal and refresh / error** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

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
| 1 | TC-3198-CLOSE-01 | Happy | P1 | 1. Open the modal without entering data and tap "Hủy". | The modal closes immediately; no ticket or upload is created. | `screenshots/01-close-01-open-the-modal-without-entering.png` |
| 2 | TC-3198-CLOSE-02 | Happy | P1 | 1. Open the modal without entering data and tap the close icon. | The modal closes immediately; the device section is unchanged. | `screenshots/02-close-02-open-the-modal-without-entering.png` |
| 3 | TC-3198-CLOSE-03 | Edge | P1 | 1. Enter a title/description, then tap "Hủy" or close. | A discard confirmation shows per the agreed behaviour. | `screenshots/03-close-03-enter-a-title-description-then.png` |
| 4 | TC-3198-CLOSE-04 | Happy | P1 | 1. Choose "Hủy" in the discard confirmation. | The modal stays open, the user's data is kept and no ticket is created. | `screenshots/04-close-04-choose-huy-in-the-discard.png` |
| 5 | TC-3198-CLOSE-05 | Happy | P1 | 1. Choose "Bỏ"/"Thoát" (discard/exit) in the discard confirmation. | The modal closes, unsent data is discarded, no ticket is created and the device is unchanged. | `screenshots/05-close-05-choose-bo-thoat-discard-exit.png` |
| 6 | TC-3198-CLOSE-06 | Negative | P0 | 1. Cancel the modal after the create request succeeded but before the response arrived. | The app handles it by request status/idempotency; the created ticket is not lost and no duplicate is created. | `attachments/06-close-06-cancel-the-modal-after-the.json` |
| 7 | TC-3198-CLOSE-07 | Edge | P2 | 1. Refresh/reopen the pond detail after a successful create. | The device section/list is still correct; the new ticket refreshes if the screen supports it; device status is not changed outside the backend. | `screenshots/07-close-07-refresh-reopen-the-pond-detail.png` |
| 8 | TC-3198-CLOSE-08 | Negative | P1 | 1. The network drops on submit; retry after the network recovers. | Form data is kept, an error is shown and retry is safe; no duplicate is sent. | `screenshots/08-close-08-the-network-drops-on-submit.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3198-CLOSE-01 | The modal closes immediately; no ticket or upload is created. | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-CLOSE-02 | The modal closes immediately; the device section is unchanged. | P1 – main flow / key acceptance criterion |
| 3 | TC-3198-CLOSE-03 | A discard confirmation shows per the agreed behaviour. | P1 – main flow / key acceptance criterion |
| 4 | TC-3198-CLOSE-04 | The modal stays open, the user's data is kept and no ticket is created. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-CLOSE-05 | The modal closes, unsent data is discarded, no ticket is created and the device is unchanged. | P1 – main flow / key acceptance criterion |
| 6 | TC-3198-CLOSE-06 | The app handles it by request status/idempotency; the created ticket is not lost and no duplicate is created. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3198-CLOSE-07 | The device section/list is still correct; the new ticket refreshes if the screen supports it; device status is not changed outside the backend. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3198-CLOSE-08 | Form data is kept, an error is shown and retry is safe; no duplicate is sent. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3198-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3198-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3198-07/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3198-07/
├── test-report.md
├── video/TT-3198-07.mp4
├── attachments/
│   ├── 06-close-06-cancel-the-modal-after-the.json
└── screenshots/
    ├── 01-close-01-open-the-modal-without-entering.png
    ├── 02-close-02-open-the-modal-without-entering.png
    ├── 03-close-03-enter-a-title-description-then.png
    └── ...
```

Every file the task must produce (7 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3198-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-CLOSE-01 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-02 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-03 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-04 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-05 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-06 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-07 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-CLOSE-08 | US-TK-001 | AC-08 | FR-09-001 | Direct |

Story and AC text:

- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3198-07/test-report.md`)

```markdown
# Test Report — TT-3198-07: #3198 §4.7 Cancel, close modal and refresh / error

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3198-07.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3198-CLOSE-01 | … | The modal closes immediately; no ticket or upload is created.… | … | PASS | screenshots/01-close-01-open-the-modal-without-entering.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
