"""Write test-reports/<Task-ID>/test-report.md with a verdict for every case, from the agent's results.

usage:
  python3 -I tools/write-reports.py agent <Task-ID> [--run N] [--device "iPhone 17 Pro (iOS 26.5)"]
        after the agent (or a tester) ran cases by hand: reads test-reports/<Task-ID>/agent-results.json
        (format: .claude/skills/test-report-run/references/agent-results.md)

There are no per-case scripts (SCRIPT-INDEX.md: every case is run by the agent, real-iPhone cases by a tester).
Results are kept per task in test-reports/<Task-ID>/results.json and the report is rebuilt from that file each time.
Old script results (keys "maestro" / "playwright" from runs before 2026-12-03) are still read if present.

Case verdict (test-reports/README.md §6):
  PASS     the agent marked it PASS and every evidence file the task names exists
  FAIL     the result differs from the expected result
  BLOCKED  could not run: missing account, missing test data or setting, or missing evidence
  N/A      the BA confirmed the case is out of scope; reason recorded
  AGENT RUN  not run yet by the agent
  MANUAL     real-iPhone case, not run yet by a tester
A case with several results takes the worst (FAIL > BLOCKED > PASS > N/A), unless an entry has "supersedes".
Task verdict: FAIL if any case FAIL, else BLOCKED if any BLOCKED, else PASS if all PASS or N/A, else INCOMPLETE.
Passwords from the env file are masked. Nothing secret is written.
"""
import datetime, glob, json, os, re, sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.abspath(os.environ.get("AQX_ROOT") or (
    HERE if os.path.isdir(os.path.join(HERE, "test-tasks")) else os.path.join(os.path.dirname(HERE), "AquaX-Testing-v2.1")))
# Android runs keep their evidence apart: set AQX_REPORTS=<root>/test-reports/android.
REPORTS = os.environ.get("AQX_REPORTS") or os.path.join(ROOT, "test-reports")

# ---------------------------------------------------------------- settings (values never printed)
env = {}
env_file = os.environ.get("ENV_FILE", os.path.join(ROOT, "aquax-accounts.local.env"))
if os.path.exists(env_file):
    for line in open(env_file, encoding="utf-8"):
        m = re.match(r"\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$", line)
        if m and not line.lstrip().startswith("#"):
            env[m.group(1)] = m.group(2).strip("'\"")
# Only values long enough to be real secrets (a 1-3 character value would mask ordinary letters).
secrets = [v for k, v in env.items() if (k.endswith("_PASSWORD") or k.endswith("_TOKEN")) and len(v) >= 4]


def clean(msg, n=240, mask=True):
    msg = re.sub(r"\x1b\[[0-9;]*m", "", msg or "").strip()
    msg = msg.splitlines()[0] if msg else ""
    for s in (secrets if mask else []):
        msg = msg.replace(s, "****")
    msg = re.sub(r"eyJ[\w-]+\.[\w-]+\.[\w-]+", "***", msg)
    return msg.replace("|", "/")[:n]


CASE_RE = re.compile(r"\bTC-[A-Z0-9]+(?:-[A-Z0-9]+)*-\d+\b")


# ---------------------------------------------------------------- task file and script index
def task_file(task):
    hits = [f for f in glob.glob(os.path.join(ROOT, "test-tasks", task + "-*.md"))
            if re.match(re.escape(task) + r"-[a-z]", os.path.basename(f))] or \
           glob.glob(os.path.join(ROOT, "test-tasks", task + ".md"))
    return hits[0] if hits else None


def task_section(t, key):
    """Body of the first '## ' section whose heading contains key (old '## Cases' or new '## 4. Test steps (Cases)')."""
    m = re.search(r"^## [^\n]*" + re.escape(key) + r"[^\n]*\n", t, re.M)
    return t[m.end():].split("\n## ", 1)[0] if m else ""


def task_url(task):
    """The task file's URL row (web page / API base / app), as the report's URL line."""
    f = task_file(task)
    m = re.search(r"^\| URL \| (.*) \|$", open(f, encoding="utf-8").read(), re.M) if f else None
    return m.group(1).replace("**", "") if m else "not given in the task file"


