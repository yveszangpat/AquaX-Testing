# Conventions for an agent-run AquaX test

## Case result (test plan §7.1)

| Result | When |
|---|---|
| **PASS** | Every step's actual result matches the expected result and all the evidence the task names exists. A small difference that does not affect the expected result: PASS, and record it as a deviation or a Low bug. |
| **FAIL** | A step differs from the expected result. Say in Actual whether the app is wrong or the test data / precondition is wrong ("FAIL — test data: pond has an active crop, app correct"); the summary must tell product bugs from test-set problems. |
| **BLOCKED** | The step could not run: another bug, missing account or data, open BA question, no API permission (Q-18), environment down. Name what it waits for. |
| **N/A** | The BA confirmed the case is out of scope. Name the answer (Q-xx, date). |

Task verdict: FAIL if any case FAIL, else BLOCKED if any BLOCKED, else PASS when every case is PASS or N/A, else
INCOMPLETE (cases still AGENT RUN / MANUAL, or NOT RUN / NOT AUTOMATED in old reports). P0: 100 % PASS unless the team accepts the risk in
writing; P1: ≥ 95 % PASS with no Critical or High bug among the failures (§7.2).

## Bug IDs (same scheme as the chat_voi_document reference repo)

- `BUG-<TASK without "TT-" and dashes>-NN`, numbered per task: `BUG-318801-01`, `BUG-SMOKE-01`. It is the bug's ID
  in the reports and the round summary.
- `OBS-<TASK>-NN`: an observation outside the case (does not fail the case), e.g. a typo on another screen.
- Seen again in another task: reuse the first ID and add " (repeat)": `BUG-318801-01 (repeat)`. No new ID.
- **Team Bugs List** (Drive: TESTING / ENHANCEMENT FEEDBACK): the tester adds the row, or the agent does when the
  user asks in that session (it is a shared sheet). Its row ID goes into `bugs_list_id`; the report shows both.
- Each `bugs[]` entry carries the Bugs List columns: Environment, Role, Module, Bug Content (summary), Steps,
  Expected (cite AC / FR / US), Actual, Evidences, Severity, Priority. Status and comments are for the team.
- Order of the summary: what happens → what should happen (AC / FR) → where it shows → impact.

Default severity (use the team's Bugs List definitions where they differ):

| Severity | AquaX meaning | Examples |
|---|---|---|
| **Critical** | Main flow blocked, data lost or exposed, security | Login fails for a role; a TECHNICIAN sees another farm's ponds; crash on opening pond detail; password or token shown |
| **High** | Main function gives a wrong result but a way round exists; wrong alert or notification | Wrong metric value or unit; alert sent to the wrong role; status not saved after refresh |
| **Medium** | Differs from an FR / AC without blocking the flow; wrong or English error message | Filter keeps an old value; message not in Vietnamese; wrong empty state |
| **Low** | Wording, spacing, cosmetic, out-of-scope observation | Typo; misaligned label; icon colour |

Exit criteria (§7.4) need no open Critical or High bug, so never rate a data-scope leak, a crash or a shown secret
below High.

## Evidence

- Screenshot names come from the task's **Cases** table; extras take a letter: `03b-…png`.
- Whole screen; web shows the URL (address bar or badge). No password, token, OTP or real personal data in any shot.
- One video per task, `video/<Task-ID>.mp4`, from before the first case to the result summary, no cuts.
- API: `attachments/NN-….json` with request and response, `Authorization: Bearer ***`.

### URL badge (when the recorder does not show the address bar)

Run in the page after each navigation or reload. It only adds an overlay in the test browser; it does not change the app.

```js
(() => {
  let el = document.getElementById('aqx-url');
  if (!el) {
    el = Object.assign(document.createElement('div'), { id: 'aqx-url' });
    el.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483647;padding:3px 8px;' +
      'font:12px/1.4 ui-monospace,monospace;color:#fff;background:#000b;border-radius:4px;pointer-events:none';
    document.documentElement.appendChild(el);
    setInterval(() => { el.textContent = location.href; }, 500);
  }
  el.textContent = location.href;
})();
```

Record it in `deviations`.

## Writing Actual

- Write the observed text in quotes, in Vietnamese as on screen: `banner 'Không có quyền truy cập'`.
- Numbers and IDs, not adjectives: "3 farms listed", "status 403", "after ~2 s", "pond QA-1701-a".
- Not "OK", "works", "as expected": the checker flags them.
