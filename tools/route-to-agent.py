"""Hand cases with no stable selector (no testID, no other stable hook) to the AI agent instead of a script.

usage:
  python3 -I tools/route-to-agent.py TC-3215-HOME-01 TC-3215-HOME-02 --reason "no testID on the Home tabs"
  python3 -I tools/route-to-agent.py --task TT-3215-02 --reason "app build has no testIDs"   # every case of a task
  python3 -I tools/route-to-agent.py TC-3215-HOME-01 --back      # Dev added the testID: back to the script
  python3 -I tools/route-to-agent.py --list                      # cases now run by the agent

What it changes:
  SCRIPT-INDEX.md   Script column -> "agent (was: <old>; <reason>)"; --back restores <old>
  the case's Maestro flow / Playwright test gets the tag agent-run (removed by --back); maestro/run.sh and
  playwright.config.ts skip that tag, so no script runs for the case.
write-reports.py then shows the case as AGENT RUN until the agent records a result (skill test-report-run).
Real-iPhone cases (manual) are not changed.
"""
import glob, os, re, sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(HERE, "SCRIPT-INDEX.md")
FLOWS = os.path.join(HERE, "maestro", "flows")
SPECS = os.path.join(HERE, "playwright", "tests")
TAG = "agent-run"


def read_index():
    return open(INDEX, encoding="utf-8").read().splitlines()


def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def tag_flow(case, add):
    changed = []
    for f in glob.glob(os.path.join(FLOWS, "*.yaml")):
        text = open(f, encoding="utf-8").read()
        m = re.search(r"^name:\s*(.*)$", text, re.M)
        if not m or not re.match(r"['\"]?" + re.escape(case) + r"\b", m.group(1).strip()):
            continue
        has = re.search(r"^  - " + TAG + r"\s*$", text, re.M)
        if add and not has:
            if re.search(r"^tags:\s*$", text, re.M):
                text = re.sub(r"^tags:\s*$", "tags:\n  - " + TAG, text, count=1, flags=re.M)
            else:
                text = re.sub(r"^---\s*$", "tags:\n  - " + TAG + "\n---", text, count=1, flags=re.M)
        elif not add and has:
            text = re.sub(r"^  - " + TAG + r"\s*\n", "", text, flags=re.M)
        else:
            continue
        open(f, "w", encoding="utf-8").write(text)
        changed.append(os.path.relpath(f, HERE))
    return changed


def tag_specs(case, add):
    changed = []
    for f in glob.glob(os.path.join(SPECS, "*.spec.ts")):
        text = open(f, encoding="utf-8").read()
        new = []
        hit = False
        for line in text.splitlines(keepends=True):
            if re.match(r"\s*test\(['\"`]" + re.escape(case) + r"\b", line) and "tag: [" in line:
                if add and f"'@{TAG}'" not in line:
                    line = line.replace("tag: [", f"tag: ['@{TAG}', ", 1)
                    hit = True
                elif not add and f"'@{TAG}'" in line:
                    line = line.replace(f"'@{TAG}', ", "").replace(f", '@{TAG}'", "")
                    hit = True
            new.append(line)
        if hit:
            open(f, "w", encoding="utf-8").write("".join(new))
            changed.append(os.path.relpath(f, HERE))
    return changed


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        sys.exit(__doc__)
    back = "--back" in argv
    reason = ""
    task = None
    cases = []
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--reason":
            reason = argv[i + 1] if i + 1 < len(argv) else ""; i += 2; continue
        if a == "--task":
            task = argv[i + 1] if i + 1 < len(argv) else ""; i += 2; continue
        if a in ("--back", "--list"):
            i += 1; continue
        cases.append(a); i += 1
    lines = read_index()
    if "--list" in argv:
        rows = [cells(l) for l in lines if l.startswith("| TT-")]
        agent = [r for r in rows if len(r) == 4 and r[3].startswith("agent")]
        for r in agent:
            print(f"{r[0]}  {r[1]}  {r[2]}  {r[3]}")
        print(f"{len(agent)} case(s) run by the agent")
        return 0
    if task:
        cases += [cells(l)[1] for l in lines if l.startswith(f"| {task} |")]
    if not cases:
        sys.exit("name case IDs or --task <Task-ID>")
    if not back and not reason:
        sys.exit('say why: --reason "no testID on …"')
    reason = reason.replace("|", "/").replace(";", ",")
    done, skipped = [], []
    for n, l in enumerate(lines):
        c = cells(l)
        if len(c) != 4 or c[1] not in cases:
            continue
        kind = c[3]
        if back:
            m = re.match(r"agent \(was: (.*?); ", kind)
            if not m:
                skipped.append(f"{c[1]} (not routed to the agent)"); continue
            new = m.group(1).strip()
        else:
            if kind == "manual":
                skipped.append(f"{c[1]} (real-iPhone case, stays manual)"); continue
            if kind.startswith("agent"):
                skipped.append(f"{c[1]} (already agent)"); continue
            new = f"agent (was: {kind}; {reason})"
        lines[n] = f"| {c[0]} | {c[1]} | {c[2]} | {new} |"
        files = tag_flow(c[1], not back) + tag_specs(c[1], not back)
        done.append(f"{c[1]}: {kind} -> {new}" + (f"  [{', '.join(files)}]" if files else ""))
    open(INDEX, "w", encoding="utf-8").write("\n".join(lines) + "\n")
    for d in done:
        print(d)
    for s in skipped:
        print("skipped:", s)
    missing = sorted(set(cases) - {d.split(":")[0] for d in done} - {s.split(" ")[0] for s in skipped})
    if missing:
        print("not in SCRIPT-INDEX.md:", ", ".join(missing))
    return 0 if done else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
