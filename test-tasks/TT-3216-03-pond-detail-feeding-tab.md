# TT-3216-03 — #3216 §4.3 Pond detail – Feeding tab

| Item | Value |
|---|---|
| Test task | **TT-3216-03** · 16 cases |
| Source | Ticket #3216 – Alerts tab, Feeding tab, incident lifecycle, Profile · §4.3 Pond detail – Feeding tab · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 (cases also in Phase 1, Phase 3) |
| Priority | P0 (cases: P0 4 · P1 10 · P2 2) |
| URL | API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3216-03/` (Android: `test-reports/android/TT-3216-03/`) |
| Traceability | US-FD-001, US-FD-003, US-FD-004, US-FD-007 · AC-06 · FR-06-001, FR-06-003, FR-06-006, FR-06-008 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **pond detail – feeding tab** in ticket #3216 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3216-03/`.
5. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
6. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
7. Dev / UAT only, never production; never the App Store demo accounts.
8. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
9. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **D1**: farm card with name, status, area, size and pond count per the data contract.
- **U1**: active pond assistant who can view the screens and is assigned P1, P2 of F1 · account `AQX_MANAGER_EMAIL` / `AQX_MANAGER_PASSWORD`, role MANAGER (Hỗ trợ viên).
- **P2**: pond of F1 assigned to U1.
- **P3**: pond of F1 or another farm, not assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3216-FEED-01 | Happy/UI | P1 | 1. Open P1 → Feeding tab. | Shows the correct layout, overview, data by day/session, actual amount, recommendation and history per the design/data contract. Only P1's data. | `screenshots/01-feed-01-open-p1-feeding-tab.png` |
| 2 | TC-3216-FEED-02 | Happy/E2E | P0 | 1. Tap "Thêm mới cho ăn" (add feeding).<br>2. Enter all fields validly per D1 and submit. | One feeding record is created for P1. It appears in the matching timeline/day. | `screenshots/02-feed-02-tap-them-moi-cho-an.png`<br>`screenshots/03-feed-02-enter-all-fields-validly-per.png` |
| 3 | TC-3216-FEED-03 | Happy/UI | P1 | 1. Open the form from P1 and check the pond context before submitting. | The pond context is preselected/locked to P1. The request sends the correct pondId and cannot be changed to an out-of-scope pond. | `screenshots/04-feed-03-open-the-form-from-p1.png` |
| 4 | TC-3216-FEED-04 | Negative/UI | P1 | 1. Leave each required field empty in turn and submit each time. | Submit is blocked. The error shows at the field. No record is created and no fake record appears on the timeline. | `screenshots/05-feed-04-leave-each-required-field-empty.png` |
| 5 | TC-3216-FEED-05 | Negative/UI | P1 | 1. Enter a negative amount, 0 if the rule forbids it, letters, spaces or a non-numeric format. | Validation fails per the feeding rule. A clear message is shown and no successful mutation is sent. | `screenshots/06-feed-05-enter-a-negative-amount-0.png` |
| 6 | TC-3216-FEED-06 | Edge/UI | P1 | 1. Enter the amount at the allowed min, max and precision; then below min, above max, or beyond precision. | Valid boundary values are accepted. Values outside the bounds are rejected at the field. | `screenshots/07-feed-06-enter-the-amount-at-the.png` |
| 7 | TC-3216-FEED-07 | Happy/E2E | P1 | 1. Enter a valid actual amount that differs from the recommendation and submit. | The user's actual amount is saved. The system does not replace it with the recommendation, which is shown for reference only. | `screenshots/08-feed-07-enter-a-valid-actual-amount.png` |
| 8 | TC-3216-FEED-08 | Happy/E2E | P1 | 1. After creating the record, check the API/database/audit or the UI detail. | Records actor U1, the time of action, pond context and the entered fields. | `attachments/09-feed-08-after-creating-the-record-check.json` |
| 9 | TC-3216-FEED-09 | Happy/UI | P1 | 1. Tap "Xem đầy đủ Nhật ký cho ăn" (view full feeding log). | The full history opens for the time range the system supports. Only records of currently assigned ponds are shown. | `screenshots/10-feed-09-tap-xem-day-du-nhat.png` |
| 10 | TC-3216-FEED-10 | Edge/UI | P2 | 1. Filter the log with start date = end date, a different timezone, a very wide range and a range with no records. | Results follow the current boundary/timezone rule. No records are missed or doubled at the start/end of the range. | `screenshots/11-feed-10-filter-the-log-with-start.png` |
| 11 | TC-3216-FEED-11 | Happy/UI | P2 | 1. Open the log when P1 has no feeding records in the chosen range. | Shows the module's empty state, without P2/P3 data to fill the gap. | `screenshots/12-feed-11-open-the-log-when-p1.png` |
| 12 | TC-3216-FEED-12 | Negative/UI | P1 | 1. Mock a failure loading the summary or full history.<br>2. Tap Retry. | An error state with Retry. Retry reloads the correct data, without duplicate appends, and the error is not turned into an empty state. | `screenshots/13-feed-12-mock-a-failure-loading-the.png`<br>`screenshots/14-feed-12-tap-retry.png` |
| 13 | TC-3216-FEED-13 | Edge/E2E | P0 | 1. Tap Submit twice quickly, or retry after a timeout when the first request may have succeeded. | The Submit button shows loading/disabled. Only one record is created per idempotency/business key. | `attachments/15-feed-13-tap-submit-twice-quickly-or.json` |
| 14 | TC-3216-FEED-14 | Negative/E2E | P1 | 1. Mock the create-feeding API returning 4xx/5xx after the user submits. | An error is shown. The failed record does not falsely appear on the timeline, summary or full history. The user can retry per design. | `attachments/16-feed-14-mock-the-create-feeding-api.json` |
| 15 | TC-3216-FEED-15 | Edge/E2E | P0 | 1. Open the form for P1, revoke the assignment or deactivate the user before submitting. | The backend blocks the submit. No record is created and the UI shows a suitable reason/session state. | `screenshots/17-feed-15-open-the-form-for-p1.png` |
| 16 | TC-3216-FEED-16 | Negative/API+UI | P0 | 1. Change pondId in the create-feeding request to P2/P3, or mock the API returning a record of an out-of-scope pond. | The backend rejects the mutation; the client does not render out-of-scope records; U1's summary/history are unchanged. | `attachments/18-feed-16-change-pondid-in-the-create.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3216-FEED-01 — Happy/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open P1 → Feeding tab. | Shows the correct layout, overview, data by day/session, actual amount, recommendation and history per the design/data contract. Only P1's data. | V02 `screenshots/01-feed-01-open-p1-feeding-tab.png` |

