# TT-INT-09 — Assigning an incident to an invalid person is rejected

| Item | Value |
|---|---|
| Test task | **TT-INT-09** · 1 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | Integration (cross-ticket, added in test plan v2.0) |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 0 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-INT-09/` (Android: `test-reports/android/TT-INT-09/`) |
| Traceability | US-TK-004 · AC-01, AC-08 · FR-09-004 · fit: Direct |
| Depends on | TT-3216-04 (related screens passed) |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: US-TK-004 (P0) had no negative case.

## 2. Preconditions

1. TT-3216-04 (related screens passed) has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: `vn.aquax.app` from `$AQX_IOS_APP` on a booted iOS Simulator (`./maestro/step.sh prepare` / `launch`) — [COMMON.md §2.1](COMMON.md#21-ios-app).
4. Android app: `$AQX_ANDROID_APK` on a booted Android emulator (`PLATFORM=android ./maestro/step.sh prepare` / `launch`); report in `test-reports/android/TT-INT-09/` — [COMMON.md §2.2](COMMON.md#22-android-app).
5. Accounts: one per data code in section 3, from the env file, never printed — [COMMON.md §2.3](COMMON.md#23-accounts).
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` — [COMMON.md §2.6](COMMON.md#26-log-in-before-the-recording).
9. No script per case: every step by hand; a helper that fails → that step by hand + `deviations` — [COMMON.md §2.7](COMMON.md#27-no-script-per-case).

## 3. Test data

- I1, P1, F1, T1, T3, U4.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-INT-09 | Negative | P0 | 1. An authorised user assigns I1 to T3 (via API if the UI does not show T3).<br>2. With U4's token, call the API to assign I1 to T1. | Only authorised users can assign, and only to valid in-scope people. | `attachments/01-int-09-an-authorised-user-assigns-i1.json`<br>`attachments/02-int-09-with-u4-s-token-call.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-INT-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **T3** (login API, or the session saved by `./tools/agent-login.sh web T3`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | An authorised user assigns I1 to T3 (via API if the UI does not show T3). | Request done; request and response saved (status + body, token masked). | V01 `attachments/01-int-09-an-authorised-user-assigns-i1.json` |
| 3 | With U4's token, call the API to assign I1 to T1. | Only authorised users can assign, and only to valid in-scope people. | V02 `attachments/02-int-09-with-u4-s-token-call.json` |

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
3. **One file for every V-code step** in section 4, under exactly that name — [COMMON.md §6.3](COMMON.md#63-one-file-per-v-code-step).
4. API steps: request + response `.json` in `attachments/`, token masked — [COMMON.md §6.4](COMMON.md#64-api-steps).
5. Report: fill `agent-results.json` while running, then `python3 -I tools/write-reports.py agent TT-INT-09` writes `test-reports/TT-INT-09/test-report.md` (layout: section 9) — [COMMON.md §6.5](COMMON.md#65-report).
6. FAIL: evidence + bug ID (`BUG-<TASK>-NN`); cannot run: **BLOCKED** with the reason; **never change application code or data to make a case pass** — [COMMON.md §6.6](COMMON.md#66-fail-and-blocked).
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
| `test-report.md` | verdict with reason, build, environment, deviations, 1 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (0 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-INT-09.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

Same in every task: [COMMON.md §7](COMMON.md#7-pass--fail-criteria) — PASS / FAIL / BLOCKED rules and *done when*, for `test-reports/TT-INT-09/`.

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-INT-09 | US-TK-004 | AC-08, AC-01 | FR-09-004 | Direct |

Story and AC text:

- **US-TK-004** — As an admin, I want to assign/reassign support on-site technician, so that each ticket has a responsible handler.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-INT-09/test-report.md`)

```markdown
# Test Report — TT-INT-09: Assigning an incident to an invalid person is rejected

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-INT-09 | Only authorised users can assign, and only to valid in-scope people. | … | **PASS** / **FAIL** / **BLOCKED** | [01](attachments/01-int-09-an-authorised-user-assigns-i1.json) [02](attachments/02-int-09-with-u4-s-token-call.json) | |

## Step results

### 1. TC-INT-09 · Negative · P0 → …

Traces to: US-TK-004 · AC-08, AC-01 · FR-09-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Get a bearer token for **T3** (login API, or the session saved by `./tools/agent-login.sh web T3`). Never print the token. | Token received; nothing secret shown on screen or in logs. | … | … |  |
| 2 | An authorised user assigns I1 to T3 (via API if the UI does not show T3). | Request done; request and response saved (status + body, token masked). | … | … | [01](attachments/01-int-09-an-authorised-user-assigns-i1.json) |
| 3 | With U4's token, call the API to assign I1 to T1. | Only authorised users can assign, and only to valid in-scope people. | … | … | [02](attachments/02-int-09-with-u4-s-token-call.json) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-09/`. | Met / Not met: … |

- **Video:** [video/TT-INT-09.mp4](video/TT-INT-09.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
