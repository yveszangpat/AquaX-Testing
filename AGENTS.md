# AGENTS.md — for AI agents other than Claude Code

This repository's agent instructions live in [CLAUDE.md](CLAUDE.md). Read it first and follow its rules exactly
(Dev/UAT only, no secrets in any output, never invent a result, never change the app or its data to make a case pass).

- **First thing in every session:** run `./tools/first-run.sh` and act on its `NEXT` line (CLAUDE.md "New machine":
  env file → ask for the 4 test accounts → ask for the build, `.app` on a Mac / `.apk` on a PC → `./tools/first-run.sh
  prepare` → the whole round, without asking in between; ask only when a step needs a person).
- Before each task: `.claude/skills/test-report-run/references/token-saving.md` (fewer tokens: `tools/task-brief.py`,
  `tools/screen-text.py`, `tools/peek.sh`, `./maestro/step.sh do`).
- New machine or a whole test round: [START-HERE.md](START-HERE.md); details of an open start step:
  `docs/setup/NEW-MACHINE.md`.
- Procedures are written as skills in `.claude/skills/<name>/SKILL.md`. Your tool does not load them on its own:
  open the one that fits and follow it step by step.

| The user wants | Read |
|---|---|
| Run everything until every case has a result (resumable) | `.claude/skills/test-round-run/SKILL.md` |
| Run a task case by case and write the report (there are no per-case scripts) | `.claude/skills/test-report-run/SKILL.md` |
| Check a report folder | `.claude/skills/test-report-check/SKILL.md` |
| Round summary | `.claude/skills/test-report-summary/SKILL.md` |
