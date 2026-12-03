# Same in every task — read once per session

The parts of the `TT-*` task files that are the same in every task are written here once. Each task file keeps every
section in the same order, with its own task-specific items in full, and a short line plus a link here for each
standard part. `<Task-ID>` stands for the task's ID (for example `TT-3187-01`). When a task file says something
different from this page, the task file wins.

## 2. Preconditions

### 2.1 iOS app

iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS
Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start,
data cleared).

### 2.2 Android app

Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with
`PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/<Task-ID>/`.

### 2.3 Accounts

Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used in
section 3 of the task.

### 2.4 Build

Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.

### 2.5 Dev / UAT only

Dev / UAT only, never production; never the App Store demo accounts.

### 2.6 Log in before the recording

Log in **before** the recording starts. The password goes from the env file straight to the app or browser and is
never shown.

- App task: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`).
- Web task: `./tools/agent-login.sh web <code>` (saved web session).
- A task with both uses both.

### 2.7 No script per case

No script per case: the agent does every step of section 4 by hand. A helper script that fails or cannot start is not
a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 6. Agent's mandatory tasks

Items 1 (report folder), 2 (video) and the folder tree / file table stay in full in each task file, because they
differ per task.

### 6.3 One file per V-code step

**Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing
the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases
table.

### 6.4 API steps

API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in
`attachments/`.

### 6.5 Report

Write `test-reports/<Task-ID>/test-report.md` with `tools/write-reports.py` in the layout of section 9
(test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with
screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill
`test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.

### 6.6 FAIL and BLOCKED

If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change
application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug)
→ **BLOCKED** with the reason; go on with the next case.

### 6.7 No secrets

Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/<Task-ID>/` holds the report,
  every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still
  complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the
  report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/<Task-ID>/test-report.md`.
- Every screenshot listed in section 6 of the task exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
