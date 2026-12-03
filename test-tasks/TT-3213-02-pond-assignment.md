# TT-3213-02 — #3213 §4.2 Pond assignment

| Item | Value |
|---|---|
| Test task | **TT-3213-02** · 20 cases |
| Source | Ticket #3213 – Assign ponds, suspend, activate, delete pond assistant · §4.2 Pond assignment · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1) |
| Priority | P0 (cases: P0 3 · P1 17 · P2 0) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3213-02/` (Android: `test-reports/android/TT-3213-02/`) |
| Traceability | US-AU-006, US-AU-007 · AC-01, AC-02 · FR-01-005, FR-02-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **pond assignment** in ticket #3213 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3213-02/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **S1**: pond assistant (same base account as U1) · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **F1**: farm in U1's scope, with P1 and P2 assigned.
- **P2**: pond of F1 assigned to U1.
- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3213-ASSIGN-01 | Happy | P1 | 1. O1 taps "Gán hồ" on card S1. | Opens the modal for the correct assistant, with the member's name and the title "Gán hồ nuôi" (assign ponds). | `screenshots/01-assign-01-o1-taps-gan-ho-on.png` |
| 2 | TC-3213-ASSIGN-02 | Happy | P1 | 1. Open the modal with F1 having 4 ponds and assignment A1. | All in-scope farms/ponds are listed. Assigned ponds are checked; others unchecked. | `screenshots/02-assign-02-open-the-modal-with-f1.png` |
| 3 | TC-3213-ASSIGN-03 | Happy | P1 | 1. Check farm names, pond names and related information in the modal. | Data is in the right context; no ponds outside O1 or deleted ponds are shown. | `screenshots/03-assign-03-check-farm-names-pond-names.png` |
| 4 | TC-3213-ASSIGN-04 | Happy | P1 | 1. Select an unchecked pond. | The pond becomes checked; the farm count and total selected increase by exactly 1. | `screenshots/04-assign-04-select-an-unchecked-pond.png` |
| 5 | TC-3213-ASSIGN-05 | Happy | P1 | 1. Deselect a checked pond. | The pond becomes unchecked; the farm count and total decrease by exactly 1. | `screenshots/05-assign-05-deselect-a-checked-pond.png` |
| 6 | TC-3213-ASSIGN-06 | Happy | P1 | 1. Tap the farm-level checkbox when no pond is selected. | All ponds in the farm are selected; the farm shows fully selected with the full count, e.g. 4/4. | `screenshots/06-assign-06-tap-the-farm-level-checkbox.png` |
| 7 | TC-3213-ASSIGN-07 | Happy | P1 | 1. Tap the farm-level checkbox when all ponds are selected. | All ponds in the farm are deselected; the farm shows unselected and 0/4. | `screenshots/07-assign-07-tap-the-farm-level-checkbox.png` |
| 8 | TC-3213-ASSIGN-08 | Happy | P1 | 1. Select some ponds of F1, e.g. 2/4. | The farm checkbox is indeterminate, shows 2/4 and does not look fully selected. | `screenshots/08-assign-08-select-some-ponds-of-f1.png` |
| 9 | TC-3213-ASSIGN-09 | Edge | P1 | 1. Select ponds one by one from 0/4 → 1/4 → 2/4 → 4/4. | Farm state and count update correctly after each change. | `screenshots/09-assign-09-select-ponds-one-by-one.png` |
| 10 | TC-3213-ASSIGN-10 | Edge | P1 | 1. Deselect ponds one by one from 4/4 → 3/4 → 0/4. | The state moves correctly from full to partial to unselected. | `screenshots/10-assign-10-deselect-ponds-one-by-one.png` |
| 11 | TC-3213-ASSIGN-11 | Happy | P1 | 1. Select ponds in several farms. | Each farm shows its selected count; the modal total equals the sum of the farms. | `screenshots/11-assign-11-select-ponds-in-several-farms.png` |
| 12 | TC-3213-ASSIGN-12 | Happy | P1 | 1. Deselect all ponds to create a 0-pond assignment, where policy allows. | The Save button works; the system treats it as a valid empty assignment, not as deleting the member. | `screenshots/12-assign-12-deselect-all-ponds-to-create.png` |
| 13 | TC-3213-ASSIGN-13 | Negative | P1 | 1. Deselect all ponds when policy does not allow 0 ponds or the member has a mandatory constraint. | Saving is blocked or a clear reason is shown. The old assignment is unchanged. | `screenshots/13-assign-13-deselect-all-ponds-when-policy.png` |
| 14 | TC-3213-ASSIGN-14 | Happy | P1 | 1. Tap "Hủy" (cancel) after changing several checkboxes. | The modal closes. The backend assignment and member card still show A1. | `screenshots/14-assign-14-tap-huy-cancel-after-changing.png` |
| 15 | TC-3213-ASSIGN-15 | Happy | P1 | 1. Close the modal with close/back after changing checkboxes. | Same as Cancel; no mutation is sent and the assignment is unchanged. | `screenshots/15-assign-15-close-the-modal-with-close.png` |
| 16 | TC-3213-ASSIGN-16 | Happy | P1 | 1. Choose a valid assignment and tap "Lưu phân công" (save assignment) once. | The backend saves the correct pond list, the modal closes and the card shows the new assignment and total. | `screenshots/16-assign-16-choose-a-valid-assignment-and.png` |
| 17 | TC-3213-ASSIGN-17 | Happy/API | P0 | 1. Select ponds in several farms, then check the request/database after saving.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | All ponds are saved, with no duplicate assignments, correct farmId/pondId/memberId, and no item lost by ordering. | `attachments/17-assign-17-select-ponds-in-several-farms.json`<br>`attachments/18-assign-17-api-response.json` |
| 18 | TC-3213-ASSIGN-18 | Negative | P0 | 1. While the modal is open, P2 is deleted or removed from scope; tap Save. | The app removes the invalid pond or asks to refresh. No assignment pointing to a non-existent/out-of-scope pond is saved. | `screenshots/19-assign-18-while-the-modal-is-open.png` |
| 19 | TC-3213-ASSIGN-19 | Negative | P1 | 1. The save-assignment API returns 4xx/5xx/timeout. | The modal keeps the current selection, shows an error and allows retry. The card does not show a fake success. | `attachments/20-assign-19-the-save-assignment-api-returns.json` |
| 20 | TC-3213-ASSIGN-20 | Edge | P0 | 1. C1 updates S1's assignment while O1 is editing the modal; then O1 taps Save. | The backend returns a conflict or applies optimistic concurrency per contract. C1's change is not blindly overwritten. | `screenshots/21-assign-20-c1-updates-s1-s-assignment.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3213-ASSIGN-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | O1 taps "Gán hồ" on card S1. | Opens the modal for the correct assistant, with the member's name and the title "Gán hồ nuôi" (assign ponds). | V02 `screenshots/01-assign-01-o1-taps-gan-ho-on.png` |

