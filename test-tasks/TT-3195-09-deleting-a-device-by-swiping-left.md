# TT-3195-09 — #3195 §4.9 Deleting a device by swiping left

| Item | Value |
|---|---|
| Test task | **TT-3195-09** · 12 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.9 Deleting a device by swiping left · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 8 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3195-09/` |
| Traceability | US-FP-006 · AC-02 · FR-02-005 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **deleting a device by swiping left** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- D2: defined by ticket #3195 test data (Test plan Q-19)
- D1: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-DELETE-01 | Happy | P1 | 1. Swipe item D2 to the left. | The delete action shows for D2 only, not other items. | `screenshots/01-delete-01-swipe-item-d2-to-the.png` |
| 2 | TC-3195-DELETE-02 | Happy | P1 | 1. Tap delete while D2 is Offline. | The app checks the latest status, then opens the "Xóa thiết bị" (delete device) pop-up. | `screenshots/02-delete-02-tap-delete-while-d2-is.png` |
| 3 | TC-3195-DELETE-03 | Happy | P1 | 1. Check D2's pop-up. | Correct D2 name, a warning that it cannot be undone, with "Hủy" and a red "Xóa". | `screenshots/03-delete-03-check-d2-s-pop-up.png` |
| 4 | TC-3195-DELETE-04 | Happy | P1 | 1. Tap "Hủy" in the Offline pop-up. | The pop-up closes; D2 stays in the list and the mapping is unchanged. | `screenshots/04-delete-04-tap-huy-in-the-offline.png` |
| 5 | TC-3195-DELETE-05 | Happy | P0 | 1. Tap "Xóa" for D2 and the backend succeeds. | D2 is unassigned/deleted per policy; it is removed from the list and the count refreshed only after success. | `screenshots/05-delete-05-tap-xoa-for-d2-and.png` |
| 6 | TC-3195-DELETE-06 | Negative | P1 | 1. The delete/unassign API for D2 fails/times out. | D2 is still shown, the error is clear and retry is allowed; nothing is falsely deleted in the UI. | `attachments/06-delete-06-the-delete-unassign-api-for.json` |
| 7 | TC-3195-DELETE-07 | Happy | P1 | 1. Tap delete on Online D1. | The app opens the "Không thể xóa thiết bị" (cannot delete device) pop-up, not the delete confirmation. | `screenshots/07-delete-07-tap-delete-on-online-d1.png` |
| 8 | TC-3195-DELETE-08 | Happy | P1 | 1. Check the Online-device pop-up. | The content asks to disconnect before deleting; it only has a "Quay lại" (back) button. | `screenshots/08-delete-08-check-the-online-device-pop.png` |
| 9 | TC-3195-DELETE-09 | Negative | P0 | 1. From the Online pop-up, look for any further delete button/action. | There is no delete button; no delete/unassign request is created. | `screenshots/09-delete-09-from-the-online-pop-up.png` |
| 10 | TC-3195-DELETE-10 | Edge | P0 | 1. D2 becomes Online after the delete action opened but before confirming. | Backend/app recheck and block it; the "cannot delete" pop-up is shown. | `screenshots/10-delete-10-d2-becomes-online-after-the.png` |
| 11 | TC-3195-DELETE-11 | Negative | P0 | 1. Modify the request to delete the device master instead of unassigning the mapping when policy only allows unassign. | The backend rejects it/does not delete the device master by mistake. | `attachments/11-delete-11-modify-the-request-to-delete.json` |
| 12 | TC-3195-DELETE-12 | Edge | P1 | 1. Double-tap delete or retry after a timeout. | Only one delete/unassign request; the button shows loading/disabled and no undefined state is created. | `screenshots/12-delete-12-double-tap-delete-or-retry.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-09/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-DELETE-01 | The delete action shows for D2 only, not other items. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-DELETE-02 | The app checks the latest status, then opens the "Xóa thiết bị" (delete device) pop-up. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-DELETE-03 | Correct D2 name, a warning that it cannot be undone, with "Hủy" and a red "Xóa". | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-DELETE-04 | The pop-up closes; D2 stays in the list and the mapping is unchanged. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-DELETE-05 | D2 is unassigned/deleted per policy; it is removed from the list and the count refreshed only after success. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3195-DELETE-06 | D2 is still shown, the error is clear and retry is allowed; nothing is falsely deleted in the UI. | P1 – main flow / key acceptance criterion |
| 7 | TC-3195-DELETE-07 | The app opens the "Không thể xóa thiết bị" (cannot delete device) pop-up, not the delete confirmation. | P1 – main flow / key acceptance criterion |
| 8 | TC-3195-DELETE-08 | The content asks to disconnect before deleting; it only has a "Quay lại" (back) button. | P1 – main flow / key acceptance criterion |
| 9 | TC-3195-DELETE-09 | There is no delete button; no delete/unassign request is created. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3195-DELETE-10 | Backend/app recheck and block it; the "cannot delete" pop-up is shown. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3195-DELETE-11 | The backend rejects it/does not delete the device master by mistake. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3195-DELETE-12 | Only one delete/unassign request; the button shows loading/disabled and no undefined state is created. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-09/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-09.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3195-09/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-09/
├── test-report.md
├── video/TT-3195-09.mp4
├── attachments/
│   ├── 06-delete-06-the-delete-unassign-api-for.json
│   ├── 11-delete-11-modify-the-request-to-delete.json
└── screenshots/
    ├── 01-delete-01-swipe-item-d2-to-the.png
    ├── 02-delete-02-tap-delete-while-d2-is.png
    ├── 03-delete-03-check-d2-s-pop-up.png
    └── ...
```

Every file the task must produce (10 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-09.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-09/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-09/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-DELETE-01 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-02 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-03 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-04 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-05 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-06 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-07 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-08 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-09 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-10 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-11 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-12 | US-FP-006 | AC-02 | FR-02-005 | Direct |

Story and AC text:

- **US-FP-006** — As an admin, I want to assign sensors and devices to ponds, so that monitoring and commands are linked to the right pond.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3195-09/test-report.md`)

```markdown
# Test Report — TT-3195-09: #3195 §4.9 Deleting a device by swiping left

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 12)
- **Video:** video/TT-3195-09.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3195-DELETE-01 | … | The delete action shows for D2 only, not other items.… | … | PASS | screenshots/01-delete-01-swipe-item-d2-to-the.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
