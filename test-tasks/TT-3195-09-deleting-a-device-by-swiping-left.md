# TT-3195-09 — #3195 §4.9 Deleting a device by swiping left

| Item | Value |
|---|---|
| Test task | **TT-3195-09** · 12 cases |
| Source | Ticket #3195 – Pond detail: info, crop, water quality, devices · §4.9 Deleting a device by swiping left · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 8 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3195-09/` (Android: `test-reports/android/TT-3195-09/`) |
| Traceability | US-FP-006 · AC-02 · FR-02-005 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **deleting a device by swiping left** in ticket #3195 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3195-09/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **D2**: farm detail with the farm info and the pond list P1 / P2.
- **D1**: farm card with name, status, area, size and pond count per the data contract.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3195-DELETE-01 | Happy | P1 | 1. Swipe item D2 to the left. | The delete action shows for D2 only, not other items. | `screenshots/01-delete-01-swipe-item-d2-to-the.png` |
| 2 | TC-3195-DELETE-02 | Happy | P1 | 1. Tap delete while D2 is Offline. | The app checks the latest status, then opens the "Xóa thiết bị" (delete device) pop-up. | `screenshots/02-delete-02-tap-delete-while-d2-is.png` |
| 3 | TC-3195-DELETE-03 | Happy | P1 | 1. Check D2's pop-up. | Correct D2 name, a warning that it cannot be undone, with "Hủy" and a red "Xóa". | `screenshots/03-delete-03-check-d2-s-pop-up.png` |
| 4 | TC-3195-DELETE-04 | Happy | P1 | 1. Tap "Hủy" in the Offline pop-up. | The pop-up closes; D2 stays in the list and the mapping is unchanged. | `screenshots/04-delete-04-tap-huy-in-the-offline.png` |
| 5 | TC-3195-DELETE-05 | Happy | P0 | 1. Tap "Xóa" for D2 and the backend succeeds. | D2 is unassigned/deleted per policy; it is removed from the list and the count refreshed only after success. | `screenshots/05-delete-05-tap-xoa-for-d2-and.png` |
| 6 | TC-3195-DELETE-06 | Negative | P1 | 1. The delete/unassign API for D2 fails/times out. | D2 is still shown, the error is clear and retry is allowed; nothing is falsely deleted in the UI. | `attachments/06-delete-06-the-delete-unassign-api-for.json` |
| 7 | TC-3195-DELETE-07 | Happy | P1 | 1. Tap delete on Online D1. | The app opens the "Không thể xóa thiết bị" (cannot delete device) pop-up, not the delete confirmation. | `screenshots/07-delete-07-tap-delete-on-online-d1.png` |
| 8 | TC-3195-DELETE-08 | Happy | P1 | 1. Check the Online-device pop-up. | The content asks to disconnect before deleting; it only has a "Quay lại" (back) button. | `screenshots/08-delete-08-check-the-online-device-pop.png` |
| 9 | TC-3195-DELETE-09 | Negative | P0 | 1. From the Online pop-up, look for any further delete button/action. | There is no delete button; no delete/unassign request is created. | `screenshots/09-delete-09-from-the-online-pop-up.png` |
| 10 | TC-3195-DELETE-10 | Edge | P0 | 1. D2 becomes Online after the delete action opened but before confirming. | Backend/app recheck and block it; the "cannot delete" pop-up is shown. | `screenshots/10-delete-10-d2-becomes-online-after-the.png` |
| 11 | TC-3195-DELETE-11 | Negative | P0 | 1. Modify the request to delete the device master instead of unassigning the mapping when policy only allows unassign. | The backend rejects it/does not delete the device master by mistake. | `attachments/11-delete-11-modify-the-request-to-delete.json` |
| 12 | TC-3195-DELETE-12 | Edge | P1 | 1. Double-tap delete or retry after a timeout. | Only one delete/unassign request; the button shows loading/disabled and no undefined state is created. | `screenshots/12-delete-12-double-tap-delete-or-retry.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3195-DELETE-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Swipe item D2 to the left. | The delete action shows for D2 only, not other items. | V02 `screenshots/01-delete-01-swipe-item-d2-to-the.png` |

#### 4.2 TC-3195-DELETE-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Tap delete while D2 is Offline. | The app checks the latest status, then opens the "Xóa thiết bị" (delete device) pop-up. | V02 `screenshots/02-delete-02-tap-delete-while-d2-is.png` |

#### 4.3 TC-3195-DELETE-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check D2's pop-up. | Correct D2 name, a warning that it cannot be undone, with "Hủy" and a red "Xóa". | V02 `screenshots/03-delete-03-check-d2-s-pop-up.png` |

#### 4.4 TC-3195-DELETE-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Tap "Hủy" in the Offline pop-up. | The pop-up closes; D2 stays in the list and the mapping is unchanged. | V02 `screenshots/04-delete-04-tap-huy-in-the-offline.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/04b-V03-after-reload.png` |

#### 4.5 TC-3195-DELETE-05 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Tap "Xóa" for D2 and the backend succeeds. | D2 is unassigned/deleted per policy; it is removed from the list and the count refreshed only after success. | V02 `screenshots/05-delete-05-tap-xoa-for-d2-and.png` |

#### 4.6 TC-3195-DELETE-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | The delete/unassign API for D2 fails/times out. | D2 is still shown, the error is clear and retry is allowed; nothing is falsely deleted in the UI. | V02 `attachments/06-delete-06-the-delete-unassign-api-for.json` |

#### 4.7 TC-3195-DELETE-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Tap delete on Online D1. | The app opens the "Không thể xóa thiết bị" (cannot delete device) pop-up, not the delete confirmation. | V02 `screenshots/07-delete-07-tap-delete-on-online-d1.png` |

#### 4.8 TC-3195-DELETE-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Check the Online-device pop-up. | The content asks to disconnect before deleting; it only has a "Quay lại" (back) button. | V02 `screenshots/08-delete-08-check-the-online-device-pop.png` |

#### 4.9 TC-3195-DELETE-09 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | From the Online pop-up, look for any further delete button/action. | There is no delete button; no delete/unassign request is created. | V02 `screenshots/09-delete-09-from-the-online-pop-up.png` |

#### 4.10 TC-3195-DELETE-10 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | D2 becomes Online after the delete action opened but before confirming. | Backend/app recheck and block it; the "cannot delete" pop-up is shown. | V02 `screenshots/10-delete-10-d2-becomes-online-after-the.png` |

#### 4.11 TC-3195-DELETE-11 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Modify the request to delete the device master instead of unassigning the mapping when policy only allows unassign. | The backend rejects it/does not delete the device master by mistake. | V02 `attachments/11-delete-11-modify-the-request-to-delete.json` |

#### 4.12 TC-3195-DELETE-12 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Double-tap delete or retry after a timeout. | Only one delete/unassign request; the button shows loading/disabled and no undefined state is created. | V02 `screenshots/12-delete-12-double-tap-delete-or-retry.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-09/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3195-DELETE-01 | The delete action shows for D2 only, not other items. | P1 – main flow / key acceptance criterion |
| 2 | TC-3195-DELETE-02 | The app checks the latest status, then opens the "Xóa thiết bị" (delete device) pop-up. | P1 – main flow / key acceptance criterion |
| 3 | TC-3195-DELETE-03 | Correct D2 name, a warning that it cannot be undone, with "Hủy" and a red "Xóa". | P1 – main flow / key acceptance criterion |
| 4 | TC-3195-DELETE-04 | The pop-up closes; D2 stays in the list and the mapping is unchanged. | P1 – main flow / key acceptance criterion |
| 5 | TC-3195-DELETE-05 | D2 is unassigned/deleted per policy; it is removed from the list and the count refreshed only after success. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3195-DELETE-06 | D2 is still shown, the error is clear and retry is allowed; nothing is falsely deleted in the UI. | P1 – main flow / key acceptance criterion |
| 7 | TC-3195-DELETE-07 | The app opens the "Không thể xóa thiết bị" (cannot delete device) pop-up, not the delete confirmation. | P1 – main flow / key acceptance criterion |
| 8 | TC-3195-DELETE-08 | The content asks to disconnect before deleting; it only has a "Quay lại" (back) button. | P1 – main flow / key acceptance criterion |
| 9 | TC-3195-DELETE-09 | There is no delete button; no delete/unassign request is created. | P0 – blocks access or exposes out-of-scope data |
| 10 | TC-3195-DELETE-10 | Backend/app recheck and block it; the "cannot delete" pop-up is shown. | P0 – blocks access or exposes out-of-scope data |
| 11 | TC-3195-DELETE-11 | The backend rejects it/does not delete the device master by mistake. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3195-DELETE-12 | Only one delete/unassign request; the button shows loading/disabled and no undefined state is created. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3195-09/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3195-09.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3195-09/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3195-09/
├── test-report.md
├── video/TT-3195-09.mp4
├── attachments/
│   ├── 06-delete-06-the-delete-unassign-api-for.json
│   ├── 11-delete-11-modify-the-request-to-delete.json
└── screenshots/
    ├── 01-delete-01-swipe-item-d2-to-the.png
    ├── 02-delete-02-tap-delete-while-d2-is.png
    ├── 03-delete-03-check-d2-s-pop-up.png
    └── ...
