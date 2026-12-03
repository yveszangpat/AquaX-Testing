# TT-3187-03 — #3187 §4.3 Settings per notification category

| Item | Value |
|---|---|
| Test task | **TT-3187-03** · 12 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.3 Settings per notification category · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 8 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3187-03/` |
| Traceability | US-NO-002 · AC-11 · FR-12-005 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **settings per notification category** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- C1: defined by ticket #3187 test data (Test plan Q-19)
- C6: defined by ticket #3187 test data (Test plan Q-19)
- C2: defined by ticket #3187 test data (Test plan Q-19)
- U4: defined by ticket #3187 test data (Test plan Q-19)
- E2: defined by ticket #3187 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-CATEGORY-01 | Happy | P1 | 1. Open the categories section. | Shows all of C1–C6 per the design/data contract. | `screenshots/01-category-01-open-the-categories-section.png` |
| 2 | TC-3187-CATEGORY-02 | Happy | P1 | 1. Turn off the "Cảnh báo môi trường" (environment alerts) category. | Only C1's toggle turns off; other categories keep their states. | `screenshots/02-category-02-turn-off-the-canh-bao.png` |
| 3 | TC-3187-CATEGORY-03 | Happy | P0 | 1. C1 off, global on, DND off; a C1 event occurs. | No push; the C1 notification is still saved and shown in-app. | `screenshots/03-category-03-c1-off-global-on-dnd.png` |
| 4 | TC-3187-CATEGORY-04 | Happy | P0 | 1. C1 off; a C2 event occurs with global on, outside DND. | C2 may still send push; C1 does not affect other categories. | `screenshots/04-category-04-c1-off-a-c2-event.png` |
| 5 | TC-3187-CATEGORY-05 | Happy | P1 | 1. Turn C1 back on and save. | A new C1 event outside DND may send push if the recipient is valid. | `screenshots/05-category-05-turn-c1-back-on-and.png` |
| 6 | TC-3187-CATEGORY-06 | Edge | P1 | 1. Turn off C1–C6 in turn. | Each toggle works independently and does not reset other categories. | `screenshots/06-category-06-turn-off-c1c6-in-turn.png` |
| 7 | TC-3187-CATEGORY-07 | Happy | P1 | 1. Toggle "Cho ăn" (feeding), "Báo cáo" (reports), "Trợ lý AI" (AI assistant). | Each category has the right key and label and its state is saved separately. | `screenshots/07-category-07-toggle-cho-an-feeding-bao.png` |
| 8 | TC-3187-CATEGORY-08 | Negative | P0 | 1. A C1 event for a user without recipient permission. | No notification is created/sent to U4, even though C1 and global are on. | `screenshots/08-category-08-a-c1-event-for-a.png` |
| 9 | TC-3187-CATEGORY-09 | Negative | P1 | 1. Event E2 has no category mapping. | No push is sent automatically; fallback/log per the backend rule, and the notification list does not crash. | `screenshots/09-category-09-event-e2-has-no-category.png` |
| 10 | TC-3187-CATEGORY-10 | Edge | P1 | 1. The backend category code differs from the localised label. | Mapping uses a stable category code; label translation does not break the toggle. | `screenshots/10-category-10-the-backend-category-code-differs.png` |
| 11 | TC-3187-CATEGORY-11 | Happy | P1 | 1. Turn a category off, then reopen the modal. | The saved category state is shown correctly. | `screenshots/11-category-11-turn-a-category-off-then.png` |
| 12 | TC-3187-CATEGORY-12 | Edge | P2 | 1. A category toggle is changed at the same time on two devices. | Conflict/sync is handled per policy; no silent overwrite outside the confirmed mechanism. | `screenshots/12-category-12-a-category-toggle-is-changed.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-CATEGORY-01 | Shows all of C1–C6 per the design/data contract. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-CATEGORY-02 | Only C1's toggle turns off; other categories keep their states. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-CATEGORY-03 | No push; the C1 notification is still saved and shown in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-CATEGORY-04 | C2 may still send push; C1 does not affect other categories. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3187-CATEGORY-05 | A new C1 event outside DND may send push if the recipient is valid. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-CATEGORY-06 | Each toggle works independently and does not reset other categories. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-CATEGORY-07 | Each category has the right key and label and its state is saved separately. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-CATEGORY-08 | No notification is created/sent to U4, even though C1 and global are on. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3187-CATEGORY-09 | No push is sent automatically; fallback/log per the backend rule, and the notification list does not crash. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-CATEGORY-10 | Mapping uses a stable category code; label translation does not break the toggle. | P1 – main flow / key acceptance criterion |
| 11 | TC-3187-CATEGORY-11 | The saved category state is shown correctly. | P1 – main flow / key acceptance criterion |
| 12 | TC-3187-CATEGORY-12 | Conflict/sync is handled per policy; no silent overwrite outside the confirmed mechanism. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-03/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. Write `test-reports/TT-3187-03/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-03/
├── test-report.md
├── video/TT-3187-03.mp4
└── screenshots/
    ├── 01-category-01-open-the-categories-section.png
    ├── 02-category-02-turn-off-the-canh-bao.png
    ├── 03-category-03-c1-off-global-on-dnd.png
    └── ...
```

Every file the task must produce (12 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `video/TT-3187-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-CATEGORY-01 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-02 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-03 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-04 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-05 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-06 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-07 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-08 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-09 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-10 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-11 | US-NO-002 | AC-11 | FR-12-005 | Partial |
| TC-3187-CATEGORY-12 | US-NO-002 | AC-11 | FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3187-03/test-report.md`)

```markdown
# Test Report — TT-3187-03: #3187 §4.3 Settings per notification category

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 12)
- **Video:** video/TT-3187-03.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3187-CATEGORY-01 | … | Shows all of C1–C6 per the design/data contract.… | … | PASS | screenshots/01-category-01-open-the-categories-section.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
