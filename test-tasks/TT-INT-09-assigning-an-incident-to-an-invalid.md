# TT-INT-09 — Assigning an incident to an invalid person is rejected

| Item | Value |
|---|---|
| Test task | **TT-INT-09** · 1 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | Integration (cross-ticket, added in test plan v2.0) |
| Surface | iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 0 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-INT-09/` |
| Traceability | US-TK-004 · AC-01, AC-08 · FR-09-004 · fit: Direct |
| Depends on | TT-3216-04 (related screens passed) |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: US-TK-004 (P0) had no negative case.

## 2. Preconditions

1. TT-3216-04 (related screens passed) has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- I1, P1, F1, T1, T3, U4.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-INT-09 | Negative | P0 | 1. An authorised user assigns I1 to T3 (via API if the UI does not show T3).<br>2. With U4's token, call the API to assign I1 to T1. | Only authorised users can assign, and only to valid in-scope people. | `attachments/01-int-09-an-authorised-user-assigns-i1.json`<br>`attachments/02-int-09-with-u4-s-token-call.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-09/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-INT-09 | Only authorised users can assign, and only to valid in-scope people. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-INT-09/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-INT-09.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-INT-09/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-INT-09/
├── test-report.md
├── video/TT-INT-09.mp4
├── attachments/
│   ├── 01-int-09-an-authorised-user-assigns-i1.json
│   ├── 02-int-09-with-u4-s-token-call.json
└── screenshots/
```

Every file the task must produce (0 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 1 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (2 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-INT-09.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-INT-09/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-INT-09/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-INT-09 | US-TK-004 | AC-08, AC-01 | FR-09-004 | Direct |

Story and AC text:

- **US-TK-004** — As an admin, I want to assign/reassign support on-site technician, so that each ticket has a responsible handler.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-INT-09/test-report.md`)

```markdown
# Test Report — TT-INT-09: Assigning an incident to an invalid person is rejected

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 1)
- **Video:** video/TT-INT-09.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-INT-09 | … | Only authorised users can assign, and only to valid in-scope people.… | … | PASS | attachments/01-int-09-an-authorised-user-assigns-i1.json<br>attachments/02-int-09-with-u4-s-token-call.json | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
