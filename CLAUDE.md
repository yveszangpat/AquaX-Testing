# AquaX testing — instructions for the AI agent

Test set for AquaX (shrimp-farm app): iOS app, Android app (scope open, Q-14), admin web, API.
Plan: `TestPlan_AquaX.md` (AQX-TP-001 v2.1, RTM in §17). Work packages: `test-tasks/TT-*.md` (116 tasks,
1,109 cases). Evidence and report rules: `test-reports/README.md`. Human guide (Thai): `คู่มือการเทส.md`.

## Rules (always)

- **Runs go to the Dev/UAT environment only** (`AQX_WEB_URL`, `AQX_API_BASE`, the build in `AQX_IOS_APP` /
  `AQX_ANDROID_APK`), never production. Run the tests when asked; no extra approval step.
- **Accounts only from `aquax-accounts.local.env`, only on Dev/UAT, never production.** Log in with
  `tools/agent-login.sh` (app: password never shown; web: saved Playwright session) or type the test account in the
  browser. Never print, copy or commit the env file or `playwright/.auth/` (live tokens). No password, token, OTP or
  login email in a report, log, chat or screenshot; reports name data codes (O1, U1, T1). Log in before recording.
- **Never change application code or data to make a case pass. Never invent a result**: not run = BLOCKED / NOT RUN.
- Data-changing cases only with dedicated test accounts, never the App Store demo accounts (RSK-010).
  API calls on Dev: allowed (Q-18 approved by the QA user in chat on 2026-12-02; written Dev / PM confirmation still
  recommended); still Dev/UAT only, test accounts only. Rules and safe probes in `playwright/API-TESTS.md`.
- **No script per case. Every case is run by the agent, case by case** (skill `test-report-run`; real-iPhone cases
  by a tester, `manual/REAL-IPHONE-CASES.md`). Decided by the QA user on 2026-12-03; replaces the 2026-12-02 rule
  "script P0, smoke, regression and [API] cases". Playwright and Maestro hold **only steps that repeat across
  cases** (`README.md` → "Reusable steps": `maestro/step.sh`, `tools/agent-login.sh`, `playwright/support/`,
  `pages/`, `tests/auth.setup.ts`, `tests/data-reset.spec.ts`). Add a step only when several cases repeat it; never
  add a Maestro flow, a spec file or a test per case. A failed step is not a failed case: look at the screen.
  Record in `agent-results.json` notes the labels / selectors you used, so the next run is faster.
- **A script that cannot run is never a stop: the agent does that step itself, at once** (decided by the QA user on
  2026-12-03). If `maestro/step.sh`, `tools/agent-login.sh`, a Playwright helper or `data-reset` fails or cannot
  start (tool missing, label changed, Maestro / Playwright error, timeout), do the same step by hand in the
  Simulator, emulator, browser or with `curl`, and go on with the case. Do not ask first, and do not mark the case
  BLOCKED because of the script. Note it in `agent-results.json` → `deviations` (which step, the error in one line)
  and fix or report the step after the task. Login by hand: type the test account from the env file into the app or
  browser on Dev/UAT, before the recording starts, never shown in chat, logs or screenshots. BLOCKED stays only for
  what a hand run cannot fix either: no account, no build, no test data, environment down.
- Bugs get report IDs `BUG-<TASK>-NN` / `OBS-<TASK>-NN` (reuse + "(repeat)"). The team Bugs List is a shared
  sheet: add rows only when the user asks in the session, then record the row ID as `bugs_list_id`.
- **One session edits this folder at a time, on its own branch.** Never commit to `main`: create a branch
  (`qa/<topic>`), push it and merge with a pull request. Before editing, run `git status` and check that no other
  session changed files in the last minutes; if one did, stop and ask the user. (On 2026-12-02 two sessions edited
  the same specs and one overwrote the other. GitHub branch protection is not available on this free private repo;
  `.github/workflows/pr-check.yml` checks every PR instead.)
- **Playwright traces hold live tokens and typed passwords.** Trace is off unless `TRACE=1`; never attach a trace to
  a bug, report or chat, and delete it after debugging. `tools/report-lint.py` fails on any trace with a secret.
