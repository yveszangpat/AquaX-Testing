---
name: test-report-check
description: Review AquaX test reports in test-reports/<Task-ID>/ (and test-reports/android/) — complete evidence for every case, working links, verdict consistent with the case rows, Bug ID on every FAIL, reason on every BLOCKED, video when required, no passwords or tokens — then check that the content is backed by the screenshots. Use when the user says "check the report for TT-3188-01", "review test reports", "is TT-SMOKE done", "kiểm tra report", "เช็ครีพอร์ต", or before a round summary.
---

# test-report-check — review test reports

Input: one or more Task IDs, `android <Task-ID>`, or nothing (every folder in `test-reports/`).
Output: findings per task, as ERROR / WARN / CONTENT, with the fix for each. Change nothing unless the user
agrees, and never change application code.

## Step 1 — machine checks

```bash
python3 -I tools/report-lint.py <Task-ID> …        # or --all; add --android for the Android folder
```

It checks, against the task file and test-reports/README.md:
- `test-report.md` exists, has a Verdict, and the Verdict matches the case rows (§7.1);
- every case of the task has one row and no unknown case has one; each result is a known value;
- PASS has every evidence file the task names; BLOCKED / N/A has a reason; FAIL has a Bug ID in the
  `BUG-/OBS-<TASK>-NN` form; bugs not yet in the team Bugs List are listed;
- every link resolves; every screenshot is linked from its step and named as in the task;
- a video exists (ERROR when the task says required, WARN otherwise), build and environment are recorded;
- no env-file password / token value, JWT or unmasked `Bearer` token in any text file (values are never printed),
  no login email, no `.env` or `.auth` file, no residue;
- `agent-results.json` is valid and not newer than the report.

## Step 2 — content checks (what the script cannot see)

Read `test-report.md` next to the task file:

1. **Coverage**: every numbered step of each case was done and has its own Actual and Result in "Step results"
   (none "not recorded"); no case was merged or skipped silently.
2. **Actual is observed**: quoted screen text, values, IDs, status codes — not a copy of Expected, not
   "as expected". (Reports from before 2026-12-03 may still hold script rows; there are no per-case scripts now.)
3. **Pictures match words**: open (Read) the screenshots of every FAIL and BLOCKED case and at least two PASS
   cases at random. The picture must show what Actual says, the right account / role, and the URL for web.
4. **Verdicts follow §7.1**: a wrong precondition is FAIL or BLOCKED with the reason, never PASS. App bug and
   test-data problem are told apart. An old script FAIL marked PASS by the agent needs `supersedes` with the reason.
5. **Severity is sane** ([../test-report-run/references/conventions.md](../test-report-run/references/conventions.md)):
   a data-scope leak, crash, lost data or shown secret is never Medium / Low.
6. **Duplicates**: the same problem in several tasks uses one bug ID ("(repeat)"), and one Bugs List row. When checking many tasks,
   group similar FAIL summaries to find them.
7. **Deviations declared**: simulated gestures, URL badge, tester-assisted login, non-empty data, different
   account — all listed under "Deviations from the preconditions / test data".
8. **Secrets in pictures**: no password field with visible text, token, OTP or real personal data in screenshots
   or video frames you looked at.
9. **7. Pass / Fail criteria** → *Done when* (task file): which conditions are met and which are not.

## Step 3 — report back

Short, per task:

```
TT-3188-01 — FAIL · PASS 6 · FAIL 1 · BLOCKED 1 · 1 bug (High, not in Bugs List yet)
  ERROR    (from the script) …
  WARN     …
  CONTENT  TC-3188-ACCESS-02: screenshot 02 shows the U1 header, Actual says T1 …
  → fix: …
```

End with: which reports are ready for the round summary, which need fixing, which need a re-run.
With the user's OK, fix only presentation: `agent-results.json` wording, missing links, a bug ID the tester has
logged, then re-run `python3 -I tools/write-reports.py agent <Task-ID>`. Changing a verdict or an Actual needs
evidence and the user's confirmation. Missing screenshots or video cannot be recreated: propose a re-run with
`test-report-run`.
