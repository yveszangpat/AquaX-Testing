# AquaX testing

One repository for the test plan, the test tasks and the reusable test steps (evidence stays local). It combines the former
`AquaX-Testing-v2.1/` (plan, tasks, reports) and `AquaX-Testing-v2.1_runner-backup/` (scripts) on 2026-12-02.
What to do next, in order, and where the work stands: `NEXT-STEPS.md`.

Every case in `test-tasks/` (116 tasks, 1,109 cases) is run by the AI agent, one case at a time (skill
`test-report-run`); the 42 real-iPhone cases are run by a tester. **There is no script per case** (decided
2026-12-03). Playwright and Maestro hold only the steps that repeat across many cases: log in, start the app, open a
pond, save a web session, make test data, read a page's selectors. The agent calls them and does each case's own
steps itself. Accounts come from `aquax-accounts.local.env`; evidence goes to `test-reports/<Task-ID>/`.

| Path | What |
|---|---|
| `TestPlan_AquaX.md`, `AQX-TP-001_Checklist-Review_v2.1.xlsx` | Test plan and checklist review |
| `test-tasks/` | One file per test task (steps, expected results, evidence names) |
| `test-reports/` | Evidence and reports, one folder per task (git-ignored except README) |
| `maestro/`, `playwright/`, `tools/`, `manual/` | Reusable steps and tools (below) |
| `คู่มือการเทส.md` | Thai guide: how a case is run, and what a person must prepare |
| `.env.example` → `aquax-accounts.local.env` | Settings and accounts (the local file is secret, never commit it) |

## Getting started after cloning (เริ่มต้นหลังโคลน)

Git holds the code, the docs and `.env.example` only. Each person creates the rest on their own machine.
Not in git, on purpose: `aquax-accounts.local.env` (passwords), `playwright/.auth/` (saved sessions),
`node_modules/`, the iOS build, and the evidence in `test-reports/<Task-ID>/`.

**With an AI agent (recommended / แนะนำ):** open Claude Code in the folder and type anything. The agent runs
`tools/first-run.sh`, creates the env file, asks you only for the 4 test accounts and the build file (Mac: `.app`,
PC: `.apk`), then installs, checks and runs the whole round on its own (`START-HERE.md`). The steps below are what it
runs, for doing it by hand.

**0. One command (คำสั่งเดียวหลังโคลน)**

| Computer | Run | What it does |
|---|---|---|
| Mac, double-click | `start.command` (Finder) | Without the AI agent: creates the env file, asks for the test accounts (hidden) and for the build (drag the file into the window), then runs `tools/first-run.sh prepare` (everything in the next row + web tools, preflight, web logins) |
| Mac | `./start.sh` | Installs Homebrew, Java 17 and Maestro if missing, checks Xcode (opens the App Store page if it is not installed: it needs your Apple ID), downloads an iOS runtime and creates an iPhone simulator if there is none, opens the simulator it finds, installs `AQX_IOS_APP` |
| Mac, Android | `./start.sh android` | The same with the Android SDK, emulator and one AVD (`tools/setup.sh android`), installs `AQX_ANDROID_APK` |
| Windows | double-click `start.cmd` | Installs Java 17, Node, Python, the Playwright packages and Chromium (winget / npm), Maestro, the Android SDK, emulator and one AVD if missing, opens the emulator, installs `AQX_ANDROID_APK`. No iOS Simulator on Windows |

Safe to run again: every step skips what is already there. Only the Mac password, the Windows admin prompt and the
Apple ID for Xcode need a person.

**1. Tools (once / ติดตั้งครั้งเดียว)**

Shortcut: `./tools/setup.sh all` installs steps 1–2 for web, API and the Android emulator (no Android Studio
needed); `./tools/setup.sh apk <file>` checks the APK from Dev and fills its path in the env file. An AI agent runs
these when you ask ("ติดตั้งเครื่องมือให้หน่อย").

| To test | Needs |
|---|---|
| Web + API | Node 18+, Python 3 |
| Android app (optional) | Android Studio with SDK Platform-Tools, Android Emulator and one AVD; Java 17 and Maestro as for iOS |
| iOS app | Mac with Xcode and an iOS Simulator runtime, Java 17 (`brew install openjdk@17`), Maestro (`curl -fsSL "https://get.maestro.mobile.dev" \| bash`) |