#### 4.2 TC-3213-ASSIGN-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Open the modal with F1 having 4 ponds and assignment A1. | All in-scope farms/ponds are listed. Assigned ponds are checked; others unchecked. | V02 `screenshots/02-assign-02-open-the-modal-with-f1.png` |

#### 4.3 TC-3213-ASSIGN-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check farm names, pond names and related information in the modal. | Data is in the right context; no ponds outside O1 or deleted ponds are shown. | V02 `screenshots/03-assign-03-check-farm-names-pond-names.png` |

#### 4.4 TC-3213-ASSIGN-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Select an unchecked pond. | The pond becomes checked; the farm count and total selected increase by exactly 1. | V02 `screenshots/04-assign-04-select-an-unchecked-pond.png` |

#### 4.5 TC-3213-ASSIGN-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Deselect a checked pond. | The pond becomes unchecked; the farm count and total decrease by exactly 1. | V02 `screenshots/05-assign-05-deselect-a-checked-pond.png` |

#### 4.6 TC-3213-ASSIGN-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Tap the farm-level checkbox when no pond is selected. | All ponds in the farm are selected; the farm shows fully selected with the full count, e.g. 4/4. | V02 `screenshots/06-assign-06-tap-the-farm-level-checkbox.png` |

#### 4.7 TC-3213-ASSIGN-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Tap the farm-level checkbox when all ponds are selected. | All ponds in the farm are deselected; the farm shows unselected and 0/4. | V02 `screenshots/07-assign-07-tap-the-farm-level-checkbox.png` |

#### 4.8 TC-3213-ASSIGN-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Select some ponds of F1, e.g. 2/4. | The farm checkbox is indeterminate, shows 2/4 and does not look fully selected. | V02 `screenshots/08-assign-08-select-some-ponds-of-f1.png` |

#### 4.9 TC-3213-ASSIGN-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Select ponds one by one from 0/4 → 1/4 → 2/4 → 4/4. | Farm state and count update correctly after each change. | V02 `screenshots/09-assign-09-select-ponds-one-by-one.png` |

