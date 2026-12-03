# TT-NFR-OPS — NFR – offline sync and audit log

| Item | Value |
|---|---|
| Test task | **TT-NFR-OPS** · 2 cases |
| Source | cross-ticket group (see Group) · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Group | NFR (cross-ticket, added in test plan v2.0) |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 5 |
| Priority | P1 (cases: P0 0 · P1 2 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/activity-logs** (pages taken from the case steps; check on the first run) · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-NFR-OPS/` (Android: `test-reports/android/TT-NFR-OPS/`) |
| Traceability | US-AU-008, US-FD-001, US-IOT-003, US-NFR-006 · AC-11, AC-12 · FR-01-008, NFR-11, NFR-13 · fit: Direct |
| Depends on | screens stable (Phase 2 done) |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove the flow or rule in the title for every case below. Added in test plan v2.0 because: Measurable NFR without a test case (Test plan v1.5 §6.6, RTM v1.1 gaps).

## 2. Preconditions

1. screens stable (Phase 2 done) has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-NFR-OPS/`.
5. The web opens without error at **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/activity-logs**.
6. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
7. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
8. Dev / UAT only, never production; never the App Store demo accounts.
9. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
10. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Test accounts; synthetic data.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-08 | Reliability | P1 | 1. Turn on Airplane mode and enter 2 feeding records for P1.<br>2. Turn off Airplane mode, wait for sync, open the history in the app and on the web. | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | `screenshots/01-nfr-08-turn-on-airplane-mode-and.png`<br>`screenshots/02-nfr-08-turn-off-airplane-mode-wait.png` |
| 2 | TC-NFR-09 | Audit | P1 | 1. Perform in turn: grant a permission, send a device command, close a crop, change an alert threshold, close an incident.<br>2. Open the audit log and find the 5 matching records. | 5/5 actions have complete audit records. | `screenshots/03-nfr-09-perform-in-turn-grant-a.png`<br>`screenshots/04-nfr-09-open-the-audit-log-and.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-NFR-08 — Reliability · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of NFR – offline sync and audit log. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Turn on Airplane mode and enter 2 feeding records for P1. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/01-nfr-08-turn-on-airplane-mode-and.png` |
| 3 | Turn off Airplane mode, wait for sync, open the history in the app and on the web. | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | V03 `screenshots/02-nfr-08-turn-off-airplane-mode-wait.png` |

#### 4.2 TC-NFR-09 — Audit · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of NFR – offline sync and audit log. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Perform in turn: grant a permission, send a device command, close a crop, change an alert threshold, close an incident. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/03-nfr-09-perform-in-turn-grant-a.png` |
| 3 | Open the audit log and find the 5 matching records. | 5/5 actions have complete audit records. | V03 `screenshots/04-nfr-09-open-the-audit-log-and.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-OPS/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-NFR-08 | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | P1 – main flow / key acceptance criterion |
| 2 | TC-NFR-09 | 5/5 actions have complete audit records. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-NFR-OPS/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/activity-logs**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-NFR-OPS.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-NFR-OPS/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-NFR-OPS/
├── test-report.md
├── video/TT-NFR-OPS.mp4
└── screenshots/
    ├── 01-nfr-08-turn-on-airplane-mode-and.png
    ├── 02-nfr-08-turn-off-airplane-mode-wait.png
    ├── 03-nfr-09-perform-in-turn-grant-a.png
    └── ...
```

Every file the task must produce (6 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 2 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (6 files in total) |
| `video/TT-NFR-OPS.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-NFR-OPS/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-NFR-OPS/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-NFR-08 | US-NFR-006, US-FD-001 | AC-11 | NFR-11 | Direct |
| TC-NFR-09 | US-AU-008, US-IOT-003 | AC-12 | NFR-13, FR-01-008 | Direct |

Story and AC text:

- **US-AU-008** — As a security owner, I want user and permission changes audited, so that sensitive access changes are traceable.
- **US-FD-001** — As a on-site technician, I want to enter feeding by session, so that daily feed usage is recorded.
- **US-IOT-003** — As an operations owner, I want complete command history, so that device actions are auditable.
- **US-NFR-006** — As a mobile user, I want basic offline/low-connectivity behavior, so that field entry is still usable.
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync
- **AC-12** — Activity/audit logs for permissions, device control, crop close, threshold change and ticket close

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-NFR-OPS/test-report.md`)

```markdown
# Test Report — TT-NFR-OPS: NFR – offline sync and audit log

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/activity-logs (pages taken from the case steps; check on the first run) · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 2)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-NFR-08 | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-nfr-08-turn-on-airplane-mode-and.png) [02](screenshots/02-nfr-08-turn-off-airplane-mode-wait.png) | |

## Step results

### 1. TC-NFR-08 · Reliability · P1 → …

Traces to: US-NFR-006, US-FD-001 · AC-11 · NFR-11

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of NFR – offline sync and audit log. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Turn on Airplane mode and enter 2 feeding records for P1. | Done with no error message; the screen shows the result of this action. | … | … | [01](screenshots/01-nfr-08-turn-on-airplane-mode-and.png) |
| 3 | Turn off Airplane mode, wait for sync, open the history in the app and on the web. | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | … | … | [02](screenshots/02-nfr-08-turn-off-airplane-mode-wait.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-NFR-OPS/`. | Met / Not met: … |

- **Video:** [video/TT-NFR-OPS.mp4](video/TT-NFR-OPS.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