**2. Packages** — run inside `playwright/` so the Playwright version matches the project:

```bash
cd playwright && npm ci && npx playwright install chromium
```

**3. Env file (สำคัญที่สุด) — do this first, before step 0**

Ask the AI agent "สร้างไฟล์ env" (create the env file), or run it yourself:

```bash
./tools/make-env.sh                        # creates aquax-accounts.local.env from .env.example, lists empty keys
./tools/make-env.sh from <file>            # or start from the file the QA lead sent
./tools/make-env.sh accounts               # the ONLY thing a tester fills in: logins, typed in a terminal (hidden)
./tools/make-env.sh login <<'EOF'          # or the agent writes the logins the tester typed in the chat
Admin <email> <password>                   #   one line per account: CODE EMAIL PASSWORD (Dev/UAT test accounts only)
EOF
./tools/make-env.sh missing                # what is still empty (names only)
./tools/make-env.sh sync                   # put the locked team values back (after a git pull)
./tools/setup.sh ios-app <file>            # Mac: then the iOS Simulator build from Dev (.app / .zip / .tar.gz, -sdk iphonesimulator)
start.cmd apk <file>                       # PC (Windows): the Android .apk from Dev instead (.zip ok, .aab refused)
```

Everything else is **locked**: every key with a value in `.env.example` (environment, API, build path and number,
test data names) is the team value set by the QA lead in git. `make-env.sh` copies it into each tester's file and
puts it back if it is changed; `set` refuses it. `set` is only for keys left empty in the template (e.g. the APK path).

- Passwords: ask the team in private. Never post them in a group chat or commit them. Typing the test-account
  logins in your own chat with the AI agent is allowed (Dev/UAT only); the agent writes them with `make-env.sh login`.
- `AQX_IOS_APP`: path to the Simulator build (`.app` or `.zip`) on your own machine. Get the build from Dev; it is not in git.
- `AQX_ANDROID_APK` (Android only): path to the `.apk` from Dev (an `.aab` does not install on an emulator).
- `AQX_API_BASE`, `AQX_BUILD`, `AQX_DATA_*`: same values as the rest of the team.

**4. Check (เช็คความพร้อม)** — fix every `[MISS]` line before running:

```bash
./tools/preflight.sh
```

**5. Run (รันเทส)** — ask the AI agent in this folder, e.g. "รัน TT-3188-01" (skill `test-report-run`), or a
whole round (skill `test-round-run`). The agent:

- logs in with the reusable steps (`./tools/agent-login.sh app O1`, `./tools/agent-login.sh web Admin`);
- does each case's steps by hand in the browser, the Simulator, the emulator or with `curl`, and saves the evidence;
- writes `test-reports/<Task-ID>/agent-results.json` and builds `test-report.md` with
  `python3 -I tools/write-reports.py agent <Task-ID>` (PASS / FAIL / BLOCKED / N/A per case).

Evidence stays on your machine; text results go back through git (`test-reports/README.md` §8).
Before a commit: `cd playwright && npm run check && npm run typecheck`. Full Thai guide: `คู่มือการเทส.md`.

## Reusable steps

| Step | Command | What it does |
|---|---|---|
| Prepare the device | `./maestro/step.sh prepare` (`PLATFORM=android` for the emulator) | Boots the Simulator / emulator and installs the build from the env file |
| App login | `./tools/agent-login.sh app <code> [android]` | Fresh start and login as a data code (O1, U1, T1, Admin …); password never shown |
| App fresh start | `./maestro/step.sh launch` | Clears app data and keychain, waits for the first screen |
| Open a pond | `./maestro/step.sh open-pond [POND_NAME=…]` | Farm tab → farm `AQX_DATA_FARM_NAME` → pond `AQX_DATA_POND_NAME` |
| No error on screen | `./maestro/step.sh assert-no-error` | Fails if an error message is shown |
| Web session | `./tools/agent-login.sh web <code>` | Saves `playwright/.auth/<ROLE>.json` to load as storageState (live token: never share) |
| Test data | `cd playwright && npm run data-reset` | Makes the `QA-` records the data-changing cases need, through the Admin web (idempotent) |
| API error / slow / timeout (app) | Mac: `./tools/net-fault.sh on "GET /api/…=500"` → run the case → `./tools/net-fault.sh off`. Windows: `tools\net-fault.cmd on "…=500"` (Android emulator; `-Target web` for browsers) | Proxies only the `AQX_API_BASE` host through mitmproxy and fakes a status, `delay:N`, `timeout` or `drop` on the matching calls; `hits` shows what was hit. Auto-off after 30 min. Dev / UAT only |
| Page selectors | `node playwright/scripts/ui-snapshot.mjs` | Prints a web page's roles, labels, testIDs and fields |
| Web hooks check | `cd playwright && npm run selectors` | Checks the stable web hooks in `support/locators.ts` on the current build |

