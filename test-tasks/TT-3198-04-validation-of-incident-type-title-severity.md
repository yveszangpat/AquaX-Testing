# TT-3198-04 — #3198 §4.4 Validation of incident type, title, severity and description

| Item | Value |
|---|---|
| Test task | **TT-3198-04** · 14 cases |
| Source | Ticket #3198 – Fault report from a device, photo attachments · §4.4 Validation of incident type, title, severity and description · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 13 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3198-04/` (Android: `test-reports/android/TT-3198-04/`) |
| Traceability | US-TK-001 · AC-08 · FR-09-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **validation of incident type, title, severity and description** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3198-04/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **I1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-FORM-01 | Happy | P1 | 1. Open the incident type dropdown. | The dropdown/select opens; the list comes from configuration/data contract, not a wrongly hard-coded list. | `screenshots/01-form-01-open-the-incident-type-dropdown.png` |
| 2 | TC-3198-FORM-02 | Happy | P1 | 1. Choose I1 "Thiết bị mất kết nối" (device disconnected). | The value is highlighted/shown correctly and ready to be saved to the ticket. | `screenshots/02-form-02-choose-i1-thiet-bi-mat.png` |
| 3 | TC-3198-FORM-03 | Negative | P1 | 1. Do not choose an incident type and tap "Gửi phiếu". | The field shows validation; the button is disabled or submit is blocked; no ticket is created. | `screenshots/03-form-03-do-not-choose-an-incident.png` |
| 4 | TC-3198-FORM-04 | Edge | P1 | 1. The issue category API returns empty/invalid. | The UI shows a suitable configuration error; tickets with an invalid issue key cannot be created. | `attachments/04-form-04-the-issue-category-api-returns.json` |
| 5 | TC-3198-FORM-05 | Happy | P1 | 1. Enter a valid title. | The placeholder disappears, the value shows correctly and is kept in the request. | `screenshots/05-form-05-enter-a-valid-title.png` |
| 6 | TC-3198-FORM-06 | Negative | P1 | 1. Leave the title empty or enter only spaces. | Validation fails after trimming; submit is blocked. | `screenshots/06-form-06-leave-the-title-empty-or.png` |
| 7 | TC-3198-FORM-07 | Edge | P1 | 1. Enter a title at min/max length and over max if there is one. | Values within the limit are accepted; over the limit is blocked/reported per the rule. | `screenshots/07-form-07-enter-a-title-at-min.png` |
| 8 | TC-3198-FORM-08 | Happy | P1 | 1. Choose "Nguy cấp" (critical), "Ưu tiên cao" (high), "Bình thường" (normal), "Thấp" (low) in turn. | Only one severity is active at a time; the current choice is clearly highlighted. | `screenshots/08-form-08-choose-nguy-cap-critical-uu.png` |
| 9 | TC-3198-FORM-09 | Negative | P1 | 1. Submit without choosing a severity. | Validation shows and no ticket is created. | `screenshots/09-form-09-submit-without-choosing-a-severity.png` |
| 10 | TC-3198-FORM-10 | Happy | P1 | 1. Enter a valid description with symptoms and time of detection. | The textarea displays correctly and the data is kept in the request. | `screenshots/10-form-10-enter-a-valid-description-with.png` |
| 11 | TC-3198-FORM-11 | Negative | P1 | 1. Leave the description empty or enter only spaces. | Validation fails after trimming; submit is blocked. | `screenshots/11-form-11-leave-the-description-empty-or.png` |
| 12 | TC-3198-FORM-12 | Edge | P1 | 1. Enter a description at min/max length and over the limit. | The system validates/limits per configuration, without crashing or silently submitting truncated data. | `screenshots/12-form-12-enter-a-description-at-min.png` |
| 13 | TC-3198-FORM-13 | Happy | P1 | 1. Fill in issue type, title, severity and description. | The "Gửi phiếu" button becomes enabled per design. | `screenshots/13-form-13-fill-in-issue-type-title.png` |
| 14 | TC-3198-FORM-14 | Negative | P0 | 1. One or more required fields are missing. | The "Gửi phiếu" button is disabled or submit shows errors at each field; no partial ticket is created. | `screenshots/14-form-14-one-or-more-required-fields.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3198-FORM-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the incident type dropdown. | The dropdown/select opens; the list comes from configuration/data contract, not a wrongly hard-coded list. | V02 `screenshots/01-form-01-open-the-incident-type-dropdown.png` |

#### 4.2 TC-3198-FORM-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Choose I1 "Thiết bị mất kết nối" (device disconnected). | The value is highlighted/shown correctly and ready to be saved to the ticket. | V02 `screenshots/02-form-02-choose-i1-thiet-bi-mat.png` |

#### 4.3 TC-3198-FORM-03 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Do not choose an incident type and tap "Gửi phiếu". | The field shows validation; the button is disabled or submit is blocked; no ticket is created. | V02 `screenshots/03-form-03-do-not-choose-an-incident.png` |

#### 4.4 TC-3198-FORM-04 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | The issue category API returns empty/invalid. | The UI shows a suitable configuration error; tickets with an invalid issue key cannot be created. | V02 `attachments/04-form-04-the-issue-category-api-returns.json` |

#### 4.5 TC-3198-FORM-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Enter a valid title. | The placeholder disappears, the value shows correctly and is kept in the request. | V02 `screenshots/05-form-05-enter-a-valid-title.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/05b-V03-after-reload.png` |

#### 4.6 TC-3198-FORM-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Leave the title empty or enter only spaces. | Validation fails after trimming; submit is blocked. | V02 `screenshots/06-form-06-leave-the-title-empty-or.png` |

#### 4.7 TC-3198-FORM-07 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Enter a title at min/max length and over max if there is one. | Values within the limit are accepted; over the limit is blocked/reported per the rule. | V02 `screenshots/07-form-07-enter-a-title-at-min.png` |

#### 4.8 TC-3198-FORM-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Choose "Nguy cấp" (critical), "Ưu tiên cao" (high), "Bình thường" (normal), "Thấp" (low) in turn. | Only one severity is active at a time; the current choice is clearly highlighted. | V02 `screenshots/08-form-08-choose-nguy-cap-critical-uu.png` |

#### 4.9 TC-3198-FORM-09 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Submit without choosing a severity. | Validation shows and no ticket is created. | V02 `screenshots/09-form-09-submit-without-choosing-a-severity.png` |

#### 4.10 TC-3198-FORM-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Enter a valid description with symptoms and time of detection. | The textarea displays correctly and the data is kept in the request. | V02 `screenshots/10-form-10-enter-a-valid-description-with.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/10b-V03-after-reload.png` |

#### 4.11 TC-3198-FORM-11 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Leave the description empty or enter only spaces. | Validation fails after trimming; submit is blocked. | V02 `screenshots/11-form-11-leave-the-description-empty-or.png` |

#### 4.12 TC-3198-FORM-12 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Enter a description at min/max length and over the limit. | The system validates/limits per configuration, without crashing or silently submitting truncated data. | V02 `screenshots/12-form-12-enter-a-description-at-min.png` |

#### 4.13 TC-3198-FORM-13 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Fill in issue type, title, severity and description. | The "Gửi phiếu" button becomes enabled per design. | V02 `screenshots/13-form-13-fill-in-issue-type-title.png` |

#### 4.14 TC-3198-FORM-14 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | One or more required fields are missing. | The "Gửi phiếu" button is disabled or submit shows errors at each field; no partial ticket is created. | V02 `screenshots/14-form-14-one-or-more-required-fields.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3198-FORM-01 | The dropdown/select opens; the list comes from configuration/data contract, not a wrongly hard-coded list. | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-FORM-02 | The value is highlighted/shown correctly and ready to be saved to the ticket. | P1 – main flow / key acceptance criterion |
| 3 | TC-3198-FORM-03 | The field shows validation; the button is disabled or submit is blocked; no ticket is created. | P1 – main flow / key acceptance criterion |
| 4 | TC-3198-FORM-04 | The UI shows a suitable configuration error; tickets with an invalid issue key cannot be created. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-FORM-05 | The placeholder disappears, the value shows correctly and is kept in the request. | P1 – main flow / key acceptance criterion |
| 6 | TC-3198-FORM-06 | Validation fails after trimming; submit is blocked. | P1 – main flow / key acceptance criterion |
| 7 | TC-3198-FORM-07 | Values within the limit are accepted; over the limit is blocked/reported per the rule. | P1 – main flow / key acceptance criterion |
| 8 | TC-3198-FORM-08 | Only one severity is active at a time; the current choice is clearly highlighted. | P1 – main flow / key acceptance criterion |
| 9 | TC-3198-FORM-09 | Validation shows and no ticket is created. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-FORM-10 | The textarea displays correctly and the data is kept in the request. | P1 – main flow / key acceptance criterion |
| 11 | TC-3198-FORM-11 | Validation fails after trimming; submit is blocked. | P1 – main flow / key acceptance criterion |
| 12 | TC-3198-FORM-12 | The system validates/limits per configuration, without crashing or silently submitting truncated data. | P1 – main flow / key acceptance criterion |
| 13 | TC-3198-FORM-13 | The "Gửi phiếu" button becomes enabled per design. | P1 – main flow / key acceptance criterion |
| 14 | TC-3198-FORM-14 | The "Gửi phiếu" button is disabled or submit shows errors at each field; no partial ticket is created. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3198-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3198-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3198-04/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3198-04/
├── test-report.md
├── video/TT-3198-04.mp4
├── attachments/
│   ├── 04-form-04-the-issue-category-api-returns.json
└── screenshots/
    ├── 01-form-01-open-the-incident-type-dropdown.png
    ├── 02-form-02-choose-i1-thiet-bi-mat.png
    ├── 03-form-03-do-not-choose-an-incident.png
    └── ...
```

Every file the task must produce (29 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 14 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (29 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3198-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-04/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-FORM-01 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-02 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-03 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-04 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-05 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-06 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-07 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-08 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-09 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-10 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-11 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-12 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-13 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-14 | US-TK-001 | AC-08 | FR-09-001 | Direct |

Story and AC text:

- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3198-04/test-report.md`)

```markdown
# Test Report — TT-3198-04: #3198 §4.4 Validation of incident type, title, severity and description

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 14)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3198-FORM-01 | The dropdown/select opens; the list comes from configuration/data contract, not a wrongly hard-coded list. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-form-01-open-the-incident-type-dropdown.png) | |

## Step results

### 1. TC-3198-FORM-01 · Happy · P1 → …

Traces to: US-TK-001 · AC-08 · FR-09-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.4 Validation of incident type, title, severity and description. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the incident type dropdown. | The dropdown/select opens; the list comes from configuration/data contract, not a wrongly hard-coded list. | … | … | [01](screenshots/01-form-01-open-the-incident-type-dropdown.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-04/`. | Met / Not met: … |

- **Video:** [video/TT-3198-04.mp4](video/TT-3198-04.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
