# TT-3215-06 — #3215 §4.6 Loading, empty state, error and data freshness

| Item | Value |
|---|---|
| Test task | **TT-3215-06** · 9 cases |
| Source | Ticket #3215 – Home, farm list and farm detail · §4.6 Loading, empty state, error and data freshness · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – Maestro on iOS Simulator |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 3 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Evidence folder | `test-reports/TT-3215-06/` |
| Traceability | US-NFR-006, US-WM-001 · AC-03, AC-11 · FR-03-001, NFR-11 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, empty state, error and data freshness** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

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
| 1 | TC-3215-COM-01 | Happy | P2 | 1. Load Home, the farm list and the farm detail in turn. | Each screen shows a clear loading state before rendering data. | `screenshots/01-com-01-load-home-the-farm-list.png` |
| 2 | TC-3215-COM-02 | Happy | P2 | 1. No farm/pond assignment on Home and the farm list. | The module's own empty state is clear and not confused with a permission error. | `screenshots/02-com-02-no-farm-pond-assignment-on.png` |
| 3 | TC-3215-COM-03 | Happy | P2 | 1. A farm exists but has no pond in scope, on farm detail. | The empty state appears only in the pond list; farm info is shown if the user may still view the farm per policy. | `screenshots/03-com-03-a-farm-exists-but-has.png` |
| 4 | TC-3215-COM-04 | Negative | P1 | 1. Mock 401, 403, 404, timeout and 5xx for each API. | The app distinguishes session, permission, not-found and server errors per the error contract. | `attachments/04-com-04-mock-401-403-404-timeout.json` |
| 5 | TC-3215-COM-05 | Negative | P1 | 1. Mock a data-loading error, then tap Retry several times. | Retry works, with no duplicate appends, no fallback to other users' data, and continues once the network/API recovers. | `screenshots/05-com-05-mock-a-data-loading-error.png` |
| 6 | TC-3215-COM-06 | Edge | P1 | 1. The API returns data successfully but with a stale timestamp or stale flag. | The UI shows the stale state/timestamp or hides the metric per policy; it does not assume the data is current. | `attachments/06-com-06-the-api-returns-data-successfully.json` |
| 7 | TC-3215-COM-07 | Negative | P0 | 1. The API returns an out-of-scope object in a list, metric or cache. | The client does not render it, does not include it in counts/filters/navigation, and logs it if policy requires. | `attachments/07-com-07-the-api-returns-an-out.json` |
| 8 | TC-3215-COM-08 | Edge | P0 | 1. The assignment is revoked while a request is pending; the old response arrives after the scope changed. | The old response is not rendered if no longer valid for the scope/version. The app uses the latest scope. | `attachments/08-com-08-the-assignment-is-revoked-while.json` |
| 9 | TC-3215-COM-09 | Negative | P0 | 1. Try to navigate or request detail after the backend returned a permission failure. | The app stops the flow, does not retry endlessly and does not show the denied data. | `attachments/09-com-09-try-to-navigate-or-request.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3215-COM-01 | Each screen shows a clear loading state before rendering data. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3215-COM-02 | The module's own empty state is clear and not confused with a permission error. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3215-COM-03 | The empty state appears only in the pond list; farm info is shown if the user may still view the farm per policy. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3215-COM-04 | The app distinguishes session, permission, not-found and server errors per the error contract. | P1 – main flow / key acceptance criterion |
| 5 | TC-3215-COM-05 | Retry works, with no duplicate appends, no fallback to other users' data, and continues once the network/API recovers. | P1 – main flow / key acceptance criterion |
| 6 | TC-3215-COM-06 | The UI shows the stale state/timestamp or hides the metric per policy; it does not assume the data is current. | P1 – main flow / key acceptance criterion |
| 7 | TC-3215-COM-07 | The client does not render it, does not include it in counts/filters/navigation, and logs it if policy requires. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3215-COM-08 | The old response is not rendered if no longer valid for the scope/version. The app uses the latest scope. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3215-COM-09 | The app stops the flow, does not retry endlessly and does not show the denied data. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3215-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3215-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3215-06/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3215-06/
├── test-report.md
├── video/TT-3215-06.mp4
├── attachments/
│   ├── 04-com-04-mock-401-403-404-timeout.json
│   ├── 06-com-06-the-api-returns-data-successfully.json
│   ├── 07-com-07-the-api-returns-an-out.json
│   └── ...
└── screenshots/
    ├── 01-com-01-load-home-the-farm-list.png
    ├── 02-com-02-no-farm-pond-assignment-on.png
    ├── 03-com-03-a-farm-exists-but-has.png
    └── ...
```

Every file the task must produce (4 screenshots, 5 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 9 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (9 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3215-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-COM-01 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-02 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-03 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-04 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-05 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-06 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-07 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-08 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |
| TC-3215-COM-09 | US-WM-001, US-NFR-006 | AC-03, AC-11 | FR-03-001, NFR-11 | Partial |

Story and AC text:

- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **US-WM-001** — As a farm owner, I want a farm dashboard with pond alert status, so that I can prioritize daily checks.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-3215-06/test-report.md`)

```markdown
# Test Report — TT-3215-06: #3215 §4.6 Loading, empty state, error and data freshness

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 9)
- **Video:** video/TT-3215-06.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-3215-COM-01 | … | Each screen shows a clear loading state before rendering data.… | … | PASS | screenshots/01-com-01-load-home-the-farm-list.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
