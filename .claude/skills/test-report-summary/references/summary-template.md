# Test Summary Report — template (IEEE 829 §7)

````markdown
# Test Summary Report — AquaX <scope> (AQX-TP-001 v2.1)

- **Report ID:** AQX-TSR-<YYYYMMDD>-<scope> · **Date:** YYYY-MM-DD · **Prepared by:** <agent / tester>
- **Build(s):** … · **Environment:** Dev / UAT · **Devices / browsers:** …
- **Data from:** `tools/report-lint.py --all --catalog --json` at HH:MM; <n> report folders
- **Recommendation:** **Go** | **Go with conditions** | **No-go** — <one or two sentences why>

## 1. Summary

<3–5 sentences: what was tested, how much of the plan, main result, main risk.>

## 2. Variances

| Item | Plan | What happened |
|---|---|---|
| Build | … | … |
| Scope | … | tasks not run and why |
| Reports not up to standard | — | TT-… (checker ERROR: …) |

## 3. Comprehensiveness

| Measure | Value |
|---|---|
| Tasks run | x / y (z %) |
| Cases with a result | x / y |
| Story coverage | x / y in-scope stories (z %) |
| AC coverage | x / y (z %) |
| BLOCKED share | x % (§8 limit 30 %) |

## 4. Results

### 4.1 By ticket and priority

| Ticket | Tasks run | P0 PASS | P1 PASS | FAIL | BLOCKED | Not run | §7.2 met |
|---|---|---|---|---|---|---|---|
| #3188 | 3 / 13 | 7 / 7 (100 %) | 20 / 22 (91 %) | 2 | 1 | 80 | No (P1 < 95 %) |

### 4.2 Tasks that failed

| Task | Verdict | Reason (one line) | Bugs |
|---|---|---|---|
| [TT-…](../TT-…/test-report.md) | FAIL | … | … |

### 4.3 Blocked

| Waiting for | Tasks / cases | Owner |
|---|---|---|
| Q-19 accounts per data code | … | BA |

### 4.4 Android emulator (outside the agreed scope, Q-14)

<only if test-reports/android/ has results>

## 5. Bug register

| Bug ID | Bugs List | Severity | Status | Type (product / test set) | Cases | Summary |
|---|---|---|---|---|---|---|

Not yet in the team Bugs List: …

## 6. Exit criteria (§7.4)

| Criterion | Result | Evidence |
|---|---|---|
| All P0 and P1 cases run and meet §7.2 | Met / Not met / No evidence | … |

## 7. Evaluation and risks

<Quality of the build per area, residual risks (§15.1 register IDs), limits: simulator only, no sensors, push.>

## 8. Activities

| Item | Value |
|---|---|
| Runs | first … last date |
| Tools | Maestro, Playwright, agent (browser / Simulator) |

## 9. Approvals

| Role | Name | Date | Decision |
|---|---|---|---|
| QA lead | | | |
| PM | | | |
````
