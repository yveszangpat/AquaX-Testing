# TT-3214-07 — #3214 §4.7 Error handling, fallback, history and regression output

| Item | Value |
|---|---|
| Test task | **TT-3214-07** · 10 cases |
| Source | Ticket #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) · §4.7 Error handling, fallback, history and regression output · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 6 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3214-07/` (Android: `test-reports/android/TT-3214-07/`) |
| Traceability | US-AU-008 · AC-12 · FR-01-008, NFR-13 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **error handling, fallback, history and regression output** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3214-07/`.
5. The web opens without error at **https://dev-admin-portal.aquax.vn/users**.
6. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
7. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
8. Dev / UAT only, never production; never the App Store demo accounts.
9. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
10. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-ERR-01 | Edge | P0 | 1. The API returns the unknown role value `Supervisor`. | The UI uses the defined fallback label and logs/monitors it; it does not show raw technical values unless the product allows it. | `attachments/01-err-01-the-api-returns-the-unknown.json` |
| 2 | TC-3214-ERR-02 | Edge | P0 | 1. The API returns a null or empty role, or the role field is missing. | The UI uses the fallback/empty state per policy, does not crash and does not take another row's label. | `attachments/02-err-02-the-api-returns-a-null.json` |
| 3 | TC-3214-ERR-03 | Edge | P1 | 1. The API returns legacy `Manager`/`Technician` with the old display label. | The UI maps by internal key first and shows the new label. | `attachments/03-err-03-the-api-returns-legacy-manager.json` |
| 4 | TC-3214-ERR-04 | Negative | P0 | 1. Mock a runtime mapping config with one role missing. | There is clear detection/logging; the UI does not silently show "Quản lý"/"KTV"/"Kỹ thuật viên" where in scope. | `screenshots/04-err-04-mock-a-runtime-mapping-config.png` |
| 5 | TC-3214-ERR-05 | Edge | P1 | 1. The new label is longer than the component limit in a table/badge/button. | The component wraps/ellipsises per design; actions stay visible and usable. | `screenshots/05-err-05-the-new-label-is-longer.png` |
| 6 | TC-3214-ERR-06 | Happy | P1 | 1. The export/report uses its own template instead of a UI component. | The template has the new labels, correct Vietnamese encoding, and the file opens. | `screenshots/06-err-06-the-export-report-uses-its.png` |
| 7 | TC-3214-ERR-07 | Happy | P1 | 1. Open a historical audit record with role key Manager/Technician whose label is rendered dynamically. | If rendered from the key, the new label is used; if an exempt text snapshot, it is kept and audit history is not altered. | `screenshots/07-err-07-open-a-historical-audit-record.png` |
| 8 | TC-3214-ERR-08 | Negative | P0 | 1. Search UI-facing content after the release for raw strings Manager/Technician/role key. | Raw enums/keys are not shown where a friendly label should be. | `screenshots/08-err-08-search-ui-facing-content-after.png` |
| 9 | TC-3214-ERR-09 | Edge | P1 | 1. The API responds slowly or errors while the role mapping is loading. | The UI does not crash, does not randomly show the old label, and handles loading/error per design. | `attachments/09-err-09-the-api-responds-slowly-or.json` |
| 10 | TC-3214-ERR-10 | Happy | P1 | 1. Run regression of the user, role, assignment, permission, farm, pond, ticket and report flows. | Flows complete as before; only the display label changes and no functional errors occur. | `screenshots/10-err-10-run-regression-of-the-user.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3214-ERR-01 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | The API returns the unknown role value `Supervisor`. | The UI uses the defined fallback label and logs/monitors it; it does not show raw technical values unless the product allows it. | V02 `attachments/01-err-01-the-api-returns-the-unknown.json` |

#### 4.2 TC-3214-ERR-02 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | The API returns a null or empty role, or the role field is missing. | The UI uses the fallback/empty state per policy, does not crash and does not take another row's label. | V02 `attachments/02-err-02-the-api-returns-a-null.json` |

#### 4.3 TC-3214-ERR-03 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | The API returns legacy `Manager`/`Technician` with the old display label. | The UI maps by internal key first and shows the new label. | V02 `attachments/03-err-03-the-api-returns-legacy-manager.json` |

#### 4.4 TC-3214-ERR-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Mock a runtime mapping config with one role missing. | There is clear detection/logging; the UI does not silently show "Quản lý"/"KTV"/"Kỹ thuật viên" where in scope. | V02 `screenshots/04-err-04-mock-a-runtime-mapping-config.png` |

