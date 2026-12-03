# TT-3195-13 — #3195 §4.13 Loading, refresh, error and sync

| Item | Value |
|---|---|
| Test task | **TT-3195-13** · 8 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.13 Loading, refresh, error and sync · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 3 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3195-13/` |
| Traceability | US-FP-007, US-NFR-006 · AC-11 · FR-02-006, NFR-11 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, refresh, error and sync** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- P1: defined by ticket #3195 test data (Test plan Q-19)
- P2: defined by ticket #3195 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-COMMON-01 | Happy | P2 | 1. Open the detail while APIs are pending. | A loading state shows; undetermined data is not rendered. | `screenshots/01-common-01-open-the-detail-while-apis.png` |
| 2 | TC-3195-COMMON-02 | Happy | P2 | 1. One section finishes loading before others. | Successful sections display independently; the screen does not go fully blank. | `screenshots/02-common-02-one-section-finishes-loading-before.png` |
| 3 | TC-3195-COMMON-03 | Negative | P0 | 1. All APIs fail. | An overall error state with Retry; no fallback to mock/another pond. | `screenshots/03-common-03-all-apis-fail.png` |
| 4 | TC-3195-COMMON-04 | Edge | P1 | 1. The water API fails but device/alert/crop succeed. | Only water fails; other sections remain usable. | `attachments/04-common-04-the-water-api-fails-but.json` |
| 5 | TC-3195-COMMON-05 | Edge | P0 | 1. Device add/rename/delete succeeds, then refresh. | List, count, name and mapping match the latest backend. | `screenshots/05-common-05-device-add-rename-delete-succeeds.png` |
| 6 | TC-3195-COMMON-06 | Edge | P1 | 1. The app resumes after an assignment/session change. | Scope/permission are rechecked; data no longer permitted is removed. | `screenshots/06-common-06-the-app-resumes-after-an.png` |
| 7 | TC-3195-COMMON-07 | Negative | P1 | 1. Retry several times after API errors. | No duplicate requests/results outside policy; the final data is in the correct context. | `attachments/07-common-07-retry-several-times-after-api.json` |
| 8 | TC-3195-COMMON-08 | Edge | P2 | 1. Section responses arrive out of order. | The latest response is not overwritten by an old one; P1/P2 are not mixed. | `screenshots/08-common-08-section-responses-arrive-out-of.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-13/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-COMMON-01 | A loading state shows; undetermined data is not rendered. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3195-COMMON-02 | Successful sections display independently; the screen does not go fully blank. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3195-COMMON-03 | An overall error state with Retry; no fallback to mock/another pond. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3195-COMMON-04 | Only water fails; other sections remain usable. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-COMMON-05 | List, count, name and mapping match the latest backend. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3195-COMMON-06 | Scope/permission are rechecked; data no longer permitted is removed. | P1 – main flow / key acceptance criterion |
| 7 | TC-3195-COMMON-07 | No duplicate requests/results outside policy; the final data is in the correct context. | P1 – main flow / key acceptance criterion |
| 8 | TC-3195-COMMON-08 | The latest response is not overwritten by an old one; P1/P2 are not mixed. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-13/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-13.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3195-13/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-13/
├── test-report.md
├── video/TT-3195-13.mp4
├── attachments/
│   ├── 04-common-04-the-water-api-fails-but.json
│   ├── 07-common-07-retry-several-times-after-api.json
└── screenshots/
    ├── 01-common-01-open-the-detail-while-apis.png
    ├── 02-common-02-one-section-finishes-loading-before.png
    ├── 03-common-03-all-apis-fail.png
    └── ...
```

Every file the task must produce (6 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-13.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-13/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-13/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-COMMON-01 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-02 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-03 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-04 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-05 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-06 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-07 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |
| TC-3195-COMMON-08 | US-FP-007, US-NFR-006 | AC-11 | FR-02-006, NFR-11 | Partial |

Story and AC text:

- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3195-13/test-report.md`)

```markdown
# Test Report — TT-3195-13: #3195 §4.13 Loading, refresh, error and sync

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 8)
- **Video:** video/TT-3195-13.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3195-COMMON-01 | … | A loading state shows; undetermined data is not rendered.… | … | PASS | screenshots/01-common-01-open-the-detail-while-apis.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