#### 4.2 TC-3216-FEED-02 — Happy/E2E · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Tap "Thêm mới cho ăn" (add feeding). | Done with no error message; the screen shows the result of this action. | V02 `screenshots/02-feed-02-tap-them-moi-cho-an.png` |
| 3 | Enter all fields validly per D1 and submit. | One feeding record is created for P1. It appears in the matching timeline/day. | V03 `screenshots/03-feed-02-enter-all-fields-validly-per.png` |

#### 4.3 TC-3216-FEED-03 — Happy/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Open the form from P1 and check the pond context before submitting. | The pond context is preselected/locked to P1. The request sends the correct pondId and cannot be changed to an out-of-scope pond. | V02 `screenshots/04-feed-03-open-the-form-from-p1.png` |

#### 4.4 TC-3216-FEED-04 — Negative/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Leave each required field empty in turn and submit each time. | Submit is blocked. The error shows at the field. No record is created and no fake record appears on the timeline. | V02 `screenshots/05-feed-04-leave-each-required-field-empty.png` |

#### 4.5 TC-3216-FEED-05 — Negative/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Enter a negative amount, 0 if the rule forbids it, letters, spaces or a non-numeric format. | Validation fails per the feeding rule. A clear message is shown and no successful mutation is sent. | V02 `screenshots/06-feed-05-enter-a-negative-amount-0.png` |

#### 4.6 TC-3216-FEED-06 — Edge/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Enter the amount at the allowed min, max and precision; then below min, above max, or beyond precision. | Valid boundary values are accepted. Values outside the bounds are rejected at the field. | V02 `screenshots/07-feed-06-enter-the-amount-at-the.png` |

