"""Collect automated results into one CSV to paste into the test-case sheet (AQX-TP-001 / team sheet).

usage: python3 -I tools/results-to-csv.py [test-folder]

Reads  <test-folder>/test-reports/<Task-ID>/junit.xml          (maestro/run.sh)
       <test-folder>/test-reports/_results/playwright.json     (playwright test)
       <test-folder>/test-reports/<Task-ID>/results.json       (agent part: cases run by hand, skill test-report-run)
Writes <test-folder>/test-reports/_results/results-<date>.csv  one row per case and tool

One row per script (UI and [API] separately); Result uses the same rules as tools/write-reports.py, which puts the
case verdict in each test-report.md (test-reports/README.md §6). "NOT AUTOMATED" = a draft not written yet.
Passwords from the env file are masked in the messages; nothing secret is written.
"""
import csv, datetime, glob, json, os, re, sys
import xml.etree.ElementTree as ET

here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
default_root = here if os.path.isdir(os.path.join(here, "test-tasks")) else os.path.join(os.path.dirname(here), "AquaX-Testing-v2.1")
ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.environ.get("AQX_ROOT", default_root))
REPORTS = os.path.join(ROOT, "test-reports")
OUT_DIR = os.path.join(REPORTS, "_results")

env = {}
env_file = os.environ.get("ENV_FILE", os.path.join(ROOT, "aquax-accounts.local.env"))
if os.path.exists(env_file):
    for line in open(env_file, encoding="utf-8"):
        m = re.match(r"\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$", line)
        if m and not line.lstrip().startswith("#"):
            env[m.group(1)] = m.group(2).strip("'\"")
secrets = [v for k, v in env.items() if k.endswith("_PASSWORD") and v]

CASE_RE = re.compile(r"\b(TC-[A-Z0-9]+(?:-[A-Z0-9]+)*-\d+|TC-SM-\d+)\b")


def clean(msg):
    msg = (msg or "").strip().splitlines()[0][:300] if msg else ""
    msg = re.sub(r"\x1b\[[0-9;]*m", "", msg)
    for s in secrets:
        msg = msg.replace(s, "****")
    return re.sub(r"eyJ[\w-]+\.[\w-]+\.[\w-]+", "***", msg)


def verdict(failed, skipped, msg):
    """Same rules as tools/write-reports.py (which also sets the case verdict in each test-report.md)."""
    msg = msg or ""
    if "NOT AUTOMATED YET" in msg:
        return "NOT AUTOMATED"
    if skipped:
        return "NOT RUN"
    if failed and re.search(r"No account for data code|AQX_[A-Z0-9_]+ is empty", msg):
        return "BLOCKED"
    return "FAIL" if failed else "PASS"


rows = []

junits = [(j, "maestro") for j in glob.glob(os.path.join(REPORTS, "*", "junit.xml"))] + \
         [(j, "maestro android") for j in glob.glob(os.path.join(REPORTS, "android", "*", "junit.xml"))]
for junit, tool in sorted(junits):
    task = os.path.basename(os.path.dirname(junit))
    when = datetime.datetime.fromtimestamp(os.path.getmtime(junit)).strftime("%Y-%m-%d %H:%M")
    try:
        tree = ET.parse(junit)
    except ET.ParseError:
        rows.append(dict(task=task, case="", title="junit.xml unreadable", tool=tool, result="ERROR",
                         seconds="", message="", run=when))
        continue
    for tc in tree.iter("testcase"):
        name = tc.get("name") or tc.get("id") or ""
        fail = tc.find("failure") if tc.find("failure") is not None else tc.find("error")
        msg = (fail.get("message") or fail.text or "") if fail is not None else ""
        m = CASE_RE.search(name)
        rows.append(dict(task=task, case=m.group(1) if m else "", title=name, tool=tool,
                         result=verdict(fail is not None, tc.find("skipped") is not None, msg),
                         seconds=tc.get("time", ""), message=clean(msg), run=when))

pw = os.path.join(OUT_DIR, "playwright.json")
if os.path.exists(pw):
    data = json.load(open(pw, encoding="utf-8"))
    when = (data.get("stats", {}).get("startTime") or "")[:16].replace("T", " ")

    def walk(suite, file=""):
        file = suite.get("file") or file
        for spec in suite.get("specs", []):
            task = re.sub(r"\.spec\.ts$", "", os.path.basename(spec.get("file") or file))
            for t in spec.get("tests", []):
                results = t.get("results") or [{}]
                last = results[-1]
                msg = (last.get("error") or {}).get("message", "")
                status = t.get("status", "")
                m = CASE_RE.search(spec.get("title", ""))
                result = verdict(status in ("unexpected",), status == "skipped", msg)
                if status == "flaky":
                    result = "FLAKY"
                rows.append(dict(task=task, case=m.group(1) if m else "", title=spec.get("title", ""),
                                 tool="playwright api" if "[API]" in spec.get("title", "") else "playwright",
                                 result=result, seconds=round(sum(r.get("duration", 0) for r in results) / 1000, 1),
                                 message=clean(msg), run=when))
        for s in suite.get("suites", []):
            walk(s, file)

    for s in data.get("suites", []):
        walk(s)

# Cases run by hand (skill test-report-run): the "agent" part of each task's results.json.
stores = [(p, "agent") for p in glob.glob(os.path.join(REPORTS, "TT-*", "results.json"))] + \
         [(p, "agent android") for p in glob.glob(os.path.join(REPORTS, "android", "TT-*", "results.json"))]
for store, tool in sorted(stores):
    try:
        agent = json.load(open(store, encoding="utf-8")).get("agent", [])
    except ValueError:
        continue
    task = os.path.basename(os.path.dirname(store))
    when = datetime.datetime.fromtimestamp(os.path.getmtime(store)).strftime("%Y-%m-%d %H:%M")
    for r in agent:
        if r.get("status") in ("PASS", "FAIL", "BLOCKED", "N/A"):
            rows.append(dict(task=task, case=r.get("case", ""), tool=tool, result=r["status"],
                             title="run by hand" + (f" · bug {r['bug']}" if r.get("bug") else ""),
                             seconds="", message=clean(r.get("detail", "")), run=when))

if not rows:
    sys.exit(f"No results yet in {REPORTS}. Run maestro/run.sh, the Playwright tests or an agent run first.")

os.makedirs(OUT_DIR, exist_ok=True)
out = os.path.join(OUT_DIR, f"results-{datetime.datetime.now():%Y%m%d-%H%M}.csv")
cols = ["Task", "Case", "Title", "Tool", "Result", "Seconds", "Message", "Build", "Env", "Run"]
with open(out, "w", newline="", encoding="utf-8-sig") as f:  # utf-8-sig: Excel shows Thai / Vietnamese correctly
    w = csv.writer(f)
    w.writerow(cols)
    for r in sorted(rows, key=lambda r: (r["task"], r["case"], r["tool"])):
        w.writerow([r["task"], r["case"], r["title"], r["tool"], r["result"], r["seconds"], r["message"],
                    env.get("AQX_BUILD", ""), env.get("AQX_ENV", ""), r["run"]])

count = {}
for r in rows:
    count[r["result"]] = count.get(r["result"], 0) + 1
print(f"{len(rows)} rows -> {out}")
print("  " + " · ".join(f"{k} {v}" for k, v in sorted(count.items())))
