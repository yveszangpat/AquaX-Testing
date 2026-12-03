# TT-3211-06 — #3211 §4.6 Loading, empty state, refresh and errors

| Item | Value |
|---|---|
| Test task | **TT-3211-06** · 10 cases |
| Source | Ticket #3211 – Pond assistant & technician list · §4.6 Loading, empty state, refresh and errors · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 4 · P2 5) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3211-06/` (Android: `test-reports/android/TT-3211-06/`) |
| Traceability | US-AU-004, US-NFR-006 · AC-02, AC-11 · FR-01-006, NFR-11 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **loading, empty state, refresh and errors** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3211-06/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-COMMON-01 | Happy | P2 | 1. Open the screen for the first time while the list API is pending. | Shows a clear loading state; incomplete cards are not rendered. | `attachments/01-common-01-open-the-screen-for-the.json` |
| 2 | TC-3211-COMMON-02 | Happy | P2 | 1. O1 has no members on the "Hỗ trợ viên" tab. | The tab shows its own empty state and keeps "Thêm mới" if O1 has permission. | `screenshots/02-common-02-o1-has-no-members-on.png` |
| 3 | TC-3211-COMMON-03 | Happy | P2 | 1. O1 has no members on the "Kỹ thuật viên" tab. | The tab shows its own empty state; assistant cards are not shown to fill it. | `screenshots/03-common-03-o1-has-no-members-on.png` |
| 4 | TC-3211-COMMON-04 | Happy | P2 | 1. O1 has no members on either tab. | The screen shows a suitable empty state; counts are 0; "Thêm mới" follows permission. | `screenshots/04-common-04-o1-has-no-members-on.png` |
| 5 | TC-3211-COMMON-05 | Negative | P1 | 1. The list API returns timeout/4xx/5xx. | Shows an error state in the right area and allows Retry. | `attachments/05-common-05-the-list-api-returns-timeout.json` |
| 6 | TC-3211-COMMON-06 | Happy | P1 | 1. The API fails, then Retry succeeds. | The list loads in the correct scope, without duplicates or stale data of unknown origin. | `attachments/06-common-06-the-api-fails-then-retry.json` |
| 7 | TC-3211-COMMON-07 | Edge | P1 | 1. Pull to refresh after a successful add/assign/edit/delete. | List, counts, cards, assignments and statuses reload correctly from the backend. | `screenshots/07-common-07-pull-to-refresh-after-a.png` |
| 8 | TC-3211-COMMON-08 | Negative | P0 | 1. A create/update/delete has not succeeded but the user returns to the list. | The app does not show fake new data; it keeps the backend state and shows error/retry when needed. | `screenshots/08-common-08-a-create-update-delete-has.png` |
| 9 | TC-3211-COMMON-09 | Edge | P1 | 1. Two devices change members/the list while O1 is viewing. | The app handles stale data/conflicts by refreshing; no blind overwrite or long-lasting wrong count. | `screenshots/09-common-09-two-devices-change-members-the.png` |
| 10 | TC-3211-COMMON-10 | Edge | P2 | 1. The app resumes from background after scope/permission changed. | Session and data scope are rechecked; data no longer permitted is removed from the UI. | `screenshots/10-common-10-the-app-resumes-from-background.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3211-COMMON-01 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the screen for the first time while the list API is pending. | Shows a clear loading state; incomplete cards are not rendered. | V02 `attachments/01-common-01-open-the-screen-for-the.json` |

#### 4.2 TC-3211-COMMON-02 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | O1 has no members on the "Hỗ trợ viên" tab. | The tab shows its own empty state and keeps "Thêm mới" if O1 has permission. | V02 `screenshots/02-common-02-o1-has-no-members-on.png` |

#### 4.3 TC-3211-COMMON-03 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | O1 has no members on the "Kỹ thuật viên" tab. | The tab shows its own empty state; assistant cards are not shown to fill it. | V02 `screenshots/03-common-03-o1-has-no-members-on.png` |

#### 4.4 TC-3211-COMMON-04 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | O1 has no members on either tab. | The screen shows a suitable empty state; counts are 0; "Thêm mới" follows permission. | V02 `screenshots/04-common-04-o1-has-no-members-on.png` |

#### 4.5 TC-3211-COMMON-05 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | The list API returns timeout/4xx/5xx. | Shows an error state in the right area and allows Retry. | V02 `attachments/05-common-05-the-list-api-returns-timeout.json` |

#### 4.6 TC-3211-COMMON-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The API fails, then Retry succeeds. | The list loads in the correct scope, without duplicates or stale data of unknown origin. | V02 `attachments/06-common-06-the-api-fails-then-retry.json` |

#### 4.7 TC-3211-COMMON-07 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Pull to refresh after a successful add/assign/edit/delete. | List, counts, cards, assignments and statuses reload correctly from the backend. | V02 `screenshots/07-common-07-pull-to-refresh-after-a.png` |

#### 4.8 TC-3211-COMMON-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | A create/update/delete has not succeeded but the user returns to the list. | The app does not show fake new data; it keeps the backend state and shows error/retry when needed. | V02 `screenshots/08-common-08-a-create-update-delete-has.png` |

#### 4.9 TC-3211-COMMON-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Two devices change members/the list while O1 is viewing. | The app handles stale data/conflicts by refreshing; no blind overwrite or long-lasting wrong count. | V02 `screenshots/09-common-09-two-devices-change-members-the.png` |

#### 4.10 TC-3211-COMMON-10 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | The app resumes from background after scope/permission changed. | Session and data scope are rechecked; data no longer permitted is removed from the UI. | V02 `screenshots/10-common-10-the-app-resumes-from-background.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3211-COMMON-01 | Shows a clear loading state; incomplete cards are not rendered. | P2 – UI, recovery or minor behaviour |
| 2 | TC-3211-COMMON-02 | The tab shows its own empty state and keeps "Thêm mới" if O1 has permission. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3211-COMMON-03 | The tab shows its own empty state; assistant cards are not shown to fill it. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3211-COMMON-04 | The screen shows a suitable empty state; counts are 0; "Thêm mới" follows permission. | P2 – UI, recovery or minor behaviour |
| 5 | TC-3211-COMMON-05 | Shows an error state in the right area and allows Retry. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-COMMON-06 | The list loads in the correct scope, without duplicates or stale data of unknown origin. | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-COMMON-07 | List, counts, cards, assignments and statuses reload correctly from the backend. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-COMMON-08 | The app does not show fake new data; it keeps the backend state and shows error/retry when needed. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3211-COMMON-09 | The app handles stale data/conflicts by refreshing; no blind overwrite or long-lasting wrong count. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-COMMON-10 | Session and data scope are rechecked; data no longer permitted is removed from the UI. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3211-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3211-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3211-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3211-06/
├── test-report.md
├── video/TT-3211-06.mp4
├── attachments/
│   ├── 01-common-01-open-the-screen-for-the.json
│   ├── 05-common-05-the-list-api-returns-timeout.json
│   ├── 06-common-06-the-api-fails-then-retry.json
└── screenshots/
    ├── 02-common-02-o1-has-no-members-on.png
    ├── 03-common-03-o1-has-no-members-on.png
    ├── 04-common-04-o1-has-no-members-on.png
    └── ...
```

Every file the task must produce (17 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (17 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3211-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-COMMON-01 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-02 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-03 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-04 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-05 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-06 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-07 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-08 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-09 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |
| TC-3211-COMMON-10 | US-AU-004, US-NFR-006 | AC-02, AC-11 | FR-01-006, NFR-11 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3211-06/test-report.md`)

```markdown
# Test Report — TT-3211-06: #3211 §4.6 Loading, empty state, refresh and errors

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3211-COMMON-01 | Shows a clear loading state; incomplete cards are not rendered. | … | **PASS** / **FAIL** / **BLOCKED** | [01](attachments/01-common-01-open-the-screen-for-the.json) | |

## Step results

### 1. TC-3211-COMMON-01 · Happy · P2 → …

Traces to: US-AU-004, US-NFR-006 · AC-02, AC-11 · FR-01-006, NFR-11

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.6 Loading, empty state, refresh and errors. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the screen for the first time while the list API is pending. | Shows a clear loading state; incomplete cards are not rendered. | … | … | [01](attachments/01-common-01-open-the-screen-for-the.json) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-06/`. | Met / Not met: … |

- **Video:** [video/TT-3211-06.mp4](video/TT-3211-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
