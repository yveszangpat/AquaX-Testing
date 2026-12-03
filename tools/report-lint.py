"""Check test-reports/<Task-ID>/ against test-reports/README.md and the test plan §7.1, and export the data.

Used by the skills test-report-check (review) and test-report-summary (round summary).

usage:
  python3 -I tools/report-lint.py TT-SMOKE TT-3188-01     # check some tasks (iOS / web folders)
  python3 -I tools/report-lint.py --all                   # every folder in test-reports/ (and test-reports/android/)
  python3 -I tools/report-lint.py --all --catalog --json  # JSON for the summary; tasks with no folder get verdict MISSING
  python3 -I tools/report-lint.py --android TT-SMOKE      # the Android emulator folder test-reports/android/TT-SMOKE
  python3 -I tools/report-lint.py --all --text-only        # after git pull: only the text results are in git, the
                                                           # screenshots / videos not in this checkout (README §8)

Exit code 0 when no ERROR, 1 otherwise. Reads only; never changes a report. Secret values found are never printed.
"""
from __future__ import annotations

import argparse, glob, json, os, re, shutil, subprocess, sys, zipfile

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.abspath(os.environ.get("AQX_ROOT") or (
    HERE if os.path.isdir(os.path.join(HERE, "test-tasks")) else os.path.join(os.path.dirname(HERE), "AquaX-Testing-v2.1")))
REPORTS = os.path.join(ROOT, "test-reports")

VERDICTS = ("PASS", "FAIL", "BLOCKED", "INCOMPLETE")
CASE_RESULTS = ("PASS", "FAIL", "BLOCKED", "N/A", "AGENT RUN", "NOT AUTOMATED", "MANUAL", "NOT RUN")
ALLOWED_TOP = {"test-report.md", "results.json", "agent-results.json", "junit.xml",
               "screenshots", "video", "attachments", "maestro", "test-data"}
TEXT_EXT = (".md", ".json", ".xml", ".log", ".txt", ".csv", ".yaml", ".yml", ".html")
LINK_RE = re.compile(r"!?\[[^\]]*\]\(([^)\s]+)\)")
JWT_RE = re.compile(r"eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}")
BEARER_RE = re.compile(r"Bearer\s+(?!\*\*\*)[\w.-]{12,}")
TEXT_ONLY = False  # --text-only: the media are not in this checkout
MEDIA_DIRS = ("screenshots/", "video/", "attachments/", "maestro/", "test-data/")
VAGUE = {"ok", "works", "as expected", "normal", "đúng", "pass", "passed", "fine", "same as expected"}


# ------------------------------------------------------------------ settings (values never printed)
def load_env():
    f = os.environ.get("ENV_FILE", os.path.join(ROOT, "aquax-accounts.local.env"))
    env = {}
    if os.path.exists(f):
        for line in open(f, encoding="utf-8"):
            m = re.match(r"\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$", line)
            if m and not line.lstrip().startswith("#"):
                env[m.group(1)] = m.group(2).strip("'\"")
    return f, env


ENV_FILE, ENV = load_env()
SECRETS = {k: v for k, v in ENV.items() if re.search(r"_(PASSWORD|TOKEN|SECRET|KEY)$", k) and len(v) >= 4}
EMAILS = {k: v for k, v in ENV.items() if k.endswith("_EMAIL") and "@" in v}


# ------------------------------------------------------------------ markdown helpers
def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def tables(text):
    """(header, rows) for every markdown table outside code fences."""
    lines, fence, i = text.splitlines(), False, 0
    while i < len(lines):
        l = lines[i]
        if l.lstrip().startswith("```"):
            fence = not fence
        elif not fence and l.lstrip().startswith("|") and i + 1 < len(lines) and re.match(r"^\s*\|[\s:|-]+\|\s*$", lines[i + 1]):
            head, rows, j = cells(l), [], i + 2
            while j < len(lines) and lines[j].lstrip().startswith("|"):
                rows.append(cells(lines[j]))
                j += 1
            yield head, rows
            i = j
            continue
        i += 1


