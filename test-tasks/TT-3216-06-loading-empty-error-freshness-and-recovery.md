# TT-3216-06 — #3216 §4.6 Loading, empty, error, freshness and recovery

| Item | Value |
|---|---|
| Test task | **TT-3216-06** · 9 cases |
| Source | Ticket #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile · §4.6 Loading, empty, error, freshness and recovery · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 2 · P1 4 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3216-06/` (Android: `test-reports/android/TT-3216-06/`) |
| Traceability | US-NFR-006 · AC-11 · NFR-11 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, empty, error, freshness and recovery** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3216-06/`.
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
| 1 | TC-3216-COM-01 | Happy/UI | P2 | 1. Load the Alerts tab, Feeding, Feeding log, Incident list and detail in turn. | Each screen/API has a clear loading state. Submit/close are blocked until the required data is ready. | `screenshots/01-com-01-load-the-alerts-tab-feeding.png` |
| 2 | TC-3216-COM-02 | Happy/UI | P2 | 1. Use data with no alerts, feeding records or incidents. | Each module shows its own empty state. Empty states are not treated as permission or server errors. | `screenshots/02-com-02-use-data-with-no-alerts.png` |
| 3 | TC-3216-COM-03 | Negative/UI | P1 | 1. Mock 401/403, 404, timeout and 5xx for each module. | The app distinguishes session, permission, not-found and system errors per the error contract. Retry appears only for retryable errors. | `screenshots/03-com-03-mock-401-403-404-timeout.png` |
| 4 | TC-3216-COM-04 | Edge/UI | P1 | 1. The API returns data with an old timestamp or stale flag. | The UI shows the stale timestamp/state per policy. The page-load time does not replace the occurrence/action time. | `attachments/04-com-04-the-api-returns-data-with.json` |
| 5 | TC-3216-COM-05 | Edge/UI | P1 | 1. Start a create/close submit and watch the button while the request is pending. | The action shows loading/disabled to prevent repeat submits. When the response succeeds or fails, the button state is restored. | `attachments/05-com-05-start-a-create-close-submit.json` |
| 6 | TC-3216-COM-06 | Edge/E2E | P1 | 1. Disconnect the network after tapping submit and before the response; reconnect and retry. | The app shows a suitable error. Retry creates no duplicate if the backend already processed the earlier request. | `screenshots/06-com-06-disconnect-the-network-after-tapping.png` |
| 7 | TC-3216-COM-07 | Negative/UI | P0 | 1. Mock a successful response containing out-of-scope objects in the list and detail. | The client removes out-of-scope objects before rendering. Nothing leaks through counts, search, filters, cache or detail navigation. | `screenshots/07-com-07-mock-a-successful-response-containing.png` |
| 8 | TC-3216-COM-08 | Edge/UI | P2 | 1. Go back/forward, switch tabs rapidly or reopen the screen while an old request is still pending. | Old responses are not rendered into the new pond. Data and loading state are tied to the current request/context. | `attachments/08-com-08-go-back-forward-switch-tabs.json` |
| 9 | TC-3216-COM-09 | Negative/E2E | P0 | 1. After the assignment is revoked or the account deactivated, use cache/offline data and try a mutation. | Cache may be shown per policy but cannot be used for mutations. The next action is blocked and no new data is created. | `screenshots/09-com-09-after-the-assignment-is-revoked.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3216-COM-01 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Load the Alerts tab, Feeding, Feeding log, Incident list and detail in turn. | Each screen/API has a clear loading state. Submit/close are blocked until the required data is ready. | V02 `screenshots/01-com-01-load-the-alerts-tab-feeding.png` |

#### 4.2 TC-3216-COM-02 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Use data with no alerts, feeding records or incidents. | Each module shows its own empty state. Empty states are not treated as permission or server errors. | V02 `screenshots/02-com-02-use-data-with-no-alerts.png` |

#### 4.3 TC-3216-COM-03 — Negative/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Mock 401/403, 404, timeout and 5xx for each module. | The app distinguishes session, permission, not-found and system errors per the error contract. Retry appears only for retryable errors. | V02 `screenshots/03-com-03-mock-401-403-404-timeout.png` |

#### 4.4 TC-3216-COM-04 — Edge/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The API returns data with an old timestamp or stale flag. | The UI shows the stale timestamp/state per policy. The page-load time does not replace the occurrence/action time. | V02 `attachments/04-com-04-the-api-returns-data-with.json` |

