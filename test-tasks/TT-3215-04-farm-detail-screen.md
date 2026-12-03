# TT-3215-04 — #3215 §4.4 Farm detail screen

| Item | Value |
|---|---|
| Test task | **TT-3215-04** · 19 cases |
| Source | Ticket #3215 – Home, farm list and farm detail · §4.4 Farm detail screen · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 9 · P1 7 · P2 3) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3215-04/` (Android: `test-reports/android/TT-3215-04/`) |
| Traceability | US-FP-001, US-FP-007 · AC-03 · FR-02-001, FR-02-006 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **farm detail screen** in ticket #3215 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3215-04/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **F1**: Farm in U1's scope, with P1 and P2 assigned.
- **U1**: Active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **P1**: Pond of F1 assigned to U1.
- **P2**: Pond of F1 assigned to U1.
- **P3**: Pond of F1 or another farm not assigned to U1.
- **D2**: Farm detail with farm info and the P1/P2 pond list.
- **U3**: Active pond assistant with no farm/pond assignment · account `AQX_U3_EMAIL` / `AQX_U3_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3215-DETAIL-01 | Happy | P1 | 1. Open F1's detail from the farm card. | Shows the correct name, status, area, size and address per the data contract. | `screenshots/01-detail-01-open-f1-s-detail-from.png` |
| 2 | TC-3215-DETAIL-02 | Happy | P0 | 1. Check the tabs/sections of the screen. | Only the **Hồ nuôi** (ponds) tab/section is shown. | `screenshots/02-detail-02-check-the-tabs-sections-of.png` |
| 3 | TC-3215-DETAIL-03 | Negative | P0 | 1. Check the UI, accessibility tree, tab order and deep link to the "Nhân sự" (staff) tab. | The staff tab does not appear, cannot be focused and its deep link is blocked. | `screenshots/03-detail-03-check-the-ui-accessibility-tree.png` |
| 4 | TC-3215-DETAIL-04 | Negative | P0 | 1. Check the UI, accessibility tree, tab order and deep link to the "Lịch sử" (history) tab. | The history tab does not appear, cannot be focused and its deep link is blocked. | `screenshots/04-detail-04-check-the-ui-accessibility-tree.png` |
| 5 | TC-3215-DETAIL-05 | Negative/UI | P0 | 1. Check the whole screen and any config response that may contain a create-pond action. | The **Tạo Hồ nuôi** (create pond) button and equivalent actions do not appear. Not replaced by a disabled button/placeholder unless the design requires it. | `screenshots/05-detail-05-check-the-whole-screen-and.png` |
| 6 | TC-3215-DETAIL-06 | Negative/API | P0 | 1. Send a create-pond request directly with U1's token, even though the UI has no button.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects the mutation by permission/scope. No pond is created. | `attachments/06-detail-06-send-a-create-pond-request.json`<br>`attachments/07-detail-06-api-response.json` |
| 7 | TC-3215-DETAIL-07 | Happy | P1 | 1. Check the pond list in F1 as U1. | Only assigned P1/P2 are shown. P3 is not shown. | `screenshots/08-detail-07-check-the-pond-list-in.png` |
| 8 | TC-3215-DETAIL-08 | Happy | P1 | 1. Compare the pond card with D2. | The pond card shows the correct pond name, farming day, status and alert count per the data contract/design. | `screenshots/09-detail-08-compare-the-pond-card-with.png` |
| 9 | TC-3215-DETAIL-09 | Edge | P1 | 1. Check ponds in the states "Tốt" (good), "Cảnh báo" (warning) and "Nguy hiểm" (danger). | Badge, label, colour/status and alert info follow the mapping. | `screenshots/10-detail-09-check-ponds-in-the-states.png` |
| 10 | TC-3215-DETAIL-10 | Happy | P1 | 1. Tap card P1 while the assignment is valid. | Navigates to P1's pond detail. Pond detail is handled by its own task. | `screenshots/11-detail-10-tap-card-p1-while-the.png` |
| 11 | TC-3215-DETAIL-11 | Negative | P0 | 1. Tap card P3 by editing the navigation state or deep link. | The app blocks access, does not render P3's detail, and returns the user to the list or shows a permission error. | `screenshots/12-detail-11-tap-card-p3-by-editing.png` |
| 12 | TC-3215-DETAIL-12 | Edge | P0 | 1. Open F1's detail, revoke P1's assignment in the backend, then refresh. | P1 is removed from the list or the app reports the new scope. P1 is not shown as still permitted. | `screenshots/13-detail-12-open-f1-s-detail-revoke.png` |
| 13 | TC-3215-DETAIL-13 | Edge | P0 | 1. Open F1's detail, revoke all F1 assignments, then go back/resume/refresh. | The app stops showing farm data no longer permitted after receiving the new state; it navigates back to the list or an error state. | `screenshots/14-detail-13-open-f1-s-detail-revoke.png` |
| 14 | TC-3215-DETAIL-14 | Happy | P2 | 1. Open a farm with many ponds and scroll the list. | All in-scope ponds load/render correctly, with no lost, duplicate or wrong-context items during lazy load. | `screenshots/15-detail-14-open-a-farm-with-many.png` |
| 15 | TC-3215-DETAIL-15 | Happy | P2 | 1. Open a farm that exists but has no pond in scope, as U3 or after all assignments were removed. | A clear empty state is shown. No "Tạo Hồ nuôi" button. | `screenshots/16-detail-15-open-a-farm-that-exists.png` |
| 16 | TC-3215-DETAIL-16 | Negative | P1 | 1. The API returns farm detail successfully but the pond list fails.<br>2. Tap Retry. | An error state for the pond section, with no fallback to all the farm's ponds. Retry reloads the correct scope. | `attachments/17-detail-16-the-api-returns-farm-detail.json`<br>`screenshots/18-detail-16-tap-retry.png` |
| 17 | TC-3215-DETAIL-17 | Negative | P1 | 1. The API returns farm detail with null fields/no size/address/status. | Null/empty shown per design or a suitable placeholder. Not 0 or another farm's data if the backend returns no value. | `attachments/19-detail-17-the-api-returns-farm-detail.json` |
| 18 | TC-3215-DETAIL-18 | Edge | P2 | 1. Mock P1's alert count or status changing after the detail opens, then refresh/resume. | The card updates to the new data by timestamp/scope. Stale values are not kept once a new response arrives. | `screenshots/20-detail-18-mock-p1-s-alert-count.png` |
| 19 | TC-3215-DETAIL-19 | Negative | P0 | 1. Mock a response with P3 in the pond list or an object whose farmId does not match F1. | The client removes wrong-scope/context objects and logs an error per the monitoring policy if any. Navigation into that object is blocked. | `screenshots/21-detail-19-mock-a-response-with-p3.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3215-DETAIL-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open F1's detail from the farm card. | Shows the correct name, status, area, size and address per the data contract. | V02 `screenshots/01-detail-01-open-f1-s-detail-from.png` |