def parse_task(task):
    f = task_file(task)
    if not f:
        sys.exit(f"No task file for {task} in {ROOT}/test-tasks")
    t = open(f, encoding="utf-8").read()
    title = t.splitlines()[0].split("—", 1)[-1].strip()
    trace = {}
    if task_section(t, "Traceability"):
        for l in task_section(t, "Traceability").splitlines():
            c = [x.strip() for x in l.strip().strip("|").split("|")]
            if len(c) >= 4 and c[0].startswith("TC-"):
                trace[c[0]] = " · ".join(x for x in c[1:4] if x and x != "—")
    cases = []
    for l in task_section(t, "Cases").splitlines():
        if not re.match(r"\| \d+ \| TC-", l):
            continue
        c = [x.strip() for x in l.strip().strip("|").split(" | ")]
        if len(c) != 7:
            continue
        cases.append(dict(n=int(c[0]), id=c[1], prio=c[3], expected=c[5], evidence=re.findall(r"`([^`]+)`", c[6])))
    return title, cases, trace


script_of = {}
idx = os.path.join(HERE, "SCRIPT-INDEX.md")
if os.path.exists(idx):
    for l in open(idx, encoding="utf-8"):
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        if len(c) == 4 and c[1].startswith("TC-"):
            script_of[c[1]] = c[3]


AGENT_STATUSES = ("PASS", "FAIL", "BLOCKED", "N/A")


def from_agent(task):
    """Cases run by an agent or a tester, from test-reports/<Task-ID>/agent-results.json."""
    path = os.path.join(REPORTS, task, "agent-results.json")
    if not os.path.exists(path):
        sys.exit(f"No {os.path.relpath(path, ROOT)}. The agent writes it while running the task (skill test-report-run).")
    try:
        data = json.load(open(path, encoding="utf-8"))
    except ValueError as e:
        sys.exit(f"{path} is not valid JSON: {e}")
    out = []
    for c in data.get("cases", []):
        status = str(c.get("status", "")).upper()
        if status not in AGENT_STATUSES and status != "":
            sys.exit(f"{path}: case {c.get('case')}: status must be one of {', '.join(AGENT_STATUSES)}, not {status}")
        out.append(dict(case=c.get("case", ""), tool="agent", status=status or "NOTE",
                        detail=clean(c.get("actual") or c.get("note") or "", 600), title=c.get("note", ""),
                        bug=c.get("bug", ""), supersedes=c.get("supersedes", "")))
    meta = {k: data.get(k) for k in ("tester", "device", "deviations", "bugs", "data_left") if data.get(k)}
    return out, meta


# ---------------------------------------------------------------- verdicts and report
ORDER = ["FAIL", "BLOCKED", "NOT AUTOMATED", "NOT RUN", "PASS", "N/A"]
REAL = ("FAIL", "BLOCKED", "PASS", "N/A")


def case_verdict(case, results, folder):
    mine = [r for r in results if r["case"] == case["id"] and r["status"] != "NOTE"]
    if not mine:
        kind = script_of.get(case["id"], "")
        if kind.startswith("manual"):
            return "MANUAL", "real-iPhone case: test by hand (manual/REAL-IPHONE-CASES.md)", []
        if kind.startswith("agent"):
            return "AGENT RUN", "not run yet: the agent runs this case with skill test-report-run", []
        return "AGENT RUN", "not run yet: the agent runs this case with skill test-report-run", []
    real = [r for r in mine if r["status"] in REAL]  # a hand-run result outranks "draft" / "not in this run"
    if not real and script_of.get(case["id"], "").startswith("agent"):
        return "AGENT RUN", "not run yet: the agent runs this case with skill test-report-run", mine
    override = [r for r in real if r.get("supersedes")]
    pool = override or real or mine
    worst = min(pool, key=lambda r: ORDER.index(r["status"]))
    status, detail = worst["status"], worst["detail"]
    if override:
        detail += f" (agent result replaces the script result: {clean(override[0]['supersedes'], 160)})"
    if status == "PASS":
        missing = [e for e in case["evidence"] if not os.path.exists(os.path.join(folder, e))]
        if missing:
            who = "agent marked PASS" if worst["tool"] == "agent" else "script passed"
            return "BLOCKED", f"{who} but the evidence is missing: " + ", ".join(missing), mine
        flaky = [r["detail"] for r in mine if r["detail"]]
        return "PASS", "; ".join(flaky) or "as expected (all script assertions passed)", mine
    return status, detail, mine


