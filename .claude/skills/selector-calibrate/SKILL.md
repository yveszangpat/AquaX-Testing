---
name: selector-calibrate
description: Turn AquaX draft scripts into real tests without waiting for testIDs — read the real screen (web accessibility tree, Maestro view hierarchy), write the steps and assertions with role / label / text selectors (testID first where it exists), run the script, repeat until stable, then remove the draft tag. Also fills the AQX_DATA_* test-data names from what the app shows. Use when the user says "calibrate selectors", "fix the selectors for TT-SMOKE", "finish the draft scripts for TT-3188-01", "automate this task", "ปรับ selector", "แปลงสคริปต์ร่างเป็นเทสจริง", "เขียนสคริปต์ให้เสร็จ".
---

# selector-calibrate — finish draft scripts against the real screen

Input: a Task ID (or case IDs), and the surface: web (Playwright) or app (Maestro, iOS / Android).
Output: per case either a finished script (no `@draft` / `draft`, 3 passing runs in a row) or the case handed to
the AI agent (`tools/route-to-agent.py`), plus a short change list. The app code is never touched: testIDs are
Dev's change (see "testIDs" at the end).

## The rule: stable hook → script, no stable hook → AI agent

Script a case only when **every element it touches** has a stable hook:
- web: testID → hook from `playwright/support/locators.ts` (route, page title, form field id, `data-row-key` +
  column header, card title) → role + accessible name of a button / link / heading / dialog;
- app: testID (`id:`) or an accessibilityLabel the app already sets (seen in `maestro hierarchy`).

If any step needs free text, a CSS class, a position / index or screen coordinates, do **not** script it:
```bash
python3 -I tools/route-to-agent.py <case IDs> --reason "no testID: <which element>"
```
The case is then skipped by the runners, shows AGENT RUN in the report, and the agent runs it with the skill
`test-report-run`. Add the missing testID to `tools/TESTID-REQUEST.md`; when Dev adds it, `--back` returns the case
to its script. App cases without a build cannot be judged yet: leave them draft until the build is there.

## What is needed and who has it