#### 4.2 TC-3215-DETAIL-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the tabs/sections of the screen. | Only the **Hồ nuôi** (ponds) tab/section is shown. | V02 `screenshots/02-detail-02-check-the-tabs-sections-of.png` |

#### 4.3 TC-3215-DETAIL-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check the UI, accessibility tree, tab order and deep link to the "Nhân sự" (staff) tab. | The staff tab does not appear, cannot be focused and its deep link is blocked. | V02 `screenshots/03-detail-03-check-the-ui-accessibility-tree.png` |

#### 4.4 TC-3215-DETAIL-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Check the UI, accessibility tree, tab order and deep link to the "Lịch sử" (history) tab. | The history tab does not appear, cannot be focused and its deep link is blocked. | V02 `screenshots/04-detail-04-check-the-ui-accessibility-tree.png` |

#### 4.5 TC-3215-DETAIL-05 — Negative/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Check the whole screen and any config response that may contain a create-pond action. | The **Tạo Hồ nuôi** (create pond) button and equivalent actions do not appear. Not replaced by a disabled button/placeholder unless the design requires it. | V02 `screenshots/05-detail-05-check-the-whole-screen-and.png` |

#### 4.6 TC-3215-DETAIL-06 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Send a create-pond request directly with U1's token, even though the UI has no button. | Request done; request and response saved (status + body, token masked). | V01 `attachments/06-detail-06-send-a-create-pond-request.json` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects the mutation by permission/scope. No pond is created. | V02 `attachments/07-detail-06-api-response.json` |

#### 4.7 TC-3215-DETAIL-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Check the pond list in F1 as U1. | Only assigned P1/P2 are shown. P3 is not shown. | V02 `screenshots/08-detail-07-check-the-pond-list-in.png` |

