# AquaX testing — instructions for the AI agent

Test set for AquaX (shrimp-farm app): iOS app (iOS Simulator), Android app (Android emulator, same app cases; Q-14 still open), admin web, API.
Plan: `TestPlan_AquaX.md` (AQX-TP-001 v2.1, RTM in §17). Work packages: `test-tasks/TT-*.md` (116 tasks,
1,109 cases). Evidence and report rules: `test-reports/README.md`. Human guide (Thai): `คู่มือการเทส.md`.

## Rules (always)

- **Runs go to the Dev/UAT environment only** (`AQX_WEB_URL`, `AQX_API_BASE`, the build in `AQX_IOS_APP` /
  `AQX_ANDROID_APK`), never production. Run the tests without an extra approval step (new machine: the automatic start below).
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

## New machine (after git clone): automatic start

**Decided by the QA user on 2026-12-03:** after `git clone` the tester only opens the agent in the repository. The
agent does every step of the guide on its own, in this order, and asks the tester only for **(a) the 4 test
accounts, (b) the build file, (c) what an error says only a person can do** (Mac password / sudo, Apple ID or the
Xcode install, Windows administrator, a production-looking account). No "shall I install / run / continue?" between
the steps.

Claude Code runs `tools/first-run.sh status` at every session start (hook in `.claude/settings.json`); its output
shows the 5 steps and a `NEXT` line. **Act on `NEXT` in your first answer, whatever the first message is** (a
greeting, "start", "เริ่ม"), unless the user asks for something else. Other agents run `./tools/first-run.sh` first.
Answer the tester in their language; keep each question to what is needed.

1. **Env file** — missing → `./tools/make-env.sh` at once (`from <file>` when the tester has one from the QA lead);
   exists → `./tools/make-env.sh sync`. Every key with a value in `.env.example` (environment, API, `AQX_IOS_APP`,
   `AQX_BUILD`, `AQX_DATA_*`) is **locked**: `make-env.sh` writes the team value and `set` refuses it. Do not change a
   locked value; if it is wrong, the QA lead changes `.env.example` in git, then `sync`. `set` is only for keys empty
   in the template (e.g. `AQX_ANDROID_APK`).
2. **Accounts** — **Logins (decided by the QA user on 2026-12-03):** ask for the 4 test accounts (Admin O1 T1 U1;
   extra codes O2 T2 … from the BA). Offer both ways: type them in the chat, or `./tools/make-env.sh accounts` in
   their own terminal (more private; it ends with "accounts are in"). Chat lines go in at once with
   ```bash
   ./tools/make-env.sh login <<'EOF'
   Admin <email> <password>
   O1 <email> <password>
   EOF
   ```
   (quoted `'EOF'`, values on stdin, never as arguments of another command). Then never repeat, quote, summarise or
   mask-and-show a password or login email in the chat, a file, a report or a commit; say only "Admin: saved".
   Dev/UAT test accounts only: what looks like a production or personal account is not written; say why. Check with
   `./tools/make-env.sh missing` (key names only).
3. **Build** — right after the accounts, by machine (`first-run.sh` tells which):
   - **Mac:** the iOS Simulator build from Dev (`.app` made with `-sdk iphonesimulator`, or a `.zip` / `.tar.gz`
     with one) → `./tools/setup.sh ios-app <file>`: checks platform, bundle ID and version and puts it at the locked
     `AQX_IOS_APP`. An `.ipa` or a real-iPhone build is refused: the tester asks Dev for the simulator build; do not
     convert it. A version that differs from `AQX_BUILD` is a note for the QA lead, not a stop.
   - **PC (Windows):** the `.apk` (or a `.zip` with one; an `.aab` is refused) → `start.cmd apk <file>`. A Mac that
     also tests Android: `./tools/setup.sh apk <file>`.
   No build yet → do not wait: go on with step 4 and run web and API; app cases wait for the file.
4. **Prepare the machine, no questions** — `./tools/first-run.sh prepare`: env sync, `start.sh` (Homebrew, Java,
   Maestro, Xcode check, iOS Simulator and the build; on a PC `start.ps1`: Android SDK, emulator and the APK),
   `setup.sh web`, preflight, web sessions for Admin O1 U1 T1. Installing these tools is part of the start: do not
   ask. It goes on past a failed part and lists the failures at the end. Fix what you can (run the part again, the
   step by hand — rule "a script that cannot run is never a stop"); ask the tester only for what needs a person,
   then run `prepare` again. U1 / T1 without a web session is normal (no web access for those roles).
5. **The round, no questions** — skill `test-round-run` with these defaults unless the tester or the QA lead said
   otherwise: scope = everything this machine can run; data-changing cases allowed (Dev, dedicated test accounts,
   `data-reset` first); pack label `round1-<yyyymmdd>`; real-iPhone cases closed as BLOCKED with the reason
   (a tester with an iPhone may re-run them later); reusable steps written when many cases repeat them. It keeps
   going over sessions; a new session continues from Step 0.

**The end needs no stop:** the repository is private (since 2026-12-03), so the agent pushes the results branch
`qa/results-<label>` with the reports, screenshots and videos and opens the pull request itself; it never merges
(the QA lead does). New rows in the team Bugs List only when the user asks.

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
| `start.command`, `start.cmd` | Double-click start without the agent: Mac (env, accounts, build, prepare) / Windows (all tools incl. web, emulator, APK) |
| `tools/shrink-media.sh` | Make screenshots (≤ 1600 px, 256 colours) and videos (H.264, 15 fps) small before git; `setup.sh media` installs ffmpeg + pngquant |
| `tools/first-run.sh` | Automatic start after clone: `status` (session-start hook, NEXT step), `prepare` (tools, device, build, preflight, web sessions) |
| `tools/setup.sh` | Install tools on a new Mac: `web`, `android`, `apk <file>`, `ios-app <file>`, `all` |
| `tools/pack-evidence.sh`, `test-reports/EVIDENCE-PACKS.md` | Optional: zip a run's media for someone without access to the repository |
| `tools/preflight.sh`, `tools/results-to-csv.py` | Pre-run check, CSV for the sheet |
| `SCRIPT-INDEX.md` | Every case → `agent` or `manual (real iPhone)` |
| `manual/REAL-IPHONE-CASES.md` | Cases that need a real iPhone (push, camera, offline) |
| `test-reports/<Task-ID>/`, `test-reports/android/<Task-ID>/` | Results per task: report, screenshots, video, attachments, all in git (`test-reports/README.md` §8) |