#### 4.7 TC-3216-FEED-07 — Happy/E2E · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Enter a valid actual amount that differs from the recommendation and submit. | The user's actual amount is saved. The system does not replace it with the recommendation, which is shown for reference only. | V02 `screenshots/08-feed-07-enter-a-valid-actual-amount.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/08b-V03-after-reload.png` |

#### 4.8 TC-3216-FEED-08 — Happy/E2E · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | After creating the record, check the API/database/audit or the UI detail. | Records actor U1, the time of action, pond context and the entered fields. | V01 `attachments/09-feed-08-after-creating-the-record-check.json` |

#### 4.9 TC-3216-FEED-09 — Happy/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Tap "Xem đầy đủ Nhật ký cho ăn" (view full feeding log). | The full history opens for the time range the system supports. Only records of currently assigned ponds are shown. | V02 `screenshots/10-feed-09-tap-xem-day-du-nhat.png` |

#### 4.10 TC-3216-FEED-10 — Edge/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Filter the log with start date = end date, a different timezone, a very wide range and a range with no records. | Results follow the current boundary/timezone rule. No records are missed or doubled at the start/end of the range. | V02 `screenshots/11-feed-10-filter-the-log-with-start.png` |

#### 4.11 TC-3216-FEED-11 — Happy/UI · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Open the log when P1 has no feeding records in the chosen range. | Shows the module's empty state, without P2/P3 data to fill the gap. | V02 `screenshots/12-feed-11-open-the-log-when-p1.png` |

#### 4.12 TC-3216-FEED-12 — Negative/UI · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Mock a failure loading the summary or full history. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/13-feed-12-mock-a-failure-loading-the.png` |
| 3 | Tap Retry. | An error state with Retry. Retry reloads the correct data, without duplicate appends, and the error is not turned into an empty state. | V03 `screenshots/14-feed-12-tap-retry.png` |

#### 4.13 TC-3216-FEED-13 — Edge/E2E · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Tap Submit twice quickly, or retry after a timeout when the first request may have succeeded. | The Submit button shows loading/disabled. Only one record is created per idempotency/business key. | V02 `attachments/15-feed-13-tap-submit-twice-quickly-or.json` |

#### 4.14 TC-3216-FEED-14 — Negative/E2E · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Mock the create-feeding API returning 4xx/5xx after the user submits. | An error is shown. The failed record does not falsely appear on the timeline, summary or full history. The user can retry per design. | V01 `attachments/16-feed-14-mock-the-create-feeding-api.json` |

#### 4.15 TC-3216-FEED-15 — Edge/E2E · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | V01 `screenshots/17a-V01-start.png` |
| 2 | Open the form for P1, revoke the assignment or deactivate the user before submitting. | The backend blocks the submit. No record is created and the UI shows a suitable reason/session state. | V02 `screenshots/17-feed-15-open-the-form-for-p1.png` |

