---
name: test-report-summary
description: Combine AquaX test-reports/<Task-ID>/test-report.md files into a Test Summary Report (IEEE 829 §7) for a phase, a ticket or the whole round — pass rate for P0 / P1 per ticket, story and AC coverage, one bug register, exit criteria of the test plan §7.2 / §7.4 and suspension §8, Go / No-go — and optionally fill the RTM results table §17.4. Use when the user says "test summary report", "summarize results", "round summary", "can we submit to the App Store", "สรุปผลเทส", "tổng hợp kết quả test", "current bug list".
---

# test-report-summary — round summary

Input: scope — `all` (default), a phase (`Phase 0` … `Phase 4`), a ticket (`#3188`), or a list of Task IDs.
If the user does not say, use `all` and say so.
Output: `test-reports/_summary/<scope>-summary-<YYYY-MM-DD>.md`, a few lines in chat, and (with the user's OK)
the §17.4 rows of `TestPlan_AquaX.md`. The plan names `TEST_REPORT.md` as the round deliverable: copy the final
summary there when the user asks.

## Step 1 — collect

```bash
python3 -I tools/report-lint.py --all --catalog --json > "<scratchpad>/reports.json"
```

One entry per task folder (`platform` ios or android) plus every task without a folder (`verdict` MISSING).
Each has `task, title, ticket, phase, priority, surface, video_required, verdict, build, environment, date,
cases[{id, prio, verdict, bug, stories, ac, req}], bugs[], issues[]`. Compute every number with a short Python
script over this file; never count by hand.

Also read:
- `TestPlan_AquaX.md` §7 (pass / fail, entry and exit criteria), §8 (suspension), §9.1 (metrics),
  §15.2 (open questions), §17 (RTM; §17.0 coverage targets);
- `test-tasks/README.md` for the phase of each task;
- for each FAIL task: the Bugs found table and Actual of the report itself, to give the real reason;
- reports with an ERROR from the checker: include them but mark "report not up to standard" under Variances.

Android results are reported apart from iOS (Q-14: Android is not in the agreed scope unless the plan says so).

## Step 2 — bug register

- Collect bugs from every report. Same ID in several tasks: one row listing every case.
- Bugs with an empty Bugs List column are not in the team sheet yet: list them under "to be logged".
- Two IDs describing the same problem: one row, note "possible duplicate". Do not change IDs in reports.
- Status Open by default; Closed only when a later run of that case PASSes; "test-set problem" for bugs in test
  data or a task file.
- Order Critical → High → Medium → Low, then by ID.

## Step 3 — metrics and exit criteria

Metrics (§9.1), each with its denominator ("41 / 116 tasks run"):
- tasks and cases run / PASS / FAIL / BLOCKED / N/A / not run, per ticket and per group;
- pass rate for P0 and for P1, per ticket (§7.2: P0 100 %, P1 ≥ 95 % with no Critical / High among failures);
- story coverage and AC coverage: in-scope stories / AC with ≥ 1 executed case (PASS / FAIL / BLOCKED does not
  matter for coverage, NOT RUN does);
- BLOCKED share of the round (§8: above 30 % is a suspension condition) with what they wait for (Q-xx, accounts,
  data, bugs).

Exit criteria (§7.4), one row each: **Met / Not met / No evidence**:

| Criterion | Evidence |
|---|---|
| All P0 and P1 cases run and meet §7.2 | case verdicts by priority and ticket |
| No open Critical or High bug (or risk accepted) | bug register |
| 17 unclassified Bugs List rows classified by the BA | ask the user; otherwise "No evidence" |
| Every executed task has a complete folder and its §17.4 row | checker issues; §17.4 |
| TT-SMOKE 8 / 8 PASS on the build under test (§7.3, OBJ-004) | TT-SMOKE verdict and build |

Only criteria in the chosen scope; others: "outside this scope".

Recommendation:
- **Go**: every in-scope criterion Met.
- **Go with conditions**: only Medium / Low bugs open, or FAILs caused by test data; list each condition.
- **No-go**: an open Critical / High bug, a P0 case failing because of the app, TT-SMOKE not 8 / 8, or no
  evidence for a required task.

## Step 4 — write

Use [references/summary-template.md](references/summary-template.md). Every number from step 1; one line of
reason per FAIL task, no copied step tables; relative links to `../<Task-ID>/test-report.md`.
Re-run the counting script once after writing and compare. Then tell the user: recommendation, key numbers,
top Critical / High bugs, bugs still to log in the Bugs List, and the file link.

RTM §17.4: with the user's OK, fill PASS / FAIL / BLOCKED / Bugs per task row from the same data (do not touch
other columns). The summary is for the PM, BA and Dev; if the user wants to share it, offer to publish it as a page.