def write_report(task, store, run=None, device=None):
    meta = store.get("agent_meta") or {}
    devs = [d for d in (device or store.get("device"), meta.get("device") if store.get("agent") else None) if d]
    device = " · ".join(dict.fromkeys(devs)) or None
    title, cases, trace = parse_task(task)
    folder = os.path.join(REPORTS, task)
    os.makedirs(folder, exist_ok=True)
    report = os.path.join(folder, "test-report.md")
    if run is None:
        prev = 0
        if os.path.exists(report):
            m = re.search(r"\*\*Run:\*\* (\d+)", open(report, encoding="utf-8").read())
            prev = int(m.group(1)) if m else 0
        run = prev + 1
    results = store.get("maestro", []) + store.get("playwright", []) + store.get("agent", [])
    bug_of = {}
    for r in results:
        if r.get("bug"):
            bug_of.setdefault(r["case"], []).append(r["bug"])
    rows = []
    for c in cases:
        v, actual, mine = case_verdict(c, results, folder)
        rows.append((c, v, actual, mine))
    count = {}
    for _, v, _, _ in rows:
        count[v] = count.get(v, 0) + 1
    if count.get("FAIL"):
        verdict = "FAIL"
    elif count.get("BLOCKED"):
        verdict = "BLOCKED"
    elif rows and count.get("PASS", 0) + count.get("N/A", 0) == len(rows):
        verdict = "PASS"
    else:
        verdict = "INCOMPLETE"
    tools = sorted({r["tool"].split(" (")[0] for r in results if r["tool"] != "agent"})
    who = (["automated (" + ", ".join(tools) + ")"] if tools else []) + ([clean(meta.get("tester") or "agent", 160)] if store.get("agent") else [])
    shots = sorted(glob.glob(os.path.join(folder, "screenshots", "*.png")))
    videos = [os.path.relpath(v, folder) for v in sorted(glob.glob(os.path.join(folder, "video", "*")))]

    L = [f"# Test Report — {task}: {title}", "",
         f"- **Tester / agent:** {' + '.join(who) or 'none'} · **Date:** {datetime.datetime.now():%Y-%m-%d %H:%M} · **Run:** {run}",
         f"- **Build:** {env.get('AQX_BUILD') or 'not recorded'} · **Environment:** {env.get('AQX_ENV') or '?'}"
         + (f" · **Device:** {device}" if device else ""),
         f"- **URL tested:** {task_url(task)}",
         "- **Accounts used:** data codes only (see the task file) — no credentials",
         f"- **Verdict:** {verdict}  (" + " · ".join(f"{k} {count[k]}" for k in
                                                   ["PASS", "FAIL", "BLOCKED", "N/A", "AGENT RUN", "NOT AUTOMATED", "MANUAL", "NOT RUN"] if count.get(k)) + ")",
         ("- **Video:** " + " · ".join(f"[{v}]({v})" for v in videos)) if videos else "- **Video:** none in this folder",
         "- **Set by script** (tools/write-reports.py) from " + " + ".join(
             x for x in ("Maestro" if store.get("maestro") else "", "Playwright" if store.get("playwright") else "",
                         "agent-results.json" if store.get("agent") else "") if x)
         + ". Tester: check every FAIL and log real bugs; clear every BLOCKED.",
         "", "| # | Case | Traces to | Expected | Actual | Result | Evidence | Bug ID |", "|---|---|---|---|---|---|---|---|"]
    for c, v, actual, _ in rows:
        ev = "<br>".join(e if os.path.exists(os.path.join(folder, e)) else f"{e} (missing)" for e in c["evidence"])
        L.append(f"| {c['n']} | {c['id']} | {trace.get(c['id'], '')} | {clean(c['expected'], 300, mask=False)} | {actual} | **{v}** | {ev} | {', '.join(bug_of.get(c['id'], []))} |")
    L += ["", "## Evidence", ""]
    for p in shots:
        n = os.path.basename(p)
        case = next((c["id"] for c in cases if any(e.endswith(n) for e in c["evidence"])), "")
        L += [f"![{case} — {n[:-4]}](screenshots/{n})", ""]
    if not shots:
        L += ["No screenshots in this folder.", ""]
    L += ["## Bugs found", "", "Every FAIL: confirm it is an app bug (not a test-data or set-up problem). Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); "
          "Bugs List = the row ID once it is in the team sheet.", "",
          "| Bug ID | Bugs List | Case | Summary | Severity | Evidence |", "|---|---|---|---|---|---|"]
    listed = set()
    for b in meta.get("bugs") or []:
        listed.add(b.get("case", ""))
        L.append(f"| {clean(b.get('id', ''), 40)} | {clean(b.get('bugs_list_id', ''), 40) or 'not logged'} | {clean(b.get('case', ''), 40)} | {clean(b.get('summary', ''), 400)} | "
                 f"{clean(b.get('severity', ''), 20)} | {clean(b.get('evidence', ''), 200)} |")
    for c, v, actual, _ in rows:
        if v == "FAIL" and c["id"] not in listed:
            L.append(f"| {', '.join(bug_of.get(c['id'], []))} | | {c['id']} | {actual} | | {', '.join(c['evidence'][:1])} |")
    L += ["", "## Blocked cases", "", "| Case | Reason | Waiting for (OQ / bug / data) |", "|---|---|---|"]
    for c, v, actual, _ in rows:
        if v == "BLOCKED":
            L.append(f"| {c['id']} | {actual} | {'BA (Q-19)' if 'account' in actual else 'tester / Dev'} |")
    L += ["", "## Results by source", "", "| Case | Source | Result | Detail |", "|---|---|---|---|"]
    for r in results:
        L.append(f"| {r['case'] or '?'} | {r['tool']} | {r['status']} | {clean(r['detail'] or r['title'], 160)} |")
    log = [p for p in ("maestro/console.log", "junit.xml", "agent-results.json") if os.path.exists(os.path.join(folder, p))]
    L += ["", "## Notes and deviations", ""]
    if meta.get("deviations"):
        L += ["| Item | Required by the task | What happened |", "|---|---|---|"]
        for d in meta["deviations"]:
            L.append(f"| {clean(d.get('item', ''), 120)} | {clean(d.get('required', ''), 300)} | {clean(d.get('actual', ''), 400)} |")
        L += [""]
    if meta.get("data_left"):
        L += [f"Test data left after the run: {clean(meta['data_left'], 400)}", ""]
    L += [
          ("Logs: " + " · ".join(f"[{p}]({p})" for p in log) + ". " if log else "")
          , ""]
    open(report, "w", encoding="utf-8").write("\n".join(L))
    return verdict, count, report


