"""Write test-reports/<Task-ID>/test-report.md with a verdict for every case, from the automated results.

usage:
  python3 -I tools/write-reports.py maestro <Task-ID> [--run N] [--device "iPhone 16 (iOS 18.2)"]
        after maestro/run.sh: reads test-reports/<Task-ID>/junit.xml
  python3 -I tools/write-reports.py playwright
        after playwright test: reads test-reports/_results/playwright.json (every task in it)
  python3 -I tools/write-reports.py agent <Task-ID>
        after an agent (or a tester) ran cases by hand: reads test-reports/<Task-ID>/agent-results.json
        (format: .claude/skills/test-report-run/references/agent-results.md)

Results of all three sources are kept per task in test-reports/<Task-ID>/results.json, so a task with app and web cases
gets one report with both. The report is rebuilt from that file each time.

Case verdict (test-reports/README.md §6):
  PASS     every script for the case passed and every evidence file the task names exists
  FAIL     a script failed (app bug or wrong selector: the tester checks before logging a bug)
  BLOCKED  could not run: missing account, missing test data or setting, or evidence the script did not save
  N/A      (agent only) the BA confirmed the case is out of scope; reason recorded
  AGENT RUN  no stable selector: the case is run by the AI agent, not a script (tools/route-to-agent.py)
  NOT AUTOMATED / MANUAL / NOT RUN   no verdict yet: draft script, real-iPhone case, or not in this run
A case with results from several sources takes the worst real verdict (FAIL > BLOCKED > PASS > N/A), unless the
agent entry has "supersedes" (e.g. the script failed on a broken selector and the agent checked the case by hand).
Task verdict: FAIL if any case FAIL, else BLOCKED if any BLOCKED, else PASS if all PASS or N/A, else INCOMPLETE.
Passwords from the env file are masked. Nothing secret is written.
"""
import shutil
import datetime, glob, json, os, re, sys
import xml.etree.ElementTree as ET

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.abspath(os.environ.get("AQX_ROOT") or (
    HERE if os.path.isdir(os.path.join(HERE, "test-tasks")) else os.path.join(os.path.dirname(HERE), "AquaX-Testing-v2.1")))
# Android runs keep their evidence apart: maestro/run.sh sets AQX_REPORTS=<root>/test-reports/android.
REPORTS = os.environ.get("AQX_REPORTS") or os.path.join(ROOT, "test-reports")
FLOWS = os.path.join(HERE, "maestro", "flows")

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


# ---------------------------------------------------------------- one script result -> status
def missing_vars_of_flow(flow_name):
    """Accounts / data a Maestro flow needs that the env file does not have."""
    for f in glob.glob(os.path.join(FLOWS, "*.yaml")):
        text = open(f, encoding="utf-8").read()
        m = re.search(r"^name:\s*(.*)$", text, re.M)
        name = m.group(1).strip() if m else ""
        if len(name) >= 2 and name[0] in "\"'" and name[-1] == name[0]:
            name = name[1:-1].replace('\\"', '"') if name[0] == '"' else name[1:-1].replace("''", "'")
        if name != flow_name:
            continue
        code = "\n".join(l for l in text.splitlines() if not l.lstrip().startswith("#"))  # ignore comments
        miss = []
        for v in sorted(set(re.findall(r"\$\{([A-Z0-9_]+)\}", code))):
            if v in ("APP_ID", "SHOT_DIR"):
                continue
            if re.match(r"[A-Z0-9]+_(EMAIL|PASSWORD)$", v):
                if not env.get("AQX_" + v):
                    miss.append(f"account {v.rsplit('_', 1)[0]}")
            elif not env.get("AQX_DATA_" + v) and not env.get("AQX_" + v):
                miss.append(f"test data AQX_DATA_{v}")
        return sorted(set(miss))
    return []


def classify(failed, skipped, msg, flow_name=None):
    msg = msg or ""
    if "NOT AUTOMATED YET" in msg:
        return "NOT AUTOMATED", "script is still a draft"
    if skipped:
        return "NOT RUN", "skipped (tag excluded in this run)"
    if not failed:
        return "PASS", ""
    m = re.search(r"No account for data code (\w+)", msg)
    if m:
        return "BLOCKED", f"missing account {m.group(1)} in the env file"
    m = re.search(r"(AQX_[A-Z0-9_]+) is empty", msg)
    if m:
        return "BLOCKED", f"{m.group(1)} is empty in the env file"
    if flow_name:
        miss = missing_vars_of_flow(flow_name)
        if miss:
            return "BLOCKED", "missing " + ", ".join(miss)
    return "FAIL", clean(msg) or "script failed (see log)"


# ---------------------------------------------------------------- read results
def from_junit(task):
    path = os.path.join(REPORTS, task, "junit.xml")
    out = []
    if not os.path.exists(path):
        return out
    try:
        tree = ET.parse(path)
    except ET.ParseError:
        return [dict(case="", tool="maestro", status="FAIL", detail="junit.xml unreadable", title="")]
    for tc in tree.iter("testcase"):
        name = tc.get("name") or tc.get("id") or ""
        bad = tc.find("failure") if tc.find("failure") is not None else tc.find("error")
        msg = ((bad.get("message") or "") + " " + (bad.text or "")).strip() if bad is not None else ""
        status, detail = classify(bad is not None, tc.find("skipped") is not None, msg, name)
        m = CASE_RE.search(name) or re.search(r"\bTC-SM-\d+\b", name)
        out.append(dict(case=m.group(0) if m else "", tool="maestro", status=status, detail=detail, title=name))
    return out


