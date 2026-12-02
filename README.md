# AquaX testing v2.1

One repository for the test plan, the test tasks and the scripts (evidence stays local). It combines the former
`AquaX-Testing-v2.1/` (plan, tasks, reports) and `AquaX-Testing-v2.1_runner-backup/` (scripts) on 2026-12-02.
What to do next, in order, and where the work stands: `NEXT-STEPS.md`.

Scripts for every case in `test-tasks/` (116 tasks, 1,109 cases, 1,207 evidence files).
They read the accounts from `aquax-accounts.local.env` and write the evidence to
`test-reports/<Task-ID>/` (set `AQX_ROOT=<path>` to use another test folder).

| Path | What |
|---|---|
| `TestPlan_AquaX.md`, `AQX-TP-001_Checklist-Review_v2.1.xlsx` | Test plan and checklist review |
| `test-tasks/` | One file per test task (steps, expected results, evidence names) |
| `test-reports/` | Evidence and reports, one folder per task (git-ignored except README) |
| `maestro/`, `playwright/`, `tools/`, `ci/`, `manual/` | Automated scripts and helpers (below) |
| `คู่มือการเทส.md` | Thai guide: part 1 manual testing, part 2 what a person must do for automation |
| `.env.example` → `aquax-accounts.local.env` | Settings and accounts (the local file is secret, never commit it) |

## Getting started after cloning (เริ่มต้นหลังโคลน)

Git holds the code, the docs and `.env.example` only. Each person creates the rest on their own machine.
Not in git, on purpose: `aquax-accounts.local.env` (passwords), `playwright/.auth/` (saved sessions),
`node_modules/`, the iOS build, and the evidence in `test-reports/<Task-ID>/`.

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

**3. Env file (สำคัญที่สุด)**

```bash
cp .env.example aquax-accounts.local.env
```

- Passwords: ask the team in private. Never post them in a group chat or commit them.
- `AQX_IOS_APP`: path to the Simulator build (`.app` or `.zip`) on your own machine. Get the build from Dev; it is not in git.
- `AQX_ANDROID_APK` (Android only): path to the `.apk` from Dev (an `.aab` does not install on an emulator).
- `AQX_API_BASE`, `AQX_BUILD`, `AQX_DATA_*`: same values as the rest of the team.

**4. Check (เช็คความพร้อม)** — fix every `[MISS]` line before running:

```bash
./tools/preflight.sh
```

**5. Run (รันเทส)**

- Web / API: `cd playwright && npx playwright test tests/<Task-ID>.spec.ts --headed`
- Android app: `./maestro/run-android.sh TT-SMOKE` (evidence in `test-reports/android/<Task-ID>/`)
- iOS app: `./maestro/run.sh TT-SMOKE`, or double-click `Run-AquaX-App-Tests.command` (if macOS blocks it: right-click > **Open** once)
- Result: `test-reports/<Task-ID>/test-report.md`, with PASS / FAIL / BLOCKED per case already set. Check the FAIL and BLOCKED rows.
- Evidence stays on your machine. Share reports with the team outside git (Drive, or the CI artifact in `ci/aquax-tests.yml`).

Before a commit: `cd playwright && npm run check && npm run typecheck`. Full Thai guide: `คู่มือการเทส.md`.

## What is where

