---
name: test-round-run
description: Run a whole AquaX test round end to end — set up, run every case by hand (no per-case scripts), check the reports, pack the evidence and hand the results back — until every case of every task has a result (PASS / FAIL / BLOCKED / N/A). Resumes where the last session stopped. Use when the user says "run everything", "run the whole round", "test all cases", "รันเทสทั้งหมด", "ทำให้ครบทุกเคส", "chạy toàn bộ test", or follows START-HERE.md.
---

# test-round-run — every case gets a result

Input: optional scope (`web`, `api`, `ios`, `android`, a list of Task IDs; default = everything the machine can run),
a pack label (`round1-<tester code>`, never a person's name), and whether data-changing cases may run.
Output: `test-reports/<Task-ID>/` for every task in scope, an evidence pack, a pull request with the text results,
and a short hand-over. A round is far bigger than one session: **the report folders are the progress**, so a new
session continues from them instead of starting again.

The rules of `CLAUDE.md` and of the skills this one calls apply unchanged (Dev/UAT only, no secrets anywhere, never
invent a result, never change the app or its data to make a case pass).

## Step 0 — where are we

```bash
python3 -I tools/report-lint.py --all --catalog --json > /tmp/aquax-round.json   # every task, MISSING if no folder
```
Count per task the cases still open (AGENT RUN, MANUAL; NOT RUN / NOT AUTOMATED in old reports) and tell the user in two lines:
tasks done / open, cases with a result / open. Continue with the first step that still has work.

## Step 1 — machine ready (once per machine)

0. Env file first: no `aquax-accounts.local.env` → `./tools/make-env.sh` (or `from <file>` from the QA lead); file
   exists → `./tools/make-env.sh sync` (locked team values from `.env.example`; never change them). Then ask the tester for the 4 test
   accounts: typed in the chat (`CODE email password` per line → `./tools/make-env.sh login <<'EOF' … EOF`, never
   repeat them) or with `./tools/make-env.sh accounts` in their own terminal ("accounts are in"). Check with
   `./tools/make-env.sh missing`. Then ask for the iOS Simulator build (`.app` from `-sdk iphonesimulator`,
   or `.zip` / `.tar.gz`) and run `./tools/setup.sh ios-app <file>`; an existing one: `./tools/setup.sh ios-app`.
   On a PC (Windows): the `.apk` instead (`.zip` ok, `.aab` refused) with `start.cmd apk <file>`, then `start.cmd`.
1. `./tools/preflight.sh`. For each `[MISS]`:
   - tools → `./tools/setup.sh web` / `android` (install only when the user asked to set up the machine);
   - APK from the user → `./tools/setup.sh apk <file>`;
   - passwords, `AQX_IOS_APP`, missing accounts (Q-19), `AQX_DATA_*` → only a person can fix: list them and ask.
2. Reusable steps ready: web sessions `./tools/agent-login.sh web <code>` for O1, Admin, MANAGER, TECHNICIAN;
   app device `./maestro/step.sh prepare` (`PLATFORM=android` for the emulator); test data
   `cd playwright && npm run data-reset` when data-changing cases may run.
3. Write down what this machine cannot run (no Xcode → no iOS; no APK → no Android). Those tasks are not skipped
   silently: they end as BLOCKED with that reason in Step 4.

## Step 2 — every case by hand (skill `test-report-run`), one task at a time

There are no per-case scripts: the agent runs each case itself and uses the reusable steps (`README.md` →
"Reusable steps") for login, app start, opening a pond and test data. Pick the next task with open cases from
Step 0's list (TT-SMOKE first, then P0 tasks, then P1, then P2). Run its cases with `test-report-run`, build the
report with `python3 -I tools/write-reports.py agent <Task-ID>`, check with `python3 -I tools/report-lint.py <Task-ID>`.
A reusable step that fails is done by hand at once (CLAUDE.md), never a reason to stop the round.
Then the next task. Data-changing cases only if allowed, with dedicated test accounts. Suspend and tell the user when
login fails or 2+ smoke cases fail on a build (test plan §8). Stop when the session runs low and say where the next
session continues (it re-reads Step 0).

## Step 3 — repeated work becomes a step

When the same sequence was done by hand in many cases (and will be again), propose a reusable step for it
(`maestro/subflows/` or `playwright/support/`); write it only when the user agrees. Never a script per case.

## Step 4 — close the cases that cannot run here

A case nobody can run in this round still gets a result, with the reason, in `agent-results.json`:

| Why | Result |
|---|---|
| Real-iPhone case (`manual/REAL-IPHONE-CASES.md`) and no person with an iPhone in this round | BLOCKED "needs a real iPhone (push / camera / offline); not run this round" |
| Missing account or data (Q-19, `AQX_DATA_*`) | BLOCKED "no account / data <code> (Q-19)" |
| Platform this machine cannot run (no Xcode, no APK) | BLOCKED "no <iOS build / APK> on the test machine" |
| BA confirmed out of scope | N/A with the BA answer |

Ask the user before closing MANUAL cases this way: a tester with an iPhone may still run them.
Done when Step 0 shows **no** MISSING / NOT RUN / NOT AUTOMATED / AGENT RUN / MANUAL left in scope.

## Step 5 — hand back (test-reports/README.md §8)

```bash
python3 -I tools/report-lint.py --all                   # no ERROR (fix the report, never the result)
./tools/pack-evidence.sh <label>                        # media zip + row in test-reports/EVIDENCE-PACKS.md
```
Tell the user to upload `evidence-packs/<zip>` to the team's private folder and give you the link; write it into
`test-reports/EVIDENCE-PACKS.md`. Then, with the user's yes: branch `qa/results-<label>`, commit `test-reports/`
(git takes only the text files), push, open a pull request. New bugs go into the team Bugs List only when the user
asks.

## Step 6 — summary

Skill `test-report-summary` for the round (pass rate per ticket, bug register, Go / No-go).