def plain(s):
    return re.sub(r"[*_`]", "", s or "").strip()


def section(text, title):
    parts = re.split(r"^## ", text, flags=re.M)
    for p in parts:  # old headings ("Cases") and numbered ones ("4. Test steps (Cases)")
        if p.startswith(title) or title in p.split("\n", 1)[0]:
            return p
    return ""


# ------------------------------------------------------------------ task file
def task_file(task):
    hits = [f for f in glob.glob(os.path.join(ROOT, "test-tasks", task + "-*.md"))
            if re.match(re.escape(task) + r"-[a-z]", os.path.basename(f))] or glob.glob(os.path.join(ROOT, "test-tasks", task + ".md"))
    return hits[0] if hits else None


def all_tasks():
    out = []
    for f in sorted(glob.glob(os.path.join(ROOT, "test-tasks", "TT-*.md"))):
        m = re.match(r"(TT-[A-Z0-9]+(?:-[A-Z0-9]+)*)(?:-[a-z]|\.md)", os.path.basename(f))
        if m:
            out.append(m.group(1))
    return out


def parse_task(task):
    f = task_file(task)
    if not f:
        return None
    t = open(f, encoding="utf-8").read()
    info = dict(file=os.path.relpath(f, ROOT), title=t.splitlines()[0].split("—", 1)[-1].strip(), cases=[], trace={})
    head = {}
    for h, rows in tables(t.split("\n## ", 1)[0]):
        for r in rows:
            if len(r) >= 2:
                head[plain(r[0]).lower()] = plain(r[1])
    for k in ("group", "surface", "phase", "priority", "video", "status"):
        info[k] = head.get(k, "")
    info["video_required"] = info["video"].startswith("required")
    m = re.match(r"TT-(\d{4})", task)
    info["ticket"] = "#" + m.group(1) if m else task.split("-", 1)[1].split("-")[0]
    for h, rows in tables(section(t, "Traceability")):
        for r in rows:
            if len(r) >= 4 and r[0].startswith("TC-"):
                info["trace"][r[0]] = dict(stories=re.findall(r"US-[A-Z]+-\d+", r[1]), ac=re.findall(r"AC-\d+", r[2]),
                                           req=re.findall(r"(?:FR-\d+-\d+|NFR-\d+)", r[3]))
    for h, rows in tables(section(t, "Cases")):
        if "Case" not in h:
            continue
        ci = {name: h.index(name) for name in h}
        for r in rows:
            if len(r) != len(h) or not r[ci["Case"]].startswith("TC-"):
                continue
            info["cases"].append(dict(id=r[ci["Case"]], prio=r[ci.get("Priority", 0)], expected=plain(r[ci.get("Expected result", 0)]),
                                      evidence=re.findall(r"`([^`]+)`", r[ci.get("Evidence", 0)])))
    return info


# ------------------------------------------------------------------ one report folder
class Report:
    def __init__(self, task, platform, folder):
        self.task, self.platform, self.folder = task, platform, folder
        self.issues, self.cases, self.bugs = [], [], []
        self.meta = dict(verdict="MISSING", run="", build="", environment="", date="", tester="", device="")

    def err(self, m):
        self.issues.append(("ERROR", m))

    def warn(self, m):
        self.issues.append(("WARN", m))

    def rel(self, p):
        return os.path.relpath(p, self.folder)


