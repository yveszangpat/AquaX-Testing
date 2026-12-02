"""Generate draft test scripts for every case in AquaX-Testing-v2.1/test-tasks.

usage: python3 -I generate.py <tasks.json> <output-dir: the combined test folder>

app cases    -> maestro/flows/<TASK>__<evidence-stem>.yaml       (Maestro, iOS Simulator)
web cases    -> playwright/tests/<TASK>.spec.ts                   (Playwright browser)
API evidence -> playwright/tests/<TASK>.spec.ts                   (Playwright request)
real iPhone  -> manual/REAL-IPHONE-CASES.md                       (tester on a real phone)

Every generated script is a draft: it logs in with the right account, carries the steps, the expected
result and the exact evidence names, then fails on purpose with "NOT AUTOMATED YET" until a person writes
the real steps. TT-SMOKE is skipped because its flows are hand-written.
"""
import json, os, re, sys, collections

tasks = json.load(open(sys.argv[1], encoding="utf-8"))
OUT = sys.argv[2]
FLOWS = os.path.join(OUT, "maestro", "flows")
SPECS = os.path.join(OUT, "playwright", "tests")
MANUAL = os.path.join(OUT, "manual")
for d in (FLOWS, SPECS, MANUAL):
    os.makedirs(d, exist_ok=True)

HAND_WRITTEN = {"TT-SMOKE"}

MANUAL_RE = (r"(?i)\bpush\b|camera|chụp|photo library|take a photo|offline|airplane|network (is )?(off|lost|down)"
             r"|mất mạng|lock screen|background|kill the app|force-close|reinstall|deep link from|tap the push"
             r"|notification banner")
WEB_RE = r"(?i)\bweb\b|portal|browser|\bAdmin\b|dashboard"
WRITE_RE = (r"(?i)\b(create|add|delete|remove|edit|rename|save|submit|assign|unassign|suspend|activate|"
            r"toggle|turn (on|off)|enable|disable|close|accept|complete|resolve|update|change|reset|resend|"
            r"upload|calibrat|send|confirm|mark .* read|read all)\b|thêm|xóa|sửa|lưu|gửi|gán|tạm dừng|kích hoạt")
CODE_RE = r"\b(Admin|[OUST]\d)\b"
ROLE_OF = {"O1": "OWNER", "U1": "MANAGER", "S1": "MANAGER", "T1": "TECHNICIAN", "Admin": "ADMIN"}
TAP_RE = r"(?i)\b(?:tap|taps|tapping|open|opens|press|toggle|choose|select)\s+(?:the\s+)?\"([^\"]{2,40})\""


def kind(task, case):
    txt = case["steps"] + " " + case["expected"]
    surf = task["surface"]
    if case["evidence"] and all(e.endswith(".json") for e in case["evidence"]):
        return "api"
    if "real iPhone" in surf and re.search(MANUAL_RE, txt):
        return "manual"
    if "Web" in surf and ("iOS" not in surf or re.search(WEB_RE, txt)):
        return "web"
    return "app"


def account(task, case, surface):
    codes = re.findall(CODE_RE, case["steps"])
    code = codes[0] if codes else ("Admin" if surface == "web" else "O1")
    return code, ROLE_OF.get(code, code.upper())


def steps_of(case):
    return [s.strip() for s in re.split(r"<br>", case["steps"]) if s.strip()]


def clean(s):
    return re.sub(r"<br>", " ", s).replace("\\|", "|")


