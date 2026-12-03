"""Print only what the agent needs to run a task's cases, instead of reading the whole task file (20-38 KB).
The task file stays as it is; this only reads it. Parts that are the same in every task (the standard preconditions about the
build, accounts and login, the standard items of 6. evidence, 7. pass / fail) are left out: they are written once in
test-tasks/COMMON.md, read once per session; 9. report layout is in the skill test-report-run.

usage:
  python3 -I tools/task-brief.py TT-3187-01                      header, task-specific preconditions, data, every case
  python3 -I tools/task-brief.py TT-3187-01 --open               only the cases without a result yet (agent-results.json)
  python3 -I tools/task-brief.py TT-3187-01 TC-3187-ACCESS-07    only these cases
  python3 -I tools/task-brief.py TT-3187-01 --open --android     results of the Android folder
  python3 -I tools/task-brief.py TT-3187-01 --criteria           also section 5 bullets (for agent-results.json "overall")
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = [x for x in sys.argv[1:]]
if not args or args[0] in ("-h", "--help"):
    sys.exit(__doc__)
task, rest = args[0], args[1:]
want_open, android, criteria = "--open" in rest, "--android" in rest, "--criteria" in rest
only = [x for x in rest if x.startswith("TC-")]

files = [f for f in glob.glob(os.path.join(ROOT, "test-tasks", task + "-*.md")) if re.match(re.escape(task) + r"-[a-z]", os.path.basename(f))] \
    or glob.glob(os.path.join(ROOT, "test-tasks", task + ".md"))
if not files:
    sys.exit(f"No task file for {task} in test-tasks/")
t = open(files[0], encoding="utf-8").read()


def section(key):
    m = re.search(r"^## [^\n]*" + re.escape(key) + r"[^\n]*\n", t, re.M)
    return t[m.end():].split("\n## ", 1)[0] if m else ""


head = {}
for l in t.split("\n## ", 1)[0].splitlines():
    c = [x.strip() for x in l.strip().strip("|").split(" | ")]
    if len(c) == 2 and c[0] not in ("Item", "---"):
        head[c[0]] = c[1]
title = t.splitlines()[0].split("—", 1)[-1].strip()

# results so far
folder = os.path.join(ROOT, "test-reports", "android" if android else "", task).replace(os.sep + os.sep, os.sep)
done = {}
ap = os.path.join(folder, "agent-results.json")
if os.path.exists(ap):
    try:
        for c in json.load(open(ap, encoding="utf-8")).get("cases", []):
            if str(c.get("status", "")).upper() in ("PASS", "FAIL", "BLOCKED", "N/A"):
                done[c.get("case")] = c["status"].upper()
    except ValueError:
        print("(agent-results.json is not valid JSON: every case shown)")

trace = {}
for l in section("Traceability").splitlines():
    c = [x.strip() for x in l.strip().strip("|").split("|")]
    if len(c) >= 4 and c[0].startswith("TC-"):
        trace[c[0]] = " · ".join(x for x in c[1:4] if x and x != "—")

STANDARD = re.compile(r"^(iOS app:|Android app:|Accounts:|Build:|Dev / UAT only|Log in \*\*before\*\*|No script per case)")
pre = [re.sub(r"^\d+\. ", "", l) for l in section("Preconditions").splitlines() if re.match(r"^\d+\. ", l)]
pre = [x for x in pre if not STANDARD.match(x)]
data = [l[2:] for l in section("Test data").splitlines() if l.startswith("- ") and "No real personal data" not in l]

print(f"{task} — {title}")
for k in ("Surface", "URL", "Priority", "Depends on", "Video"):
    if head.get(k):
        print(f"{k}: {head[k].replace('**', '')}")
print(f"Report folder: {os.path.relpath(folder, ROOT)}/  ·  results so far: {len(done)}")
print("Same in every task (read once per session): test-tasks/COMMON.md")
if pre:
    print("Preconditions (task-specific):")
    print("\n".join("  - " + x for x in pre))
if data:
    print("Test data:")
    print("\n".join("  - " + x.replace("**", "") for x in data))

blocks = re.findall(r"^#### [\d.]+ (TC-[\w-]+) — ([^\n]*)\n(.*?)(?=^#### |\Z)", section("Cases"), re.M | re.S)
shown = 0
for cid, kind, body in blocks:
    if only and cid not in only:
        continue
    if want_open and cid in done:
        continue
    shown += 1
    print(f"\n{cid} · {kind}" + (f" · {trace[cid]}" if cid in trace else "") + (f" · now {done[cid]}" if cid in done else ""))
    for l in body.splitlines():
        c = [x.strip() for x in l.strip().strip("|").split(" | ")]
        if len(c) == 4 and c[0].isdigit():
            print(f"  {c[0]}. {c[1]}\n     → {c[2]}   [{c[3]}]")
if criteria:
    crit = [l[2:] for l in section("Overall expected result").split("\n\n|")[0].splitlines() if l.startswith("- ")]
    print("\nSection 5 (agent-results.json → overall, by number):")
    print("\n".join(f"  {i}. {x}" for i, x in enumerate(crit, 1)))
total = len(blocks)
print(f"\n{shown} of {total} case(s) shown" + (" (open only)" if want_open else "") + ".")
