"""Collect the agent's results into one CSV to paste into the test-case sheet (AQX-TP-001 / team sheet).

usage: python3 -I tools/results-to-csv.py [test-folder]

Reads  <test-folder>/test-reports/<Task-ID>/results.json   (the "agent" part: cases run by hand, skill test-report-run)
       and test-reports/android/<Task-ID>/results.json
Writes <test-folder>/test-reports/_results/results-<date>.csv  one row per case

Every case is run by the agent (no per-case scripts since 2026-12-03). Passwords from the env file are masked in the
messages; nothing secret is written.
"""
import csv, datetime, glob, json, os, re, sys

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



def clean(msg):
    msg = (msg or "").strip().splitlines()[0][:300] if msg else ""
    msg = re.sub(r"\x1b\[[0-9;]*m", "", msg)
    for s in secrets:
        msg = msg.replace(s, "****")
    return re.sub(r"eyJ[\w-]+\.[\w-]+\.[\w-]+", "***", msg)


rows = []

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
    sys.exit(f"No results yet in {REPORTS}. Run a task first (skill test-report-run).")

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