def check(task, platform="ios"):
    folder = os.path.join(REPORTS, "android" if platform == "android" else "", task).replace(os.sep + os.sep, os.sep)
    R = Report(task, platform, folder)
    info = parse_task(task)
    R.info = info
    if info is None:
        R.err(f"no task file test-tasks/{task}-*.md")
        return R
    if not os.path.isdir(folder):
        R.err("no evidence folder")
        return R
    rp = os.path.join(folder, "test-report.md")
    if not os.path.exists(rp):
        R.err("no test-report.md")
        text = ""
    else:
        text = open(rp, encoding="utf-8").read()

    # ---- header lines
    def field(name):
        m = re.search(r"\*\*" + re.escape(name) + r":\*\*\s*([^·\n]*)", text)
        return plain(m.group(1)) if m else ""

    if text:
        R.meta.update(run=field("Run"), build=field("Build"), environment=field("Environment"), date=field("Date"),
                      tester=field("Tester / agent"), device=field("Device") or field("Device / browser"))
        v = field("Verdict").split(" ")[0].upper() if field("Verdict") else ""
        R.meta["verdict"] = v or "UNKNOWN"
        if v not in VERDICTS:
            R.err(f"Verdict line missing or not one of {'/'.join(VERDICTS)}: '{field('Verdict')[:40]}'")
        if not R.meta["build"] or R.meta["build"].lower().startswith("not recorded") or R.meta["build"] in ("…", "..."):
            R.warn("Build not recorded (set AQX_BUILD in the env file; test plan §7.3)")
        if R.meta["environment"] in ("", "?", "…"):
            R.warn("Environment not recorded (set AQX_ENV: Dev / UAT)")
        if not R.meta["date"]:
            R.warn("Date missing")

    # ---- case table
    rows = []
    for h, rs in tables(text):
        if "Case" in h and "Result" in h:
            ci = {n: h.index(n) for n in h}
            for r in rs:
                if len(r) == len(h) and r[ci["Case"]].startswith("TC-"):
                    rows.append(dict(id=r[ci["Case"]], expected=plain(r[ci.get("Expected", 0)]), actual=plain(r[ci.get("Actual", 0)]),
                                     result=plain(r[ci["Result"]]).upper(), evidence=r[ci.get("Evidence", 0)],
                                     bug=plain(r[ci["Bug ID"]]) if "Bug ID" in ci else ""))
            break
    if text and not rows:
        R.err("no case table (columns # | Case | … | Result | Evidence | Bug ID)")
    want = [c["id"] for c in info["cases"]]
    got = [r["id"] for r in rows]
    for c in want:
        if rows and c not in got:
            R.err(f"{c} is in the task file but has no row in the report")
    for c in got:
        if c not in want:
            R.err(f"{c} has a row but is not in the task file")
    case_of = {c["id"]: c for c in info["cases"]}
    for r in rows:
        res = next((x for x in CASE_RESULTS if r["result"].startswith(x)), "")
        r["verdict"] = res or "UNKNOWN"
        c = case_of.get(r["id"], {})
        if not res:
            R.err(f"{r['id']}: result '{r['result'][:30]}' is not one of {', '.join(CASE_RESULTS)}")
        if res == "PASS" and not TEXT_ONLY:
            miss = [e for e in c.get("evidence", []) if not os.path.exists(os.path.join(folder, e))]
            if miss:
                R.err(f"{r['id']}: PASS but evidence missing: {', '.join(miss)}")
        if res in ("BLOCKED", "N/A") and len(r["actual"]) < 5:
            R.err(f"{r['id']}: {res} without a reason in Actual")
        if res == "FAIL":
            if not r["bug"]:
                R.warn(f"{r['id']}: FAIL without a Bug ID (log it in the team Bugs List; test plan §7.1)")
            elif not re.match(r"^((BUG|OBS)-[A-Z0-9]+-\d{2}|[A-Z]*-?\d+)( \(repeat\))?$", r["bug"].split(",")[0].strip()):
                R.warn(f"{r['id']}: bug ID '{r['bug']}' is not BUG-/OBS-<TASK>-NN (or a Bugs List ID)")
        if res in ("PASS", "FAIL") and r["actual"] and r["actual"].lower().strip(" .") in VAGUE:
            R.warn(f"{r['id']}: Actual '{r['actual']}' says nothing observed; write what the screen showed")
        if res in ("PASS", "FAIL") and r["actual"] and r["actual"] == r["expected"]:
            R.warn(f"{r['id']}: Actual is a copy of Expected")
        if "flaky" in r["actual"].lower():
            R.warn(f"{r['id']}: passed only on retry (flaky); fix the script before trusting it")
        trace = info["trace"].get(r["id"], {})
        R.cases.append(dict(id=r["id"], prio=c.get("prio", ""), verdict=r["verdict"], bug=r["bug"], **trace))

    # ---- task verdict recomputed (test plan §7.1, write-reports.py)
    vs = [c["verdict"] for c in R.cases]
    if vs:
        calc = "FAIL" if "FAIL" in vs else "BLOCKED" if "BLOCKED" in vs else "PASS" if all(v in ("PASS", "N/A") for v in vs) else "INCOMPLETE"
        if R.meta["verdict"] in VERDICTS and R.meta["verdict"] != calc:
            R.err(f"Verdict says {R.meta['verdict']} but the case rows give {calc}")
        open_ = [c["id"] for c in R.cases if c["verdict"] in ("NOT RUN", "NOT AUTOMATED", "MANUAL", "AGENT RUN")]
        if open_:
            R.warn(f"{len(open_)} case(s) still without a verdict (NOT RUN / NOT AUTOMATED / MANUAL / AGENT RUN): task not done")

    # ---- links and embedded screenshots
    for target in LINK_RE.findall(text):
        if re.match(r"[a-z]+:", target) or target.startswith("#"):
            continue
        if TEXT_ONLY and target.startswith(MEDIA_DIRS):
            continue
        if not os.path.exists(os.path.join(folder, target.split("#")[0])):
            R.err(f"broken link in test-report.md: {target}")
    shots = sorted(glob.glob(os.path.join(folder, "screenshots", "*.png")))
    named = {os.path.basename(e) for c in info["cases"] for e in c["evidence"]}
    for s in shots:
        n = os.path.basename(s)
        if f"screenshots/{n}" not in text:
            R.warn(f"screenshot not linked in the report: screenshots/{n}")
        if named and n not in named and not re.match(r"\d{2}[a-z]-", n):
            R.warn(f"screenshot name not in the task's Cases table: {n} (extra shots: add a letter, e.g. 03b-…)")

    # ---- video
    ran = any(v in ("PASS", "FAIL", "BLOCKED") for v in vs)
    vids = [v for v in glob.glob(os.path.join(folder, "video", "*")) if os.path.getsize(v) > 0]
    if ran and not vids and not TEXT_ONLY:
        (R.err if info["video_required"] else R.warn)(
            "no video in video/" + (" (required: task has P0 / smoke / integration cases)" if info["video_required"] else ""))

    # ---- videos not made small yet (tools/shrink-media.sh tags its output)
    if not TEXT_ONLY and shutil.which("ffprobe"):
        for v in glob.glob(os.path.join(folder, "video", "*")):
            try:
                tag = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format_tags=comment", "-of",
                                      "default=nw=1:nk=1", v], capture_output=True, text=True, timeout=20).stdout
            except (OSError, subprocess.SubprocessError):
                continue
            if "aquax-shrunk" not in tag:
                R.warn(f"{R.rel(v)} is not made small yet: ./tools/shrink-media.sh {task} before the commit (README §8)")

    # ---- size: GitHub refuses a file over 100 MB (the media go into git, README §8)
    for dp, dn, fn in os.walk(folder):
        for n in fn:
            p = os.path.join(dp, n)
            mb = os.path.getsize(p) / 1_000_000
            if mb > 95:
                R.err(f"{R.rel(p)} is {mb:.0f} MB: GitHub refuses files over 100 MB (split the video, README §8)")
            elif mb > 50:
                R.warn(f"{R.rel(p)} is {mb:.0f} MB: keep media under 50 MB (README §8)")

    # ---- residue and secrets
    for name in os.listdir(folder):
        if name.startswith(".") and name != ".DS_Store" or name.endswith(".env") or name in (".auth",):
            R.err(f"forbidden file in the evidence folder: {name}")
        elif name not in ALLOWED_TOP and name != ".DS_Store":
            R.warn(f"unexpected file or folder (no residue, README §1 rule 3): {name}")
    for dp, dn, fn in os.walk(folder):
        dn[:] = [d for d in dn if d not in ("node_modules",)]
        for n in fn:
            p = os.path.join(dp, n)
            if n.endswith(".env") or ".local.env" in n or n in ("cookies.json", "storageState.json") or (dp.endswith(".auth")):
                R.err(f"credential file in the evidence folder: {R.rel(p)}")
                continue
            if not n.lower().endswith(TEXT_EXT) or os.path.getsize(p) > 20_000_000:
                continue
            body = open(p, encoding="utf-8", errors="replace").read()
            for k, v in SECRETS.items():
                if v in body:
                    R.err(f"{R.rel(p)} contains the value of {k} (mask it as ****)")
            if JWT_RE.search(body):
                R.err(f"{R.rel(p)} contains a token (JWT); mask it as ***")
            if BEARER_RE.search(body):
                R.err(f"{R.rel(p)} contains an unmasked Bearer token; write 'Bearer ***'")
            for k, v in EMAILS.items():
                if v in body:
                    R.warn(f"{R.rel(p)} shows the login email of {k}; reports name data codes only")

    # ---- agent-results.json
    ap = os.path.join(folder, "agent-results.json")
    if os.path.exists(ap):
        try:
            data = json.load(open(ap, encoding="utf-8"))
            for c in data.get("cases", []):
                st = str(c.get("status", "")).upper()
                if st and st not in ("PASS", "FAIL", "BLOCKED", "N/A"):
                    R.err(f"agent-results.json: {c.get('case')} status {st} is not PASS/FAIL/BLOCKED/N/A")
                if st in ("PASS", "FAIL") and not c.get("actual"):
                    R.err(f"agent-results.json: {c.get('case')} {st} without 'actual' (what was observed)")
                if st in ("PASS", "FAIL") and not c.get("steps"):
                    R.warn(f"agent-results.json: {c.get('case')} {st} without 'steps' (the report's step table stays 'not recorded')")
            for b in data.get("bugs", []):
                if not b.get("bugs_list_id") and str(b.get("id", "")).startswith("BUG-"):
                    R.warn(f"bug {b.get('id')} is not in the team Bugs List yet (bugs_list_id empty)")
                if b.get("severity") not in ("Critical", "High", "Medium", "Low"):
                    R.warn(f"agent-results.json: bug {b.get('id')} severity '{b.get('severity')}' is not Critical/High/Medium/Low")
            rj = os.path.join(folder, "results.json")
            if not os.path.exists(rj) or "agent" not in json.load(open(rj, encoding="utf-8")) or os.path.getmtime(ap) > os.path.getmtime(rp if os.path.exists(rp) else ap) + 1:
                R.warn("agent-results.json is newer than the report: run python3 -I tools/write-reports.py agent " + task)
        except ValueError as e:
            R.err(f"agent-results.json is not valid JSON: {e}")

    # ---- bug table
    for h, rs in tables(section(text, "Bugs found")):
        ci = {plain(n): i for i, n in enumerate(h)}
        for r in rs:
            if len(r) == len(h) and any(r):
                g = lambda n: plain(r[ci[n]]) if n in ci else ""
                R.bugs.append(dict(id=g("Bug ID") or g("Bug ID (Bugs List)"), bugs_list_id=g("Bugs List"), case=g("Case"),
                                   summary=(g("Description") or g("Summary"))[:200], severity=g("Severity")))
    return R


