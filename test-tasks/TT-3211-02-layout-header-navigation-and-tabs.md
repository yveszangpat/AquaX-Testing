# TT-3211-02 — #3211 §4.2 Layout, header, navigation and tabs

| Item | Value |
|---|---|
| Test task | **TT-3211-02** · 12 cases |
| Source | Ticket #3211 – Pond assistant & technician list · §4.2 Layout, header, navigation and tabs · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 10 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3211-02/` |
| Traceability | US-AU-004, US-AU-007 · AC-02 · FR-01-006 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove that **layout, header, navigation and tabs** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- O1: defined by ticket #3211 test data (Test plan Q-19)
- O2: defined by ticket #3211 test data (Test plan Q-19)
- T1: defined by ticket #3211 test data (Test plan Q-19)
- T2: defined by ticket #3211 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-LAYOUT-01 | Happy | P1 | 1. Open the "Hỗ trợ & Kỹ thuật" screen. | The AquaX header, notification icon and navigation match the current design. | `screenshots/01-layout-01-open-the-ho-tro-ky.png` |
| 2 | TC-3211-LAYOUT-02 | Happy | P1 | 1. Check the screen title and description. | Shows "Hỗ trợ & Kỹ thuật" and the description "Quản lý đội ngũ hỗ trợ viên" (manage the assistant team) or equivalent. | `screenshots/02-layout-02-check-the-screen-title-and.png` |
| 3 | TC-3211-LAYOUT-03 | Happy | P1 | 1. Check the "Thêm mới" (Add new) button. | The button is in the right position/style; it shows only when O1 has permission to add members. | `screenshots/03-layout-03-check-the-them-moi-add.png` |
| 4 | TC-3211-LAYOUT-04 | Negative | P1 | 1. Open the screen as O2 or a user without add permission. | The "Thêm mới" button is hidden/disabled or the click is blocked by the backend. | `screenshots/04-layout-04-open-the-screen-as-o2.png` |
| 5 | TC-3211-LAYOUT-05 | Happy | P1 | 1. Check the two role tabs. | There are exactly the tabs "Hỗ trợ viên" and "Kỹ thuật viên"; members of the two roles are not mixed in one tab. | `screenshots/05-layout-05-check-the-two-role-tabs.png` |
| 6 | TC-3211-LAYOUT-06 | Happy | P1 | 1. Open the screen for the first time with the product default. | The default tab follows the confirmed decision (proposed: "Hỗ trợ viên"). | `screenshots/06-layout-06-open-the-screen-for-the.png` |
| 7 | TC-3211-LAYOUT-07 | Happy | P1 | 1. Check the visual state of the selected tab. | The active tab has a clear style; inactive tabs do not look active. | `screenshots/07-layout-07-check-the-visual-state-of.png` |
| 8 | TC-3211-LAYOUT-08 | Happy | P1 | 1. Check the counts on both tabs with O1's dataset. | Each tab shows the number of members of that role within O1's scope, not the system-wide total. | `screenshots/08-layout-08-check-the-counts-on-both.png` |
| 9 | TC-3211-LAYOUT-09 | Edge | P1 | 1. Use a dataset with Active and "Không HĐ" (inactive) members. | The count follows the confirmed policy; no member is counted twice. | `screenshots/09-layout-09-use-a-dataset-with-active.png` |
| 10 | TC-3211-LAYOUT-10 | Happy | P1 | 1. Switch from the "Hỗ trợ viên" tab to "Kỹ thuật viên". | List, count, active state and cards update to the T1/T2 role. | `screenshots/10-layout-10-switch-from-the-ho-tro.png` |
| 11 | TC-3211-LAYOUT-11 | Edge | P2 | 1. Switch tabs while a search keyword is entered. | The keyword is kept and re-applied on the new tab; results from the old tab are not shown. | `screenshots/11-layout-11-switch-tabs-while-a-search.png` |
| 12 | TC-3211-LAYOUT-12 | Happy | P2 | 1. Check the bottom navigation and the Farm/management area tab. | Current navigation is kept; the active item matches the current flow. | `screenshots/12-layout-12-check-the-bottom-navigation-and.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3211-LAYOUT-01 | The AquaX header, notification icon and navigation match the current design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-LAYOUT-02 | Shows "Hỗ trợ & Kỹ thuật" and the description "Quản lý đội ngũ hỗ trợ viên" (manage the assistant team) or equivalent. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-LAYOUT-03 | The button is in the right position/style; it shows only when O1 has permission to add members. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-LAYOUT-04 | The "Thêm mới" button is hidden/disabled or the click is blocked by the backend. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-LAYOUT-05 | There are exactly the tabs "Hỗ trợ viên" and "Kỹ thuật viên"; members of the two roles are not mixed in one tab. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-LAYOUT-06 | The default tab follows the confirmed decision (proposed: "Hỗ trợ viên"). | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-LAYOUT-07 | The active tab has a clear style; inactive tabs do not look active. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-LAYOUT-08 | Each tab shows the number of members of that role within O1's scope, not the system-wide total. | P1 – main flow / key acceptance criterion |
| 9 | TC-3211-LAYOUT-09 | The count follows the confirmed policy; no member is counted twice. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-LAYOUT-10 | List, count, active state and cards update to the T1/T2 role. | P1 – main flow / key acceptance criterion |
| 11 | TC-3211-LAYOUT-11 | The keyword is kept and re-applied on the new tab; results from the old tab are not shown. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3211-LAYOUT-12 | Current navigation is kept; the active item matches the current flow. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3211-02/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3211-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. Write `test-reports/TT-3211-02/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3211-02/
├── test-report.md
├── video/TT-3211-02.mp4
└── screenshots/
    ├── 01-layout-01-open-the-ho-tro-ky.png
    ├── 02-layout-02-check-the-screen-title-and.png
    ├── 03-layout-03-check-the-them-moi-add.png
    └── ...
```

Every file the task must produce (12 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `video/TT-3211-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3211-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-LAYOUT-01 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-02 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-03 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-04 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-05 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-06 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-07 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-08 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-09 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-10 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-11 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-LAYOUT-12 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3211-02/test-report.md`)

```markdown
# Test Report — TT-3211-02: #3211 §4.2 Layout, header, navigation and tabs

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 12)
- **Video:** video/TT-3211-02.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3211-LAYOUT-01 | … | The AquaX header, notification icon and navigation match the current design.… | … | PASS | screenshots/01-layout-01-open-the-ho-tro-ky.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
