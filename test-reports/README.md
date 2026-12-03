# Test evidence and reports — AquaX

Every test task `TT-*` in [../test-tasks/](../test-tasks/README.md) records its run in **one folder per test task**:

```text
test-reports/<Task-ID>/
```

A test task is `done` only when its folder exists, is complete, and holds evidence that matches the run described in its `test-report.md`. Reports are written during the run that produced them, never afterwards from memory.

## 1. Folder layout

```text
test-reports/TT-3197-01/
├── test-report.md                          # required — the report (layout in §5)
├── screenshots/
│   ├── 01-access-01-t1-opens-p1-s-detail.png   # required — one per step listed in the task's Cases table
│   └── ...
├── agent-results.json                      # only when cases were run by hand (skill test-report-run)
├── attachments/
│   └── 04-access-04-t2-u1-call-the-command.json # API steps: request + response, token masked
└── video/
    └── TT-3197-01.mp4                      # required — the whole run
```

Android emulator runs (`PLATFORM=android`) use the same layout under `test-reports/android/<Task-ID>/`, so iOS and Android evidence never overwrite each other.

Rules:

1. **One folder per test task.** A re-run replaces the contents and bumps `Run` in the report; never add `test-report-2.md`.
2. **Names come from the task file.** Use exactly the evidence names in the task's **Cases** table: `NN-<case>-<step>.png` / `.json`, `NN` = 01…99 in execution order.
3. **No residue.** No caches, databases, local env files or unrelated files in the folder.
4. **Redaction.** No passwords, tokens, OTPs, real personal data, or unrelated windows in any screenshot, video or attachment. Mask tokens as `Bearer ***`.

## 2. Screenshots

- One screenshot per step listed in the task file, taken when the expected result is (or is not) visible.
- Web: the browser URL bar must be visible (headed browser), or the report row states the URL.
- iOS Simulator: `xcrun simctl io booted screenshot test-reports/<Task-ID>/screenshots/<name>.png`
- Web (Playwright): `await page.screenshot({ path: 'test-reports/<Task-ID>/screenshots/<name>.png', fullPage: true })`
- **Every screenshot is linked in `test-report.md`** from the row of the case and step it proves (`[V01](screenshots/…)`).

## 3. Video

- One recording per test task: `video/<Task-ID>.mp4`, continuous from before the first case to the result summary, no cuts.
- Required for every task that contains P0, smoke or integration cases (the task header says so); recommended for the rest.
- iOS: `xcrun simctl io booted recordVideo test-reports/<Task-ID>/video/<Task-ID>.mp4` (stop with Ctrl+C).
- Web: Playwright `recordVideo: { dir: 'test-reports/<Task-ID>/video/' }` (rename to `<Task-ID>.webm`/`.mp4`), plus a headed-browser screen recording when the URL bar must be visible.

## 4. Attachments (API and data evidence)

- Every API step saves `{ "request": {method, url, headers (masked), body}, "response": {status, body} }` as the `.json` named in the task.
- Use attachments only for evidence that is not a screen (API payloads, exported files, audit-log extracts).

## 5. `test-report.md` layout

Written by `tools/write-reports.py` from `agent-results.json`; never by hand. Same structure as the team's example
report (one test case = header, deviations, step results, overall result, video, bugs, notes), with one section per
case because a task holds several cases.

```markdown
# Test Report — <Task-ID>: <title>

- **Tester / agent:** Claude Code (<model>), run for <tester code> · **Date:** 2026-12-03 (10:02–10:41, machine time) · **Run:** 1
- **Environment:** Dev · **Build:** 1.0.0 (…) · **Device:** iPhone 17 Pro Simulator (iOS 26.5) · macOS …, Xcode …, Maestro …
- **App URL:** https://… (web) / bundle `vn.aquax.app` (app)
- **Accounts used:** data codes only (e.g. U1, T2) — no credentials
- **Verdict:** FAIL — <one line: why> (PASS n · FAIL n · BLOCKED n)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-… | … | what the screen showed | **PASS** | [01](screenshots/01-….png) [V01](screenshots/01a-V01-….png) | |

## Step results

### 1. TC-… · Happy · P1 → **PASS**

Traces to: US-… · AC-… · FR-…

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | … | … | … | **PASS** | [V01](screenshots/01a-V01-….png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|

- **Video:** [video/<Task-ID>.mp4](video/<Task-ID>.mp4) — 4 min 12 s, 1170×2532, 30 fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
- To run again: …
```

