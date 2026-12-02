---
name: test-round-run
description: Run a whole AquaX test round end to end — set up, run every automated script, run the remaining cases by hand, check the reports, pack the evidence and hand the results back — until every case of every task has a result (PASS / FAIL / BLOCKED / N/A). Resumes where the last session stopped. Use when the user says "run everything", "run the whole round", "test all cases", "รันเทสทั้งหมด", "ทำให้ครบทุกเคส", "chạy toàn bộ test", or follows START-HERE.md.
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
Count per task the cases still open (NOT RUN, NOT AUTOMATED, AGENT RUN, MANUAL) and tell the user in two lines:
tasks done / open, cases with a result / open. Continue with the first step that still has work.

## Step 1 — machine ready (once per machine)

1. `./tools/preflight.sh`. For each `[MISS]`:
   - tools → `./tools/setup.sh web` / `android` (install only when the user asked to set up the machine);
   - APK from the user → `./tools/setup.sh apk <file>`;
   - passwords, `AQX_IOS_APP`, missing accounts (Q-19), `AQX_DATA_*` → only a person can fix: list them and ask.
2. Web sessions: `./tools/agent-login.sh web <code>` for O1, Admin, MANAGER, TECHNICIAN.
3. Write down what this machine cannot run (no Xcode → no iOS; no APK → no Android). Those tasks are not skipped
   silently: they end as BLOCKED with that reason in Step 4.

## Step 2 — automated scripts (skill `test-script-run`)

Run in this order; each command writes the reports itself. Long runs in the background.

| # | What | Command |
|---|---|---|
| a | API, read-only | `cd playwright && npx playwright test --grep @api` |
| b | Web, read-only (the rest) | `cd playwright && npx playwright test --grep @read-only --grep-invert @api` |
| c | Data-changing (only if allowed, dedicated test accounts) | `cd playwright && ALLOW_WRITE=1 npx playwright test --grep @writes-data` |
| d | iOS app | `./maestro/run.sh all` |
| e | Android app | `./maestro/run-android.sh all` |

After each: `python3 -I tools/report-lint.py --all` and sort FAILs into app bug / script problem as `test-script-run`
Step 4 says. A script problem is not fixed during the round: route the case to the agent
(`tools/route-to-agent.py <case> --reason "…"`) and run it by hand in Step 3. Suspend and tell the user when login
fails or 2+ smoke flows fail on a build (test plan §8).

## Step 3 — the rest by hand (skill `test-report-run`), one task at a time

Pick the next task with open cases from Step 0's list (P0 tasks first, then P1, then P2). Run its open cases with
`test-report-run`, merge with `python3 -I tools/write-reports.py agent <Task-ID>`, check with
`python3 -I tools/report-lint.py <Task-ID>`. Then the next task. Stop when the session runs low and say where the
next session continues (it re-reads Step 0).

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