#### 4.5 TC-3216-COM-05 — Edge/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Start a create/close submit and watch the button while the request is pending. | The action shows loading/disabled to prevent repeat submits. When the response succeeds or fails, the button state is restored. | V02 `attachments/05-com-05-start-a-create-close-submit.json` |

#### 4.6 TC-3216-COM-06 — Edge/E2E · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Disconnect the network after tapping submit and before the response; reconnect and retry. | The app shows a suitable error. Retry creates no duplicate if the backend already processed the earlier request. | V02 `screenshots/06-com-06-disconnect-the-network-after-tapping.png` |

#### 4.7 TC-3216-COM-07 — Negative/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Mock a successful response containing out-of-scope objects in the list and detail. | The client removes out-of-scope objects before rendering. Nothing leaks through counts, search, filters, cache or detail navigation. | V02 `screenshots/07-com-07-mock-a-successful-response-containing.png` |

#### 4.8 TC-3216-COM-08 — Edge/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Go back/forward, switch tabs rapidly or reopen the screen while an old request is still pending. | Old responses are not rendered into the new pond. Data and loading state are tied to the current request/context. | V02 `attachments/08-com-08-go-back-forward-switch-tabs.json` |

#### 4.9 TC-3216-COM-09 — Negative/E2E · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | After the assignment is revoked or the account deactivated, use cache/offline data and try a mutation. | Cache may be shown per policy but cannot be used for mutations. The next action is blocked and no new data is created. | V02 `screenshots/09-com-09-after-the-assignment-is-revoked.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3216-COM-01 | Each screen/API has a clear loading state. Submit/close are blocked until the required data is ready. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3216-COM-02 | Each module shows its own empty state. Empty states are not treated as permission or server errors. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3216-COM-03 | The app distinguishes session, permission, not-found and system errors per the error contract. Retry appears only for retryable errors. | P1 – main flow / key acceptance criterion |
| 4 | TC-3216-COM-04 | The UI shows the stale timestamp/state per policy. The page-load time does not replace the occurrence/action time. | P1 – main flow / key acceptance criterion |
| 5 | TC-3216-COM-05 | The action shows loading/disabled to prevent repeat submits. When the response succeeds or fails, the button state is restored. | P1 – main flow / key acceptance criterion |
| 6 | TC-3216-COM-06 | The app shows a suitable error. Retry creates no duplicate if the backend already processed the earlier request. | P1 – main flow / key acceptance criterion |
| 7 | TC-3216-COM-07 | The client removes out-of-scope objects before rendering. Nothing leaks through counts, search, filters, cache or detail navigation. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3216-COM-08 | Old responses are not rendered into the new pond. Data and loading state are tied to the current request/context. | P2 – UI, recovery or minor behaviour |
| 9 | TC-3216-COM-09 | Cache may be shown per policy but cannot be used for mutations. The next action is blocked and no new data is created. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3216-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3216-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3216-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3216-06/
├── test-report.md
├── video/TT-3216-06.mp4
├── attachments/
│   ├── 04-com-04-the-api-returns-data-with.json
│   ├── 05-com-05-start-a-create-close-submit.json
│   ├── 08-com-08-go-back-forward-switch-tabs.json
└── screenshots/
    ├── 01-com-01-load-the-alerts-tab-feeding.png
    ├── 02-com-02-use-data-with-no-alerts.png
    ├── 03-com-03-mock-401-403-404-timeout.png
    └── ...
```

Every file the task must produce (15 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 9 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3216-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3216-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-COM-01 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-02 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-03 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-04 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-05 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-06 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-07 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-08 | US-NFR-006 | AC-11 | NFR-11 | Partial |
| TC-3216-COM-09 | US-NFR-006 | AC-11 | NFR-11 | Partial |

Story and AC text:

- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3216-06/test-report.md`)

```markdown
# Test Report — TT-3216-06: #3216 §4.6 Loading, empty, error, freshness and recovery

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
| 1 | TC-3216-COM-01 | Each screen/API has a clear loading state. Submit/close are blocked until the required data is ready. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-com-01-load-the-alerts-tab-feeding.png) | |

## Step results

### 1. TC-3216-COM-01 · Happy/UI · P2 → …

Traces to: US-NFR-006 · AC-11 · NFR-11

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3216 §4.6 Loading, empty, error, freshness and recovery. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Load the Alerts tab, Feeding, Feeding log, Incident list and detail in turn. | Each screen/API has a clear loading state. Submit/close are blocked until the required data is ready. | … | … | [01](screenshots/01-com-01-load-the-alerts-tab-feeding.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-06/`. | Met / Not met: … |

- **Video:** [video/TT-3216-06.mp4](video/TT-3216-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