def yq(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def is_write(case):
    return bool(re.search(WRITE_RE, case["steps"]))


def taps(text):
    return re.findall(TAP_RE, text)


# ---------------------------------------------------------------- Maestro
def maestro_flow(task, case, pngs):
    code, role = account(task, case, "app")
    tags = ["generated", "draft", case["prio"]]
    tags.append("writes-data" if is_write(case) else "read-only")
    lines = [
        f"# {case['id']} · {task['id']} · {case['prio']} · {case['type']} · GENERATED DRAFT",
        f"# Task: {task['title']}",
        "# Steps:",
    ] + [f"#   {clean(s)}" for s in steps_of(case)] + [
        f"# Expected: {clean(case['expected'])}",
        f"# Account: {code} -> ${{{role}_EMAIL}} / ${{{role}_PASSWORD}}",
        f"# Test data codes: see test-tasks/{task['file']} (Test data) and test plan Q-19",
        "# To finish: write the steps below the TODO line, delete the assertTrue block, remove the draft tag.",
        "appId: ${APP_ID}",
        f"name: {yq(case['id'] + ' ' + clean(steps_of(case)[0])[:80])}",
        "tags:",
    ] + [f"  - {t}" for t in tags] + [
        "---",
        "- runFlow: ../subflows/launch.yaml",
        "- runFlow:",
        "    file: ../subflows/login.yaml",
        "    env:",
        f"      EMAIL: ${{{role}_EMAIL}}",
        f"      PASSWORD: ${{{role}_PASSWORD}}",
        "- assertTrue:",
        "    condition: ${false}",
        f"    label: {yq('NOT AUTOMATED YET: ' + case['id'] + ' - write the steps in this flow')}",
    ]
    st = steps_of(case)
    for i, s in enumerate(st, 1):
        lines.append(f"# TODO step {i}: {clean(s)}")
        for lab in taps(s):
            lines.append(f"# - tapOn: {yq('(?i)' + re.sub(r'([.*+?^$()\[\]{}|\\])', r'\\\1', lab))}")
    lines.append("- runFlow: ../subflows/assert-no-error.yaml")
    for p in pngs:
        lines.append(f"- takeScreenshot: ${{SHOT_DIR}}/{p[:-4]}")
    return "\n".join(lines) + "\n"


# ---------------------------------------------------------------- Playwright
# Cases about logging in, sessions or tokens must not reuse a saved session (tests/auth.setup.ts).
FRESH_RE = r"(?i)session|expire|expiry|log ?out|sign ?out|password|re-?log ?in|\btoken\b|without logging in|not logged in"

def ts(s):
    return "'" + s.replace("\\", "\\\\").replace("'", "\\'") + "'"


def pw_test(task, case, surface, files):
    code, role = account(task, case, surface)
    tags = ["@generated", "@draft", "@" + case["prio"], "@writes-data" if is_write(case) else "@read-only"]
    title = f"{case['id']}{' [API]' if surface == 'api' else ''} {clean(steps_of(case)[0])[:80]}"
    body = [f"test({ts(title)}, {{ tag: [{', '.join(ts(t) for t in tags)}] }}, async ({{ page, request }}) => {{"]
    body += [f"  // {clean(s)}" for s in steps_of(case)]
    body.append(f"  // Expected: {clean(case['expected'])}")
    body.append(f"  // Account: {code} ({role})")
    if surface == "web":
        fresh = ", { fresh: true }" if re.search(FRESH_RE, case["steps"] + " " + case["expected"]) else ""
        body.append(f"  await webLogin(page, {ts(code)}{fresh});")
        for lab in sum((taps(s) for s in steps_of(case)), []):
            body.append(f"  // await page.getByText({ts(lab)}).click();")
        body.append(f"  notAutomated({ts(case['id'])});")
        for f in files:
            name = f.split("/", 1)[1]
            body.append(f"  await page.screenshot({{ path: shot(TASK, {ts(name)}), fullPage: true }});")
    else:
        fresh = ", { fresh: true }" if re.search(FRESH_RE, case["steps"] + " " + case["expected"]) else ""
        body.append(f"  const token = await apiLogin(request, {ts(code)}{fresh});")
        body.append("  // TODO: send the request the steps describe, for example:")
        body.append("  // const req = { method: 'GET', url: api('/api/...'), headers: auth(token) };")
        body.append("  // const res = await request.fetch(req.url, { method: req.method, headers: req.headers });")
        body.append("  // expect(res.status()).toBe(403);")
        body.append(f"  notAutomated({ts(case['id'])}, token);")
        for f in files:
            name = f.split("/", 1)[1]
            body.append(f"  // await saveExchange(TASK, {ts(name)}, req, res);")
    body.append("});")
    return "\n".join(body)


counts = collections.Counter()
manual_rows = collections.defaultdict(list)
specs = collections.defaultdict(list)
index_rows = []

for task in tasks:
    if task["id"] in HAND_WRITTEN:
        continue
    for case in task["cases"]:
        pngs = [e.split("/", 1)[1] for e in case["evidence"] if e.endswith(".png")]
        jsons = [e for e in case["evidence"] if e.endswith(".json")]
        k = kind(task, case)
        where = []
        if k == "manual":
            manual_rows[task["id"]].append(case)
            counts["manual"] += 1
            where.append("manual")
        elif pngs:
            if k == "web":
                specs[task["id"]].append(pw_test(task, case, "web", [e for e in case["evidence"] if e.endswith(".png")]))
                counts["web"] += 1
                where.append("playwright web")
            else:
                stem = pngs[0][:-4]
                fn = f"{task['id']}__{stem}.yaml"
                open(os.path.join(FLOWS, fn), "w", encoding="utf-8").write(maestro_flow(task, case, pngs))
                counts["app"] += 1
                where.append("maestro")
        if jsons and k != "manual":
            specs[task["id"]].append(pw_test(task, case, "api", jsons))
            counts["api"] += 1
            where.append("playwright api")
        index_rows.append((task["id"], case["id"], case["prio"], " + ".join(where)))

HEADER = """// GENERATED DRAFT from test-tasks/{file} - {title}
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import {{ test, expect }} from '../fixtures';
import {{ webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated }} from '../support/aquax';

const TASK = '{tid}';
void expect; void api; void auth; void saveExchange;

"""
by_id = {t["id"]: t for t in tasks}
for tid, tests in specs.items():
    t = by_id[tid]
    open(os.path.join(SPECS, f"{tid}.spec.ts"), "w", encoding="utf-8").write(
        HEADER.format(file=t["file"], title=t["title"], tid=tid) + "\n\n".join(tests) + "\n")

# manual list
m = ["# Real-iPhone cases (tester on a real phone)", "",
     "These cases need push notifications, the camera or offline / background behaviour, which the iOS Simulator",
     "cannot reproduce. They were picked automatically from the tasks whose Surface says \"+ real iPhone\" by",
     "keywords in the steps; move a case to Maestro if it turns out not to need a real phone.", "",
     "Evidence goes to `test-reports/<Task-ID>/` with exactly the names below "
     "(screenshots from the phone: side button + volume up, then AirDrop to the Mac and rename).", ""]
for tid, cases in manual_rows.items():
    m += [f"## {tid} — {by_id[tid]['title']}", "", "| Case | P | Steps | Expected | Evidence |", "|---|---|---|---|---|"]
    for c in cases:
        m.append(f"| {c['id']} | {c['prio']} | {c['steps']} | {c['expected']} | "
                 + "<br>".join(f"`{e}`" for e in c["evidence"]) + " |")
    m.append("")
m.append(f"Total: {counts['manual']} cases.")
open(os.path.join(MANUAL, "REAL-IPHONE-CASES.md"), "w", encoding="utf-8").write("\n".join(m) + "\n")

# index
ix = ["# Script index — every case and where its script is", "",
      "Generated from `test-tasks/`. TT-SMOKE flows are hand-written; all others are drafts.", "",
      "| Task | Case | P | Script |", "|---|---|---|---|"]
for t in tasks:
    if t["id"] in HAND_WRITTEN:
        for c in t["cases"]:
            ix.append(f"| {t['id']} | {c['id']} | {c['prio']} | maestro (hand-written) |")
ix += [f"| {a} | {b} | {c} | {d} |" for a, b, c, d in index_rows]
open(os.path.join(OUT, "SCRIPT-INDEX.md"), "w", encoding="utf-8").write("\n".join(ix) + "\n")

print(dict(counts), "spec files", len(specs), "manual tasks", len(manual_rows), "index rows", len(ix) - 6)
