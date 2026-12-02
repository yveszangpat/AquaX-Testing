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
- **No stable selector → no script.** A case is scripted only when every element has a testID or a stable hook
  (`playwright/WEB-SELECTORS.md`); otherwise `tools/route-to-agent.py` hands it to the AI agent (`test-report-run`).
- **Script only what runs again and again; the agent runs the rest.** A script costs more tokens once and nothing
  per later run; an agent run costs tokens every time, so a script pays off after about 2–4 runs. Scripts: P0 cases,
  TT-SMOKE, regression cases, `[API]` cases. Agent (`agent-run`, reason in `SCRIPT-INDEX.md`): app P1 / P2 cases
  (570 routed on 2026-12-02), app-screen reactions to a slow / failing / wrong API answer, and cases where data must
  change during the case. Do not calibrate a script for an `agent-run` case. A P1 / P2 case that joins the regression
  set goes back with `route-to-agent.py <case> --back`; when the agent runs it, record the selectors / labels it
  used in `agent-results.json` notes so the script can be written later without reading the screen again.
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

A tester who cloned the repository starts with `START-HERE.md`. When the user asks to set up the machine, run
`./tools/setup.sh web` (Playwright + Chromium) and, for the Android app, `./tools/setup.sh android` (SDK, emulator,
AVD, Maestro; ~6 GB disk). Do not install on your own. When the user gives the APK from Dev: `./tools/setup.sh apk
<file>` (fills `AQX_ANDROID_APK` / `AQX_ANDROID_PACKAGE` in the env file when empty). Then `./tools/preflight.sh`. A
person still adds the passwords to `aquax-accounts.local.env` and the iOS build / Xcode.

## Which skill

| The user wants | Skill |
|---|---|
| Finish draft scripts: read the real screen, write steps and selectors, run until stable, fill `AQX_DATA_*` | `selector-calibrate` |
| Run the automated scripts (Maestro app flows, Playwright web / API) and read the result | `test-script-run` |
| Run cases by hand (no script yet, draft, script FAIL to confirm) in browser / Simulator / emulator | `test-report-run` |
| Check a report folder before calling a task done | `test-report-check` |
| Round summary, pass rates, bug register, Go / No-go | `test-report-summary` |
| Run everything until every case has a result (resumable across sessions), then hand the results back | `test-round-run` |

Usual order for a task: `selector-calibrate` (while the scripts are drafts) → `test-script-run` → `test-report-run` for the cases still NOT AUTOMATED / MANUAL / NOT RUN
and to confirm script FAILs → `test-report-check` → at the end of the round `test-report-summary`.

## Where things are

| Path | What |
|---|---|
| `maestro/run.sh`, `maestro/run-android.sh`, `maestro/flows/` | App runner and flows (most are `draft`) |
| `playwright/` (`tests/`, `pages/`, `fixtures/`, `support/`) | Web and API specs, Page Objects; run from `playwright/` |
| `playwright/support/locators.ts`, `playwright/WEB-SELECTORS.md`, `npm run selectors` | Web hooks without testIDs, and a health check of them |
| `tools/route-to-agent.py` | Hand cases with no stable selector to the agent (and `--back`) |
| `tools/agent-login.sh`, `playwright/scripts/ui-snapshot.mjs` | Log in as a data code; print a web page's roles / labels / testIDs |
| `playwright/playwright-automation-guide.md` | Team rules for writing Playwright tests |
| `tools/write-reports.py` | Writes `test-report.md` from Maestro, Playwright and `agent-results.json` |
| `tools/report-lint.py` | Checks report folders; `--all --catalog --json` for summaries |
| `TODO-READY.md` | Checklist (Thai) to make the repo clone-and-run ready, with who does what |
| `START-HERE.md`, `AGENTS.md` | Entry for a tester who cloned the repo; pointer for non-Claude agents |
| `tools/setup.sh` | Install tools on a new Mac: `web`, `android`, `apk <file>`, `all` |
| `tools/pack-evidence.sh`, `test-reports/EVIDENCE-PACKS.md` | Zip screenshots / videos / attachments for the team's private folder (not git) |
| `tools/preflight.sh`, `tools/stability.sh`, `tools/results-to-csv.py` | Pre-run check, flakiness check, CSV for the sheet |
| `SCRIPT-INDEX.md` | Every case → its script (or `manual`) |
| `manual/REAL-IPHONE-CASES.md` | Cases that need a real iPhone (push, camera, offline) |
| `test-reports/<Task-ID>/`, `test-reports/android/<Task-ID>/` | Results per task: text in git, media in evidence packs (`test-reports/README.md` §8) |
