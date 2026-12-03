# agent-results.json — what the agent records

`test-reports/<Task-ID>/agent-results.json` holds the results of cases run by hand (by an agent or a tester).
`tools/write-reports.py agent <Task-ID>` merges it with the Maestro and Playwright results into `test-report.md`.
Write it during the run, one case at a time. Never put a password, token, OTP or login email in it.

```json
{
  "tester": "Claude Code (<model>), run for <who asked>",
  "device": "Chrome 131 headed, 1366×768, built-in browser · iPhone 17 Pro Simulator (iOS 26.5)",
  "environment": "macOS 26.6 · Xcode 26.1 · Maestro 2.0 · Playwright 1.55",
  "started": "10:02", "ended": "10:41",
  "summary": "TC-3188-ACCESS-02 fails (T1 sees the admin farm list); ACCESS-03 blocked (no O2 account)",
  "deviations": [
    {"item": "Login", "required": "log in as U1", "actual": "tools/agent-login.sh app U1 before the recording started"},
    {"item": "URL in video", "required": "address bar visible", "actual": "URL badge added by JS (references/conventions.md)"}
  ],
  "cases": [
    {"case": "TC-3188-ACCESS-01", "status": "PASS",
     "actual": "Dashboard shows 'Tổng quan' with 3 farms of O1 only; Farm X of O2 not listed",
     "steps": [
       {"n": 1, "status": "PASS", "actual": "Logged in as O1; Dashboard opens, no error"},
       {"n": 2, "status": "PASS", "actual": "Farm list: Farm A, Farm B, Farm C (all O1)", "note": "list took 4 s"}
     ]},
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
  "overall": [
    {"n": 1, "result": "Not met: ACCESS-02 FAIL (P0)"},
    {"n": 2, "result": "Not met: data-scope leak in ACCESS-02"}
  ],
  "video_note": "continuous from the Dashboard of O1 to the last case; login before the recording",
  "data_left": "Created pond 'QA-1701-a' in Farm A (O1); not deleted",
  "rerun": "delete pond 'QA-1701-a' first; ACCESS-03 needs the O2 account (Q-19)",
  "notes": ["The Farm filter has no label: found by its shown value (DashboardPage.filterShowing)"]
}
```

## Fields

| Field | Required | Meaning |
|---|---|---|
| `tester` | yes | agent and model, and for whom; shown on the report's Tester line |
| `device` | yes | browser / simulator / emulator with version, viewport, driving tool |
| `environment` | yes | OS and tool versions (Xcode / Android emulator image, Maestro, Playwright, browser) |
| `started`, `ended` | yes | start and end time of the run (machine time, HH:MM) |
| `summary` | yes | one line after the verdict: why it is PASS / FAIL / BLOCKED (default: the failed and blocked case IDs) |
| `deviations` | when any | everything done differently from the task: simulated gestures, URL badge, data not empty, tester logged in, a different account |
| `cases[].case` | yes | case ID exactly as in the task's **Cases** table |
| `cases[].status` | yes, except notes | `PASS` · `FAIL` · `BLOCKED` · `N/A` (BA confirmed out of scope; say who and where) |
| `cases[].actual` | yes for PASS / FAIL / BLOCKED / N/A | what was observed; for BLOCKED / N/A the reason |
| `cases[].steps[]` | yes for PASS / FAIL | one entry per numbered step of the case in the task file (section 4): `n`, `status` (PASS / FAIL / BLOCKED / N/A), `actual` (what was seen), optional `note` shown after the result, e.g. "(with a note)" |
| `cases[].result_note` | no | short note after the case result, e.g. "app bug", "wrong test data" |
| `cases[].bug` | FAIL | `BUG-<TASK>-NN` (or `OBS-…`, or an earlier ID + " (repeat)"); references/conventions.md |
| `cases[].supersedes` | rarely | only for reports that still hold an old script result (before 2026-12-03): the agent result replaces it; say why. Without it the worst result wins |
| `cases[]` without `status` | — | a note only, e.g. to attach a Bug ID to a script FAIL |
| `bugs[]` | per new bug | `id, bugs_list_id, case, severity, summary, steps, expected, actual, role, module, evidence`; `bugs_list_id` stays empty until the row is in the team Bugs List |
| `overall[]` | yes | result of each bullet of the task's section 5, `{"n": <bullet number>, "result": "Met / Not met: …"}`; bullets left out: bullet 1 (cases) and the evidence bullet are filled from the results, others show "not assessed" |
| `video_note` | when a video exists | what the video covers (from where to where, which tabs or apps); duration, size and fps are added when `ffprobe` is installed |
| `data_left` | when data was changed | what the run created or changed and did not clean up |
| `rerun` | when useful | what to do before running the task again (clean data, missing account) |
| `notes[]` | no | other remarks for the Notes section |

Status values match test plan §7.1. AGENT RUN, MANUAL (and NOT AUTOMATED / NOT RUN in old reports) are not written here: they are what a case
shows when nobody has a result for it yet.

## How a case gets its result

`write-reports.py` takes every result for the case (the agent's, plus old Maestro / Playwright results if the folder has them):
- results that are only "draft" or "not in this run" are ignored when a real result exists;
- among real results the worst wins: FAIL > BLOCKED > PASS > N/A;
- an agent entry with `supersedes` wins over the scripts;
- a PASS whose evidence files (from the task's **Cases** table) are missing becomes BLOCKED.