| Need | Web | App | If missing |
|---|---|---|---|
| Environment | `AQX_WEB_URL` | build in `AQX_IOS_APP` / `AQX_ANDROID_APK` | app: stop — only Dev can give the Simulator build / APK |
| Accounts | 4 roles in the env file | same | cases with O2, T2, U2… stay draft and are BLOCKED until the BA gives accounts (Q-19) |
| Test data names (`AQX_DATA_*`) | step 2 below | step 2 below | — |
| API base (`AQX_API_BASE`) | step 2 below (read from the web's network calls) | — | `[API]` tests also need permission to call the API (Q-18) |

Run `./tools/preflight.sh` first and say which of these block the task.

## Step 1 — read the task and its drafts

- `test-tasks/<Task-ID>-*.md`: steps, expected result, account, evidence name per case.
- Web: `playwright/tests/<Task-ID>.spec.ts` — each draft test calls `notAutomated()` and has the tag `@draft`.
  Shared screens belong in `playwright/pages/` (Page Object: locators + actions, no `expect`).
- App: `maestro/flows/<Task-ID>__*.yaml` — each draft has `tags: [draft]`, an `assertTrue ${false}` "NOT AUTOMATED
  YET" block and `# TODO step` lines. Shared steps are in `maestro/subflows/`.
- Rules for the code: `playwright/playwright-automation-guide.md` (Page Object, fixtures, no `waitForTimeout`, web-first
  `expect`, no CSS / XPath chains) and `npm run check`.

## Step 2 — fill the test-data names (read-only)

Log in as Admin / O1 (`./tools/agent-login.sh web Admin`), look at the farms, ponds and incidents that exist, and pick
names that match what each variable needs (`maestro/README.md` "Test data variables"; e.g. `AQX_DATA_POND_NO_CROP` =
a pond with no active crop). `AQX_API_BASE`: the host the web portal calls (browser network requests).
`AQX_BUILD`: the version the app / portal shows, if any. Write only these non-secret values into the env file and
tell the user which ones you set. Never create, change or delete farm data to make a variable fit; if nothing fits,
say what data the BA must prepare.

## Step 3 — see the real screen

- Web: start from `playwright/WEB-SELECTORS.md` (hooks already found) and `npm run selectors` (are they still
  there on this build?). Then `cd playwright && node scripts/ui-snapshot.mjs <path> --as <code>` prints the accessibility tree, every
  `data-testid` and every form field of that page (session from `./tools/agent-login.sh web <code>`; add `--out`
  to keep it). For a state after clicks, use `HEADED=1 npm run debug -- tests/<Task-ID>.spec.ts -g "<case>"` or
  the browser tools and read the page there.
- App: `./tools/agent-login.sh app <code>` then `maestro --device <udid> hierarchy` (the view tree: `text`,
  `accessibilityText`, `resource-id`). Navigate with the Simulator tool or `maestro studio`, then dump again.
- Selector order: testID (`getByTestId` / `id:`) if the screen has it → an id the app already sets that does not
  change with the language (the web uses Ant Design: form fields get `id` from the field name, e.g. `#email`,
  `#password`; ui-snapshot lists them) → role + name (`getByRole('button', { name: 'Đăng nhập' })`) → label /
  placeholder → visible text. App without testIDs: Maestro relative selectors anchored on a stable label
  (`below:`, `rightOf:`, `childOf:`, `containsChild:`) instead of `index:`. Match Vietnamese text with a regex that also accepts
  the English UI when the language can switch (`/đăng nhập|log in/i`). Never a CSS class, XPath or screen coordinates.

## Step 4 — write the case

- Web: replace `notAutomated()` with the steps and the assertion of the **Expected** column (`await expect(…)`),
  keep `webLogin(page, code)` and the screenshot with the task's evidence name. New locators for a shared screen go
  into a Page Object. Remove `@draft` (keep `@P0`, `@read-only`, `@writes-data`).
- App: write the steps under the `# TODO` lines, assert the expected result (`assertVisible`, `assertNotVisible`),
  delete the `assertTrue ${false}` block, keep `takeScreenshot` names, remove `draft` from `tags`.
- A case that changes data keeps `writes-data`, uses `uniqueName()` (web) / a unique value (app) so a re-run does
  not collide, and runs only with dedicated test accounts (RSK-010).
- The expected result is the task file's, never what the app happens to show. If the app differs from the task,
  the case is a FAIL (bug), not a reason to change the assertion; note it and ask the user.

## Step 5 — run until stable

```bash
cd playwright && npx playwright test tests/<Task-ID>.spec.ts -g "<case ID>"     # one case while writing
cd playwright && npm run stability -- tests/<Task-ID>.spec.ts                     # 3 runs each
./maestro/run.sh <Task-ID>                                                         # app (INCLUDE_DRAFT=1 while still draft)
./tools/stability.sh <Task-ID> 3
cd playwright && npm run check && npm run typecheck
```

A case is finished only when it passes 3 runs in a row and the screenshot shows the expected state. A case that
fails because the app is wrong is finished too: keep the correct assertion, report the bug (`BUG-<TASK>-NN`,
test-report-run/references/conventions.md). Flaky: wait for a visible state (`expect(…).toBeVisible()`,
`extendedWaitUntil`), never a fixed sleep.

## Step 6 — hand over

Per case: done / failing because of an app bug (ID) / handed to the agent (which element had no hook) / still draft and why (no build, no account, no data, open
question). List new or changed Page Objects and subflows, values written to the env file, and testIDs that would
make a selector simpler (add them to `tools/TESTID-REQUEST.md`). Update the counts in `SCRIPT-INDEX.md` if they
changed (`python3 -I tools/generate.py` is only for regenerating drafts; do not re-run it over finished scripts).

## testIDs

Adding `testID` / `data-testid` means changing the app's source code (React Native app, admin web). That code is
not in this folder and belongs to Dev, and a change needs Dev's review and a new build before tests can use it.
So the agent does not add testIDs here. Scripts work without them (roles, labels, text). What the agent can do:
keep `tools/TESTID-REQUEST.md` up to date, and — if the user gives access to the app repository and Dev agrees —
prepare the testID change as a branch / pull request for Dev to review.
