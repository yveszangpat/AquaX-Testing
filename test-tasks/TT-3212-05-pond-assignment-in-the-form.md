# TT-3212-05 — #3212 §4.5 Pond assignment in the form

| Item | Value |
|---|---|
| Test task | **TT-3212-05** · 12 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.5 Pond assignment in the form · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 10 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3212-05/` (Android: `test-reports/android/TT-3212-05/`) |
| Traceability | US-AU-006, US-AU-007 · AC-01, AC-02 · FR-01-005, FR-02-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **pond assignment in the form** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-05/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **F1**: farm in U1's scope, with P1 and P2 assigned.
- **P3**: pond of F1 or another farm, not assigned to U1.
- **P1**: pond of F1 assigned to U1.
- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-ASSIGN-01 | Happy | P1 | 1. Open the "Phân công hồ nuôi" (pond assignment) section on the Add form. | Only farms/ponds in O1's scope are shown. No pond is selected by default. | `screenshots/01-assign-01-open-the-phan-cong-ho.png` |
| 2 | TC-3212-ASSIGN-02 | Happy | P1 | 1. Create an account with 0 ponds and valid required fields. | The section shows "Chưa chọn hồ" (no pond selected) or equivalent; submit is still allowed. | `screenshots/02-assign-02-create-an-account-with-0.png` |
| 3 | TC-3212-ASSIGN-03 | Happy | P0 | 1. After creating with no pond, use the assistant's session to request pond data. | The account exists but has no pond access until assigned. | `attachments/03-assign-03-after-creating-with-no-pond.json` |
| 4 | TC-3212-ASSIGN-04 | Happy | P1 | 1. Select ponds of F1 one by one. | Each pond becomes checked; the farm count and total pond count update correctly. | `screenshots/04-assign-04-select-ponds-of-f1-one.png` |
| 5 | TC-3212-ASSIGN-05 | Happy | P1 | 1. Tick the farm checkbox when no pond is selected. | All ponds in the farm are selected, the farm shows as fully selected and displays 4/4. | `screenshots/05-assign-05-tick-the-farm-checkbox-when.png` |
| 6 | TC-3212-ASSIGN-06 | Happy | P1 | 1. Select 1 or 2 of F1's 4 ponds. | The farm checkbox is indeterminate, shows 1/4 or 2/4, and the total is correct. | `screenshots/06-assign-06-select-1-or-2-of.png` |
| 7 | TC-3212-ASSIGN-07 | Happy | P1 | 1. Deselect all ponds in F1. | The farm returns to 0/4/unselected; the form can still be submitted if policy allows 0 ponds. | `screenshots/07-assign-07-deselect-all-ponds-in-f1.png` |
| 8 | TC-3212-ASSIGN-08 | Happy | P1 | 1. Select ponds from several farms in O1's scope. | Several farms can be selected; the total pond count is the sum over the farms. | `screenshots/08-assign-08-select-ponds-from-several-farms.png` |
| 9 | TC-3212-ASSIGN-09 | Negative | P0 | 1. The API returns, or the client tries to select, P3 outside scope. | P3 is not shown/cannot be selected; the backend rejects a modified request. | `attachments/09-assign-09-the-api-returns-or-the.json` |
| 10 | TC-3212-ASSIGN-10 | Edge | P1 | 1. P1 is deleted/revoked while the form is open, then submit. | The app removes P1 from the selection or asks to refresh; no non-existent/out-of-scope assignment is saved. | `screenshots/10-assign-10-p1-is-deleted-revoked-while.png` |
| 11 | TC-3212-ASSIGN-11 | Edge | P1 | 1. The Edit form of S1 preloads current assignments; then deselect some/all ponds. | The selection reflects the change; saving removes the corresponding access but keeps activity history. | `screenshots/11-assign-11-the-edit-form-of-s1.png` |
| 12 | TC-3212-ASSIGN-12 | Negative | P1 | 1. The assignment API returns an error/timeout on submit. | The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry. | `attachments/12-assign-12-the-assignment-api-returns-an.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-ASSIGN-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the "Phân công hồ nuôi" (pond assignment) section on the Add form. | Only farms/ponds in O1's scope are shown. No pond is selected by default. | V02 `screenshots/01-assign-01-open-the-phan-cong-ho.png` |

#### 4.2 TC-3212-ASSIGN-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Create an account with 0 ponds and valid required fields. | The section shows "Chưa chọn hồ" (no pond selected) or equivalent; submit is still allowed. | V02 `screenshots/02-assign-02-create-an-account-with-0.png` |

#### 4.3 TC-3212-ASSIGN-03 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | After creating with no pond, use the assistant's session to request pond data. | The account exists but has no pond access until assigned. | V02 `attachments/03-assign-03-after-creating-with-no-pond.json` |

#### 4.4 TC-3212-ASSIGN-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Select ponds of F1 one by one. | Each pond becomes checked; the farm count and total pond count update correctly. | V02 `screenshots/04-assign-04-select-ponds-of-f1-one.png` |

