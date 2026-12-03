# TT-SMOKE — Smoke – App Review flows (every build)

| Item | Value |
|---|---|
| Test task | **TT-SMOKE** · 8 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | Smoke (cross-ticket, added in test plan v2.0) |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 0 |
| Priority | P0 (cases: P0 8 · P1 0 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-SMOKE/` (Android: `test-reports/android/TT-SMOKE/`) |
| Traceability | US-AL-003, US-AU-001, US-FD-001, US-FP-003, US-FP-004, US-FP-007, US-IOT-001, US-LOG-001, US-TK-001, US-TK-005, US-WM-002 · AC-01, AC-02, AC-03, AC-04, AC-06, AC-08 · FR-01-001, FR-02-003, FR-02-006, FR-03-002, FR-04-003, FR-05-001, FR-06-001, FR-07-001, FR-09-001, FR-09-005 · fit: Direct |
| Depends on | build available (entry criteria §7.3) |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: The 8 App Review flows had no test case (RTM v1.1 gaps SM-01..SM-08).

## 2. Preconditions

1. build available (entry criteria §7.3) has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-SMOKE/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Test accounts per role; test farm/pond data.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-SM-01 | Smoke | P0 | 1. Open the app and enter the farm-owner test account's email/password.<br>2. Look at the screen after login. | The flow completes without errors on the build under test. | `screenshots/01-sm-01-open-the-app-and-enter.png`<br>`screenshots/02-sm-01-look-at-the-screen-after.png` |
| 2 | TC-SM-02 | Smoke | P0 | 1. Open the farm list.<br>2. Open a farm, then a pond. | The flow completes without errors on the build under test. | `screenshots/03-sm-02-open-the-farm-list.png`<br>`screenshots/04-sm-02-open-a-farm-then-a.png` |
| 3 | TC-SM-03 | Smoke | P0 | 1. In a pond detail with no active crop, choose create crop and enter valid data.<br>2. Save. | The flow completes without errors on the build under test. | `screenshots/05-sm-03-in-a-pond-detail-with.png`<br>`screenshots/06-sm-03-save.png` |
| 4 | TC-SM-04 | Smoke | P0 | 1. Open a pond and enter one feeding record and one manual environment record.<br>2. Save and open the history. | The flow completes without errors on the build under test. | `screenshots/07-sm-04-open-a-pond-and-enter.png`<br>`screenshots/08-sm-04-save-and-open-the-history.png` |
| 5 | TC-SM-05 | Smoke | P0 | 1. Open a pond detail with sensor data.<br>2. Open the devices section and the Alerts tab. | The flow completes without errors on the build under test. | `screenshots/09-sm-05-open-a-pond-detail-with.png`<br>`screenshots/10-sm-05-open-the-devices-section-and.png` |
| 6 | TC-SM-06 | Smoke | P0 | 1. Create a valid fault report for a pond.<br>2. Open the incident list. | The flow completes without errors on the build under test. | `screenshots/11-sm-06-create-a-valid-fault-report.png`<br>`screenshots/12-sm-06-open-the-incident-list.png` |
| 7 | TC-SM-07 | Smoke | P0 | 1. Log in with the on-site technician test account.<br>2. Look at the screen after login. | The flow completes without errors on the build under test. | `screenshots/13-sm-07-log-in-with-the-on.png`<br>`screenshots/14-sm-07-look-at-the-screen-after.png` |
| 8 | TC-SM-08 | Smoke | P0 | 1. Open an assigned incident and tap Accept.<br>2. Update the note and tap Complete. | The flow completes without errors on the build under test. | `screenshots/15-sm-08-open-an-assigned-incident-and.png`<br>`screenshots/16-sm-08-update-the-note-and-tap.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-SM-01 — Smoke · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the app and enter the farm-owner test account's email/password. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/01-sm-01-open-the-app-and-enter.png` |
| 3 | Look at the screen after login. | The flow completes without errors on the build under test. | V03 `screenshots/02-sm-01-look-at-the-screen-after.png` |

#### 4.2 TC-SM-02 — Smoke · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Open the farm list. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/03-sm-02-open-the-farm-list.png` |
| 3 | Open a farm, then a pond. | The flow completes without errors on the build under test. | V03 `screenshots/04-sm-02-open-a-farm-then-a.png` |

#### 4.3 TC-SM-03 — Smoke · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | In a pond detail with no active crop, choose create crop and enter valid data. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/05-sm-03-in-a-pond-detail-with.png` |
| 3 | Save. | The flow completes without errors on the build under test. | V03 `screenshots/06-sm-03-save.png` |

#### 4.4 TC-SM-04 — Smoke · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Open a pond and enter one feeding record and one manual environment record. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/07-sm-04-open-a-pond-and-enter.png` |
| 3 | Save and open the history. | The flow completes without errors on the build under test. | V03 `screenshots/08-sm-04-save-and-open-the-history.png` |

#### 4.5 TC-SM-05 — Smoke · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Open a pond detail with sensor data. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/09-sm-05-open-a-pond-detail-with.png` |
| 3 | Open the devices section and the Alerts tab. | The flow completes without errors on the build under test. | V03 `screenshots/10-sm-05-open-the-devices-section-and.png` |

#### 4.6 TC-SM-06 — Smoke · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Create a valid fault report for a pond. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/11-sm-06-create-a-valid-fault-report.png` |
| 3 | Open the incident list. | The flow completes without errors on the build under test. | V03 `screenshots/12-sm-06-open-the-incident-list.png` |

#### 4.7 TC-SM-07 — Smoke · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for Smoke – App Review flows (every build). | The login screen shows with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Log in with the on-site technician test account. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/13-sm-07-log-in-with-the-on.png` |
| 3 | Look at the screen after login. | The flow completes without errors on the build under test. | V03 `screenshots/14-sm-07-look-at-the-screen-after.png` |

#### 4.8 TC-SM-08 — Smoke · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Open an assigned incident and tap Accept. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/15-sm-08-open-an-assigned-incident-and.png` |
| 3 | Update the note and tap Complete. | The flow completes without errors on the build under test. | V03 `screenshots/16-sm-08-update-the-note-and-tap.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-SMOKE/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-SM-01 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-SM-02 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-SM-03 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-SM-04 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-SM-05 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-SM-06 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-SM-07 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-SM-08 | The flow completes without errors on the build under test. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-SMOKE/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-SMOKE.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-SMOKE/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-SMOKE/
├── test-report.md
├── video/TT-SMOKE.mp4
└── screenshots/
    ├── 01-sm-01-open-the-app-and-enter.png
    ├── 02-sm-01-look-at-the-screen-after.png
    ├── 03-sm-02-open-the-farm-list.png
    └── ...
```

Every file the task must produce (24 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (24 files in total) |
| `video/TT-SMOKE.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-SMOKE/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-SMOKE/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-SM-01 | US-AU-001 | AC-01 | FR-01-001 | Direct |
| TC-SM-02 | US-FP-007, US-FP-003 | AC-03 | FR-02-006 | Direct |
| TC-SM-03 | US-FP-004 | AC-02 | FR-02-003 | Direct |
| TC-SM-04 | US-LOG-001, US-FD-001 | AC-06 | FR-07-001, FR-06-001 | Direct |
| TC-SM-05 | US-WM-002, US-IOT-001, US-AL-003 | AC-03, AC-04 | FR-03-002, FR-05-001, FR-04-003 | Direct |
| TC-SM-06 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-SM-07 | US-AU-001 | AC-01 | FR-01-001 | Direct |
| TC-SM-08 | US-TK-005 | AC-08 | FR-09-005 | Direct |

Story and AC text:

- **US-AL-003** — As a user, I want to filter alerts, so that I can focus on relevant issues.
- **US-AU-001** — As a user, I want to log in with email and password, so that I can access role-appropriate AquaX features.
- **US-FD-001** — As a on-site technician, I want to enter feeding by session, so that daily feed usage is recorded.
- **US-FP-003** — As an operator, I want pond detail to show current crop context, so that daily decisions use the active crop.
- **US-FP-004** — As an admin, I want to manage crop cycles per pond, so that each production cycle is traceable.
- **US-FP-007** — As a farm owner, I want a farm and pond list with health/alert status, so that I can quickly identify ponds needing action.
- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-LOG-001** — As a on-site technician, I want to enter manual environmental values, so that non-sensor observations are preserved.
- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **US-TK-005** — As a on-site technician, I want to accept, update and close tickets, so that progress is visible.
- **US-WM-002** — As an operator, I want to view pH, DO, salinity, algae/ORP, alkalinity and temperature, so that I can assess pond conditions.
- **AC-01** — Role login, route guards, API authorization and data-scope denial
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-04** — Environmental/device alert creation, recipient routing and notification delivery
- **AC-06** — Feeding, manual environment, mineral, siphon and productivity entry in allowed scope
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-SMOKE/test-report.md`)

```markdown
# Test Report — TT-SMOKE: Smoke – App Review flows (every build)

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 8)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-SM-01 | The flow completes without errors on the build under test. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-sm-01-open-the-app-and-enter.png) [02](screenshots/02-sm-01-look-at-the-screen-after.png) | |

## Step results

### 1. TC-SM-01 · Smoke · P0 → …

Traces to: US-AU-001 · AC-01 · FR-01-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of Smoke – App Review flows (every build). | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the app and enter the farm-owner test account's email/password. | Done with no error message; the screen shows the result of this action. | … | … | [01](screenshots/01-sm-01-open-the-app-and-enter.png) |
| 3 | Look at the screen after login. | The flow completes without errors on the build under test. | … | … | [02](screenshots/02-sm-01-look-at-the-screen-after.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-SMOKE/`. | Met / Not met: … |

- **Video:** [video/TT-SMOKE.mp4](video/TT-SMOKE.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
