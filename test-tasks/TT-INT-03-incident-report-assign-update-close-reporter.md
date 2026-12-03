# TT-INT-03 — Incident: report → assign → update → close → reporter notified

| Item | Value |
|---|---|
| Test task | **TT-INT-03** · 1 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | Integration (cross-ticket, added in test plan v2.0) |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 0 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/tickets** (pages taken from the case steps; check on the first run) · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-INT-03/` (Android: `test-reports/android/TT-INT-03/`) |
| Traceability | US-TK-001, US-TK-004, US-TK-005 · AC-08 · FR-09-001, FR-09-004, FR-09-005 · fit: Direct |
| Depends on | TT-3198-06, TT-3216-04 (related screens passed) |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Integration flows in Test plan v1.5 §6.4 had no test case.

## 2. Preconditions

1. TT-3198-06, TT-3216-04 (related screens passed) has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
4. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
5. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-INT-03/`.
6. The web opens without error at **https://dev-admin-portal.aquax.vn/tickets**.
7. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
8. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
9. Dev / UAT only, never production; never the App Store demo accounts.
10. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
11. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- U1, S1, T1, O1; F1, P1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-INT-03 | Integration | P0 | 1. U1 creates an incident for P1.<br>2. Assign it to T1.<br>3. T1 accepts, updates and completes it.<br>4. Check U1's notifications. | The cross-module flow completes with consistent data at every step. | `screenshots/01-int-03-u1-creates-an-incident-for.png`<br>`screenshots/02-int-03-assign-it-to-t1.png`<br>`screenshots/03-int-03-t1-accepts-updates-and-completes.png`<br>`screenshots/04-int-03-check-u1-s-notifications.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-INT-03 — Integration · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Incident: report → assign → update → close → reporter notified. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | U1 creates an incident for P1. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/01-int-03-u1-creates-an-incident-for.png` |
| 3 | Assign it to T1. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/02-int-03-assign-it-to-t1.png` |
| 4 | T1 accepts, updates and completes it. | Done with no error message; the screen shows the result of this action. | V04 `screenshots/03-int-03-t1-accepts-updates-and-completes.png` |
| 5 | Check U1's notifications. | The cross-module flow completes with consistent data at every step. | V05 `screenshots/04-int-03-check-u1-s-notifications.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-INT-03 | The cross-module flow completes with consistent data at every step. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-INT-03/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/tickets**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-INT-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-INT-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-INT-03/
├── test-report.md
├── video/TT-INT-03.mp4
└── screenshots/
    ├── 01-int-03-u1-creates-an-incident-for.png
    ├── 02-int-03-assign-it-to-t1.png
    ├── 03-int-03-t1-accepts-updates-and-completes.png
    └── ...
```

Every file the task must produce (5 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 1 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (5 files in total) |
| `video/TT-INT-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-INT-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-INT-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-INT-03 | US-TK-001, US-TK-004, US-TK-005 | AC-08 | FR-09-001, FR-09-004, FR-09-005 | Direct |

Story and AC text:

- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **US-TK-004** — As an admin, I want to assign/reassign support on-site technician, so that each ticket has a responsible handler.
- **US-TK-005** — As a on-site technician, I want to accept, update and close tickets, so that progress is visible.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-INT-03/test-report.md`)

```markdown
# Test Report — TT-INT-03: Incident: report → assign → update → close → reporter notified

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/tickets (pages taken from the case steps; check on the first run) · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-INT-03 | The cross-module flow completes with consistent data at every step. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-int-03-u1-creates-an-incident-for.png) [02](screenshots/02-int-03-assign-it-to-t1.png) [03](screenshots/03-int-03-t1-accepts-updates-and-completes.png) [04](screenshots/04-int-03-check-u1-s-notifications.png) | |

## Step results

### 1. TC-INT-03 · Integration · P0 → …

Traces to: US-TK-001, US-TK-004, US-TK-005 · AC-08 · FR-09-001, FR-09-004, FR-09-005

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of Incident: report → assign → update → close → reporter notified. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | U1 creates an incident for P1. | Done with no error message; the screen shows the result of this action. | … | … | [01](screenshots/01-int-03-u1-creates-an-incident-for.png) |
| 3 | Assign it to T1. | Done with no error message; the screen shows the result of this action. | … | … | [02](screenshots/02-int-03-assign-it-to-t1.png) |
| 4 | T1 accepts, updates and completes it. | Done with no error message; the screen shows the result of this action. | … | … | [03](screenshots/03-int-03-t1-accepts-updates-and-completes.png) |
| 5 | Check U1's notifications. | The cross-module flow completes with consistent data at every step. | … | … | [04](screenshots/04-int-03-check-u1-s-notifications.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-INT-03/`. | Met / Not met: … |

- **Video:** [video/TT-INT-03.mp4](video/TT-INT-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
