# TT-3216-02 — #3216 §4.2 Pond detail – Alerts tab

| Item | Value |
|---|---|
| Test task | **TT-3216-02** · 17 cases |
| Source | Ticket #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile · §4.2 Pond detail – Alerts tab · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 6 · P1 7 · P2 4) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3216-02/` (Android: `test-reports/android/TT-3216-02/`) |
| Traceability | US-AL-003, US-AL-004, US-AL-005 · AC-04 · FR-04-003, FR-04-004, FR-04-005 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **pond detail – alerts tab** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3216-02/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- **P3**: pond of F1 or another farm, not assigned to U1.
- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **A2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **A3**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **U1**: active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **U2**: active pond assistant assigned only some ponds of F1 · account `AQX_U2_EMAIL` / `AQX_U2_PASSWORD`, role MANAGER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **A4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-ALT-01 | Happy/UI | P1 | 1. Open P1 → Alerts tab. | The layout inherited from the farm owner is shown; the list belongs only to P1. No alerts from P2/P3. | `screenshots/01-alt-01-open-p1-alerts-tab.png` |
| 2 | TC-3216-ALT-02 | Happy/E2E | P1 | 1. Check A1, A2 and A3 in the list/detail. | Each alert keeps its source type, pond, sensor/device or user-reported issue context. No wrong device/pond. | `screenshots/02-alt-02-check-a1-a2-and-a3.png` |
| 3 | TC-3216-ALT-03 | Happy/UI | P2 | 1. Collapse then expand the crop section per design. | The section changes state correctly. Crop data stays read-only and the alert context is not lost. | `screenshots/03-alt-03-collapse-then-expand-the-crop.png` |
| 4 | TC-3216-ALT-04 | Happy/UI | P2 | 1. Filter by severity, status, alert type and time range if supported. | Results match the filter. Clearing the filter returns P1's correct dataset. | `screenshots/04-alt-04-filter-by-severity-status-alert.png` |
| 5 | TC-3216-ALT-05 | Happy/UI | P1 | 1. Open an alert's detail. | Shows the correct content, related value, threshold, occurrence time, update time and status per the data contract. The timestamp is the source timestamp, not the screen-open time. | `screenshots/05-alt-05-open-an-alert-s-detail.png` |
| 6 | TC-3216-ALT-06 | Negative/UI | P0 | 1. Look at the crop info on the Alerts tab and try to tap/edit its fields. | The info is read-only. There is no create-crop or edit-crop button or flow. | `screenshots/06-alt-06-look-at-the-crop-info.png` |
| 7 | TC-3216-ALT-07 | Negative/UI+Accessibility | P0 | 1. Check the whole screen, tab order/accessibility tree and old deep links/actions. | No hidden shortcuts, no hidden buttons that can still be focused, and no create/edit-crop flow reachable via tab order/deep link. | `screenshots/07-alt-07-check-the-whole-screen-tab.png` |
| 8 | TC-3216-ALT-08 | Negative/API | P0 | 1. Send a create or edit crop request directly with U1's token.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects the mutation in the task scope, even when the client builds the request itself. | `attachments/08-alt-08-send-a-create-or-edit.json`<br>`attachments/09-alt-08-api-response.json` |
| 9 | TC-3216-ALT-09 | Negative/UI | P1 | 1. Open the Alerts tab as U1 and check the areas outside the main list. | The **Thao tác nhanh** (quick actions) section is completely removed. No odd gaps or inherited unpermitted actions. | `screenshots/10-alt-09-open-the-alerts-tab-as.png` |
| 10 | TC-3216-ALT-10 | Happy/E2E | P1 | 1. For an alert with a valid transition, perform a transition the role allows, e.g. New → Acknowledged.<br>2. Enter a note if the rule requires. | The new status shows correctly. The audit records actor U1, time, before/after status and note per the rule. | `screenshots/11-alt-10-for-an-alert-with-a.png`<br>`screenshots/12-alt-10-enter-a-note-if-the.png` |
| 11 | TC-3216-ALT-11 | Negative/UI+API | P0 | 1. Use U2, or U1 with a transition outside their permission, to change an alert's status.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The action is hidden/disabled or blocked on submit. The backend returns a permission error. Status is unchanged. | `screenshots/13-alt-11-use-u2-or-u1-with.png`<br>`attachments/14-alt-11-api-response.json` |
| 12 | TC-3216-ALT-12 | Happy/E2E | P1 | 1. From an alert with a technical problem, tap create fault report, enter valid data and submit once. | The report is created with the correct farm/pond/device or issue context. Actor, time and result are recorded per the audit rule. | `screenshots/15-alt-12-from-an-alert-with-a.png` |
| 13 | TC-3216-ALT-13 | Edge/E2E | P0 | 1. Tap Submit on the fault report several times, or retry after a timeout when the first request already succeeded. | Only one valid report is created for the same submit/idempotency context. The UI shows no duplicates. | `attachments/16-alt-13-tap-submit-on-the-fault.json` |
| 14 | TC-3216-ALT-14 | Happy/UI | P2 | 1. Open the Alerts tab while the API is processing or the network is slow. | A correct loading state is shown; old data is not shown as new when freshness is unknown. | `attachments/17-alt-14-open-the-alerts-tab-while.json` |
| 15 | TC-3216-ALT-15 | Happy/UI | P2 | 1. Open P1 with no matching alerts. | Shows the alerts empty state. It is not confused with a permission or server error. | `screenshots/18-alt-15-open-p1-with-no-matching.png` |
| 16 | TC-3216-ALT-16 | Negative/UI | P1 | 1. Mock a timeout/5xx when loading the alert list or detail.<br>2. Tap Retry. | An error state with a Retry button. Retry calls the right API; on success the list renders correctly without duplicate appends. | `screenshots/19-alt-16-mock-a-timeout-5xx-when.png`<br>`screenshots/20-alt-16-tap-retry.png` |
| 17 | TC-3216-ALT-17 | Negative/API+UI | P0 | 1. Mock the API returning A4 with P1's data, or an object with an out-of-scope pondId/deviceId. | The client does not render out-of-scope data. The system logs the error per the monitoring policy if required. | `attachments/21-alt-17-mock-the-api-returning-a4.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3216-ALT-01 — Happy/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1 → Alerts tab. | The layout inherited from the farm owner is shown; the list belongs only to P1. No alerts from P2/P3. | V02 `screenshots/01-alt-01-open-p1-alerts-tab.png` |