#### 4.10 TC-3213-ASSIGN-10 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Deselect ponds one by one from 4/4 → 3/4 → 0/4. | The state moves correctly from full to partial to unselected. | V02 `screenshots/10-assign-10-deselect-ponds-one-by-one.png` |

#### 4.11 TC-3213-ASSIGN-11 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Select ponds in several farms. | Each farm shows its selected count; the modal total equals the sum of the farms. | V02 `screenshots/11-assign-11-select-ponds-in-several-farms.png` |

#### 4.12 TC-3213-ASSIGN-12 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Deselect all ponds to create a 0-pond assignment, where policy allows. | The Save button works; the system treats it as a valid empty assignment, not as deleting the member. | V02 `screenshots/12-assign-12-deselect-all-ponds-to-create.png` |

#### 4.13 TC-3213-ASSIGN-13 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Deselect all ponds when policy does not allow 0 ponds or the member has a mandatory constraint. | Saving is blocked or a clear reason is shown. The old assignment is unchanged. | V02 `screenshots/13-assign-13-deselect-all-ponds-when-policy.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/13b-V03-after-reload.png` |

#### 4.14 TC-3213-ASSIGN-14 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Tap "Hủy" (cancel) after changing several checkboxes. | The modal closes. The backend assignment and member card still show A1. | V02 `screenshots/14-assign-14-tap-huy-cancel-after-changing.png` |

#### 4.15 TC-3213-ASSIGN-15 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Close the modal with close/back after changing checkboxes. | Same as Cancel; no mutation is sent and the assignment is unchanged. | V02 `screenshots/15-assign-15-close-the-modal-with-close.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/15b-V03-after-reload.png` |

#### 4.16 TC-3213-ASSIGN-16 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | Choose a valid assignment and tap "Lưu phân công" (save assignment) once. | The backend saves the correct pond list, the modal closes and the card shows the new assignment and total. | V02 `screenshots/16-assign-16-choose-a-valid-assignment-and.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/16b-V03-after-reload.png` |

#### 4.17 TC-3213-ASSIGN-17 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/17a-V01-start.png` |
| 2 | Select ponds in several farms, then check the request/database after saving. | Request done; request and response saved (status + body, token masked). | V02 `attachments/17-assign-17-select-ponds-in-several-farms.json` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | All ponds are saved, with no duplicate assignments, correct farmId/pondId/memberId, and no item lost by ordering. | V03 `attachments/18-assign-17-api-response.json` |
| 4 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V04 `screenshots/17b-V04-after-reload.png` |

#### 4.18 TC-3213-ASSIGN-18 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/19a-V01-start.png` |
| 2 | While the modal is open, P2 is deleted or removed from scope; tap Save. | The app removes the invalid pond or asks to refresh. No assignment pointing to a non-existent/out-of-scope pond is saved. | V02 `screenshots/19-assign-18-while-the-modal-is-open.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/19b-V03-after-reload.png` |

#### 4.19 TC-3213-ASSIGN-19 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **O1** (login API, or the session saved by `./tools/agent-login.sh web O1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The save-assignment API returns 4xx/5xx/timeout. | The modal keeps the current selection, shows an error and allows retry. The card does not show a fake success. | V01 `attachments/20-assign-19-the-save-assignment-api-returns.json` |

