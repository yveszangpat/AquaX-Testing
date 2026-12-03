# Token saving — read this before each task

Read it once per session (do not read it again if it is already in this conversation). Every rule keeps the
evidence and the results exactly as the task file asks; only what the agent *reads* gets smaller. Every agent turn
sends the whole conversation again, so less text read and fewer turns both count.

| # | Instead of | Do | Saves (about) |
|---|---|---|---|
| 1 | reading the whole task file (20–38 KB) | `python3 -I tools/task-brief.py <Task-ID> --open --criteria`: header, task-specific preconditions, test data, the open cases with their steps, expected results and V-code file names, section 5 bullets. Open the task file only when the brief misses something. What is the same in every task (standard preconditions, the standard items of section 6, section 7) is written once in `test-tasks/COMMON.md`: read it once per session; section 9 is in this skill | ~2/3 of the task text |
| 2 | a screenshot or the raw `maestro hierarchy` (~20,000 tokens) to see the app screen | `python3 -I tools/screen-text.py [--android] [--grep "Lưu\|Save"] [--ids]`: one line per visible text with its tap point | 95–99 % per look |
| 3 | the full web snapshot | `cd playwright && node scripts/ui-snapshot.mjs <path> --as <code> --brief [--scope "<css>"] [--grep …]` | most of the page dump |
| 4 | opening every evidence screenshot | save it to the file and **do not open it**. Open a picture only for a FAIL, a layout / colour / design check, or when the text cannot tell; then `./tools/peek.sh <png> top\|middle\|bottom\|x,y,w,h` and open the small copy it prints. Never open a video: `ffprobe` gives its length | 1,500 → 100–700 per picture |
| 5 | one command per tap | several app actions in one call: `TASK=<Task-ID> ./maestro/step.sh do <<'EOF'` with `- tapOn:`, `- inputText:`, `- assertVisible:`, `- takeScreenshot: <name>` lines (`PLATFORM=android` for the emulator; log in with `tools/agent-login.sh`, never inside `do`). Web: one short Playwright script per case, not one command per click | a turn per action |
| 6 | long command output | cut it: `\| tail -20`, `--reporter=line`, `grep -E "Error\|FAIL"`. API responses go to `attachments/…json`; print only the status and the fields the case checks | logs and JSON |
| 7 | results kept in the chat | write each case into `agent-results.json` at once; tell the user only the verdict line per task | repeated text |
| 8 | a long session over many tasks | one task per session, or `/clear` after each task (the report folder keeps the progress; `test-round-run` Step 0 resumes). A round run may give each task to a subagent that returns three lines | context re-sent every turn |
| 9 | re-reading and re-running | do not read `CLAUDE.md`, a skill or this file again in the same session; do not re-run PASS cases; read a file once and keep notes in `agent-results.json` (`notes`) | — |
| 10 | the biggest model for every case | when the tester chooses it: a smaller model or lower effort for routine cases, the bigger one for FAIL analysis and report checks | price per token |

Never save tokens on the evidence or the checks: every V-code file is still taken, every step still gets its own
Actual and Result, and a case is never marked PASS without looking at what it is about (text from rule 2 or 3 is a
real look; a guess is not).