#### 4.8 TC-3215-DETAIL-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Compare the pond card with D2. | The pond card shows the correct pond name, farming day, status and alert count per the data contract/design. | V02 `screenshots/09-detail-08-compare-the-pond-card-with.png` |

#### 4.9 TC-3215-DETAIL-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Check ponds in the states "Tốt" (good), "Cảnh báo" (warning) and "Nguy hiểm" (danger). | Badge, label, colour/status and alert info follow the mapping. | V02 `screenshots/10-detail-09-check-ponds-in-the-states.png` |

#### 4.10 TC-3215-DETAIL-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Tap card P1 while the assignment is valid. | Navigates to P1's pond detail. Pond detail is handled by its own task. | V02 `screenshots/11-detail-10-tap-card-p1-while-the.png` |

#### 4.11 TC-3215-DETAIL-11 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Tap card P3 by editing the navigation state or deep link. | The app blocks access, does not render P3's detail, and returns the user to the list or shows a permission error. | V02 `screenshots/12-detail-11-tap-card-p3-by-editing.png` |

#### 4.12 TC-3215-DETAIL-12 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Open F1's detail, revoke P1's assignment in the backend, then refresh. | P1 is removed from the list or the app reports the new scope. P1 is not shown as still permitted. | V02 `screenshots/13-detail-12-open-f1-s-detail-revoke.png` |

#### 4.13 TC-3215-DETAIL-13 — Edge · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Open F1's detail, revoke all F1 assignments, then go back/resume/refresh. | The app stops showing farm data no longer permitted after receiving the new state; it navigates back to the list or an error state. | V02 `screenshots/14-detail-13-open-f1-s-detail-revoke.png` |

#### 4.14 TC-3215-DETAIL-14 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Open a farm with many ponds and scroll the list. | All in-scope ponds load/render correctly, with no lost, duplicate or wrong-context items during lazy load. | V02 `screenshots/15-detail-14-open-a-farm-with-many.png` |

#### 4.15 TC-3215-DETAIL-15 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U3** (`./tools/agent-login.sh app U3`; skip if already logged in as U3) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | Open a farm that exists but has no pond in scope, as U3 or after all assignments were removed. | A clear empty state is shown. No "Tạo Hồ nuôi" button. | V02 `screenshots/16-detail-15-open-a-farm-that-exists.png` |

#### 4.16 TC-3215-DETAIL-16 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The API returns farm detail successfully but the pond list fails. | Request done; request and response saved (status + body, token masked). | V01 `attachments/17-detail-16-the-api-returns-farm-detail.json` |
| 3 | Tap Retry. | An error state for the pond section, with no fallback to all the farm's ponds. Retry reloads the correct scope. | V02 `screenshots/18-detail-16-tap-retry.png` |

#### 4.17 TC-3215-DETAIL-17 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The API returns farm detail with null fields/no size/address/status. | Null/empty shown per design or a suitable placeholder. Not 0 or another farm's data if the backend returns no value. | V01 `attachments/19-detail-17-the-api-returns-farm-detail.json` |

#### 4.18 TC-3215-DETAIL-18 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/20a-V01-start.png` |
| 2 | Mock P1's alert count or status changing after the detail opens, then refresh/resume. | The card updates to the new data by timestamp/scope. Stale values are not kept once a new response arrives. | V02 `screenshots/20-detail-18-mock-p1-s-alert-count.png` |