#### 4.20 TC-3213-ASSIGN-20 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **S1** (`./tools/agent-login.sh app S1`; skip if already logged in as S1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | V01 `screenshots/21a-V01-start.png` |
| 2 | C1 updates S1's assignment while O1 is editing the modal; then O1 taps Save. | The backend returns a conflict or applies optimistic concurrency per contract. C1's change is not blindly overwritten. | V02 `screenshots/21-assign-20-c1-updates-s1-s-assignment.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3213-ASSIGN-01 | Opens the modal for the correct assistant, with the member's name and the title "Gán hồ nuôi" (assign ponds). | P1 – main flow / key acceptance criterion |
| 2 | TC-3213-ASSIGN-02 | All in-scope farms/ponds are listed. Assigned ponds are checked; others unchecked. | P1 – main flow / key acceptance criterion |
| 3 | TC-3213-ASSIGN-03 | Data is in the right context; no ponds outside O1 or deleted ponds are shown. | P1 – main flow / key acceptance criterion |
| 4 | TC-3213-ASSIGN-04 | The pond becomes checked; the farm count and total selected increase by exactly 1. | P1 – main flow / key acceptance criterion |
| 5 | TC-3213-ASSIGN-05 | The pond becomes unchecked; the farm count and total decrease by exactly 1. | P1 – main flow / key acceptance criterion |
| 6 | TC-3213-ASSIGN-06 | All ponds in the farm are selected; the farm shows fully selected with the full count, e.g. 4/4. | P1 – main flow / key acceptance criterion |
| 7 | TC-3213-ASSIGN-07 | All ponds in the farm are deselected; the farm shows unselected and 0/4. | P1 – main flow / key acceptance criterion |
| 8 | TC-3213-ASSIGN-08 | The farm checkbox is indeterminate, shows 2/4 and does not look fully selected. | P1 – main flow / key acceptance criterion |
| 9 | TC-3213-ASSIGN-09 | Farm state and count update correctly after each change. | P1 – main flow / key acceptance criterion |
| 10 | TC-3213-ASSIGN-10 | The state moves correctly from full to partial to unselected. | P1 – main flow / key acceptance criterion |
| 11 | TC-3213-ASSIGN-11 | Each farm shows its selected count; the modal total equals the sum of the farms. | P1 – main flow / key acceptance criterion |
| 12 | TC-3213-ASSIGN-12 | The Save button works; the system treats it as a valid empty assignment, not as deleting the member. | P1 – main flow / key acceptance criterion |
| 13 | TC-3213-ASSIGN-13 | Saving is blocked or a clear reason is shown. The old assignment is unchanged. | P1 – main flow / key acceptance criterion |
| 14 | TC-3213-ASSIGN-14 | The modal closes. The backend assignment and member card still show A1. | P1 – main flow / key acceptance criterion |
| 15 | TC-3213-ASSIGN-15 | Same as Cancel; no mutation is sent and the assignment is unchanged. | P1 – main flow / key acceptance criterion |
| 16 | TC-3213-ASSIGN-16 | The backend saves the correct pond list, the modal closes and the card shows the new assignment and total. | P1 – main flow / key acceptance criterion |
| 17 | TC-3213-ASSIGN-17 | All ponds are saved, with no duplicate assignments, correct farmId/pondId/memberId, and no item lost by ordering. | P0 – blocks access or exposes out-of-scope data |
| 18 | TC-3213-ASSIGN-18 | The app removes the invalid pond or asks to refresh. No assignment pointing to a non-existent/out-of-scope pond is saved. | P0 – blocks access or exposes out-of-scope data |
| 19 | TC-3213-ASSIGN-19 | The modal keeps the current selection, shows an error and allows retry. The card does not show a fake success. | P1 – main flow / key acceptance criterion |
| 20 | TC-3213-ASSIGN-20 | The backend returns a conflict or applies optimistic concurrency per contract. C1's change is not blindly overwritten. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3213-02/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3213-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3213-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3213-02/
├── test-report.md
├── video/TT-3213-02.mp4
├── attachments/
│   ├── 17-assign-17-select-ponds-in-several-farms.json
│   ├── 18-assign-17-api-response.json
│   ├── 20-assign-19-the-save-assignment-api-returns.json
└── screenshots/
    ├── 01-assign-01-o1-taps-gan-ho-on.png
    ├── 02-assign-02-open-the-modal-with-f1.png
    ├── 03-assign-03-check-farm-names-pond-names.png
    └── ...
```

Every file the task must produce (42 screenshots, 3 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 20 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (42 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3213-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3213-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3213-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3213-ASSIGN-01 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-02 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-03 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-04 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-05 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-06 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-07 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-08 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-09 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-10 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-11 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-12 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-13 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-14 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-15 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-16 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-17 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-18 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-19 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |
| TC-3213-ASSIGN-20 | US-AU-006, US-AU-007 | AC-01, AC-02 | FR-01-005, FR-02-004 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3213-02/test-report.md`)

```markdown
# Test Report — TT-3213-02: #3213 §4.2 Pond assignment

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 20)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3213-ASSIGN-01 | Opens the modal for the correct assistant, with the member's name and the title "Gán hồ nuôi" (assign ponds). | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-assign-01-o1-taps-gan-ho-on.png) | |

## Step results

### 1. TC-3213-ASSIGN-01 · Happy · P1 → …

Traces to: US-AU-006, US-AU-007 · AC-01, AC-02 · FR-01-005, FR-02-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3213 §4.2 Pond assignment. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | O1 taps "Gán hồ" on card S1. | Opens the modal for the correct assistant, with the member's name and the title "Gán hồ nuôi" (assign ponds). | … | … | [01](screenshots/01-assign-01-o1-taps-gan-ho-on.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3213-02/`. | Met / Not met: … |

- **Video:** [video/TT-3213-02.mp4](video/TT-3213-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
