# TT-3187-06 — #3187 §4.6 Push delivery and recipient evaluation

| Item | Value |
|---|---|
| Test task | **TT-3187-06** · 16 cases |
| Source | Ticket #3187 – Notification settings, do-not-disturb, push · §4.6 Push delivery and recipient evaluation · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 6 · P1 9 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3187-06/` (Android: `test-reports/android/TT-3187-06/`) |
| Traceability | US-NO-001, US-NO-002, US-NO-005 · AC-04, AC-11 · FR-12-002, FR-12-006, NFR-09 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **push delivery and recipient evaluation** in ticket #3187 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3187-06/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **E2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3187-DELIVERY-01 | Happy | P0 | 1. Valid recipient, global on, category on, outside DND. | The notification is saved in-app and push is sent to the correct device/user. | `screenshots/01-delivery-01-valid-recipient-global-on-category.png` |
| 2 | TC-3187-DELIVERY-02 | Negative | P0 | 1. Invalid recipient, all toggles on. | No notification is created/sent for a user outside scope. | `screenshots/02-delivery-02-invalid-recipient-all-toggles-on.png` |
| 3 | TC-3187-DELIVERY-03 | Negative | P0 | 1. Global off, all categories on, outside DND. | No push; valid notifications are still saved in-app. | `screenshots/03-delivery-03-global-off-all-categories-on.png` |
| 4 | TC-3187-DELIVERY-04 | Negative | P0 | 1. Global on, the matching category off, outside DND. | No push for that category; still saved in-app. | `screenshots/04-delivery-04-global-on-the-matching-category.png` |
| 5 | TC-3187-DELIVERY-05 | Negative | P0 | 1. Global on, category on, inside DND. | No push; still saved in-app. | `screenshots/05-delivery-05-global-on-category-on-inside.png` |
| 6 | TC-3187-DELIVERY-06 | Happy | P1 | 1. Global on, C1 off, C2 on, outside DND. | C1 is blocked; C2 is evaluated and pushed if eligible. | `screenshots/06-delivery-06-global-on-c1-off-c2.png` |
| 7 | TC-3187-DELIVERY-07 | Edge | P1 | 1. A C1 event occurs exactly when a global/category toggle was just saved. | Delivery is based on a consistent config version/time; nothing is sent against policy. | `screenshots/07-delivery-07-a-c1-event-occurs-exactly.png` |
| 8 | TC-3187-DELIVERY-08 | Edge | P1 | 1. An event has several recipients with different settings. | Each recipient is evaluated by their own permission and settings. | `screenshots/08-delivery-08-an-event-has-several-recipients.png` |
| 9 | TC-3187-DELIVERY-09 | Negative | P1 | 1. The push token is invalid/no permission on the device. | The delivery error is handled separately; the in-app notification is not deleted and read status is unchanged. | `screenshots/09-delivery-09-the-push-token-is-invalid.png` |
| 10 | TC-3187-DELIVERY-10 | Happy | P1 | 1. A push is blocked; open the app afterwards. | The notification still appears in the list with the correct category/time/content. | `screenshots/10-delivery-10-a-push-is-blocked-open.png` |
| 11 | TC-3187-DELIVERY-11 | Edge | P1 | 1. An unmapped category event E2. | No push outside the fallback policy; clear log/error and no crash. | `screenshots/11-delivery-11-an-unmapped-category-event-e2.png` |
| 12 | TC-3187-DELIVERY-12 | Happy | P1 | 1. Alert/device/incident/feeding/report/AI events occur for each category. | Category mapping is correct and delivery evaluates the matching toggle. | `screenshots/12-delivery-12-alert-device-incident-feeding-report.png` |
| 13 | TC-3187-DELIVERY-13 | Edge | P2 | 1. The push service is temporarily unavailable. | The notification is still saved in-app; the delivery error does not lose the event. | `screenshots/13-delivery-13-the-push-service-is-temporarily.png` |
| 14 | TC-3187-DELIVERY-14 | Negative | P0 | 1. Try to edit userId/category/toggle in the request to push to another recipient. | The backend ignores/rejects it; nothing is sent to the wrong recipient. | `attachments/14-delivery-14-try-to-edit-userid-category.json` |
| 15 | TC-3187-DELIVERY-15 | Edge | P1 | 1. An overnight DND window with events on both days. | Delivery evaluates the timezone and overnight range correctly. | `screenshots/15-delivery-15-an-overnight-dnd-window-with.png` |
| 16 | TC-3187-DELIVERY-16 | Happy | P1 | 1. Category/global/DND config all correctly on, with a recipient. | Push is sent only when all conditions are valid. | `screenshots/16-delivery-16-category-global-dnd-config-all.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3187-DELIVERY-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Valid recipient, global on, category on, outside DND. | The notification is saved in-app and push is sent to the correct device/user. | V02 `screenshots/01-delivery-01-valid-recipient-global-on-category.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/01b-V03-after-reload.png` |

#### 4.2 TC-3187-DELIVERY-02 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Invalid recipient, all toggles on. | No notification is created/sent for a user outside scope. | V02 `screenshots/02-delivery-02-invalid-recipient-all-toggles-on.png` |

#### 4.3 TC-3187-DELIVERY-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Global off, all categories on, outside DND. | No push; valid notifications are still saved in-app. | V02 `screenshots/03-delivery-03-global-off-all-categories-on.png` |

#### 4.4 TC-3187-DELIVERY-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Global on, the matching category off, outside DND. | No push for that category; still saved in-app. | V02 `screenshots/04-delivery-04-global-on-the-matching-category.png` |

#### 4.5 TC-3187-DELIVERY-05 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Global on, category on, inside DND. | No push; still saved in-app. | V02 `screenshots/05-delivery-05-global-on-category-on-inside.png` |

#### 4.6 TC-3187-DELIVERY-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Global on, C1 off, C2 on, outside DND. | C1 is blocked; C2 is evaluated and pushed if eligible. | V02 `screenshots/06-delivery-06-global-on-c1-off-c2.png` |

#### 4.7 TC-3187-DELIVERY-07 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | A C1 event occurs exactly when a global/category toggle was just saved. | Delivery is based on a consistent config version/time; nothing is sent against policy. | V02 `screenshots/07-delivery-07-a-c1-event-occurs-exactly.png` |

#### 4.8 TC-3187-DELIVERY-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | An event has several recipients with different settings. | Each recipient is evaluated by their own permission and settings. | V02 `screenshots/08-delivery-08-an-event-has-several-recipients.png` |

#### 4.9 TC-3187-DELIVERY-09 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The push token is invalid/no permission on the device. | The delivery error is handled separately; the in-app notification is not deleted and read status is unchanged. | V02 `screenshots/09-delivery-09-the-push-token-is-invalid.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/09b-V03-after-reload.png` |

#### 4.10 TC-3187-DELIVERY-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | A push is blocked; open the app afterwards. | The notification still appears in the list with the correct category/time/content. | V02 `screenshots/10-delivery-10-a-push-is-blocked-open.png` |

#### 4.11 TC-3187-DELIVERY-11 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | An unmapped category event E2. | No push outside the fallback policy; clear log/error and no crash. | V02 `screenshots/11-delivery-11-an-unmapped-category-event-e2.png` |

#### 4.12 TC-3187-DELIVERY-12 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Alert/device/incident/feeding/report/AI events occur for each category. | Category mapping is correct and delivery evaluates the matching toggle. | V02 `screenshots/12-delivery-12-alert-device-incident-feeding-report.png` |

#### 4.13 TC-3187-DELIVERY-13 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | The push service is temporarily unavailable. | The notification is still saved in-app; the delivery error does not lose the event. | V02 `screenshots/13-delivery-13-the-push-service-is-temporarily.png` |

#### 4.14 TC-3187-DELIVERY-14 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Try to edit userId/category/toggle in the request to push to another recipient. | The backend ignores/rejects it; nothing is sent to the wrong recipient. | V02 `attachments/14-delivery-14-try-to-edit-userid-category.json` |

#### 4.15 TC-3187-DELIVERY-15 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | An overnight DND window with events on both days. | Delivery evaluates the timezone and overnight range correctly. | V02 `screenshots/15-delivery-15-an-overnight-dnd-window-with.png` |

#### 4.16 TC-3187-DELIVERY-16 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | Category/global/DND config all correctly on, with a recipient. | Push is sent only when all conditions are valid. | V02 `screenshots/16-delivery-16-category-global-dnd-config-all.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-06/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3187-DELIVERY-01 | The notification is saved in-app and push is sent to the correct device/user. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3187-DELIVERY-02 | No notification is created/sent for a user outside scope. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3187-DELIVERY-03 | No push; valid notifications are still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3187-DELIVERY-04 | No push for that category; still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3187-DELIVERY-05 | No push; still saved in-app. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3187-DELIVERY-06 | C1 is blocked; C2 is evaluated and pushed if eligible. | P1 – main flow / key acceptance criterion |
| 7 | TC-3187-DELIVERY-07 | Delivery is based on a consistent config version/time; nothing is sent against policy. | P1 – main flow / key acceptance criterion |
| 8 | TC-3187-DELIVERY-08 | Each recipient is evaluated by their own permission and settings. | P1 – main flow / key acceptance criterion |
| 9 | TC-3187-DELIVERY-09 | The delivery error is handled separately; the in-app notification is not deleted and read status is unchanged. | P1 – main flow / key acceptance criterion |
| 10 | TC-3187-DELIVERY-10 | The notification still appears in the list with the correct category/time/content. | P1 – main flow / key acceptance criterion |
| 11 | TC-3187-DELIVERY-11 | No push outside the fallback policy; clear log/error and no crash. | P1 – main flow / key acceptance criterion |
| 12 | TC-3187-DELIVERY-12 | Category mapping is correct and delivery evaluates the matching toggle. | P1 – main flow / key acceptance criterion |
| 13 | TC-3187-DELIVERY-13 | The notification is still saved in-app; the delivery error does not lose the event. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3187-DELIVERY-14 | The backend ignores/rejects it; nothing is sent to the wrong recipient. | P0 – blocks access or exposes out-of-scope data |
| 15 | TC-3187-DELIVERY-15 | Delivery evaluates the timezone and overnight range correctly. | P1 – main flow / key acceptance criterion |
| 16 | TC-3187-DELIVERY-16 | Push is sent only when all conditions are valid. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3187-06/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3187-06.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3187-06/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3187-06/
├── test-report.md
├── video/TT-3187-06.mp4
├── attachments/
│   ├── 14-delivery-14-try-to-edit-userid-category.json
└── screenshots/
    ├── 01-delivery-01-valid-recipient-global-on-category.png
    ├── 02-delivery-02-invalid-recipient-all-toggles-on.png
    ├── 03-delivery-03-global-off-all-categories-on.png
    └── ...
