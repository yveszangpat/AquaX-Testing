---
name: test-script-run
description: Run the AquaX automated scripts for a test task and read the result — Maestro flows on the iOS Simulator or Android emulator (maestro/run.sh) and Playwright web / API specs (playwright/) — then hand over FAILs, BLOCKEDs and not-automated cases. Use when the user says "run the scripts for TT-SMOKE", "run Maestro", "run Playwright", "run the P0 web tests", "stability check", "รันสคริปต์", "รัน Maestro / Playwright", "chạy script", or "run TT-… automatically". For cases with no script, use test-report-run instead.
---

# test-script-run — run Playwright and Maestro, then read the result

Input: Task IDs (`TT-SMOKE`, `TT-3188-01`), a set (`P0`, `read-only`, `all`), a platform (`ios` default,
`android`, `web`), and options the user names (include drafts, data-changing flows, all browsers, stability).
Output: `test-reports/<Task-ID>/test-report.md` written by the scripts, checked with `tools/report-lint.py`,
and a short hand-over. Commands run from the repository root unless they say `cd playwright`.

## Rules

1. **Dev/UAT only.** Run against the environment and build in the env file, never production.
2. **Never print the env file** or any password / token. Read settings only through the scripts.
3. **Data-changing flows** (`ALLOW_WRITE=1`, `@writes-data`) only when the user asks and only with dedicated test
   accounts, never the App Store demo accounts (RSK-010).
4. **Draft scripts** (`INCLUDE_DRAFT=1`) end with "NOT AUTOMATED YET"; run them only to calibrate selectors.
5. **Never edit a script or the app to turn a FAIL into a PASS** during a run. Fixing a selector is a separate,
   reviewed change (คู่มือ ส่วนที่ 2 ข้อ 5–6).
6. Long runs (`all`, stability, all browsers) go in the background; do not poll in a loop.

## Step 1 — check before running (these run no test)

```bash
./tools/preflight.sh                      # tools, env values, accounts, test data, drafts; changes nothing
./maestro/run.sh --list                   # tasks and flows Maestro would run
cd playwright && npm run list             # Playwright tests that would run (setup + specs)
cd playwright && npm run check && npm run typecheck   # spec rules and TypeScript
```
Stop and tell the user when preflight reports a blocking problem (missing `AQX_IOS_APP`, `AQX_WEB_URL`, account,
Maestro / Java / Xcode). With no non-draft test for the task, there is nothing to run automatically: say so and
offer `test-report-run`.

## Step 2 — pick the command

| What | Command |
|---|---|
| App, iOS Simulator | `./maestro/run.sh TT-SMOKE TT-3187-01` (`all` for every task) |
| App, Android emulator | `./maestro/run-android.sh TT-SMOKE` (needs `AQX_ANDROID_APK`, Q-14) |
| App, a given device | `DEVICE="iPhone 16" ./maestro/run.sh TT-SMOKE` |
| Web + API, one task | `cd playwright && npx playwright test tests/TT-3188-01.spec.ts` |
| Web + API, by tag | `cd playwright && npm run test:p0` · `npm run test:read-only` · `npx playwright test --grep @P1` |
| Web + API, everything | `cd playwright && npm test` |
| Other browsers (§6.10) | `cd playwright && npm run test:all-browsers` |
| Watch it run | add `HEADED=1` (Playwright) · Maestro always shows the Simulator |
| Stability (before trusting a script) | `./tools/stability.sh TT-SMOKE 3` · `cd playwright && npm run stability -- tests/TT-3188-01.spec.ts` |

Options: `ALLOW_WRITE=1` adds data-changing tests, `INCLUDE_DRAFT=1` adds drafts, `NO_VIDEO=1` / `SKIP_INSTALL=1`
for Maestro, `ENV_FILE=<path>` when the accounts file is elsewhere. Playwright logs in once per role in the
`setup` project and reuses the session (`playwright/.auth/`, live tokens: never share or commit).

## Step 3 — run

Run the command, show the user the last lines (pass / fail counts, report path). Both runners call
`tools/write-reports.py` at the end, which writes PASS / FAIL / BLOCKED per case into each task's `test-report.md`
and keeps earlier agent results (`agent-results.json`).

If the run stops before a report (tool missing, simulator does not boot, login fails in `setup`): report the error
line, do not retry blindly more than once, and mark it as an environment problem, not an app FAIL.
Test plan §8: login fails or 2+ smoke flows fail on a build → suspend and tell the user.

## Step 4 — read the result

```bash
python3 -I tools/report-lint.py TT-SMOKE                 # add --android for the emulator folder
```
Then, per task, open `test-reports/<Task-ID>/test-report.md` and sort the cases:

| Result | What to do |
|---|---|
| PASS | nothing; if marked flaky, propose a stability run before trusting it |
| FAIL caused by a selector that has no stable hook | do not patch it with text / CSS: `python3 -I tools/route-to-agent.py <case> --reason "…"` and run the case with `test-report-run` |
| FAIL | open its screenshot (and the Maestro log / Playwright trace in `test-reports/_playwright-output`). Decide: **app bug** (screen shows the wrong thing → give it a `BUG-<TASK>-NN` ID: add a note entry `{"case", "bug"}` plus a `bugs[]` row in `agent-results.json`, then `python3 -I tools/write-reports.py agent <Task-ID>`; see `test-report-run/references/conventions.md`) or **script problem** (element not found, timing, wrong label → note it for the selector fix, not a bug) |
| BLOCKED | name what it waits for: account (Q-19), test data (`AQX_DATA_*`), setting, missing evidence |
| AGENT RUN | no stable selector, so no script by design (`tools/route-to-agent.py`); run with `test-report-run` |
| NOT AUTOMATED / MANUAL / NOT RUN | no automated verdict; offer `test-report-run` for these cases (agent by hand; MANUAL needs a real iPhone) |

Web failures: `cd playwright && npm run report` opens the HTML report; `npx playwright show-trace <trace.zip>`
for a step-by-step replay.

## Step 5 — hand over

Tell the user, briefly: what ran (command, build, device), per task the verdict and counts, each FAIL with
"app bug" or "script problem" and its evidence, each BLOCKED with what it waits for, cases left for a hand run,
and the report links. Next steps: add the new bugs to the team Bugs List (the agent does it on the user's yes), fix
selectors in a separate change, `python3 -I tools/results-to-csv.py` for the test-case sheet, and
`test-report-summary` at the end of the round.