```

Every file the task must produce (23 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (23 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3195-09.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3195-09/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3195-09/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3195-DELETE-01 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-02 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-03 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-04 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-05 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-06 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-07 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-08 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-09 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-10 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-11 | US-FP-006 | AC-02 | FR-02-005 | Direct |
| TC-3195-DELETE-12 | US-FP-006 | AC-02 | FR-02-005 | Direct |

Story and AC text:

- **US-FP-006** — As an admin, I want to assign sensors and devices to ponds, so that monitoring and commands are linked to the right pond.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3195-09/test-report.md`)

```markdown
# Test Report — TT-3195-09: #3195 §4.9 Deleting a device by swiping left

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
| 1 | TC-3195-DELETE-01 | The delete action shows for D2 only, not other items. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-delete-01-swipe-item-d2-to-the.png) | |

## Step results

### 1. TC-3195-DELETE-01 · Happy · P1 → …

Traces to: US-FP-006 · AC-02 · FR-02-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3195 §4.9 Deleting a device by swiping left. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Swipe item D2 to the left. | The delete action shows for D2 only, not other items. | … | … | [01](screenshots/01-delete-01-swipe-item-d2-to-the.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3195-09/`. | Met / Not met: … |

- **Video:** [video/TT-3195-09.mp4](video/TT-3195-09.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