```

Every file the task must produce (33 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 16 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (33 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3187-06.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3187-06/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3187-06/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3187-DELIVERY-01 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-02 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-03 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-04 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-05 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-06 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-07 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-08 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-09 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-10 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-11 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-12 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-13 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-14 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-15 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |
| TC-3187-DELIVERY-16 | US-NO-001, US-NO-002, US-NO-005 | AC-04, AC-11 | FR-12-002, FR-12-006, NFR-09 | Direct |

Story and AC text:

- **US-NO-001** — As a user, I want in-app notifications for alerts, tickets and important updates, so that I can follow operational events.
- **US-NO-002** — As a mobile user, I want push notifications, so that I can respond in the field.
- **US-NO-005** — As an operations owner, I want duplicate notification prevention, so that users are not spammed by the same event.
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3187-06/test-report.md`)

```markdown
# Test Report — TT-3187-06: #3187 §4.6 Push delivery and recipient evaluation

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 16)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3187-DELIVERY-01 | The notification is saved in-app and push is sent to the correct device/user. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-delivery-01-valid-recipient-global-on-category.png) | |

## Step results

### 1. TC-3187-DELIVERY-01 · Happy · P0 → …

Traces to: US-NO-001, US-NO-002, US-NO-005 · AC-04, AC-11 · FR-12-002, FR-12-006, NFR-09

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3187 §4.6 Push delivery and recipient evaluation. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Valid recipient, global on, category on, outside DND. | The notification is saved in-app and push is sent to the correct device/user. | … | … | [01](screenshots/01-delivery-01-valid-recipient-global-on-category.png) |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | … | … | [V03](screenshots/01b-V03-after-reload.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3187-06/`. | Met / Not met: … |

- **Video:** [video/TT-3187-06.mp4](video/TT-3187-06.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