def from_playwright():
    path = os.path.join(ROOT, "test-reports", "_results", "playwright.json")
    by_task = {}
    if not os.path.exists(path):
        sys.exit(f"No Playwright results at {path}. Run the Playwright tests first.")
    data = json.load(open(path, encoding="utf-8"))

    def walk(suite, file=""):
        file = suite.get("file") or file
        for spec in suite.get("specs", []):
            fname = os.path.basename(spec.get("file") or file)
            if not fname.endswith(".spec.ts"):
                continue  # auth.setup.ts and helpers
            task = fname[:-len(".spec.ts")]
            for t in spec.get("tests", []):
                last = (t.get("results") or [{}])[-1]
                msg = (last.get("error") or {}).get("message", "")
                st = t.get("status", "")
                if st == "flaky":
                    status, detail = "PASS", "passed on retry (flaky: fix before trusting)"
                else:
                    status, detail = classify(st == "unexpected", st == "skipped", msg)
                title = spec.get("title", "")
                m = CASE_RE.search(title)
                tool = "playwright api" if "[API]" in title else "playwright"
                if t.get("projectName") not in (None, "", "chromium"):
                    tool += f" ({t['projectName']})"
                by_task.setdefault(task, []).append(dict(case=m.group(0) if m else "", tool=tool,
                                                         status=status, detail=detail, title=title))
                # the run's video (playwright.config.ts video: 'on') goes into the task's video/ folder, as the
                # report and report-lint expect it there; [API] tests have no screen to record
                if st != "skipped" and m and "[API]" not in title and tool == "playwright":
                    for a in last.get("attachments", []):
                        if a.get("name") == "video" and a.get("path") and os.path.exists(a["path"]):
                            dest = os.path.join(REPORTS, task, "video", f"{m.group(0)}.webm")
                            os.makedirs(os.path.dirname(dest), exist_ok=True)
                            shutil.copyfile(a["path"], dest)
        for s in suite.get("suites", []):
            walk(s, file)

    for s in data.get("suites", []):
        walk(s)
    return by_task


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
        if kind == "manual":
            return "MANUAL", "real-iPhone case: test by hand (manual/REAL-IPHONE-CASES.md)", []
        if kind.startswith("agent"):
            return "AGENT RUN", "routed to the AI agent (reason in SCRIPT-INDEX.md); it runs this case with skill test-report-run", []
        return "NOT RUN", "no automated result in this run", []
    real = [r for r in mine if r["status"] in REAL]  # a hand-run result outranks "draft" / "not in this run"
    if not real and script_of.get(case["id"], "").startswith("agent"):
        return "AGENT RUN", "routed to the AI agent (reason in SCRIPT-INDEX.md); it runs this case with skill test-report-run", mine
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
         + ". Tester: check every FAIL (app bug or selector?) and log real bugs; clear every BLOCKED.",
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
    L += ["## Bugs found", "", "Every FAIL: confirm it is an app bug (not a selector). Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); "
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
          + "Web/API: HTML report in test-reports/_playwright-html, traces of failed tests in test-reports/_playwright-output.", ""]
    open(report, "w", encoding="utf-8").write("\n".join(L))
    return verdict, count, report


def load_store(task):
    p = os.path.join(REPORTS, task, "results.json")
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {}


def save_store(task, store):
    os.makedirs(os.path.join(REPORTS, task), exist_ok=True)
    json.dump(store, open(os.path.join(REPORTS, task, "results.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)


def main(argv):
    if not argv or argv[0] not in ("maestro", "playwright", "agent"):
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
    if argv[0] == "maestro":
        if not rest:
            sys.exit("usage: write-reports.py maestro <Task-ID> [--run N] [--device NAME]")
        jobs = {rest[0]: ("maestro", from_junit(rest[0]))}
    elif argv[0] == "agent":
        if not rest:
            sys.exit("usage: write-reports.py agent <Task-ID> [--run N]")
        if task_file(rest[0]) is None:
            sys.exit(f"No task file for {rest[0]} in {ROOT}/test-tasks")
        res, meta = from_agent(rest[0])
        known = {c["id"] for c in parse_task(rest[0])[1]}
        unknown = sorted({r["case"] for r in res} - known)
        if unknown:
            sys.exit(f"agent-results.json names cases that are not in the task file: {', '.join(unknown)}")
        jobs = {rest[0]: ("agent", res)}
        agent_meta = meta
    else:
        jobs = {t: ("playwright", r) for t, r in from_playwright().items()}
    worst = 0
    for task, (tool, res) in sorted(jobs.items()):
        if task_file(task) is None:
            continue
        store = load_store(task)
        store[tool] = res
        if tool == "agent":
            store["agent_meta"] = agent_meta
        if opts.get("device") and tool == "maestro":
            store["device"] = opts["device"]
        save_store(task, store)
        verdict, count, report = write_report(task, store, int(opts["run"]) if "run" in opts else None, opts.get("device"))
        print(f"{task}: {verdict}  " + " · ".join(f"{k} {v}" for k, v in sorted(count.items())) + f"  -> {os.path.relpath(report, ROOT)}")
        worst = max(worst, {"PASS": 0, "INCOMPLETE": 0, "BLOCKED": 1, "FAIL": 1}[verdict])
    return worst


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