#### 4.5 TC-3212-ASSIGN-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Tick the farm checkbox when no pond is selected. | All ponds in the farm are selected, the farm shows as fully selected and displays 4/4. | V02 `screenshots/05-assign-05-tick-the-farm-checkbox-when.png` |

#### 4.6 TC-3212-ASSIGN-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Select 1 or 2 of F1's 4 ponds. | The farm checkbox is indeterminate, shows 1/4 or 2/4, and the total is correct. | V02 `screenshots/06-assign-06-select-1-or-2-of.png` |

#### 4.7 TC-3212-ASSIGN-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Deselect all ponds in F1. | The farm returns to 0/4/unselected; the form can still be submitted if policy allows 0 ponds. | V02 `screenshots/07-assign-07-deselect-all-ponds-in-f1.png` |

#### 4.8 TC-3212-ASSIGN-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Select ponds from several farms in O1's scope. | Several farms can be selected; the total pond count is the sum over the farms. | V02 `screenshots/08-assign-08-select-ponds-from-several-farms.png` |

#### 4.9 TC-3212-ASSIGN-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The API returns, or the client tries to select, P3 outside scope. | P3 is not shown/cannot be selected; the backend rejects a modified request. | V02 `attachments/09-assign-09-the-api-returns-or-the.json` |

#### 4.10 TC-3212-ASSIGN-10 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | P1 is deleted/revoked while the form is open, then submit. | The app removes P1 from the selection or asks to refresh; no non-existent/out-of-scope assignment is saved. | V02 `screenshots/10-assign-10-p1-is-deleted-revoked-while.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/10b-V03-after-reload.png` |

#### 4.11 TC-3212-ASSIGN-11 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | The Edit form of S1 preloads current assignments; then deselect some/all ponds. | The selection reflects the change; saving removes the corresponding access but keeps activity history. | V02 `screenshots/11-assign-11-the-edit-form-of-s1.png` |

#### 4.12 TC-3212-ASSIGN-12 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | The assignment API returns an error/timeout on submit. | The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry. | V02 `attachments/12-assign-12-the-assignment-api-returns-an.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-ASSIGN-01 | Only farms/ponds in O1's scope are shown. No pond is selected by default. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-ASSIGN-02 | The section shows "Chưa chọn hồ" (no pond selected) or equivalent; submit is still allowed. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-ASSIGN-03 | The account exists but has no pond access until assigned. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3212-ASSIGN-04 | Each pond becomes checked; the farm count and total pond count update correctly. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-ASSIGN-05 | All ponds in the farm are selected, the farm shows as fully selected and displays 4/4. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-ASSIGN-06 | The farm checkbox is indeterminate, shows 1/4 or 2/4, and the total is correct. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-ASSIGN-07 | The farm returns to 0/4/unselected; the form can still be submitted if policy allows 0 ponds. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-ASSIGN-08 | Several farms can be selected; the total pond count is the sum over the farms. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-ASSIGN-09 | P3 is not shown/cannot be selected; the backend rejects a modified request. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3212-ASSIGN-10 | The app removes P1 from the selection or asks to refresh; no non-existent/out-of-scope assignment is saved. | P1 – main flow / key acceptance criterion |
| 11 | TC-3212-ASSIGN-11 | The selection reflects the change; saving removes the corresponding access but keeps activity history. | P1 – main flow / key acceptance criterion |
| 12 | TC-3212-ASSIGN-12 | The form keeps the selection, shows an error, does not show a fake successful assignment, and allows retry. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-05/
├── test-report.md
├── video/TT-3212-05.mp4
├── attachments/
│   ├── 03-assign-03-after-creating-with-no-pond.json
│   ├── 09-assign-09-the-api-returns-or-the.json
│   ├── 12-assign-12-the-assignment-api-returns-an.json
└── screenshots/
    ├── 01-assign-01-open-the-phan-cong-ho.png
    ├── 02-assign-02-create-an-account-with-0.png
    ├── 04-assign-04-select-ponds-of-f1-one.png
    └── ...
```

Every file the task must produce (22 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (22 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-ASSIGN-01 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-02 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-03 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-04 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-05 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-06 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-07 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-08 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-09 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-10 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-11 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3212-ASSIGN-12 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-05/test-report.md`)

```markdown
# Test Report — TT-3212-05: #3212 §4.5 Pond assignment in the form

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 12)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3212-ASSIGN-01 | Only farms/ponds in O1's scope are shown. No pond is selected by default. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-assign-01-open-the-phan-cong-ho.png) | |

## Step results

### 1. TC-3212-ASSIGN-01 · Happy · P1 → …

Traces to: US-AU-006, US-AU-007 · AC-01, AC-02 · FR-01-005, FR-02-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3212 §4.5 Pond assignment in the form. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the "Phân công hồ nuôi" (pond assignment) section on the Add form. | Only farms/ponds in O1's scope are shown. No pond is selected by default. | … | … | [01](screenshots/01-assign-01-open-the-phan-cong-ho.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-05/`. | Met / Not met: … |

- **Video:** [video/TT-3212-05.mp4](video/TT-3212-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
