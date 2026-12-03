# TT-3187-07 — #3187 §4.7 Notification List and existing actions preserved

| Item | Value |
|---|---|
| Test task | **TT-3187-07** · 11 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.7 Notification List and existing actions preserved · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera); API – Playwright `request` / curl |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 4 · P1 6 · P2 1) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3187-07/` |
| Traceability | US-NFR-001, US-NO-001, US-NO-003 · AC-01, AC-11 · FR-12-004, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **notification list and existing actions preserved** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- U1, U2; a notificationId of U2.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-LIST-01 | Happy | P0 | 1. Turn global off and trigger a notification. | The item still appears in the in-app list. | `screenshots/01-list-01-turn-global-off-and-trigger.png` |
| 2 | TC-3187-LIST-02 | Happy | P0 | 1. Turn a category off and trigger a notification of that category. | The item still appears with the correct category. | `screenshots/02-list-02-turn-a-category-off-and.png` |
| 3 | TC-3187-LIST-03 | Happy | P0 | 1. An event inside DND. | The item still appears in the list. | `screenshots/03-list-03-an-event-inside-dnd.png` |
| 4 | TC-3187-LIST-04 | Happy | P1 | 1. An unread notification whose push was blocked. | The unread count still increases/stays correct until the user reads/marks it. | `screenshots/04-list-04-an-unread-notification-whose-push.png` |
| 5 | TC-3187-LIST-05 | Happy | P1 | 1. Toggling settings does not change old notifications. | Content, time, category, severity and read status are unchanged. | `screenshots/05-list-05-toggling-settings-does-not-change.png` |
| 6 | TC-3187-LIST-06 | Happy | P1 | 1. Open a notification's detail after its push was blocked. | Opens the correct content and context per permission. | `screenshots/06-list-06-open-a-notification-s-detail.png` |
| 7 | TC-3187-LIST-07 | Happy | P1 | 1. Mark a notification as read. | Read status updates correctly; settings do not affect the existing flow. | `screenshots/07-list-07-mark-a-notification-as-read.png` |
| 8 | TC-3187-LIST-08 | Happy | P1 | 1. Tap "Đọc tất cả" (read all). | All items in scope are handled per the existing flow. | `screenshots/08-list-08-tap-doc-tat-ca-read.png` |
| 9 | TC-3187-LIST-09 | Happy | P1 | 1. Delete a notification. | Deleted per the existing flow; settings and other users' notifications are not deleted. | `screenshots/09-list-09-delete-a-notification.png` |
| 10 | TC-3187-LIST-10 | Edge | P2 | 1. Settings save succeeds, then refresh the list. | The notification list keeps its history and valid unread state; it is not reset/hidden by the push setting. | `screenshots/10-list-10-settings-save-succeeds-then-refresh.png` |
| 11 | TC-3187-LIST-11 | Negative | P0 | 1. U1 changes settings (global off), then opens the notification list.<br>2. With U1's token, call the mark-read API with U2's notificationId.<br>3. With U1's token, call the delete API with U2's notificationId. | New settings do not extend actions beyond the user's own notifications. | `screenshots/11-list-11-u1-changes-settings-global-off.png`<br>`attachments/12-list-11-with-u1-s-token-call.json`<br>`attachments/13-list-11-with-u1-s-token-call.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-LIST-01 | The item still appears in the in-app list. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3187-LIST-02 | The item still appears with the correct category. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3187-LIST-03 | The item still appears in the list. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-LIST-04 | The unread count still increases/stays correct until the user reads/marks it. | P1 – main flow / key acceptance criterion |
| 5 | TC-3187-LIST-05 | Content, time, category, severity and read status are unchanged. | P1 – main flow / key acceptance criterion |
| 6 | TC-3187-LIST-06 | Opens the correct content and context per permission. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-LIST-07 | Read status updates correctly; settings do not affect the existing flow. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-LIST-08 | All items in scope are handled per the existing flow. | P1 – main flow / key acceptance criterion |
| 9 | TC-3187-LIST-09 | Deleted per the existing flow; settings and other users' notifications are not deleted. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-LIST-10 | The notification list keeps its history and valid unread state; it is not reset/hidden by the push setting. | P2 – UI, recovery or minor behaviour |
| 11 | TC-3187-LIST-11 | New settings do not extend actions beyond the user's own notifications. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3187-07/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-07/
├── test-report.md
├── video/TT-3187-07.mp4
├── attachments/
│   ├── 12-list-11-with-u1-s-token-call.json
│   ├── 13-list-11-with-u1-s-token-call.json
└── screenshots/
    ├── 01-list-01-turn-global-off-and-trigger.png
    ├── 02-list-02-turn-a-category-off-and.png
    ├── 03-list-03-an-event-inside-dnd.png
    └── ...
```

Every file the task must produce (11 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 11 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (13 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-LIST-01 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-02 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-03 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-04 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-05 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-06 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-07 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-08 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-09 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-10 | US-NO-001, US-NO-003 | AC-11 | FR-12-004 | Direct |
| TC-3187-LIST-11 | US-NO-001, US-NO-003, US-NFR-001 | AC-01, AC-11 | FR-12-004, NFR-05 | Direct |

Story and AC text:

- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **US-NO-001** — As a user, I want in-app notifications for alerts, tickets and important updates, so that I can follow operational events.
- **US-NO-003** — As a user, I want to view, filter, mark read and delete notifications, so that notification center stays manageable.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3187-07/test-report.md`)

```markdown
# Test Report — TT-3187-07: #3187 §4.7 Notification List and existing actions preserved

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 11)
- **Video:** video/TT-3187-07.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3187-LIST-01 | … | The item still appears in the in-app list.… | … | PASS | screenshots/01-list-01-turn-global-off-and-trigger.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
