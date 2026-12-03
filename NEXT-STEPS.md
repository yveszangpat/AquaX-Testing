# AquaX: next steps

Backlog for the people who maintain this test set. A tester who only runs the tests starts with `START-HERE.md`.
Answer the user in Thai. Read `CLAUDE.md` first: its rules apply to every step here. Rewritten 2026-12-03.

## Direction (2026-12-03) — read this first

- **No script per case.** The QA user decided that Playwright and Maestro hold only the steps that repeat across
  cases; the AI agent runs every case, case by case (skill `test-report-run`). The 808 per-case Maestro flows and 91
  Playwright spec files (145 finished tests, 20 finished flows) were removed on branch `qa/helpers-only`; they are in
  git history if a case ever needs its old script.
- Reusable steps that stay: `maestro/step.sh` (prepare, launch, open-pond, assert-no-error), `tools/agent-login.sh`
  (app / web login), `playwright/support/` + `pages/` + `fixtures/`, `tests/auth.setup.ts`,
  `tests/data-reset.spec.ts`, `playwright/scripts/ui-snapshot.mjs`. List: `README.md` → "Reusable steps".
- `SCRIPT-INDEX.md`: 1,067 cases `agent`, 42 `manual (real iPhone)`.

## Findings still open from the script runs (2026-12-02)

- BUG-318813-01 (COMMON-03): 8 section errors instead of one. OBS-318810-01 (Low): device section lists 4 of 5
  devices (BA question 8). Both are in `test-reports/<Task>/agent-results.json`, not in the team Bugs List.
- Questions for the lead, BA and Dev: `manual/QUESTIONS-TO-TEAM.md` (not sent).

## Next, in order

1. **Pilot one task with the agent** (`test-report-run`): TT-SMOKE, then TT-3188-01. Note every step that was done
   by hand in many cases; those are candidates for new reusable steps.
2. **New reusable steps only when they repeat** (propose to the user first): e.g. open a farm without a pond, open
   the Notification settings modal, an API token for a data code for `curl` cases. Put app steps in
   `maestro/subflows/`, web / API helpers in `playwright/support/`. Never a file per case.
3. **testIDs** (`tools/TESTID-REQUEST.md`): ask Dev for the login fields and main tabs, so the reusable steps do not
   depend on the label language.
4. **People items** (`TODO-READY.md` §2): missing accounts (Q-19), `AQX_DATA_*` names, iOS Simulator build and APK,
   private folder for evidence, test mailbox, written Q-18 confirmation.
5. **Real-iPhone cases** (user does this, not the agent): 42 cases in `manual/REAL-IPHONE-CASES.md` need a
   TestFlight build on a real iPhone. Only remind the user.
6. **Coverage check**: `python3 -I tools/report-lint.py --all --catalog` and summarise in Thai: requirements / AC
   without a case, cases without evidence names, duplicated case IDs.

## When you finish a step

- `cd playwright && npm run check && npm run typecheck` with 0 errors; `python3 -m py_compile tools/*.py`.
- Commit only when the user asks, on a `qa/<topic>` branch, merged by pull request. Never commit the env file or
  `playwright/.auth/`.