#### 4.19 TC-3215-DETAIL-19 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | V01 `screenshots/21a-V01-start.png` |
| 2 | Mock a response with P3 in the pond list or an object whose farmId does not match F1. | The client removes wrong-scope/context objects and logs an error per the monitoring policy if any. Navigation into that object is blocked. | V02 `screenshots/21-detail-19-mock-a-response-with-p3.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3215-DETAIL-01 | Shows the correct name, status, area, size and address per the data contract. | P1 – main flow / key acceptance criterion |
| 2 | TC-3215-DETAIL-02 | Only the **Hồ nuôi** (ponds) tab/section is shown. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3215-DETAIL-03 | The staff tab does not appear, cannot be focused and its deep link is blocked. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3215-DETAIL-04 | The history tab does not appear, cannot be focused and its deep link is blocked. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3215-DETAIL-05 | The **Tạo Hồ nuôi** (create pond) button and equivalent actions do not appear. Not replaced by a disabled button/placeholder unless the design requires it. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3215-DETAIL-06 | The backend rejects the mutation by permission/scope. No pond is created. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3215-DETAIL-07 | Only assigned P1/P2 are shown. P3 is not shown. | P1 – main flow / key acceptance criterion |
| 8 | TC-3215-DETAIL-08 | The pond card shows the correct pond name, farming day, status and alert count per the data contract/design. | P1 – main flow / key acceptance criterion |
| 9 | TC-3215-DETAIL-09 | Badge, label, colour/status and alert info follow the mapping. | P1 – main flow / key acceptance criterion |
| 10 | TC-3215-DETAIL-10 | Navigates to P1's pond detail. Pond detail is handled by its own task. | P1 – main flow / key acceptance criterion |
| 11 | TC-3215-DETAIL-11 | The app blocks access, does not render P3's detail, and returns the user to the list or shows a permission error. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3215-DETAIL-12 | P1 is removed from the list or the app reports the new scope. P1 is not shown as still permitted. | P0 – blocks access or exposes out-of-scope data |
| 13 | TC-3215-DETAIL-13 | The app stops showing farm data no longer permitted after receiving the new state; it navigates back to the list or an error state. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3215-DETAIL-14 | All in-scope ponds load/render correctly, with no lost, duplicate or wrong-context items during lazy load. | P2 – UI, recovery or minor behaviour |
| 15 | TC-3215-DETAIL-15 | A clear empty state is shown. No "Tạo Hồ nuôi" button. | P2 – UI, recovery or minor behaviour |
| 16 | TC-3215-DETAIL-16 | An error state for the pond section, with no fallback to all the farm's ponds. Retry reloads the correct scope. | P1 – main flow / key acceptance criterion |
| 17 | TC-3215-DETAIL-17 | Null/empty shown per design or a suitable placeholder. Not 0 or another farm's data if the backend returns no value. | P1 – main flow / key acceptance criterion |
| 18 | TC-3215-DETAIL-18 | The card updates to the new data by timestamp/scope. Stale values are not kept once a new response arrives. | P2 – UI, recovery or minor behaviour |
| 19 | TC-3215-DETAIL-19 | The client removes wrong-scope/context objects and logs an error per the monitoring policy if any. Navigation into that object is blocked. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3215-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3215-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3215-04/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3215-04/
├── test-report.md
├── video/TT-3215-04.mp4
├── attachments/
│   ├── 06-detail-06-send-a-create-pond-request.json
│   ├── 07-detail-06-api-response.json
│   ├── 17-detail-16-the-api-returns-farm-detail.json
│   └── ...
└── screenshots/
    ├── 01-detail-01-open-f1-s-detail-from.png
    ├── 02-detail-02-check-the-tabs-sections-of.png
    ├── 03-detail-03-check-the-ui-accessibility-tree.png
    └── ...
```

Every file the task must produce (33 screenshots, 4 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 19 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (33 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3215-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3215-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3215-04/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3215-DETAIL-01 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-02 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-03 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-04 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-05 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-06 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-07 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-08 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-09 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-10 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-11 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-12 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-13 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-14 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-15 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-16 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-17 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-18 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |
| TC-3215-DETAIL-19 | US-FP-001, US-FP-007 | AC-03 | FR-02-001, FR-02-006 | Direct |

Story and AC text:

- **US-FP-001** — As an admin, I want to create and maintain farms, so that AquaX reflects real farm operations.
- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3215-04/test-report.md`)

```markdown
# Test Report — TT-3215-04: #3215 §4.4 Farm detail screen

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 19)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3215-DETAIL-01 | Shows the correct name, status, area, size and address per the data contract. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-detail-01-open-f1-s-detail-from.png) | |

## Step results

### 1. TC-3215-DETAIL-01 · Happy · P1 → …

Traces to: US-FP-001, US-FP-007 · AC-03 · FR-02-001, FR-02-006

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3215 §4.4 Farm detail screen. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open F1's detail from the farm card. | Shows the correct name, status, area, size and address per the data contract. | … | … | [01](screenshots/01-detail-01-open-f1-s-detail-from.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3215-04/`. | Met / Not met: … |

- **Video:** [video/TT-3215-04.mp4](video/TT-3215-04.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