| Folder | Tool | Cases | State |
|---|---|---|---|
| `maestro/flows/TT-SMOKE__*.yaml` | Maestro, iOS Simulator | 8 | Hand-written; SM-01 and SM-07 ready for the pilot run, the rest `draft` (labels to calibrate) |
| `maestro/flows/TT-*__*.yaml` (other tasks) | Maestro, iOS Simulator | 800 app cases | Generated drafts |
| `playwright/tests/<Task-ID>.spec.ts` | Playwright browser | 107 web cases | 11 P0 cases written and run on Dev 2026-12-02 (TT-3188-01/03/07/10/13, TT-3214-04/05, TT-NFR-SEC); the rest generated drafts |
| `playwright/tests/<Task-ID>.spec.ts` (`[API]` tests) | Playwright request | 171 cases with JSON evidence | Generated drafts |
| `manual/REAL-IPHONE-CASES.md` | Tester on a real iPhone | 42 cases | Checklist (push, camera, offline, background) |
| `SCRIPT-INDEX.md` | — | 1,109 rows | Every case and where its script is |
| `tools/parse.py`, `tools/generate.py` | Python | — | Generator that rebuilt the drafts from the task files |
| `tools/preflight.sh` | bash | — | Lists what is still missing before a run (tools, env values, accounts, test data, drafts). Changes nothing |
| `tools/stability.sh` | bash | — | Runs one Maestro task N times (default 3) and reports flows that fail only sometimes (flaky) |
| `tools/write-reports.py` | Python | — | Writes `test-reports/<Task-ID>/test-report.md` with PASS / FAIL / BLOCKED per case after every Maestro and Playwright run (called automatically) |
| `tools/write-reports.py agent <Task-ID>` | Python | — | Adds the cases an agent ran by hand (`agent-results.json`) to the same report, so script runs do not erase them |
| `tools/report-lint.py` | Python | — | Checks a report folder: every case has a row, verdict matches the rows, evidence and video exist, no password / token. `--all --catalog --json` feeds the round summary |
| `tools/results-to-csv.py` | Python | — | Collects Maestro `junit.xml` + Playwright JSON + agent results into `test-reports/_results/results-<date>.csv` for the test-case sheet |
| `CLAUDE.md` | — | — | Rules and skill choice for the AI agent (read automatically by Claude Code in this folder) |
| `tools/agent-login.sh` | bash | — | Logs an agent in as a data code: app through Maestro (password never shown), web as a saved Playwright session |
| `playwright/support/locators.ts` + `WEB-SELECTORS.md` | TypeScript | — | Web locators without testIDs (route, field id, `data-row-key`, column header, card); `npm run selectors` checks them on the current build (read-only) |
| `tools/route-to-agent.py` | Python | — | Cases with no stable selector go to the AI agent instead of a script (`SCRIPT-INDEX.md` → `agent`, tag `agent-run`); `--back` when Dev adds the testID |
| `playwright/scripts/ui-snapshot.mjs` | Node | — | Prints a web page's accessibility tree, `data-testid` list and form fields (logged in as a data code), to pick selectors from |
| `.claude/skills/selector-calibrate` | Claude Code skill | — | Agent finishes draft scripts against the real screen (role / label / text selectors, testID when present), runs them 3× and removes `draft`; fills `AQX_DATA_*` |
| `.claude/skills/test-script-run` | Claude Code skill | — | Agent runs the Maestro / Playwright scripts (preflight, `--list`, run, sorts each FAIL into app bug or script problem) |
| `.claude/skills/test-report-run` | Claude Code skill | — | Agent runs one task by hand (browser / Simulator / emulator / curl), saves evidence, writes `agent-results.json` and the report |
| `.claude/skills/test-report-check` | Claude Code skill | — | Agent reviews reports: `report-lint.py` plus a read of the screenshots against Actual |
| `.claude/skills/test-report-summary` | Claude Code skill | — | Agent writes the Test Summary Report (IEEE 829 §7): pass rates, coverage, bug register, exit criteria §7.4, Go / No-go |
| `tools/TESTID-REQUEST.md` | — | — | List of `testID` / `data-testid` names to ask Dev for, with every element the smoke flows use |
| `playwright/pages/DashboardPage.ts` | TypeScript | — | Owner Dashboard Page Object (sections, metrics, cards, drawer) |
| `playwright/support/scan.ts` | TypeScript | — | Read-only scan of the visible text of every admin page (wording and UI-quality cases) |
| `playwright/support/dashboard-data.ts` | TypeScript | — | Reads the owner Dashboard's own API responses while the page loads, to check data scope and the numbers on the page |
| `.github/workflows/pr-check.yml` | GitHub Actions | — | On every PR: `npm run check`, `typecheck`, `--list`, Python compile. No secret, never calls Dev |
| `manual/TEST-DATA-RESET.md` | — | — | What every data-changing case changes and how to put it back; open questions for Dev |
| `NEXT-STEPS.md` | — | — | Ordered next steps and progress, for the next session or agent |
| `ci/aquax-tests.yml` | GitHub Actions | — | CI template for full runs, not active until set up (คู่มือ ส่วนที่ 2 ข้อ 9) |