Add a new step only when several cases repeat it: a Maestro file in `maestro/subflows/` (first line = a `#` comment
that says what it does) or a helper in `playwright/support/` / `pages/`. Never add a file per case.

## What is where

| Path | What |
|---|---|
| `SCRIPT-INDEX.md` | Every case (1,109) and who runs it: `agent` or `manual (real iPhone)` |
| `manual/REAL-IPHONE-CASES.md` | 42 cases a tester runs on a real iPhone (push, camera, offline, background) |
| `maestro/step.sh`, `maestro/subflows/` | Reusable app steps (above) |
| `playwright/support/`, `pages/`, `fixtures/` | Reusable web / API helpers: login (`webLogin`, `apiLogin`, `pageAs`), Dashboard Page Object, API client with evidence (`api.ts`, `api-world.ts`), page scan, Dashboard data reader |
| `playwright/tests/auth.setup.ts`, `tests/data-reset.spec.ts` | The only Playwright "tests": save a login session per role; make the test data |
| `tools/agent-login.sh` | Log in as a data code (app or web) |
| `tools/net-fault.sh` (Mac), `tools/net-fault.ps1` + `net-fault.cmd` (Windows), `tools/mitm/fault_rules.py` | Fake API errors / slow answers / timeouts for the app or browser (mitmproxy) |
| `tools/preflight.sh` | Lists what is still missing before a run (tools, env values, accounts, test data). Changes nothing |
| `tools/write-reports.py agent <Task-ID>` | Builds `test-report.md` from `agent-results.json` |
| `tools/report-lint.py` | Checks a report folder: every case has a row, verdict matches the rows, evidence and video exist, no password / token. `--all --catalog --json` feeds the round summary |
| `tools/results-to-csv.py` | Collects the agent results into `test-reports/_results/results-<date>.csv` for the test-case sheet |
| `tools/pack-evidence.sh`, `tools/setup.sh` | Optional zip of a run's media for someone without repo access; install tools on a new Mac |
| `tools/TESTID-REQUEST.md` | `testID` names to ask Dev for (make the reusable steps sturdier) |
| `.claude/skills/test-report-run` | Agent runs one task case by case and writes the report |
| `.claude/skills/test-round-run` | Agent runs a whole round, resumable across sessions |
| `.claude/skills/test-report-check`, `test-report-summary` | Review reports; Test Summary Report (IEEE 829 §7) |
| `CLAUDE.md`, `AGENTS.md`, `START-HERE.md`, `tools/first-run.sh` | Rules for the AI agent; entry for a tester who cloned the repo; automatic start |
| `manual/TEST-DATA-RESET.md` | What every data-changing case changes and how to put it back |
| `.github/workflows/pr-check.yml` | On every PR: `npm run check`, `typecheck`, `--list`, Python compile. No secret, never calls Dev |
| `NEXT-STEPS.md`, `TODO-READY.md` | Ordered next steps and progress |

Step-by-step for the parts a person must do (accounts, builds, test data, requests to Dev / BA): see
`คู่มือการเทส.md`.

Playwright layout follows the team guide (`playwright-automation-guide.md`): `pages/` Page Objects (locators and
actions only), `fixtures/index.ts` injects them, `tests/auth.setup.ts` logs in once per role and saves the session to
`playwright/.auth/` (git-ignored, holds live tokens). `npm run check` enforces the pre-commit checklist.

## History

Until 2026-12-02 the repo had a generated script for every case (808 Maestro flows, 91 Playwright spec files, of
which 20 flows and 145 tests were finished). On 2026-12-03 they were removed: an agent runs each case, and only the
repeated steps stay as scripts. The old scripts are in git history (commit before branch `qa/helpers-only`).