# ------------------------------------------------------------------ main
def discover():
    out = []
    for plat, base in (("ios", REPORTS), ("android", os.path.join(REPORTS, "android"))):
        for d in sorted(glob.glob(os.path.join(base, "TT-*"))):
            if os.path.isdir(d):
                out.append((os.path.basename(d), plat))
    return out


def scan_traces():
    """Playwright trace.zip files keep every action, including fill(password). Find any that hold a secret value or
    a token, anywhere under test-reports/ (task folders and _playwright-output). Returns (path, what) pairs."""
    hits = []
    for z in glob.glob(os.path.join(REPORTS, "**", "*.zip"), recursive=True):
        try:
            with zipfile.ZipFile(z) as zf:
                for member in zf.namelist():
                    data = zf.read(member)
                    found = [k for k, v in SECRETS.items() if v.encode() in data]
                    if JWT_RE.search(data.decode("utf-8", "replace")):
                        found.append("a token (JWT)")
                    if found:
                        hits.append((os.path.relpath(z, ROOT), ", ".join(sorted(set(found)))))
                        break
        except (zipfile.BadZipFile, OSError):
            continue
    return hits


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("tasks", nargs="*")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--android", action="store_true", help="check test-reports/android/<Task-ID>")
    ap.add_argument("--catalog", action="store_true", help="with --all: add tasks that have no folder yet (verdict MISSING)")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--text-only", action="store_true",
                    help="skip the checks of screenshots / video / attachments (when they are not in this checkout)")
    a = ap.parse_args()
    global TEXT_ONLY
    TEXT_ONLY = a.text_only
    if not a.tasks and not a.all:
        ap.error("name one or more Task IDs, or --all")
    jobs = discover() if a.all else [(t, "android" if a.android else "ios") for t in a.tasks]
    reports = [check(t, p) for t, p in jobs]
    if a.all and a.catalog:
        have = {t for t, p in jobs if p == "ios"}
        for t in all_tasks():
            if t not in have:
                R = Report(t, "ios", os.path.join(REPORTS, t))
                R.info = parse_task(t)
                R.cases = [dict(id=c["id"], prio=c["prio"], verdict="NOT RUN", bug="", **R.info["trace"].get(c["id"], {}))
                           for c in R.info["cases"]]
                reports.append(R)
    if not SECRETS:
        note = f"env file not found or has no passwords ({os.path.relpath(ENV_FILE, ROOT) if ENV_FILE.startswith(ROOT) else ENV_FILE}): secret values were not checked, only token patterns"
    else:
        note = ""
    if a.json:
        out = []
        for R in reports:
            i = R.info or {}
            out.append(dict(task=R.task, platform=R.platform, folder=os.path.relpath(R.folder, ROOT), title=i.get("title", ""),
                            ticket=i.get("ticket", ""), surface=i.get("surface", ""), phase=i.get("phase", ""),
                            priority=i.get("priority", ""), group=i.get("group", ""), video_required=i.get("video_required", False),
                            **R.meta, cases=R.cases, bugs=R.bugs,
                            issues=[dict(level=l, message=m) for l, m in R.issues]))
        json.dump(dict(root=ROOT, note=note, reports=out), sys.stdout, indent=1, ensure_ascii=False)
        print()
    else:
        for R in reports:
            n = {}
            for c in R.cases:
                n[c["verdict"]] = n.get(c["verdict"], 0) + 1
            where = ("android/" if R.platform == "android" else "") + R.task
            print(f"{where} — {R.meta['verdict']} · " + (" · ".join(f"{k} {v}" for k, v in n.items()) or "no cases"))
            for l, m in R.issues:
                print(f"  {l:5}  {m}")
        if note:
            print(f"note: {note}")
    traces = scan_traces()
    for z, what in traces:
        print(f"ERROR  {z} holds {what}: delete it (rm), never attach a trace to a bug or report", file=sys.stderr)
    return 1 if traces or any(l == "ERROR" for R in reports for l, _ in R.issues) else 0


if __name__ == "__main__":
    sys.exit(main())
