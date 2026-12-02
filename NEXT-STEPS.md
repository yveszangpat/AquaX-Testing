# AquaX: next steps while waiting for the iOS build

Backlog of the people who build this test set (scripts, selectors, helpers). A tester who only runs the tests
starts with `START-HERE.md`, not here. Written 2026-12-02.
Answer the user in Thai. Read `CLAUDE.md` first: its rules apply to every step here.

## Latest (2026-12-02 evening, Q-18 approved) — read this first

- The user approved Q-18 in the session ("Q-18 ทำไปเลย"; written confirmation from Dev / PM still recommended).
  69 of the 171 `[API]` cases are written (`@api`; 30 read-only, 39 change test data), **not run yet**. 13 stay draft
  with the reason in the test, 89 are `@client-mock` (the app's reaction to a mocked answer, not an API call).
  How they work and how to run them: `playwright/API-TESTS.md`.
- Next: run `npx playwright test --grep @api` on Dev when the user says so, fix response-shape readers on the first
  run, then `ALLOW_WRITE=1` for the writing cases. Then the web `@client-mock` cases of TT-3188 / TT-3214 with
  `page.route`.

## Latest (2026-12-02, after the code review) — read this first

- Review fixes: METRIC-07 / FARM-04 / DEVICE-03 now check the backend's **real** responses
  (`support/dashboard-data.ts`); the injection helper is gone and BUG-318803-01 / BUG-318807-01 are withdrawn. METRIC-07
  also checks the summary numbers on the page. All three PASS on Dev. AUTH-04 fails on an empty table; NFR-04 accepts
  a refused http connection.
- New observation OBS-318810-01 (Low): device section lists 4 of 5 devices (BA question 8). BUG-318813-01 (COMMON-03)
  stays.
- Trace is off unless `TRACE=1` (traces held live tokens; 3 were deleted); setup logins never recorded;
  `report-lint.py` fails on a trace with a secret.
- `webLogin` refuses a second account in the same context; use `pageAs(browser, code)`.
- Evidence files are attached to the HTML report; `WORKERS=3` for read-only runs (4.6 min vs 7.4, no session clash).
- `.github/workflows/pr-check.yml` runs check / typecheck / --list on every PR; CI secrets go through `env:`;
  `__pycache__` untracked.
- **Not done, decide first:** test pyramid (move scope / validation cases to API once Q-18 is granted), replace
  `notAutomated()` drafts with `test.fixme()` or a backlog, short test names + annotations, eslint-plugin-playwright,
  API fixtures that create and delete test data (needs Q-18).

## Latest (2026-12-02 afternoon) — read this first

- **First real run on Dev** (user allowed it): the 11 written P0 web cases ran twice with the same result.
  PASS 7 (AUTH-01, AUTH-07, DEVICE-03, LOGIC-18, CONS-03, CONS-04, NFR-04 web) · skipped 1 (AUTH-04: `AQX_DATA_FARM_NAME`
  empty) · FAIL 3, logged as Medium bugs in `test-reports/<Task>/agent-results.json` (not in the team Bugs List):
  BUG-318803-01 METRIC-07 and BUG-318807-01 FARM-04 (Dashboard renders out-of-scope data injected into the response;
  no real leak) and BUG-318813-01 COMMON-03 (8 section errors instead of one). Both wait for BA answers 7 and 8.
- Script fixes from the run: farm cards are buttons named by the farm (`DashboardPage.farmCard`), page scans get 240 s,
  `scan.ts` reads only visible text (Ant Design keeps a 0-px list of raw values). `write-reports.py` now copies each
  test's video into `test-reports/<Task>/video/`.
- 32 cases moved from `writes-data` to `read-only` (`manual/TEST-DATA-RESET.md`, section review).
- Questions for the lead, BA and Dev drafted in `manual/QUESTIONS-TO-TEAM.md` (not sent).
- GitHub branch protection is not available on this free private repo: rule added to `CLAUDE.md` instead
  (one session at a time, own branch, PR to main).
- Running tests is allowed now on Dev when the user asks; read-only cases first.

## Progress (updated 2026-12-02, about 12:00) — start from here

| Step | State |
|---|---|
| 1 P0 web | Done for every P0 web case that can be scripted now: AUTH-01/04/07, METRIC-07, FARM-04, DEVICE-03, COMMON-03 (scope-inject.ts, DashboardPage.ts), LOGIC-18, CONS-03/04 (scan.ts), NFR-04 web. FARMFILTER-05, DRAWER-08, AUTH-06 → agent. Still draft with a reason: AUTH-02/03/08, ALERT-03, ACTIVITY-06 (O1 has no alerts/activity on Dev), DRAWER-09, INT-05, NFR-05/06/10 (Q-18 / Q-19 / build). **Next: P1/P2 web cases of TT-3188-02…13.** None of these were run |
| 2 env | `AQX_API_BASE` set. `AQX_DATA_*` still empty (ask the user / BA) |
| 3 testID | Done: smoke element table added to `tools/TESTID-REQUEST.md` |
| 4 preflight | Done: misses are `AQX_IOS_APP`, `AQX_BUILD`, `AQX_DATA_*` ×4; accounts O2, S2–S4, T2–T3, U2–U5 missing (Q-19); Android tools not installed (optional) |
| 5 reset plan | Done: `manual/TEST-DATA-RESET.md` (293 cases, questions D1–D14 for Dev) |
| 7 coverage | Done: 1,109 cases, 0 duplicates, every case has story/AC/requirement. Uncovered stories (59) and NFR-07 all have a reason in the Test Plan. **NFR-08 and NFR-14: QA Lead decides scope by 2026-12-04 (NT-007)** |
| 8 env file | Done: `aquax-accounts.local.env` is in the repo root (git-ignored); `ENV_FILE` no longer needed on this Mac |

Two sessions edited this folder at the same time once and one overwrote the other's work. Only one session works here
at a time.

## 0. Before you start

- Work folder: `~/Downloads/AquaX-Testing` (own git repo, private GitHub `yveszangpat/AquaX-Testing`, branch `main`).
- Env file (secret, never print, copy into chat or commit): `~/Downloads/AquaX-Testing-v2.1/aquax-accounts.local.env`.
  Until step 8 is done, pass it to every command: `export ENV_FILE=~/Downloads/AquaX-Testing-v2.1/aquax-accounts.local.env`
- **Do not run test scripts until the person you work for says so** (a tester following `START-HERE.md` who asks
  for a round has said so). No `npx playwright test` (except `--list`), no `npm run selectors`,
  no `maestro/run.sh`. Allowed: reading files, `node scripts/ui-snapshot.mjs` (read-only page view),
  `npm run check`, `npm run typecheck`, `npx playwright test --list`, `python3 -I tools/report-lint.py`.
- Saving a login session (`./tools/agent-login.sh web <code>`) goes through `npx playwright test --project=setup`.
  Ask the user before running it. The saved sessions in `playwright/.auth/` had expired on 2026-12-02 (API returned 401).
  `ui-snapshot.mjs` uses those sessions, so **step 1 needs the user's OK for agent-login first**. Without it, only
  the cases that need no new look at the page can be written (step 1a: CONS-03, CONS-04, LOGIC-18, NFR-04 web).
- Dev/UAT only. Never production. Never App Store demo accounts. API calls: Q-18 approved 2026-12-02 (`playwright/API-TESTS.md`).
- Never change app code or data to make a test pass. Never invent results.

Check the state first:

```bash
cd ~/Downloads/AquaX-Testing && git status --short && git log --oneline | head -3
```

Uncommitted at handoff: `playwright/support/scan.ts` (new helper, step 1b) and this file.

**On another computer** (not this Mac), git has only the code. Before step 1:
1. `git clone https://github.com/yveszangpat/AquaX-Testing.git` (this file and `scan.ts` are there only if they were
   committed and pushed; check with `ls NEXT-STEPS.md playwright/support/scan.ts`).
2. `cd AquaX-Testing/playwright && npm ci && npx playwright install chromium`
3. The user copies the env file into the repo root as `aquax-accounts.local.env` (private channel, never chat).
   Then `ENV_FILE` is not needed and the paths `~/Downloads/...` below become the clone folder.
4. There are no saved sessions (`playwright/.auth/` is not in git): see the next point.

## What is already known (2026-12-02)

| Item | Value |
|---|---|
| Web (Dev) | `https://dev-admin-portal.aquax.vn` (Ant Design, no data-testid) |
| API base (Dev) | `https://dev-api.aquax.vn` (seen in the web's network calls; not yet in the env file) |
| Owner Dashboard APIs | `GET /api/dashboard/owner/{summary,filters,ponds,ponds-to-handle,farm-health,alerts,devices,activities}?timePreset=TODAY&status=ALL`, plus `/api/notifications`, `/api/notifications/stats`, `/api/notifications/stream`, `POST /api/auth/refresh` |
| Session storage | localStorage `aquax.auth.token`, `aquax.auth.user` |
| Landing per role | OWNER → `/dashboard`; ADMIN → `/users`; MANAGER and TECHNICIAN → `/unauthorized` |
| Stable hooks | route + page title, form field ids (= field name), table `data-row-key`, cells by column header, cards = role=button with a heading. See `playwright/WEB-SELECTORS.md` and `playwright/support/locators.ts` |
| Done | TT-3188-01: AUTH-01, 04, 07 written (not run). AUTH-06 routed to the agent. AUTH-02, 03, 05, 08 draft with reasons |

## Steps, in order

### 1. Calibrate web scripts, P0 first (no build needed)

20 draft web cases are P0. Draft web cases (not `[API]`) per task: TT-3188-02…13 (about 90), TT-3214-04/05/06, TT-INT-05, TT-NFR-PERF, TT-NFR-SEC.
List them:

```bash
cd ~/Downloads/AquaX-Testing/playwright && grep -n "^test('" tests/*.spec.ts | grep "@draft" | grep -v "\[API\]" | grep "@P0"
```

For each case: read its row in `test-tasks/<Task>.md`, look at the page with `ui-snapshot.mjs`, write the steps with the
helpers in `support/locators.ts`, remove `notAutomated(...)` and `@draft`, keep the screenshot line with its file name.
Follow skill `.claude/skills/selector-calibrate/SKILL.md`. Rule: **no stable hook → no script** —
`python3 -I tools/route-to-agent.py <case> --reason "…"`.

**1a. P0 cases and what to do with each**

| Case | Plan |
|---|---|
| TC-3214-CONS-03 | Read-only scan of all admin pages (helper `support/scan.ts`). Fail if a standalone label is exactly "Quản lý" used as a role (the role term is "Hỗ trợ viên"). Do not count page titles like "Quản lý người dùng" |
| TC-3214-CONS-04 | Same scan. Fail if "KTV" or "Kỹ thuật viên" appears (the role term is "Kỹ thuật tại hồ") |
| TC-3214-LOGIC-18 | Same pages: collect console errors and API responses ≥ 500; fail on visible "undefined", raw enums (`OWNER`, `MANAGER`, `TECHNICIAN`, `ADMIN`) or translation keys like `a.b.c`. The test is read-only: change its tag `@writes-data` → `@read-only` |
| TC-NFR-04 (web) | `request.get('http://' + host, { maxRedirects: 0 })`: pass if a 301/302/307/308 to `https://` or the connection is refused; fail if 200 with content. No login needed |
| TC-NFR-04 [API], NFR-05, 06, 10 | NFR-04 / 05 / 10 [API] written 2026-12-02 (`API-TESTS.md`); NFR-06 and the web twins stay draft |
| METRIC-07, FARM-04, ALERT-03, DEVICE-03, ACTIVITY-06 | "Backend returns out-of-scope F3/P4 data → UI must not show it". Option: `page.route('**/api/dashboard/owner/<x>*')` and add a fake out-of-scope item to the real response, then expect it not rendered. Needs a valid O1 session to see the response shape first (ask the user to allow agent-login). Account in the draft says Admin, but these are the owner Dashboard: use O1 |
| COMMON-03 | `page.route('**/dev-api.aquax.vn/api/**', r => r.abort())` on `/dashboard` as O1; expect one error state with a retry button and no data rows. Look at the error state once with a snapshot to get the real button text |
| FARMFILTER-05, DRAWER-08 | Data changes during the case → `route-to-agent.py` |
| DRAWER-09 | Needs an out-of-scope pond (second owner, Q-19) → stay draft |
| TC-INT-05 | Needs the app build and writes data → stay draft until the build arrives, then agent |

**1b. Helper already written:** `playwright/support/scan.ts` — `ADMIN_PAGES`, `readPage`, `readAdminPages`,
`findOnPages`. Use it in TT-3214-04/05. Not yet used by any test.

**1c. After each task:**

```bash
cd ~/Downloads/AquaX-Testing/playwright && npm run check && npm run typecheck && npx playwright test tests/<Task>.spec.ts --list
```

Then continue with P1/P2 of TT-3188-02…13 the same way.

### 2. Fill the env values that are seen on the web

In `aquax-accounts.local.env` (edit the file, never print it):
- `AQX_API_BASE=https://dev-api.aquax.vn`
- `AQX_DATA_FARM_NAME`, `AQX_DATA_POND_NAME`: the farm and pond O1 sees on `/dashboard` (on 2026-12-02: one farm, one
  pond). Confirm with the user before writing them.
- `AQX_DATA_POND_NO_CROP`, `AQX_DATA_ASSIGNED_INCIDENT`: ask the user or BA (cannot be seen safely without the app).
- Missing accounts O2, T2, T3, U2…U5, S2…S4: ask the BA (Q-19). Do not create accounts.

### 3. testID request for the Smoke flows

`tools/TESTID-REQUEST.md` already has a "Priority 1 — needed for the smoke run" table (login, tabs, farm/pond cards,
crop, feeding, log, incident, shared states). Check it against the 8 flows `maestro/flows/TT-SMOKE__*.yaml`: every
element a flow taps or checks must have a row; remove rows no flow uses. Do not rename IDs already in the file. The
user sends it to Dev with the build request. Optional for Dev, not a blocker.

### 4. Check the machine for app testing

```bash
cd ~/Downloads/AquaX-Testing && ENV_FILE=$ENV_FILE ./tools/preflight.sh
```

Report every `[MISS]` in Thai with how to fix it. Expected misses until the build arrives: `AQX_IOS_APP`, `AQX_BUILD`.

### 5. Test data reset plan

Write `manual/TEST-DATA-RESET.md`: list every case tagged `@writes-data` (Playwright) or `writes-data` (Maestro),
what data it creates or changes, and how to put it back (by hand in the web, or a Dev script). Mark the open questions
for Dev. On 2026-12-02: 223 Maestro flows and 71 Playwright tests. Get the list with:

```bash
cd ~/Downloads/AquaX-Testing && grep -l "writes-data" maestro/flows/*.yaml | wc -l && grep -n "@writes-data" playwright/tests/*.spec.ts | wc -l
```

### 6. Real-iPhone cases (user does this, not the agent)

42 cases in `manual/REAL-IPHONE-CASES.md` (push, camera, offline, background). They need a TestFlight build on a real
iPhone, not the Simulator build. Only remind the user.

### 7. Coverage check

```bash
cd ~/Downloads/AquaX-Testing && python3 -I tools/report-lint.py --all --catalog
```

(`--catalog` works only with `--all`; add `--json` for a machine-readable list.)

Summarise in Thai: requirements / AC without a case, cases without evidence names, duplicated case IDs.

### 8. Move the env file into the new folder

(Can be done first, at step 0, if the user agrees: it removes the need for `ENV_FILE` everywhere.)

```bash
cp ~/Downloads/AquaX-Testing-v2.1/aquax-accounts.local.env ~/Downloads/AquaX-Testing/aquax-accounts.local.env
cd ~/Downloads/AquaX-Testing && git check-ignore -v aquax-accounts.local.env
```

The second command must print the `.gitignore` rule (`*.local.env`). After this, `ENV_FILE` is no longer needed.

### Later (not now)

- Turn on CI for the web part only (`ci/aquax-tests.yml`) after the web scripts are stable and the user allows runs.
- Dashboard of PASS / FAIL / BLOCKED across all `results.json`.
- Invite the team to the GitHub repo and protect `main`: the user does it on GitHub.

## When you finish a step

- `npm run check` and `npm run typecheck` with 0 errors.
- Commit only when the user asks. Never commit the env file or `playwright/.auth/`.
- Tell the user in Thai what changed, what is still draft and why, and that nothing was run.
