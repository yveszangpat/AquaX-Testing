# TT-3211-05 — #3211 §4.5 Status change and action entry points

| Item | Value |
|---|---|
| Test task | **TT-3211-05** · 10 cases |
| Source | Ticket #3211 – Pond assistant & technician list · §4.5 Status change and action entry points · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 8 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3211-05/` |
| Traceability | US-AU-004, US-AU-005 · AC-02 · FR-01-004, FR-01-006 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **status change and action entry points** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- A1: defined by ticket #3211 test data (Test plan Q-19)
- T1: defined by ticket #3211 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-ACTION-01 | Happy | P1 | 1. Tap "Thêm mới" on the "Hỗ trợ viên" tab. | Opens the add-assistant flow for the role/tab, or the role choice in a modal, per design. | `screenshots/01-action-01-tap-them-moi-on-the.png` |
| 2 | TC-3211-ACTION-02 | Happy | P1 | 1. Tap "Thêm mới" on the "Kỹ thuật viên" tab. | Opens the add-technician flow for the role/tab or modal per design. | `screenshots/02-action-02-tap-them-moi-on-the.png` |
| 3 | TC-3211-ACTION-03 | Edge | P1 | 1. "Thêm mới" opens a role selector modal if the product requires it. | The default/selected role matches the current tab; no wrong role is created. | `screenshots/03-action-03-them-moi-opens-a-role.png` |
| 4 | TC-3211-ACTION-04 | Happy | P1 | 1. Tap "Gán hồ" on card A1/T1. | Opens the assign-pond flow for the correct member, keeping the role/member context. | `screenshots/04-action-04-tap-gan-ho-on-card.png` |
| 5 | TC-3211-ACTION-05 | Happy | P1 | 1. Tap "Sửa" on card A1/T1. | Opens the edit flow of the correct member, without preloading another member. | `screenshots/05-action-05-tap-sua-on-card-a1.png` |
| 6 | TC-3211-ACTION-06 | Happy | P1 | 1. Tap a member's status switch according to permission. | Opens the corresponding enable/disable flow; the visual state does not change before the backend confirms unless the design allows optimistic updates. | `screenshots/06-action-06-tap-a-member-s-status.png` |
| 7 | TC-3211-ACTION-07 | Happy | P1 | 1. Tap "Xóa" on an eligible member. | Opens the delete-member flow for the correct member. | `screenshots/07-action-07-tap-xoa-on-an-eligible.png` |
| 8 | TC-3211-ACTION-08 | Negative | P0 | 1. Trigger a card action as a user without permission. | The action is hidden/disabled and the backend rejects direct requests. | `screenshots/08-action-08-trigger-a-card-action-as.png` |
| 9 | TC-3211-ACTION-09 | Edge | P1 | 1. A member is deleted/has permission revoked while the card is shown, then an action is tapped. | The backend rejects it and the app asks to refresh; stale data is not opened/edited/deleted as if successful. | `screenshots/09-action-09-a-member-is-deleted-has.png` |
| 10 | TC-3211-ACTION-10 | Edge | P2 | 1. Double-tap an action or act while the previous request is pending. | The button shows loading/disabled; no duplicate flow/request is created. | `attachments/10-action-10-double-tap-an-action-or.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3211-ACTION-01 | Opens the add-assistant flow for the role/tab, or the role choice in a modal, per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-ACTION-02 | Opens the add-technician flow for the role/tab or modal per design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-ACTION-03 | The default/selected role matches the current tab; no wrong role is created. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-ACTION-04 | Opens the assign-pond flow for the correct member, keeping the role/member context. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-ACTION-05 | Opens the edit flow of the correct member, without preloading another member. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-ACTION-06 | Opens the corresponding enable/disable flow; the visual state does not change before the backend confirms unless the design allows optimistic updates. | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-ACTION-07 | Opens the delete-member flow for the correct member. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-ACTION-08 | The action is hidden/disabled and the backend rejects direct requests. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3211-ACTION-09 | The backend rejects it and the app asks to refresh; stale data is not opened/edited/deleted as if successful. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-ACTION-10 | The button shows loading/disabled; no duplicate flow/request is created. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3211-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3211-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3211-05/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3211-05/
├── test-report.md
├── video/TT-3211-05.mp4
├── attachments/
│   ├── 10-action-10-double-tap-an-action-or.json
└── screenshots/
    ├── 01-action-01-tap-them-moi-on-the.png
    ├── 02-action-02-tap-them-moi-on-the.png
    ├── 03-action-03-them-moi-opens-a-role.png
    └── ...
```

Every file the task must produce (9 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3211-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-ACTION-01 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-02 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-03 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-04 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-05 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-06 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-07 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-08 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-09 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |
| TC-3211-ACTION-10 | US-AU-004, US-AU-005 | AC-02 | FR-01-004, FR-01-006 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-005** — As an admin, I want to disable users instead of deleting history, so that operational traceability is preserved.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3211-05/test-report.md`)

```markdown
# Test Report — TT-3211-05: #3211 §4.5 Status change and action entry points

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 10)
- **Video:** video/TT-3211-05.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3211-ACTION-01 | … | Opens the add-assistant flow for the role/tab, or the role choice in a modal, pe… | … | PASS | screenshots/01-action-01-tap-them-moi-on-the.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
