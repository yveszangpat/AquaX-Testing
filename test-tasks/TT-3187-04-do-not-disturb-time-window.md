# TT-3187-04 — #3187 §4.4 Do-not-disturb time window

| Item | Value |
|---|---|
| Test task | **TT-3187-04** · 16 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.4 Do-not-disturb time window · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 12 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3187-04/` |
| Traceability | US-NO-002 · AC-11 · FR-12-002, FR-12-005 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **do-not-disturb time window** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- T2: defined by ticket #3187 test data (Test plan Q-19)
- E1: defined by ticket #3187 test data (Test plan Q-19)
- T1: defined by ticket #3187 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-DND-01 | Happy | P1 | 1. Turn on the do-not-disturb switch. | Shows/enables the "Từ giờ" (from) and "Đến giờ" (to) fields with a description of the window. | `screenshots/01-dnd-01-turn-on-the-do-not.png` |
| 2 | TC-3187-DND-02 | Happy | P1 | 1. Enter T2 09:00–17:00 and save. | DND saves and the modal describes the window correctly. | `screenshots/02-dnd-02-enter-t2-09-0017-00.png` |
| 3 | TC-3187-DND-03 | Happy | P0 | 1. DND on with T2; E1 occurs at 12:00. | No push is sent, but the notification is still saved/shown in-app. | `screenshots/03-dnd-03-dnd-on-with-t2-e1.png` |
| 4 | TC-3187-DND-04 | Happy | P0 | 1. DND on with T2; E1 occurs at 18:00. | DND does not block; global/category/recipient are still evaluated for push. | `screenshots/04-dnd-04-dnd-on-with-t2-e1.png` |
| 5 | TC-3187-DND-05 | Happy | P1 | 1. Turn DND off after saving T2. | The window may be kept but does not block push while DND is off. | `screenshots/05-dnd-05-turn-dnd-off-after-saving.png` |
| 6 | TC-3187-DND-06 | Edge | P1 | 1. Turn on DND with T1 22:00–06:00. | The system supports an overnight window and describes it correctly. | `screenshots/06-dnd-06-turn-on-dnd-with-t1.png` |
| 7 | TC-3187-DND-07 | Happy | P0 | 1. DND T1; an event at 23:00 the same day. | Push is blocked; the notification is still saved in-app. | `screenshots/07-dnd-07-dnd-t1-an-event-at.png` |
| 8 | TC-3187-DND-08 | Happy | P0 | 1. DND T1; an event at 02:00 the next day. | Push is blocked. | `screenshots/08-dnd-08-dnd-t1-an-event-at.png` |
| 9 | TC-3187-DND-09 | Happy | P1 | 1. DND T1; an event at the 06:00 boundary. | The boundary is included/excluded per the confirmed rule, consistently in backend and mobile. | `screenshots/09-dnd-09-dnd-t1-an-event-at.png` |
| 10 | TC-3187-DND-10 | Happy | P1 | 1. DND T1; an event at the 22:00 boundary. | The boundary is handled consistently and the delivery status is shown correctly. | `screenshots/10-dnd-10-dnd-t1-an-event-at.png` |
| 11 | TC-3187-DND-11 | Negative | P1 | 1. Turn on DND without a "Từ giờ" value. | Saving is blocked; validation shows and the new config is not applied. | `screenshots/11-dnd-11-turn-on-dnd-without-a.png` |
| 12 | TC-3187-DND-12 | Negative | P1 | 1. Turn on DND without a "Đến giờ" value. | Saving is blocked; validation shows. | `screenshots/12-dnd-12-turn-on-dnd-without-a.png` |
| 13 | TC-3187-DND-13 | Negative | P1 | 1. Enter a time in the wrong format, outside 00:00–23:59, or letters. | Saving is blocked; the field shows an error. | `screenshots/13-dnd-13-enter-a-time-in-the.png` |
| 14 | TC-3187-DND-14 | Negative | P1 | 1. Enter From = To. | Saving is blocked per the proposed rule; an error avoids confusion with blocking the whole day. | `screenshots/14-dnd-14-enter-from-to.png` |
| 15 | TC-3187-DND-15 | Edge | P1 | 1. Turn DND off but keep T1 in the fields, then trigger an event within T1. | Push is not blocked just because the old time is still displayed. | `screenshots/15-dnd-15-turn-dnd-off-but-keep.png` |
| 16 | TC-3187-DND-16 | Edge | P1 | 1. Change the time window without tapping Save, then trigger an event. | The old config stays in effect; unsaved changes do not block push. | `screenshots/16-dnd-16-change-the-time-window-without.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-DND-01 | Shows/enables the "Từ giờ" (from) and "Đến giờ" (to) fields with a description of the window. | P1 – main flow / key acceptance criterion |
| 2 | TC-3187-DND-02 | DND saves and the modal describes the window correctly. | P1 – main flow / key acceptance criterion |
| 3 | TC-3187-DND-03 | No push is sent, but the notification is still saved/shown in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-DND-04 | DND does not block; global/category/recipient are still evaluated for push. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3187-DND-05 | The window may be kept but does not block push while DND is off. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-DND-06 | The system supports an overnight window and describes it correctly. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-DND-07 | Push is blocked; the notification is still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3187-DND-08 | Push is blocked. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3187-DND-09 | The boundary is included/excluded per the confirmed rule, consistently in backend and mobile. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-DND-10 | The boundary is handled consistently and the delivery status is shown correctly. | P1 – main flow / key acceptance criterion |
| 11 | TC-3187-DND-11 | Saving is blocked; validation shows and the new config is not applied. | P1 – main flow / key acceptance criterion |
| 12 | TC-3187-DND-12 | Saving is blocked; validation shows. | P1 – main flow / key acceptance criterion |
| 13 | TC-3187-DND-13 | Saving is blocked; the field shows an error. | P1 – main flow / key acceptance criterion |
| 14 | TC-3187-DND-14 | Saving is blocked per the proposed rule; an error avoids confusion with blocking the whole day. | P1 – main flow / key acceptance criterion |
| 15 | TC-3187-DND-15 | Push is not blocked just because the old time is still displayed. | P1 – main flow / key acceptance criterion |
| 16 | TC-3187-DND-16 | The old config stays in effect; unsaved changes do not block push. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-04/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. Write `test-reports/TT-3187-04/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-04/
├── test-report.md
├── video/TT-3187-04.mp4
└── screenshots/
    ├── 01-dnd-01-turn-on-the-do-not.png
    ├── 02-dnd-02-enter-t2-09-0017-00.png
    ├── 03-dnd-03-dnd-on-with-t2-e1.png
    └── ...
```

Every file the task must produce (16 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 16 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (16 files in total) |
| `video/TT-3187-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-DND-01 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-02 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-03 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-04 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-05 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-06 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-07 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-08 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-09 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-10 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-11 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-12 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-13 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-14 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-15 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |
| TC-3187-DND-16 | US-NO-002 | AC-11 | FR-12-002, FR-12-005 | Partial |

Story and AC text:

- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3187-04/test-report.md`)

```markdown
# Test Report — TT-3187-04: #3187 §4.4 Do-not-disturb time window

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 16)
- **Video:** video/TT-3187-04.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3187-DND-01 | … | Shows/enables the "Từ giờ" (from) and "Đến giờ" (to) fields with a description o… | … | PASS | screenshots/01-dnd-01-turn-on-the-do-not.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