- **Data scope is checked on the backend's real data**, never on data injected into a response: the page is not the
  place that filters scope. Use `playwright/support/dashboard-data.ts` (the page's own API calls) or `[API]` tests.

## New machine (after git clone)

A tester who cloned the repository starts with `START-HERE.md`.

**First step, before `start.sh`, setup, preflight or any run: the env file.** If `aquax-accounts.local.env` is
missing, create it at once with `./tools/make-env.sh` (from `.env.example`; `./tools/make-env.sh from <file>` when the
user has a file from the QA lead). Every key with a value in `.env.example` (environment, API, `AQX_IOS_APP`,
`AQX_BUILD`, `AQX_DATA_*`) is **locked**: `make-env.sh` writes the team value and `set` refuses it. Do not change a
locked value; if it is wrong, tell the user that the QA lead changes `.env.example` in git, then run
`./tools/make-env.sh sync`. Run `sync` at the start of every round. `set` is only for keys left empty in the template
(e.g. `AQX_ANDROID_APK`). **Logins (decided by the QA user on 2026-12-03):** ask the tester for the 4 test accounts (Admin O1 T1 U1; extra
codes O2 T2 … from the BA). Offer both ways: type them in the chat, or `./tools/make-env.sh accounts` in their own
terminal (more private). When the tester types them in the chat, write them at once with
```bash
./tools/make-env.sh login <<'EOF'
Admin <email> <password>
O1 <email> <password>
EOF
```
(quoted `'EOF'`, values on stdin, never as arguments of another command). Then never repeat, quote, summarise or
mask-and-show a password or login email in the chat, a file, a report or a commit; say only "Admin: saved".
Dev/UAT test accounts only: if the tester gives what looks like a production or personal account, do not write it
and say why. Check with `./tools/make-env.sh missing` (key names only). The terminal way ends with "accounts are in".
**Then the iOS build:** right after the accounts are in, ask the tester for the Simulator build from Dev (`.app` made
with `-sdk iphonesimulator`, or a `.zip` / `.tar.gz` with one) and run `./tools/setup.sh ios-app <file>`: it checks
platform, bundle ID and version and puts it at the locked `AQX_IOS_APP`. An `.ipa` or a real-iPhone build is refused:
tell the user to ask Dev for the simulator build; do not try to convert it. A version that differs from `AQX_BUILD`
is a warning for the QA lead, not a stop. No file yet → iOS cases wait; web, API and Android can go on.
**On a PC (Windows) the APK instead of the .app** (no iOS Simulator there): ask for the `.apk` from Dev (or a `.zip`
with one; refuse an `.aab`) and run `start.cmd apk <file>` (PowerShell: checks it, copies it to
`builds\android\AquaX.apk`, writes `AQX_ANDROID_APK`), then `start.cmd`. A Mac testing Android: `./tools/setup.sh apk <file>`.

When the user asks to set up the machine, run
`./tools/setup.sh web` (Playwright + Chromium) and, for the Android app, `./tools/setup.sh android` (SDK, emulator,
AVD, Maestro; ~6 GB disk). Do not install on your own. When the user gives the APK from Dev: `./tools/setup.sh apk
<file>` (fills `AQX_ANDROID_APK` / `AQX_ANDROID_PACKAGE` in the env file when empty). Then `./tools/preflight.sh`. A
person still adds the passwords to `aquax-accounts.local.env` and the iOS build / Xcode.

## Which skill

| The user wants | Skill |
|---|---|
| Run one task, case by case, in browser / Simulator / emulator / curl, and write the report | `test-report-run` |
| Check a report folder before calling a task done | `test-report-check` |
| Round summary, pass rates, bug register, Go / No-go | `test-report-summary` |
| Run everything until every case has a result (resumable across sessions), then hand the results back | `test-round-run` |

Usual order for a task: `test-report-run` → `test-report-check` → at the end of the round `test-report-summary`.

## Where things are

| Path | What |
|---|---|
| `maestro/step.sh`, `maestro/subflows/` | Reusable app steps (prepare device, launch, open pond, no-error check) |
| `playwright/` (`support/`, `pages/`, `fixtures/`, `tests/auth.setup.ts`, `tests/data-reset.spec.ts`) | Reusable web / API helpers, login sessions, test data; run from `playwright/` |
| `playwright/support/locators.ts`, `playwright/WEB-SELECTORS.md`, `npm run selectors` | Web hooks without testIDs, and a health check of them |
| `tools/net-fault.sh` (Mac / iOS Simulator), `tools/net-fault.cmd` (Windows / Android emulator or browser) | Fake API error / slow / timeout for a case: `on RULE` → run the case → `off` (always). Rule `[METHOD ]PATH_REGEX=500\|delay:8\|timeout\|drop`; `hits` = evidence of what was faked |
| `tools/agent-login.sh`, `playwright/scripts/ui-snapshot.mjs` | Log in as a data code; print a web page's roles / labels / testIDs |
| `playwright/playwright-automation-guide.md` | Team rules for writing Playwright tests |
| `tools/write-reports.py agent <Task-ID>` | Writes `test-report.md` from `agent-results.json` |
| `tools/report-lint.py` | Checks report folders; `--all --catalog --json` for summaries |
| `TODO-READY.md` | Checklist (Thai) to make the repo clone-and-run ready, with who does what |
| `START-HERE.md`, `AGENTS.md` | Entry for a tester who cloned the repo; pointer for non-Claude agents |
| `tools/setup.sh` | Install tools on a new Mac: `web`, `android`, `apk <file>`, `all` |
| `tools/pack-evidence.sh`, `test-reports/EVIDENCE-PACKS.md` | Zip screenshots / videos / attachments for the team's private folder (not git) |
| `tools/preflight.sh`, `tools/results-to-csv.py` | Pre-run check, CSV for the sheet |
| `SCRIPT-INDEX.md` | Every case → `agent` or `manual (real iPhone)` |
| `manual/REAL-IPHONE-CASES.md` | Cases that need a real iPhone (push, camera, offline) |
| `test-reports/<Task-ID>/`, `test-reports/android/<Task-ID>/` | Results per task: text in git, media in evidence packs (`test-reports/README.md` §8) |
