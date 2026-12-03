# [API] tests (Q-18)

> **2026-12-03:** the per-case `[API]` specs were removed (the agent runs every case; see `CLAUDE.md`). The helpers
> stay in `support/api.ts` and `support/api-world.ts`; this page is kept for the case notes and the safety rules
> for calling the Dev API. The old specs are in git history.

Written 2026-12-02 after the user approved Q-18 in the session ("Q-18 ทำไปเลย"). **Not run yet**: the first run on
Dev confirms the response shapes (see "First run" below). Written confirmation of Q-18 from Dev / PM is still
recommended for the record.

## What is where

| File | What |
|---|---|
| `support/api.ts` | `ApiClient` (one per account; retries on 429, logs in again once on 401), `apiAs(request, 'O1')`, `anonymous`, `withToken`; checks `expectDenied` (403 / 404 only), `expectRejected`, `expectValidation`, `expectNoLeak`, `expectDeniedOrFiltered`, `expectOwnContextOnly`; `need()` / `needAccount()` → BLOCKED with the reason; `record()` writes the masked request / response evidence; `Cleanup` |
| `support/api-world.ts` | `World`: the **reference data from the Admin account** (farms with `ownerId`, ponds, user assignments) and the scope of each account computed from it. Throw-away records: support members, tickets, feeding records (prefix `QA-`, removed after the test) |
| `fixtures/index.ts` | `cleanup` fixture (undo list, runs also when the test fails); evidence fixture writes the API evidence |

## Rules the tests follow

- **Independent oracle**: what an account may see comes from Admin's view, never from the answers of the account under test.
- **Permission probes pass only on 403 / 404.** A 400 means the probe body was wrong (ValidationPipe runs before the
  scope check), so it fails with a hint instead of passing.
- **Not vacuous**: when Dev has nothing to compare (no pond outside the scope, no device on another pond), the test is
  BLOCKED (skipped with the reason), not PASS.
- **Safe probes**: a probe that would change real data if the check were missing sends a no-op (same name, same
  threshold values, empty body) or is not sent at all (annotation "not sent"). Records the test creates are throw-away
  and removed in `cleanup`; settings it changes are restored.
- Evidence: `test-reports/<Task>/attachments/<name from the task>.json`, tokens / passwords / account e-mails masked.

## How to run (only when the user says so)

```sh
cd playwright
npx playwright test --grep @api                     # read-only API cases (30)
ALLOW_WRITE=1 npx playwright test --grep @api       # + cases that create / change test data (39), one worker
LONG_TESTS=1 npx playwright test --grep TC-SEC-01   # also waits for the access token to expire
```

Needs `AQX_API_BASE` and the O1, Admin, MANAGER (U1 = S1) and TECHNICIAN (T1) accounts in the env file.

## Status of the 171 [API] cases

| Group | Cases | State |
|---|---|---|
| Written, read-only (`@api @read-only`) | 30 | ready, not run |
| Written, change test data (`@api @writes-data`) | 39 | ready, not run; need `ALLOW_WRITE=1` |
| Stay draft, reason in the test | 13 | unsafe on shared Dev (device delete, calibration, closing a crop), missing accounts (Q-19: O2/U2/T2/T3/U4/S3/HV-*), no test mailbox, or two people in sequence (`@agent-run`) |
| Client-mock (`@client-mock @draft`) | 89 | not a direct API call: the case checks how the app / web reacts to a slow, failing or wrong API answer. App: proxy mock or the agent. Web (TT-3188, TT-3214): `page.route` like TC-3188-COMMON-03, no Q-18 needed |

Cases that need O2 / U2 are written and BLOCKED until those accounts exist (`needAccount`).

## First run: what to look at

- A test that fails on a **shape** (e.g. "Admin farm list is empty or has an unknown shape", no id in a create
  response) is a test problem: fix the reader in `support/api.ts` / `api-world.ts`, not the expectation.
- Endpoints whose path or body came from Swagger but were never called: `/api/ponds/:id/devices-tab` and the other
  tabs, `/api/sensors/pond/:id`, `/api/users/owner/support-team/options`, `/api/tickets/:id/attachments/:id/download`,
  `/api/users/audit-logs`. A 404 on the own pond (not the foreign one) means the path is wrong.
- `TC-3213-DEACT-06` deactivates the MANAGER account (S1 = U1) and reactivates it in cleanup. If cleanup reports
  "cleanup failed", reactivate it by hand before the next run.
- `TC-3216-ALT-11`: if the probe is accepted, the alert stays acknowledged (annotation "changed"); set it back by hand.
