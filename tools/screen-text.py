"""Print what is on the app screen as a few short lines, instead of a screenshot or the raw Maestro hierarchy
(the raw hierarchy is about 20,000 tokens; a screenshot about 1,500; this is usually under 500).

usage:
  python3 -I tools/screen-text.py                    booted iOS Simulator
  python3 -I tools/screen-text.py --android          running Android emulator
  python3 -I tools/screen-text.py --grep "Lưu|Save"  only lines that match (regular expression, case-insensitive)
  python3 -I tools/screen-text.py --file hier.json   from a saved `maestro hierarchy` output
  options: --device <udid / adb serial>, --ids (also show resource-ids / testIDs), --max 120 (lines)

One line per visible element, top to bottom, left to right:
  "Đăng nhập"  [button-ish: id=login-submit]  @ 201,640  (disabled)
Coordinates are the element's centre in screen points: `tapOn: { point: "201,640" }` works when a label is not unique.
Reads only: it never taps or types. Passwords on screen are not shown (secure fields have no text in the hierarchy).
"""
import argparse, json, os, re, shutil, subprocess, sys

p = argparse.ArgumentParser(add_help=False)
p.add_argument("--android", action="store_true")
p.add_argument("--device")
p.add_argument("--file")
p.add_argument("--grep")
p.add_argument("--ids", action="store_true")
p.add_argument("--max", type=int, default=120)
p.add_argument("-h", "--help", action="store_true")
a = p.parse_args()
if a.help:
    sys.exit(__doc__)


def device():
    if a.device:
        return a.device
    if a.android:
        sdk = os.environ.get("ANDROID_HOME") or os.environ.get("ANDROID_SDK_ROOT") or os.path.expanduser("~/Library/Android/sdk")
        adb = shutil.which("adb") or os.path.join(sdk, "platform-tools", "adb")
        if not os.path.exists(adb) and not shutil.which(adb):
            sys.exit("adb not found: ./tools/setup.sh android (or Android Studio > SDK Manager > Platform-Tools).")
        out = subprocess.run([adb, "devices"], capture_output=True, text=True).stdout
        m = re.search(r"^(emulator-\d+)\s+device$", out, re.M)
        return m.group(1) if m else sys.exit("No running Android emulator (PLATFORM=android ./maestro/step.sh prepare).")
    out = subprocess.run(["xcrun", "simctl", "list", "devices", "booted"], capture_output=True, text=True).stdout
    m = re.search(r"\(([0-9A-F-]{36})\) \(Booted\)", out)
    return m.group(1) if m else sys.exit("No booted iOS Simulator (./maestro/step.sh prepare).")


if a.file:
    raw = open(a.file, encoding="utf-8").read()
else:
    maestro = shutil.which("maestro") or os.path.expanduser("~/.maestro/bin/maestro")
    r = subprocess.run([maestro, "--device", device(), "hierarchy"], capture_output=True, text=True, timeout=180)
    raw = r.stdout
    if r.returncode != 0 or "{" not in raw:
        sys.exit("maestro hierarchy failed: " + (r.stderr.strip().splitlines() or ["no output"])[-1][:200])
tree = json.loads(raw[raw.index("{"):])

rows, seen = [], set()


def walk(n):
    at = n.get("attributes", {})
    m = re.match(r"\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]", at.get("bounds", ""))
    if m:
        x1, y1, x2, y2 = map(int, m.groups())
        label = next((at.get(k, "").strip() for k in ("text", "accessibilityText", "value", "hintText", "title") if at.get(k, "").strip()), "")
        rid = at.get("resource-id", "").strip()
        if (label or (a.ids and rid)) and x2 > x1 and y2 > y1:
            flags = [f for f, on in (("disabled", at.get("enabled") == "false"), ("checked", at.get("checked") == "true"),
                                     ("selected", at.get("selected") == "true"), ("focused", at.get("focused") == "true")) if on]
            cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
            key = (label, rid if a.ids else "", cx // 4, cy // 4)
            if key not in seen:
                seen.add(key)
                rows.append((y1, x1, label, rid, cx, cy, flags, (x1, y1, x2, y2)))
    for c in n.get("children", []):
        walk(c)


walk(tree)
# a group whose label repeats a smaller element inside it (iOS containers) adds nothing: drop the group
def inside(inner, outer):
    return outer[0] <= inner[0] and outer[1] <= inner[1] and inner[2] <= outer[2] and inner[3] <= outer[3] and inner != outer


rows = [r for r in rows if not any(o is not r and o[2] == r[2] and inside(o[7], r[7]) for o in rows)]
rows.sort(key=lambda r: (r[0] // 8, r[1]))
out = []
for y1, x1, label, rid, cx, cy, flags, _b in rows:
    line = (f'"{label[:80]}"' if label else "(no text)") + (f"  id={rid}" if a.ids and rid else "") + f"  @ {cx},{cy}" \
        + (f"  ({', '.join(flags)})" if flags else "")
    if a.grep and not re.search(a.grep, line, re.I):
        continue
    if out and out[-1] == line:
        continue
    out.append(line)
print("\n".join(out[: a.max]) or "(no text on screen)")
if len(out) > a.max:
    print(f"… {len(out) - a.max} more lines (use --grep or --max)")