Playwright options: `WORKERS=3` runs read-only tests in parallel (checked on Dev 2026-12-02; data-changing runs
stay one at a time), `TRACE=1` keeps a trace of failed tests for debugging (holds live tokens: delete it after),
`pageAs(browser, code)` opens a second account in its own browser context.

Step-by-step for the parts a person must do (requests to Dev/BA, calibrating, finishing drafts, CI): see
`คู่มือการเทส.md`, part 2.

A case with both screenshots and JSON evidence has a UI script and an `[API]` test.

## What "generated draft" means

The task files describe most cases as scenarios ("Global on, category on, inside DND"), not as button presses,
and the docs do not name most buttons. So each generated script contains everything that can be known from the
task file, and stops there:

- logs in with the account of the data code in the steps (O1 → OWNER, U1/S1 → MANAGER, T1 → TECHNICIAN,
  Admin → ADMIN; other codes such as T2 → `AQX_T2_EMAIL`), defaulting to OWNER (app) or ADMIN (web);
- carries the steps, the expected result and the priority as comments;
- has a suggested `tapOn` / `getByText` line for every quoted label in the steps, e.g. "Thêm mới cho ăn";
- saves the evidence with exactly the names the task file asks for;
- **fails on purpose** with `NOT AUTOMATED YET: <case>` before the evidence step, so an unwritten script can
  never report PASS.

To finish a script: write the real steps, remove the failing line (`assertTrue ${false}` in Maestro,
`notAutomated()` in Playwright), remove the `draft` tag, run it once with a tester watching.

Tags: `draft` (not finished), `writes-data` (changes data: dedicated test accounts only, never App Store demo
accounts), `read-only`, `P0`/`P1`/`P2`. Drafts and data-changing scripts are skipped unless `INCLUDE_DRAFT=1` /
`ALLOW_WRITE=1`. Tags `writes-data` / `read-only` were guessed from verbs in the steps; 32 cases that only open,
close or look at screens were moved to `read-only` on 2026-12-02 (`manual/TEST-DATA-RESET.md`). Check the rest.

## Run

iOS app (Maestro, see `maestro/README.md`):

```bash
./maestro/run.sh TT-3216-03
```

Web and API (Playwright, once):

```bash
cd playwright && npm install && npx playwright install chromium
```

```bash
cd playwright && npx playwright test tests/TT-3188-03.spec.ts
```

Playwright layout follows the team guide (`playwright-automation-guide.md`): `pages/` Page Objects (locators and
actions only), `fixtures/index.ts` injects them (specs import `{ test, expect }` from `../fixtures`),
`tests/auth.setup.ts` logs in once per role and saves the session to `playwright/.auth/` (git-ignored, holds live
tokens), and `webLogin()` reuses it unless a case passes `{ fresh: true }` (login, session, token and password
cases). `npm run check` enforces the pre-commit checklist; CI runs it with `npm run typecheck`.

For a task with both kinds, run Maestro first: `maestro/run.sh` clears `test-reports/<Task-ID>/` before it starts.

## Verified (2026-12-01)

- `maestro check-syntax`: all 12 hand-written smoke files, plus one generated flow per task (96) and 12 flows with
  special characters in their names: all OK.
- `tsc --noEmit` passes; `playwright test --list` finds 278 tests in 89 files with drafts included, 0 without.
- Every one of the 1,191 evidence names outside TT-SMOKE is produced by exactly one script or listed in the
  manual checklist (smoke has its own 16).
- Nothing has run against the app, the web portal or the API yet.

## Regenerate after the task files change

Generated drafts are overwritten; hand-written TT-SMOKE flows are not touched. Do not regenerate over drafts you
have already finished, or move them first.

```bash
python3 -I tools/parse.py . /tmp/aquax-tasks.json && python3 -I tools/generate.py /tmp/aquax-tasks.json .
```