## 6. Verdict rules

| Result | When |
|---|---|
| PASS | every step's actual result matches its expected result and all its evidence exists |
| FAIL | at least one step differs; the bug is logged in the team Bugs List and its ID is in the row |
| BLOCKED | cannot run (another bug, missing data, open BA question); reason recorded |

Task verdict: PASS only when every case is PASS; FAIL if any case is FAIL; otherwise BLOCKED.

**The agent sets the verdicts.** There are no per-case scripts (since 2026-12-03): the agent runs each case
(skill `.claude/skills/test-report-run`), writes `agent-results.json` in the task folder, and
`python3 -I tools/write-reports.py agent <Task-ID>` writes `test-report.md` with one row per case of the task file:

| What happened | Result in the report |
|---|---|
| the agent saw the expected result and every evidence file exists | PASS |
| the agent saw something else | FAIL (Actual = what was seen) |
| missing account, setting or test data, or a PASS without its evidence | BLOCKED (reason in the row) |
| BA confirmed out of scope | N/A |
| not run yet / real-iPhone case | AGENT RUN / MANUAL (task verdict INCOMPLETE) |

A case with several results takes the worst (FAIL > BLOCKED > PASS > N/A), unless an entry has `supersedes` with the
reason. Old reports may still hold Maestro / Playwright results (and NOT AUTOMATED / NOT RUN); they are read as
before. Check a folder with `python3 -I tools/report-lint.py <Task-ID>` before calling the task done.

The tester then checks each FAIL against the screenshots and video, logs real bugs and writes the Bug ID in the row,
clears each BLOCKED, and runs the MANUAL cases on a real iPhone.

## 7. Per-run checklist

- [ ] Build number and environment recorded
- [ ] Every case row has a result; every step has Actual and Result; every FAIL has a Bug ID; every BLOCKED has a reason
- [ ] Every screenshot named in the task exists and is linked from its step
- [ ] Video exists and covers the whole run
- [ ] No credentials, tokens or real personal data anywhere in the folder
- [ ] Results copied into the RTM (test plan §17.4)

## 8. Handing results back to the team

The repository is **private** (since 2026-12-03), so the whole task folder goes into git, as in the team's example
report: the report with its screenshots, video and API attachments. A reviewer opens `test-report.md` on GitHub and
clicks `[V01](screenshots/…)` or the video link.

| File | Where |
|---|---|
| `test-report.md`, `results.json`, `agent-results.json`, `screenshots/`, `video/`, `attachments/` (per task, also `android/<Task-ID>/`) | git, one pull request per run |
| `maestro/`, `junit.xml`, `test-data/` | local only (logs) |
| `_playwright-html/`, `_results/`, traces, `playwright/.auth/`, env file | nowhere: local only, never git |

Size: **every screenshot and video is made small before the commit** with `./tools/shrink-media.sh` (video:
H.264, at most 15 fps and 1600 px on the long edge, no sound, a few MB per minute; screenshot: at most 1600 px,
256-colour PNG, same file name). It runs again safely; `report-lint.py` warns about a video it has not done yet.
GitHub refuses a file over 100 MB. `report-lint.py` stops (ERROR) at 95 MB and warns at 50 MB: record the app
window only, at a normal resolution, and split a very long run into parts (`video/<Task-ID>-1.mp4`, `-2.mp4`).

After a run:

```bash
./tools/shrink-media.sh <Task-ID> ...                     # make screenshots and videos small (ffmpeg + pngquant)
python3 -I tools/write-reports.py agent <Task-ID>        # report again: video links with the new size
python3 -I tools/report-lint.py <Task-ID> ...            # no ERROR: evidence complete, no secret, no file too big
git switch -c qa/results-round1-tester-a
git add test-reports && git commit -m "Results round 1: <tasks>" && git push -u origin HEAD
gh pr create --fill                                       # one pull request per run
```

The label names the round and a tester code, never a person's name. Even in a private repository: no password,
token, OTP or login email in a screenshot, video or text; reports name data codes only (O1, U1). Look at the
screenshots before committing them: once pushed, a picture stays in the git history.
`tools/pack-evidence.sh` (zip of the media) is only for sending a run to someone without access to the repository.