#### 4.2 TC-3216-ALT-02 — Happy/E2E · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check A1, A2 and A3 in the list/detail. | Each alert keeps its source type, pond, sensor/device or user-reported issue context. No wrong device/pond. | V02 `screenshots/02-alt-02-check-a1-a2-and-a3.png` |

#### 4.3 TC-3216-ALT-03 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Collapse then expand the crop section per design. | The section changes state correctly. Crop data stays read-only and the alert context is not lost. | V02 `screenshots/03-alt-03-collapse-then-expand-the-crop.png` |

#### 4.4 TC-3216-ALT-04 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Filter by severity, status, alert type and time range if supported. | Results match the filter. Clearing the filter returns P1's correct dataset. | V02 `screenshots/04-alt-04-filter-by-severity-status-alert.png` |

#### 4.5 TC-3216-ALT-05 — Happy/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Open an alert's detail. | Shows the correct content, related value, threshold, occurrence time, update time and status per the data contract. The timestamp is the source timestamp, not the screen-open time. | V02 `screenshots/05-alt-05-open-an-alert-s-detail.png` |

#### 4.6 TC-3216-ALT-06 — Negative/UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Look at the crop info on the Alerts tab and try to tap/edit its fields. | The info is read-only. There is no create-crop or edit-crop button or flow. | V02 `screenshots/06-alt-06-look-at-the-crop-info.png` |

#### 4.7 TC-3216-ALT-07 — Negative/UI+Accessibility · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Check the whole screen, tab order/accessibility tree and old deep links/actions. | No hidden shortcuts, no hidden buttons that can still be focused, and no create/edit-crop flow reachable via tab order/deep link. | V02 `screenshots/07-alt-07-check-the-whole-screen-tab.png` |