#### 4.16 TC-3216-FEED-16 — Negative/API+UI · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | Change pondId in the create-feeding request to P2/P3, or mock the API returning a record of an out-of-scope pond. | The backend rejects the mutation; the client does not render out-of-scope records; U1's summary/history are unchanged. | V01 `attachments/18-feed-16-change-pondid-in-the-create.json` |
| 3 | Send the matching read (GET) request again. | The response still matches the expected result above. | V02 `attachments/18a-V02-read-again.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3216-FEED-01 | Shows the correct layout, overview, data by day/session, actual amount, recommendation and history per the design/data contract. Only P1's data. | P1 – main flow / key acceptance criterion |
| 2 | TC-3216-FEED-02 | One feeding record is created for P1. It appears in the matching timeline/day. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3216-FEED-03 | The pond context is preselected/locked to P1. The request sends the correct pondId and cannot be changed to an out-of-scope pond. | P1 – main flow / key acceptance criterion |
| 4 | TC-3216-FEED-04 | Submit is blocked. The error shows at the field. No record is created and no fake record appears on the timeline. | P1 – main flow / key acceptance criterion |
| 5 | TC-3216-FEED-05 | Validation fails per the feeding rule. A clear message is shown and no successful mutation is sent. | P1 – main flow / key acceptance criterion |
| 6 | TC-3216-FEED-06 | Valid boundary values are accepted. Values outside the bounds are rejected at the field. | P1 – main flow / key acceptance criterion |
| 7 | TC-3216-FEED-07 | The user's actual amount is saved. The system does not replace it with the recommendation, which is shown for reference only. | P1 – main flow / key acceptance criterion |
| 8 | TC-3216-FEED-08 | Records actor U1, the time of action, pond context and the entered fields. | P1 – main flow / key acceptance criterion |
| 9 | TC-3216-FEED-09 | The full history opens for the time range the system supports. Only records of currently assigned ponds are shown. | P1 – main flow / key acceptance criterion |
| 10 | TC-3216-FEED-10 | Results follow the current boundary/timezone rule. No records are missed or doubled at the start/end of the range. | P2 – UI, recovery or minor behaviour |
| 11 | TC-3216-FEED-11 | Shows the module's empty state, without P2/P3 data to fill the gap. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3216-FEED-12 | An error state with Retry. Retry reloads the correct data, without duplicate appends, and the error is not turned into an empty state. | P1 – main flow / key acceptance criterion |
| 13 | TC-3216-FEED-13 | The Submit button shows loading/disabled. Only one record is created per idempotency/business key. | P0 – blocks access or exposes out-of-scope data |
| 14 | TC-3216-FEED-14 | An error is shown. The failed record does not falsely appear on the timeline, summary or full history. The user can retry per design. | P1 – main flow / key acceptance criterion |
| 15 | TC-3216-FEED-15 | The backend blocks the submit. No record is created and the UI shows a suitable reason/session state. | P0 – blocks access or exposes out-of-scope data |
| 16 | TC-3216-FEED-16 | The backend rejects the mutation; the client does not render out-of-scope records; U1's summary/history are unchanged. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3216-03/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3216-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3216-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3216-03/
├── test-report.md
├── video/TT-3216-03.mp4
├── attachments/
│   ├── 09-feed-08-after-creating-the-record-check.json
│   ├── 15-feed-13-tap-submit-twice-quickly-or.json
│   ├── 16-feed-14-mock-the-create-feeding-api.json
│   └── ...
└── screenshots/
    ├── 01-feed-01-open-p1-feeding-tab.png
    ├── 02-feed-02-tap-them-moi-cho-an.png
    ├── 03-feed-02-enter-all-fields-validly-per.png
    └── ...
```

Every file the task must produce (28 screenshots, 5 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 16 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (28 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3216-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3216-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3216-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3216-FEED-01 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-02 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-03 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-04 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-05 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-06 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-07 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-08 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-09 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-10 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-11 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-12 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-13 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-14 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-15 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |
| TC-3216-FEED-16 | US-FD-001, US-FD-003, US-FD-004, US-FD-007 | AC-06 | FR-06-001, FR-06-003, FR-06-006, FR-06-008 | Direct |

Story and AC text:

- **US-FD-001** — As a on-site technician, I want to enter feeding by session, so that daily feed usage is recorded.
- **US-FD-003** — As a farm owner, I want feeding history by day, week and crop, so that I can review feed consumption.
- **US-FD-004** — As an operator, I want warnings when DO/pH is unsafe for feeding, so that I can avoid risky feeding decisions.
- **US-FD-007** — As an operator, I want to override suggested feed with a reason where required, so that actual practice remains traceable.
- **AC-06** — Feeding, manual environment, mineral, siphon and productivity entry in allowed scope

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3216-03/test-report.md`)

```markdown
# Test Report — TT-3216-03: #3216 §4.3 Pond detail – Feeding tab

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 16)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3216-FEED-01 | Shows the correct layout, overview, data by day/session, actual amount, recommendation and history per the design/data contract. Only P1's data. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-feed-01-open-p1-feeding-tab.png) | |

## Step results

### 1. TC-3216-FEED-01 · Happy/UI · P1 → …

Traces to: US-FD-001, US-FD-003, US-FD-004, US-FD-007 · AC-06 · FR-06-001, FR-06-003, FR-06-006, FR-06-008

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1`; skip if already logged in as U1) and go to the screen of #3216 §4.3 Pond detail – Feeding tab. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open P1 → Feeding tab. | Shows the correct layout, overview, data by day/session, actual amount, recommendation and history per the design/data contract. Only P1's data. | … | … | [01](screenshots/01-feed-01-open-p1-feeding-tab.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3216-03/`. | Met / Not met: … |

- **Video:** [video/TT-3216-03.mp4](video/TT-3216-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
