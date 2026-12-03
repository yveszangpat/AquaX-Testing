---
name: test-report-run
description: Run one AquaX test task (test-tasks/TT-*.md) by hand as an agent — web admin in a browser, iOS app in the Simulator, Android app in the emulator, API with curl — and produce test-reports/<Task-ID>/ (test-report.md, screenshots, video) through agent-results.json and tools/write-reports.py. Use when the user says "run TT-3188-01", "test task TT-SMOKE", "chạy test TT-…", "รันเทส TT-…", "retest bug …", "test the cases the scripts don't cover", or asks to fill the MANUAL / NOT AUTOMATED / NOT RUN rows of a report.
---

# test-report-run — run one test task and write its report

Input: a Task ID (`TT-3188-01`, `TT-SMOKE`), a case ID (`TC-3188-…`: run its task, that case only), or a bug ID to
retest (run the case the bug names). Add `android` to use the Android emulator folder.
Output: `test-reports/<Task-ID>/` (Android: `test-reports/android/<Task-ID>/`) as set out in
[test-reports/README.md](../../../test-reports/README.md), passing `python3 -I tools/report-lint.py <Task-ID>` with no ERROR.

Paths below are relative to the repository root (the folder with `test-tasks/` and `tools/`).

## Rules that are never broken

1. **Dev/UAT only.** Run against the environment and build in the env file, never production.
2. **Never change application code or data to make a case pass.** Seen a bug: record it, take the evidence, go on.
3. **Never invent a result.** Actual = what the screen, response or log showed (text in quotes, numbers, IDs).
   A step that could not be done, even by hand, is BLOCKED with the reason, never PASS.
4. **Log in yourself, keep credentials out of sight.** Accounts come only from `aquax-accounts.local.env`
   (test plan RSK-009), only on the Dev/UAT environment of `AQX_WEB_URL` / the build under test, never production.
   - App: `./tools/agent-login.sh app <code> [android]` logs in through Maestro; the password is never shown.
   - Web with Playwright: `./tools/agent-login.sh web <code>` saves `playwright/.auth/<ROLE>.json`; load it as storageState.
   - Web in a browser pane: type the test account from the env file; do not echo it anywhere.
   - Log in **before** starting the video. Never put a password, token, OTP or login email in chat, a report, a log
     or a screenshot; reports name data codes (O1, U1, T1). If a tool refuses to enter the credentials, ask the
     tester to log in and record that as a deviation.
   - `agent-login.sh` failed? Log in by hand at once (type the test account in the Simulator / emulator / browser),
     see rule 5.
5. **A script that cannot run is not a stop.** When a reusable step (`maestro/step.sh`, `tools/agent-login.sh`,
   a Playwright helper, `npm run data-reset`) fails or cannot start, do that step by hand right away and continue the
   case; do not ask first and do not mark the case BLOCKED because of the script. Add a `deviations` entry (step,
   error in one line). BLOCKED only when a hand run cannot do it either (no account, build, data, or Dev is down).
6. **Data-changing cases** (`@writes-data`, create/edit/delete/assign) only with dedicated test accounts, never the
   App Store demo accounts (risk RSK-010). Do not delete data that was there before the run; ask first.
7. **API calls** need the written permission in the test plan (Q-18). Without it the API case is BLOCKED.
8. **Bugs get IDs in the report** (`BUG-<TASK>-NN`, `OBS-…`, reuse + "(repeat)"; references/conventions.md).
   Add them to the team Bugs List (shared sheet) only when the user asks in this session; then fill `bugs_list_id`.
8. Everything for the run lives in the task's evidence folder. Test files the agent makes go in `test-data/`.

## Steps

### 1. Read the task file

**First, once per session: [references/token-saving.md](references/token-saving.md)** (how to read the task, look
at the screen and run steps with fewer tokens) **and [test-tasks/COMMON.md](../../../test-tasks/COMMON.md)** (the
parts that are the same in every task: standard preconditions, evidence rules, pass / fail). Then read the task
through the brief, not the whole file:

```bash
python3 -I tools/task-brief.py <Task-ID> --open --criteria      # add --android for the Android folder
```

It prints what the list below needs from the task file (which stays as it is). Open
`test-tasks/<Task-ID>-*.md` itself only when the brief misses something. What to note:
- header: Surface, Priority, Video (required or not), Depends on;
- **2. Preconditions** (build, how to prepare the device, accounts, log in before recording) and **3. Test data**
  (data codes with meaning and env keys; AQX_DATA_* the cases need);
- **4. Test steps (Cases)**: the case table, then **Steps per case** — numbered steps, each with its expected result
  and the exact V-code file name (`screenshots/NNa-V01-….png`; the last step uses `screenshots/NN-…png` /
  `attachments/NN-…json`). Use these names exactly;
- **5. Overall expected result** (pass when / if it fails), **6. Agent's mandatory tasks**, **7. Pass / Fail
  criteria** (done when) and **8. Traceability**.

Then open the existing report folder, if any:
- `results.json` and `test-report.md` show what is already decided. By default run only the cases that are still
  AGENT RUN (or NOT RUN / NOT AUTOMATED in an old report); there are no per-case scripts, every case is yours.
  Do not re-run PASS cases unless the user asks.