#### 4.8 TC-3216-ALT-08 — Negative/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Send a create or edit crop request directly with U1's token. | Request done; request and response saved (status + body, token masked). | V01 `attachments/08-alt-08-send-a-create-or-edit.json` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The backend rejects the mutation in the task scope, even when the client builds the request itself. | V02 `attachments/09-alt-08-api-response.json` |

#### 4.9 TC-3216-ALT-09 — Negative/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Open the Alerts tab as U1 and check the areas outside the main list. | The **Thao tác nhanh** (quick actions) section is completely removed. No odd gaps or inherited unpermitted actions. | V02 `screenshots/10-alt-09-open-the-alerts-tab-as.png` |

#### 4.10 TC-3216-ALT-10 — Happy/E2E · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | For an alert with a valid transition, perform a transition the role allows, e.g. New → Acknowledged. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/11-alt-10-for-an-alert-with-a.png` |
| 3 | Enter a note if the rule requires. | The new status shows correctly. The audit records actor U1, time, before/after status and note per the rule. | V03 `screenshots/12-alt-10-enter-a-note-if-the.png` |

#### 4.11 TC-3216-ALT-11 — Negative/UI+API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U2** (`./tools/agent-login.sh app U2`; skip if already logged in as U2) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Use U2, or U1 with a transition outside their permission, to change an alert's status. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/13-alt-11-use-u2-or-u1-with.png` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The action is hidden/disabled or blocked on submit. The backend returns a permission error. Status is unchanged. | V03 `attachments/14-alt-11-api-response.json` |
| 4 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V04 `screenshots/13b-V04-after-reload.png` |

#### 4.12 TC-3216-ALT-12 — Happy/E2E · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | From an alert with a technical problem, tap create fault report, enter valid data and submit once. | The report is created with the correct farm/pond/device or issue context. Actor, time and result are recorded per the audit rule. | V02 `screenshots/15-alt-12-from-an-alert-with-a.png` |

#### 4.13 TC-3216-ALT-13 — Edge/E2E · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | Tap Submit on the fault report several times, or retry after a timeout when the first request already succeeded. | Only one valid report is created for the same submit/idempotency context. The UI shows no duplicates. | V02 `attachments/16-alt-13-tap-submit-on-the-fault.json` |

#### 4.14 TC-3216-ALT-14 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Open the Alerts tab while the API is processing or the network is slow. | A correct loading state is shown; old data is not shown as new when freshness is unknown. | V01 `attachments/17-alt-14-open-the-alerts-tab-while.json` |

#### 4.15 TC-3216-ALT-15 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/18a-V01-start.png` |
| 2 | Open P1 with no matching alerts. | Shows the alerts empty state. It is not confused with a permission or server error. | V02 `screenshots/18-alt-15-open-p1-with-no-matching.png` |

