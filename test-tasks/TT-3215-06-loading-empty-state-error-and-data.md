# TT-3215-06 — #3215 §4.6 Loading, empty state, error and data freshness

| Item | Value |
|---|---|
| Test task | **TT-3215-06** · 9 cases |
| Source | Ticket #3215 – Home, farm list and farm detail · §4.6 Loading, empty state, error and data freshness · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 3 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3215-06/` (Android: `test-reports/android/TT-3215-06/`) |
| Traceability | US-NFR-006, US-WM-001 · AC-03, AC-11 · FR-03-001, NFR-11 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, empty state, error and data freshness** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3215-06/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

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

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3215-COM-01 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Load Home, the farm list and the farm detail in turn. | Each screen shows a clear loading state before rendering data. | V02 `screenshots/01-com-01-load-home-the-farm-list.png` |

#### 4.2 TC-3215-COM-02 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | No farm/pond assignment on Home and the farm list. | The module's own empty state is clear and not confused with a permission error. | V02 `screenshots/02-com-02-no-farm-pond-assignment-on.png` |

#### 4.3 TC-3215-COM-03 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | A farm exists but has no pond in scope, on farm detail. | The empty state appears only in the pond list; farm info is shown if the user may still view the farm per policy. | V02 `screenshots/03-com-03-a-farm-exists-but-has.png` |

#### 4.4 TC-3215-COM-04 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Mock 401, 403, 404, timeout and 5xx for each API. | The app distinguishes session, permission, not-found and server errors per the error contract. | V02 `attachments/04-com-04-mock-401-403-404-timeout.json` |

#### 4.5 TC-3215-COM-05 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Mock a data-loading error, then tap Retry several times. | Retry works, with no duplicate appends, no fallback to other users' data, and continues once the network/API recovers. | V02 `screenshots/05-com-05-mock-a-data-loading-error.png` |

#### 4.6 TC-3215-COM-06 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The API returns data successfully but with a stale timestamp or stale flag. | The UI shows the stale state/timestamp or hides the metric per policy; it does not assume the data is current. | V02 `attachments/06-com-06-the-api-returns-data-successfully.json` |

#### 4.7 TC-3215-COM-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | The API returns an out-of-scope object in a list, metric or cache. | The client does not render it, does not include it in counts/filters/navigation, and logs it if policy requires. | V02 `attachments/07-com-07-the-api-returns-an-out.json` |

#### 4.8 TC-3215-COM-08 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The assignment is revoked while a request is pending; the old response arrives after the scope changed. | The old response is not rendered if no longer valid for the scope/version. The app uses the latest scope. | V02 `attachments/08-com-08-the-assignment-is-revoked-while.json` |

#### 4.9 TC-3215-COM-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Try to navigate or request detail after the backend returned a permission failure. | The app stops the flow, does not retry endlessly and does not show the denied data. | V02 `attachments/09-com-09-try-to-navigate-or-request.json` |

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
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3215-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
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

Every file the task must produce (13 screenshots, 5 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 9 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (13 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3215-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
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

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3215-06/test-report.md`)

```markdown
# Test Report — TT-3215-06: #3215 §4.6 Loading, empty state, error and data freshness

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 9)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3215-COM-01 | Each screen shows a clear loading state before rendering data. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-com-01-load-home-the-farm-list.png) | |

## Step results

### 1. TC-3215-COM-01 · Happy · P2 → …

Traces to: US-WM-001, US-NFR-006 · AC-03, AC-11 · FR-03-001, NFR-11

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3215 §4.6 Loading, empty state, error and data freshness. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Load Home, the farm list and the farm detail in turn. | Each screen shows a clear loading state before rendering data. | … | … | [01](screenshots/01-com-01-load-home-the-farm-list.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-06/`. | Met / Not met: … |

- **Video:** [video/TT-3215-06.mp4](video/TT-3215-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
