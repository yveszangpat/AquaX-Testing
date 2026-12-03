# agent-results.json — what the agent records

`test-reports/<Task-ID>/agent-results.json` holds the results of cases run by hand (by an agent or a tester).
`tools/write-reports.py agent <Task-ID>` merges it with the Maestro and Playwright results into `test-report.md`.
Write it during the run, one case at a time. Never put a password, token, OTP or login email in it.

```json
{
  "tester": "Claude Code (<model>), run for <who asked>",
  "device": "Chrome 131 headed, 1366×768, built-in browser · iPhone 17 Pro Simulator (iOS 26.5)",
  "deviations": [
    {"item": "Login", "required": "log in as U1", "actual": "tools/agent-login.sh app U1 before the recording started"},
    {"item": "URL in video", "required": "address bar visible", "actual": "URL badge added by JS (references/conventions.md)"}
  ],
  "cases": [
    {"case": "TC-3188-ACCESS-01", "status": "PASS",
     "actual": "Dashboard shows 'Tổng quan' with 3 farms of O1 only; Farm X of O2 not listed"},
    {"case": "TC-3188-ACCESS-02", "status": "FAIL",
     "actual": "T1 opens /admin/farms directly and sees the full farm list (expected 403 page)",
     "bug": "BUG-318801-01"},
    {"case": "TC-3188-ACCESS-03", "status": "BLOCKED",
     "actual": "No account for data code O2 (Q-19 open)"},
    {"case": "TC-3188-ACCESS-04", "status": "PASS",
     "actual": "Opened by hand: filter chip 'Trang trại A' applied, 2 ponds listed",
     "supersedes": "script FAIL was a selector problem: testID farm-filter missing in build 99 (TESTID-REQUEST.md)"},
    {"case": "TC-3188-ACCESS-05", "bug": "BUG-318801-02", "note": "confirmed app bug behind the script FAIL of the last Playwright run"}
  ],
  "bugs": [
    {"id": "BUG-318801-01", "bugs_list_id": "", "case": "TC-3188-ACCESS-02", "severity": "Critical",
     "summary": "TECHNICIAN can open the admin farm list by URL (data scope leak)",
     "steps": "1. Log in as T1 on the web. 2. Open /admin/farms.",
     "expected": "403 / redirect (AC-01, FR-01-005)", "actual": "Full farm list of every owner",
     "role": "TECHNICIAN", "module": "Web – Dashboard", "evidence": "screenshots/02-access-02-t1-opens-admin-farms.png"}
  ],
  "data_left": "Created pond 'QA-1701-a' in Farm A (O1); not deleted"
}
```

## Fields

| Field | Required | Meaning |
|---|---|---|
| `tester` | yes | agent and model, and for whom; shown on the report's Tester line |
| `device` | yes | browser / simulator / emulator with version, viewport, driving tool |
| `deviations` | when any | everything done differently from the task: simulated gestures, URL badge, data not empty, tester logged in, a different account |
| `cases[].case` | yes | case ID exactly as in the task's **Cases** table |
| `cases[].status` | yes, except notes | `PASS` · `FAIL` · `BLOCKED` · `N/A` (BA confirmed out of scope; say who and where) |
| `cases[].actual` | yes for PASS / FAIL / BLOCKED / N/A | what was observed; for BLOCKED / N/A the reason |
| `cases[].bug` | FAIL | `BUG-<TASK>-NN` (or `OBS-…`, or an earlier ID + " (repeat)"); references/conventions.md |
| `cases[].supersedes` | rarely | only for reports that still hold an old script result (before 2026-12-03): the agent result replaces it; say why. Without it the worst result wins |
| `cases[]` without `status` | — | a note only, e.g. to attach a Bug ID to a script FAIL |
| `bugs[]` | per new bug | `id, bugs_list_id, case, severity, summary, steps, expected, actual, role, module, evidence`; `bugs_list_id` stays empty until the row is in the team Bugs List |
| `data_left` | when data was changed | what the run created or changed and did not clean up |

Status values match test plan §7.1. AGENT RUN, MANUAL (and NOT AUTOMATED / NOT RUN in old reports) are not written here: they are what a case
shows when nobody has a result for it yet.

## How a case gets its result

`write-reports.py` takes every result for the case (the agent's, plus old Maestro / Playwright results if the folder has them):
- results that are only "draft" or "not in this run" are ignored when a real result exists;
- among real results the worst wins: FAIL > BLOCKED > PASS > N/A;
- an agent entry with `supersedes` wins over the scripts;
- a PASS whose evidence files (from the task's **Cases** table) are missing becomes BLOCKED.