- Retest: the run replaces the folder contents and `Run` goes up by one (test-reports/README.md §1 rule 1). If the
  old evidence is not in git yet, ask whether to keep a copy outside the folder first.
- Real-iPhone cases (`manual/REAL-IPHONE-CASES.md`) cannot run on a simulator: leave them MANUAL.

### 2. Check the environment (stop, do not guess)

```bash
tools/preflight.sh                       # read-only: tools, env values, accounts, test data
```
- Web: `curl -s -o /dev/null -w "%{http_code}" "$AQX_WEB_URL"` answers 200/302.
- iOS: a Simulator is booted (`xcrun simctl list devices booted`) and the build under test is installed.
- Android: `adb devices` lists the emulator and the APK named by `AQX_ANDROID_APK` is installed.
- Record for the report: build (`AQX_BUILD`), environment (`AQX_ENV`), device / browser and version, viewport.
- Test at the URL in the task file's `URL` row (web pages / API base; the app has none). In a web recording the
  address bar shows that URL; open a page by typing that URL, so the video proves which environment was tested.
- Test plan §8 suspension (login fails, 2+ smoke flows fail, data leak across roles or farms, environment down):
  stop, tell the user, mark the remaining cases BLOCKED.

### 3. Start the recording

Create `screenshots/`, `video/` (and `attachments/` for API cases). Start the video **before** the first case and
keep it running to the result summary: `video/<Task-ID>.mp4`.
- iOS: `xcrun simctl io booted recordVideo test-reports/<Task-ID>/video/<Task-ID>.mp4` (stop with Ctrl+C / SIGINT).
- Android: `adb shell screenrecord` stops at 3 minutes; record 3-minute parts in a loop and list every part.
- Web: the URL must be visible. If the recorder shows only the page (headless, Playwright `recordVideo`, browser
  pane), add the URL badge from [references/conventions.md](references/conventions.md) and record that as a deviation.

Tools: whatever is available — the built-in browser or Claude in Chrome for the admin web, the iOS Simulator tool
or `xcrun simctl` for the app, `adb` for Android, `curl` for API. Note the tool in `device`.

### 4. Run each case in order

For each case (only the selected ones), follow its **Steps per case** table:
1. Switch to the account (data code) the case names (`tools/agent-login.sh`, see rule 4). Do the numbered steps exactly.
2. Take the V-code file of each step **when that step's expected result is (or is not) visible**, with the name from the task. A short-lived
   state (loading, toast) is captured before it goes. Extra shots: add a letter (`03b-…png`).
   Check the screen as text (`tools/screen-text.py`, web `ui-snapshot.mjs --brief`) and do not open the saved
   picture unless the case needs the eye (token-saving rules 2–4). Several app actions and their screenshots go in
   one call: `TASK=<Task-ID> ./maestro/step.sh do <<'EOF' … EOF`.
   - iOS: `xcrun simctl io booted screenshot test-reports/<Task-ID>/screenshots/<name>.png`
   - Android: `adb exec-out screencap -p > test-reports/android/<Task-ID>/screenshots/<name>.png`
3. API steps: save `{request: {method, url, headers (Bearer ***), body}, response: {status, body}}` as the named
   `attachments/….json`.
4. Check what the case is about, not only that "nothing crashed": role and data scope (an O1 account must not see
   another farm), Vietnamese wording, numbers and units, status colours, timestamps.
5. Write the case into `agent-results.json` **at once** (format: [references/agent-results.md](references/agent-results.md)):
   status, actual, **one `steps` entry per numbered step** (what each step showed, its result), bug draft.
   Do not keep results in memory until the end. At the end of the task also fill `environment`, `started` /
   `ended`, `summary`, `overall` (section 5 bullets) and `video_note`: the report follows the team's example layout
   (test-reports/README.md §5).

### 5. Finish the report

1. Stop the video after the last case.
2. Build the report:
   ```bash
   python3 -I tools/write-reports.py agent <Task-ID>                                   # iOS / web folder
   AQX_REPORTS="$PWD/test-reports/android" python3 -I tools/write-reports.py agent <Task-ID>   # Android folder
   ```
   It rewrites `test-report.md` from `agent-results.json`. Before it, make the media small for git:
   `./tools/shrink-media.sh <Task-ID>` (screenshots and video keep their names; a `.webm` becomes `.mp4`).
3. Check it:
   ```bash
   python3 -I tools/report-lint.py <Task-ID>          # add --android for the Android folder
   ```
   Fix every ERROR (in `agent-results.json` or the evidence, then re-run step 2). Do not edit `test-report.md`
   by hand: the next run of `write-reports.py` would overwrite it.
4. Look at the screenshots of every FAIL and BLOCKED case and at least two PASS cases (`./tools/peek.sh <png>
   <region>` and open the small copy); confirm each one shows what the Actual column says.

### 6. Hand over

Tell the user, briefly: task verdict and counts; each FAIL with its bug ID (severity, one line, evidence);
each BLOCKED with what it waits for (open question, data, account, bug); deviations; data the run left behind;
and the link to `test-reports/<Task-ID>/test-report.md`. Offer to add the new bugs to the team Bugs List (on the
user's yes: add the rows, put each row ID in `bugs_list_id`, re-run step 5.2). Results go into the RTM (§17.4)
through `test-report-summary`.