def load_store(task):
    p = os.path.join(REPORTS, task, "results.json")
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}


def save_store(task, store):
    os.makedirs(os.path.join(REPORTS, task), exist_ok=True)
    json.dump(store, open(os.path.join(REPORTS, task, "results.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)


def main(argv):
    if not argv or argv[0] != "agent":
        sys.exit(__doc__)
    opts = {}
    rest = []
    i = 1
    while i < len(argv):
        if argv[i] in ("--run", "--device"):
            if i + 1 >= len(argv):
                sys.exit(f"{argv[i]} needs a value")
            opts[argv[i][2:]] = argv[i + 1]; i += 2
        else:
            rest.append(argv[i]); i += 1
    if not rest:
        sys.exit("usage: write-reports.py agent <Task-ID> [--run N] [--device NAME]")
    task = rest[0]
    if task_file(task) is None:
        sys.exit(f"No task file for {task} in {ROOT}/test-tasks")
    res, meta = from_agent(task)
    known = {c["id"] for c in parse_task(task)[1]}
    unknown = sorted({r["case"] for r in res} - known)
    if unknown:
        sys.exit(f"agent-results.json names cases that are not in the task file: {', '.join(unknown)}")
    store = load_store(task)
    store["agent"] = res
    store["agent_meta"] = meta
    if opts.get("device"):
        store["device"] = opts["device"]
    save_store(task, store)
    verdict, count, report = write_report(task, store, int(opts["run"]) if "run" in opts else None, opts.get("device"))
    print(f"{task}: {verdict}  " + " · ".join(f"{k} {v}" for k, v in sorted(count.items())) + f"  -> {os.path.relpath(report, ROOT)}")
    return {"PASS": 0, "INCOMPLETE": 0, "BLOCKED": 1, "FAIL": 1}[verdict]


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
