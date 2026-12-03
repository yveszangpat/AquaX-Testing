# TT-INT-05 — Record on the app → visible on the web; read status in sync

| Item | Value |
|---|---|
| Test task | **TT-INT-05** · 1 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | Integration (cross-ticket, added in test plan v2.0) |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator; API – Playwright `request` / curl |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 0 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/notifications** (pages taken from the case steps; check on the first run) · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-INT-05/` |
| Traceability | US-LOG-001, US-NO-003 · AC-06, AC-11 · FR-07-001, FR-12-004 · fit: Direct |
| Depends on | TT-3216-03, TT-3187-07 (related screens passed) |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Integration flows in Test plan v1.5 §6.4 had no test case.

## 2. Preconditions

1. TT-3216-03, TT-3187-07 (related screens passed) has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
4. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI.
5. The web opens without error at **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/notifications**.
6. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
7. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
8. Dev / UAT only, never production; never the App Store demo accounts.

## 3. Test data

- U1, S1, T1, O1; F1, P1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-INT-05 | Integration | P0 | 1. Record an environment entry in the app for P1.<br>2. Open P1's history on the web.<br>3. Mark a notification as read in the app, then open the web. | The cross-module flow completes with consistent data at every step. | `screenshots/01-int-05-record-an-environment-entry-in.png`<br>`screenshots/02-int-05-open-p1-s-history-on.png`<br>`screenshots/03-int-05-mark-a-notification-as-read.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-INT-05 | The cross-module flow completes with consistent data at every step. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-INT-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/notifications**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-INT-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take the screenshot named in the Evidence column of section 4 for each case** (one file per name), showing the whole screen (web: URL bar visible).
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-INT-05/test-report.md` from the template in section 9: expected vs actual vs PASS / FAIL / BLOCKED per case, embedded screenshots, video link, bug table, environment. Scripts write it with `tools/write-reports.py`; a hand run fills `agent-results.json` first (skill `test-report-run`).
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-INT-05/
├── test-report.md
├── video/TT-INT-05.mp4
└── screenshots/
    ├── 01-int-05-record-an-environment-entry-in.png
    ├── 02-int-05-open-p1-s-history-on.png
    ├── 03-int-05-mark-a-notification-as-read.png
```

Every file the task must produce (3 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 1 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (3 files in total) |
| `video/TT-INT-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-INT-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-INT-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-INT-05 | US-LOG-001, US-NO-003 | AC-06, AC-11 | FR-07-001, FR-12-004 | Direct |

Story and AC text:

- **US-LOG-001** — As a on-site technician, I want to enter manual environmental values, so that non-sensor observations are preserved.
- **US-NO-003** — As a user, I want to view, filter, mark read and delete notifications, so that notification center stays manageable.
- **AC-06** — Feeding, manual environment, mineral, siphon and productivity entry in allowed scope
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md template (filled into `test-reports/TT-INT-05/test-report.md`)

```markdown
# Test Report — TT-INT-05: Record on the app → visible on the web; read status in sync

- **Tester / agent:** … · **Date:** … · **Run:** …
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** …
- **URL tested:** Web (Dev): https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/notifications (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED (PASS … · FAIL … · BLOCKED … of 1)
- **Video:** video/TT-INT-05.mp4

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-INT-05 | … | The cross-module flow completes with consistent data at every step.… | … | PASS | screenshots/01-int-05-record-an-environment-entry-in.png<br>screenshots/02-int-05-open-p1-s-history-on.png<br>screenshots/03-int-05-mark-a-notification-as-read.png | |

Bugs found:

| Bug ID | Case | Description | Severity | Evidence |
|---|---|---|---|---|
```
