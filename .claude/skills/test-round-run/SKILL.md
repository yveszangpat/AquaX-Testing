---
name: test-round-run
description: Run a whole AquaX test round end to end — set up, run every case by hand (no per-case scripts), check the reports, pack the evidence and hand the results back — until every case of every task has a result (PASS / FAIL / BLOCKED / N/A). Resumes where the last session stopped. Use when the user says "run everything", "run the whole round", "test all cases", "รันเทสทั้งหมด", "ทำให้ครบทุกเคส", "chạy toàn bộ test", follows START-HERE.md, or when `tools/first-run.sh` (session start) shows a NEXT step.
---

# test-round-run — every case gets a result

Input (all optional; do not ask for them, use the defaults of CLAUDE.md "New machine" step 5): scope (`web`, `api`,
`ios`, `android`, a list of Task IDs; default = everything the machine can run), pack label (default
`round1-<yyyymmdd>`, never a person's name), data-changing cases (default allowed, dedicated test accounts).
Output: `test-reports/<Task-ID>/` for every task in scope, a pull request with the reports, screenshots and videos,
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

0. The automatic start of CLAUDE.md "New machine": `./tools/first-run.sh` shows which of its steps is open. Env
   file (`./tools/make-env.sh`, or `sync` when it exists), then ask the tester for the 4 test accounts (chat →
   `./tools/make-env.sh login <<'EOF' … EOF`, never repeat them; or `./tools/make-env.sh accounts` in their
   terminal), then the build (Mac: Simulator `.app` → `./tools/setup.sh ios-app <file>`; PC: `.apk` →
   `start.cmd apk <file>`). These are the only questions of the start.
1. `./tools/first-run.sh prepare` (installs the tools, opens the device with the build, preflight, web sessions),
   without asking. For each failed part or `[MISS]`:
   - a tool or step that failed → run it again or do it by hand; install what is missing (`./tools/setup.sh web` /
     `android` / `maestro`) without asking;
   - Mac password / sudo, Apple ID or the Xcode install, Windows administrator → only a person: say exactly what to
     do, go on with the rest (web / API) meanwhile;
   - missing extra accounts (Q-19) or `AQX_DATA_*` → note them; their cases end BLOCKED in Step 4.
2. Reusable steps ready: web sessions `./tools/agent-login.sh web <code>` for O1, Admin, MANAGER, TECHNICIAN
   (done by `prepare`; again when a session expired); app device `./maestro/step.sh prepare` (`PLATFORM=android`
   for the emulator); test data `cd playwright && npm run data-reset` when data-changing cases may run.
3. Write down what this machine cannot run (no Xcode → no iOS; no APK → no Android). Those tasks are not skipped
   silently: they end as BLOCKED with that reason in Step 4.

## Step 2 — every case by hand (skill `test-report-run`), one task at a time

There are no per-case scripts: the agent runs each case itself and uses the reusable steps (`README.md` →
"Reusable steps") for login, app start, opening a pond and test data. Pick the next task with open cases from
Step 0's list (TT-SMOKE first, then P0 tasks, then P1, then P2). Run its cases with `test-report-run`, build the
report with `python3 -I tools/write-reports.py agent <Task-ID>`, check with `python3 -I tools/report-lint.py <Task-ID>`.
A reusable step that fails is done by hand at once (CLAUDE.md), never a reason to stop the round.
Then the next task: `/clear` first, or start it in a new session or a subagent that returns the verdict line only
(references/token-saving.md of `test-report-run`, rule 8). Data-changing cases only if allowed, with dedicated test accounts. Suspend and tell the user when
login fails or 2+ smoke cases fail on a build (test plan §8). Stop when the session runs low and say where the next
session continues (it re-reads Step 0).

## Step 3 — repeated work becomes a step

When the same sequence was done by hand in many cases (and will be again), write a reusable step for it
(`maestro/subflows/` or `playwright/support/`) without asking and list it in the hand-over. Never a script per case.

## Step 4 — close the cases that cannot run here

A case nobody can run in this round still gets a result, with the reason, in `agent-results.json`:

| Why | Result |
|---|---|
| Real-iPhone case (`manual/REAL-IPHONE-CASES.md`) and no person with an iPhone in this round | BLOCKED "needs a real iPhone (push / camera / offline); not run this round" |
| Missing account or data (Q-19, `AQX_DATA_*`) | BLOCKED "no account / data <code> (Q-19)" |
| Platform this machine cannot run (no Xcode, no APK) | BLOCKED "no <iOS build / APK> on the test machine" |
| BA confirmed out of scope | N/A with the BA answer |

Close them without asking; the hand-over lists them, so a tester with an iPhone may still run them later.
Done when Step 0 shows **no** MISSING / NOT RUN / NOT AUTOMATED / AGENT RUN / MANUAL left in scope.

## Step 5 — hand back (test-reports/README.md §8)

```bash
./tools/shrink-media.sh                                 # screenshots + videos not in git yet: made small
python3 -I tools/report-lint.py --all                   # no ERROR (fix the report, never the result; no file over 95 MB)
```
Without asking (the repository is private): branch `qa/results-<label>`, commit `test-reports/` (reports,
screenshots, videos, attachments; git leaves out the logs), push, open a pull request with `gh pr create`. Never
merge it: the QA lead reviews and merges. Before the commit, look at a sample of the screenshots for a visible
password, token or login email. New bugs go into the team Bugs List only when the user asks.

## Step 6 — summary

Skill `test-report-summary` for the round (pass rate per ticket, bug register, Go / No-go).
