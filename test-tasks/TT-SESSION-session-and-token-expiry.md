# TT-SESSION — Session and token expiry

| Item | Value |
|---|---|
| Test task | **TT-SESSION** · 1 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | Security (cross-ticket, added in test plan v2.0) |
| Surface | API – curl / Playwright `request`, run by the agent |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 1 · P1 0 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-SESSION/` |
| Traceability | US-AU-009, US-NFR-002 · AC-01 · FR-01-007, NFR-06 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: US-AU-009 / US-NFR-002 (P0) had no boundary case.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
4. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
5. Dev / UAT only, never production; never the App Store demo accounts.
6. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- U1's token; token lifetime per environment config.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-SEC-01 | Boundary | P0 | 1. Call the pond list API with the access token at exp − 5 s.<br>2. Call the same API at exp + 5 s.<br>3. Use the refresh token to get a new token, then use the same old refresh token a second time. | Expired or reused tokens cannot access the API. | `attachments/01-sec-01-call-the-pond-list-api.json`<br>`attachments/02-sec-01-call-the-same-api-at.json`<br>`screenshots/03-sec-01-use-the-refresh-token-to.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-SEC-01 — Boundary · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Call the pond list API with the access token at exp − 5 s. | Request done; request and response saved (status + body, token masked). | V01 `attachments/01-sec-01-call-the-pond-list-api.json` |
| 3 | Call the same API at exp + 5 s. | Request done; request and response saved (status + body, token masked). | V02 `attachments/02-sec-01-call-the-same-api-at.json` |
| 4 | Use the refresh token to get a new token, then use the same old refresh token a second time. | Expired or reused tokens cannot access the API. | V03 `screenshots/03-sec-01-use-the-refresh-token-to.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-SESSION/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-SEC-01 | Expired or reused tokens cannot access the API. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-SESSION/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. screen recording of the terminal / API client. Save it as `video/TT-SESSION.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-SESSION/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-SESSION/
├── test-report.md
├── video/TT-SESSION.mp4
├── attachments/
│   ├── 01-sec-01-call-the-pond-list-api.json
│   ├── 02-sec-01-call-the-same-api-at.json
└── screenshots/
    ├── 03-sec-01-use-the-refresh-token-to.png
```

Every file the task must produce (1 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 1 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (1 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-SESSION.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-SESSION/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-SESSION/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-SEC-01 | US-AU-009, US-NFR-002 | AC-01 | FR-01-007, NFR-06 | Direct |

Story and AC text:

- **US-AU-009** — As a product owner, I want backend scope bypasses removed, so that permission acceptance can be trusted.
- **US-NFR-002** — As a security owner, I want sensitive data protected, so that tokens, passwords and private files are not exposed.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-SESSION/test-report.md`)

```markdown
# Test Report — TT-SESSION: Session and token expiry

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-SEC-01 | Expired or reused tokens cannot access the API. | … | **PASS** / **FAIL** / **BLOCKED** | [01](attachments/01-sec-01-call-the-pond-list-api.json) [02](attachments/02-sec-01-call-the-same-api-at.json) [03](screenshots/03-sec-01-use-the-refresh-token-to.png) | |

## Step results

### 1. TC-SEC-01 · Boundary · P0 → …

Traces to: US-AU-009, US-NFR-002 · AC-01 · FR-01-007, NFR-06

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | … | … |  |
| 2 | Call the pond list API with the access token at exp − 5 s. | Request done; request and response saved (status + body, token masked). | … | … | [01](attachments/01-sec-01-call-the-pond-list-api.json) |
| 3 | Call the same API at exp + 5 s. | Request done; request and response saved (status + body, token masked). | … | … | [02](attachments/02-sec-01-call-the-same-api-at.json) |
| 4 | Use the refresh token to get a new token, then use the same old refresh token a second time. | Expired or reused tokens cannot access the API. | … | … | [03](screenshots/03-sec-01-use-the-refresh-token-to.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-SESSION/`. | Met / Not met: … |

- **Video:** [video/TT-SESSION.mp4](video/TT-SESSION.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