#### 4.16 TC-3216-ALT-16 — Negative/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | V01 `screenshots/19a-V01-start.png` |
| 2 | Mock a timeout/5xx when loading the alert list or detail. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/19-alt-16-mock-a-timeout-5xx-when.png` |
| 3 | Tap Retry. | An error state with a Retry button. Retry calls the right API; on success the list renders correctly without duplicate appends. | V03 `screenshots/20-alt-16-tap-retry.png` |

#### 4.17 TC-3216-ALT-17 — Negative/API+UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Mock the API returning A4 with P1's data, or an object with an out-of-scope pondId/deviceId. | The client does not render out-of-scope data. The system logs the error per the monitoring policy if required. | V01 `attachments/21-alt-17-mock-the-api-returning-a4.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3216-ALT-01 | The layout inherited from the farm owner is shown; the list belongs only to P1. No alerts from P2/P3. | P1 – main flow / key acceptance criterion |
| 2 | TC-3216-ALT-02 | Each alert keeps its source type, pond, sensor/device or user-reported issue context. No wrong device/pond. | P1 – main flow / key acceptance criterion |
| 3 | TC-3216-ALT-03 | The section changes state correctly. Crop data stays read-only and the alert context is not lost. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3216-ALT-04 | Results match the filter. Clearing the filter returns P1's correct dataset. | P2 – UI, recovery or minor behaviour |
| 5 | TC-3216-ALT-05 | Shows the correct content, related value, threshold, occurrence time, update time and status per the data contract. The timestamp is the source timestamp, not the screen-open time. | P1 – main flow / key acceptance criterion |
| 6 | TC-3216-ALT-06 | The info is read-only. There is no create-crop or edit-crop button or flow. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3216-ALT-07 | No hidden shortcuts, no hidden buttons that can still be focused, and no create/edit-crop flow reachable via tab order/deep link. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3216-ALT-08 | The backend rejects the mutation in the task scope, even when the client builds the request itself. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3216-ALT-09 | The **Thao tác nhanh** (quick actions) section is completely removed. No odd gaps or inherited unpermitted actions. | P1 – main flow / key acceptance criterion |
| 10 | TC-3216-ALT-10 | The new status shows correctly. The audit records actor U1, time, before/after status and note per the rule. | P1 – main flow / key acceptance criterion |
| 11 | TC-3216-ALT-11 | The action is hidden/disabled or blocked on submit. The backend returns a permission error. Status is unchanged. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3216-ALT-12 | The report is created with the correct farm/pond/device or issue context. Actor, time and result are recorded per the audit rule. | P1 – main flow / key acceptance criterion |
| 13 | TC-3216-ALT-13 | Only one valid report is created for the same submit/idempotency context. The UI shows no duplicates. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3216-ALT-14 | A correct loading state is shown; old data is not shown as new when freshness is unknown. | P2 – UI, recovery or minor behaviour |
| 15 | TC-3216-ALT-15 | Shows the alerts empty state. It is not confused with a permission or server error. | P2 – UI, recovery or minor behaviour |
| 16 | TC-3216-ALT-16 | An error state with a Retry button. Retry calls the right API; on success the list renders correctly without duplicate appends. | P1 – main flow / key acceptance criterion |
| 17 | TC-3216-ALT-17 | The client does not render out-of-scope data. The system logs the error per the monitoring policy if required. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3216-02/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3216-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3216-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3216-02/
├── test-report.md
├── video/TT-3216-02.mp4
├── attachments/
│   ├── 08-alt-08-send-a-create-or-edit.json
│   ├── 09-alt-08-api-response.json
│   ├── 14-alt-11-api-response.json
│   └── ...
└── screenshots/
    ├── 01-alt-01-open-p1-alerts-tab.png
    ├── 02-alt-02-check-a1-a2-and-a3.png
    ├── 03-alt-03-collapse-then-expand-the-crop.png
    └── ...
```

Every file the task must produce (30 screenshots, 6 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 17 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (30 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3216-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3216-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-ALT-01 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-02 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-03 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-04 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-05 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-06 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-07 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-08 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-09 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-10 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-11 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-12 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-13 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-14 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-15 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-16 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |
| TC-3216-ALT-17 | US-AL-003, US-AL-004, US-AL-005 | AC-04 | FR-04-003, FR-04-004, FR-04-005 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **US-AL-004** — As a user, I want alert lifecycle states, so that ownership and progress are clear.
- **US-AL-005** — As a on-site technician, I want to acknowledge alerts, so that others know I am handling the issue.
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3216-02/test-report.md`)

```markdown
# Test Report — TT-3216-02: #3216 §4.2 Pond detail – Alerts tab

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 17)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3216-ALT-01 | The layout inherited from the farm owner is shown; the list belongs only to P1. No alerts from P2/P3. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-alt-01-open-p1-alerts-tab.png) | |

## Step results

### 1. TC-3216-ALT-01 · Happy/UI · P1 → …

Traces to: US-AL-003, US-AL-004, US-AL-005 · AC-04 · FR-04-003, FR-04-004, FR-04-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.2 Pond detail – Alerts tab. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1 → Alerts tab. | The layout inherited from the farm owner is shown; the list belongs only to P1. No alerts from P2/P3. | … | … | [01](screenshots/01-alt-01-open-p1-alerts-tab.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-02/`. | Met / Not met: … |

- **Video:** [video/TT-3216-02.mp4](video/TT-3216-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
