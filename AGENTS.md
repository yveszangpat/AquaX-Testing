# AGENTS.md — for AI agents other than Claude Code

This repository's agent instructions live in [CLAUDE.md](CLAUDE.md). Read it first and follow its rules exactly
(Dev/UAT only, no secrets in any output, never invent a result, never change the app or its data to make a case pass).

- New machine or a whole test round: [START-HERE.md](START-HERE.md).
- Procedures are written as skills in `.claude/skills/<name>/SKILL.md`. Your tool does not load them on its own:
  open the one that fits and follow it step by step.

| The user wants | Read |
|---|---|
| Run everything until every case has a result (resumable) | `.claude/skills/test-round-run/SKILL.md` |
| Run the automated scripts of a task | `.claude/skills/test-script-run/SKILL.md` |
| Run cases by hand and write the report | `.claude/skills/test-report-run/SKILL.md` |
| Finish draft scripts / selectors | `.claude/skills/selector-calibrate/SKILL.md` |
| Check a report folder | `.claude/skills/test-report-check/SKILL.md` |
| Round summary | `.claude/skills/test-report-summary/SKILL.md` |
