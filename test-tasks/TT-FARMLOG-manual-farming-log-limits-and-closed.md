# TT-FARMLOG — Manual farming log: limits and closed-crop protection

| Item | Value |
|---|---|
| Test task | **TT-FARMLOG** · 3 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | Farming log (cross-ticket, added in test plan v2.0) |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 3 · P1 0 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/ponds** (pages taken from the case steps; check on the first run) · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-FARMLOG/` |
| Traceability | US-FP-005, US-LOG-001, US-LOG-005 · AC-01, AC-06, AC-12 · FR-02-007, FR-07-001, FR-07-006 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: US-LOG-001 (P0) had no boundary case.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
4. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
5. The web opens without error at **https://dev-admin-portal.aquax.vn/ponds**.
6. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
7. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
8. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- P1; limits per OQ-21.
- U1, P2, P3.
- P1, U1, today's environment record.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-LOG-01 | Boundary | P0 | 1. Enter pH = min − 0.01, min, max, max + 0.01 (one record each).<br>2. Enter a note exactly at the character limit and at limit + 1. | Field boundaries are enforced correctly. | `screenshots/01-log-01-enter-ph-min-0-01.png`<br>`screenshots/02-log-01-enter-a-note-exactly-at.png` |
| 2 | TC-LOG-02 | Negative | P0 | 1. With U1's token, call the API to create an environment record for P3.<br>2. Open P2 (closed crop) and try to enter an environment record. | Logs cannot be written out of scope or into a closed crop. | `attachments/03-log-02-with-u1-s-token-call.json`<br>`screenshots/04-log-02-open-p2-closed-crop-and.png` |
| 3 | TC-LOG-03 | Boundary | P0 | 1. U1 edits today's record while the crop is active.<br>2. Close P1's crop.<br>3. U1 edits the same record again (UI and API). | Closed-crop data is protected from the moment of closing. | `screenshots/05-log-03-u1-edits-today-s-record.png`<br>`screenshots/06-log-03-close-p1-s-crop.png`<br>`attachments/07-log-03-u1-edits-the-same-record.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-FARMLOG/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-LOG-01 | Field boundaries are enforced correctly. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-LOG-02 | Logs cannot be written out of scope or into a closed crop. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-LOG-03 | Closed-crop data is protected from the moment of closing. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-FARMLOG/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/ponds**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-FARMLOG.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen (web: URL bar visible).
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-FARMLOG/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-FARMLOG/
├── test-report.md
├── video/TT-FARMLOG.mp4
├── attachments/
│   ├── 03-log-02-with-u1-s-token-call.json
│   ├── 07-log-03-u1-edits-the-same-record.json
└── screenshots/
    ├── 01-log-01-enter-ph-min-0-01.png
    ├── 02-log-01-enter-a-note-exactly-at.png
    ├── 04-log-02-open-p2-closed-crop-and.png
    └── ...
```

Every file the task must produce (5 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 3 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (7 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-FARMLOG.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-FARMLOG/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-FARMLOG/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-LOG-01 | US-LOG-001 | AC-06 | FR-07-001 | Direct |
| TC-LOG-02 | US-LOG-001, US-FP-005 | AC-06, AC-01 | FR-07-001, FR-02-007 | Direct |
| TC-LOG-03 | US-FP-005, US-LOG-005 | AC-06, AC-12 | FR-02-007, FR-07-006 | Direct |

Story and AC text:

- **US-FP-005** — As a business owner, I want closed crop data protected, so that historical production data is not accidentally changed.
- **US-LOG-001** — As a on-site technician, I want to enter manual environmental values, so that non-sensor observations are preserved.
- **US-LOG-005** — As an operator, I want same-day edits before finalization, so that entry mistakes can be corrected.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-06** — Feeding, manual environment, mineral, siphon and productivity entry in allowed scope
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-FARMLOG/test-report.md`)

```markdown
# Test Report — TT-FARMLOG: Manual farming log: limits and closed-crop protection

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** Web (Dev): https://dev-admin-portal.aquax.vn/ponds (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 3)
- **Video:** video/TT-FARMLOG.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-LOG-01 | … | Field boundaries are enforced correctly.… | … | PASS | screenshots/01-log-01-enter-ph-min-0-01.png<br>screenshots/02-log-01-enter-a-note-exactly-at.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