#### 4.5 TC-3214-ERR-05 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | The new label is longer than the component limit in a table/badge/button. | The component wraps/ellipsises per design; actions stay visible and usable. | V02 `screenshots/05-err-05-the-new-label-is-longer.png` |

#### 4.6 TC-3214-ERR-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The export/report uses its own template instead of a UI component. | The template has the new labels, correct Vietnamese encoding, and the file opens. | V02 `screenshots/06-err-06-the-export-report-uses-its.png` |

#### 4.7 TC-3214-ERR-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Open a historical audit record with role key Manager/Technician whose label is rendered dynamically. | If rendered from the key, the new label is used; if an exempt text snapshot, it is kept and audit history is not altered. | V02 `screenshots/07-err-07-open-a-historical-audit-record.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/07b-V03-after-reload.png` |

#### 4.8 TC-3214-ERR-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Search UI-facing content after the release for raw strings Manager/Technician/role key. | Raw enums/keys are not shown where a friendly label should be. | V02 `screenshots/08-err-08-search-ui-facing-content-after.png` |

#### 4.9 TC-3214-ERR-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The API responds slowly or errors while the role mapping is loading. | The UI does not crash, does not randomly show the old label, and handles loading/error per design. | V02 `attachments/09-err-09-the-api-responds-slowly-or.json` |

#### 4.10 TC-3214-ERR-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Run regression of the user, role, assignment, permission, farm, pond, ticket and report flows. | Flows complete as before; only the display label changes and no functional errors occur. | V02 `screenshots/10-err-10-run-regression-of-the-user.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3214-ERR-01 | The UI uses the defined fallback label and logs/monitors it; it does not show raw technical values unless the product allows it. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3214-ERR-02 | The UI uses the fallback/empty state per policy, does not crash and does not take another row's label. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3214-ERR-03 | The UI maps by internal key first and shows the new label. | P1 – main flow / key acceptance criterion |
| 4 | TC-3214-ERR-04 | There is clear detection/logging; the UI does not silently show "Quản lý"/"KTV"/"Kỹ thuật viên" where in scope. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3214-ERR-05 | The component wraps/ellipsises per design; actions stay visible and usable. | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-ERR-06 | The template has the new labels, correct Vietnamese encoding, and the file opens. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-ERR-07 | If rendered from the key, the new label is used; if an exempt text snapshot, it is kept and audit history is not altered. | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-ERR-08 | Raw enums/keys are not shown where a friendly label should be. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3214-ERR-09 | The UI does not crash, does not randomly show the old label, and handles loading/error per design. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-ERR-10 | Flows complete as before; only the display label changes and no functional errors occur. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3214-07/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/users**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3214-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3214-07/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3214-07/
├── test-report.md
├── video/TT-3214-07.mp4
├── attachments/
│   ├── 01-err-01-the-api-returns-the-unknown.json
│   ├── 02-err-02-the-api-returns-a-null.json
│   ├── 03-err-03-the-api-returns-legacy-manager.json
│   └── ...
└── screenshots/
    ├── 04-err-04-mock-a-runtime-mapping-config.png
    ├── 05-err-05-the-new-label-is-longer.png
    ├── 06-err-06-the-export-report-uses-its.png
    └── ...
```

Every file the task must produce (17 screenshots, 4 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (17 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3214-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3214-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-07/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-ERR-01 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-02 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-03 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-04 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-05 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-06 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-07 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-08 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-09 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |
| TC-3214-ERR-10 | US-AU-008 | AC-12 | FR-01-008, NFR-13 | Direct |

Story and AC text:

- **US-AU-008** — As a security owner, I want user and permission changes audited, so that sensitive access changes are traceable.
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3214-07/test-report.md`)

```markdown
# Test Report — TT-3214-07: #3214 §4.7 Error handling, fallback, history and regression output

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-ERR-01 | The UI uses the defined fallback label and logs/monitors it; it does not show raw technical values unless the product allows it. | … | **PASS** / **FAIL** / **BLOCKED** | [01](attachments/01-err-01-the-api-returns-the-unknown.json) | |

## Step results

### 1. TC-3214-ERR-01 · Edge · P0 → …

Traces to: US-AU-008 · AC-12 · FR-01-008, NFR-13

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.7 Error handling, fallback, history and regression output. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | The API returns the unknown role value `Supervisor`. | The UI uses the defined fallback label and logs/monitors it; it does not show raw technical values unless the product allows it. | … | … | [01](attachments/01-err-01-the-api-returns-the-unknown.json) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-07/`. | Met / Not met: … |

- **Video:** [video/TT-3214-07.mp4](video/TT-3214-07.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
