# Test evidence and reports — AquaX

Every test task `TT-*` in [../test-tasks/](../test-tasks/README.md) records its run in **one folder per test task**:

```text
test-reports/<Task-ID>/
```

A test task is `done` only when its folder exists, is complete, and holds evidence that matches the run described in its `test-report.md`. Reports are written during the run that produced them, never afterwards from memory.

## 1. Folder layout

```text
test-reports/TT-3197-01/
├── test-report.md                          # required — the report (template in §5)
├── screenshots/
│   ├── 01-access-01-t1-opens-p1-s-detail.png   # required — one per step listed in the task's Cases table
│   └── ...
├── agent-results.json                      # only when cases were run by hand (skill test-report-run)
├── attachments/
│   └── 04-access-04-t2-u1-call-the-command.json # API steps: request + response, token masked
└── video/
    └── TT-3197-01.mp4                      # required — the whole run
```

Android emulator runs (`maestro/run-android.sh`) use the same layout under `test-reports/android/<Task-ID>/`, so iOS and Android evidence never overwrite each other.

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
- **Every screenshot is embedded in `test-report.md`** with a caption naming the case and step it proves.

## 3. Video

- One recording per test task: `video/<Task-ID>.mp4`, continuous from before the first case to the result summary, no cuts.
- Required for every task that contains P0, smoke or integration cases (the task header says so); recommended for the rest.
- iOS: `xcrun simctl io booted recordVideo test-reports/<Task-ID>/video/<Task-ID>.mp4` (stop with Ctrl+C).
- Web: Playwright `recordVideo: { dir: 'test-reports/<Task-ID>/video/' }` (rename to `<Task-ID>.webm`/`.mp4`), plus a headed-browser screen recording when the URL bar must be visible.

## 4. Attachments (API and data evidence)

- Every API step saves `{ "request": {method, url, headers (masked), body}, "response": {status, body} }` as the `.json` named in the task.
- Use attachments only for evidence that is not a screen (API payloads, exported files, audit-log extracts).

## 5. `test-report.md` template

```markdown
# Test Report — <Task-ID>: <title>

- **Tester / agent:** … · **Date:** … · **Run:** 1
- **Build:** … · **Environment:** Dev / UAT · **Device / browser:** iPhone … (iOS …) / Chrome …
- **Accounts used:** data codes only (e.g. U1, T2) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED  (PASS n · FAIL n · BLOCKED n)
- **Video:** [video/<Task-ID>.mp4](video/<Task-ID>.mp4)

| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|---|
| 1 | TC-… | US-… · AC-… · FR-… | … | … | PASS | screenshots/01-… | |

## Evidence

![01 — TC-… step 1: <what it proves>](screenshots/01-….png)

## Bugs found

| Bug ID (Bugs List) | Case | Summary | Severity | Evidence |
|---|---|---|---|---|

## Blocked cases

| Case | Reason | Waiting for (OQ / bug / data) |
|---|---|---|

## Notes and deviations
```

## 6. Verdict rules

| Result | When |
|---|---|
| PASS | every step's actual result matches its expected result and all its evidence exists |
| FAIL | at least one step differs; the bug is logged in the team Bugs List and its ID is in the row |
| BLOCKED | cannot run (another bug, missing data, open BA question); reason recorded |

Task verdict: PASS only when every case is PASS; FAIL if any case is FAIL; otherwise BLOCKED.

**Automated runs set the verdicts.** After every `maestro/run.sh` and Playwright run, `tools/write-reports.py`
writes `test-report.md` with one row per case of the task file and its result:

| Script outcome | Result in the report |
|---|---|
| every script of the case passed and every evidence file exists | PASS |
| a script failed | FAIL (Actual = the failure message) |
| missing account, empty setting or test data, or a passing script did not save its evidence | BLOCKED (reason in the row) |
| draft script / real-iPhone case / not in this run | NOT AUTOMATED / MANUAL / NOT RUN (task verdict INCOMPLETE) |

Cases run by hand by an agent or a tester go into `agent-results.json` in the same folder (skill
`.claude/skills/test-report-run`); `python3 -I tools/write-reports.py agent <Task-ID>` merges them into the report.
A case with several results takes the worst (FAIL > BLOCKED > PASS > N/A), unless the agent entry has `supersedes`
with the reason. Check a folder with `python3 -I tools/report-lint.py <Task-ID>` before calling the task done.

The tester then only: checks each FAIL against the screenshots and video (app bug or wrong selector?), logs real
bugs and writes the Bug ID in the row, clears each BLOCKED, and tests MANUAL / NOT AUTOMATED cases by hand.
Results of both tools are kept in `results.json`, so a task with app and web cases gets one report.

## 7. Per-run checklist

- [ ] Build number and environment recorded
- [ ] Every case row has a result; every FAIL has a Bug ID; every BLOCKED has a reason
- [ ] Every screenshot named in the task exists and is embedded
- [ ] Video exists and covers the whole run
- [ ] No credentials, tokens or real personal data anywhere in the folder
- [ ] Results copied into the RTM (test plan §17.4)

## 8. Handing results back to the team

The repository is public, so only the **text results** go into git; screenshots, videos and attachments go into an
**evidence pack** in the team's private storage.

| File | Where |
|---|---|
| `test-report.md`, `results.json`, `agent-results.json` (per task, also `android/<Task-ID>/`) | git, one pull request per run |
| `screenshots/`, `video/`, `attachments/`, `maestro/`, `junit.xml`, `test-data/` | evidence pack (zip), never git |
| `_playwright-html/`, `_results/`, traces, `playwright/.auth/`, env file | nowhere: local only |

After a run:

```bash
python3 -I tools/report-lint.py <Task-ID> ...            # full check, with the media, before packing
./tools/pack-evidence.sh round1-tester-a <Task-ID> ...   # evidence-packs/<date>-<label>.zip + row in EVIDENCE-PACKS.md
# upload the zip to the team's private folder, paste its link into test-reports/EVIDENCE-PACKS.md
git switch -c qa/results-round1-tester-a
git add test-reports && git commit -m "Results round 1: <tasks>" && git push -u origin HEAD   # then open a pull request
```

The label names the round and a tester code, never a person's name. A reviewer who only pulled git checks the text
with `python3 -I tools/report-lint.py --all --catalog --text-only` (no media checks) and opens the evidence pack for
the screenshots. Reports name data codes only (O1, U1), never farm owners' real names or login e-mails: the text is
public.
