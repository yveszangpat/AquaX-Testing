#!/usr/bin/env bash
# First run after cloning (and any run after): find out which computer this is, install what is missing and open
# the test device. Safe to run again: every step skips what is already there.
#
#   ./start.sh            Mac: iOS Simulator (installs Java, Maestro, the iOS runtime and an iPhone simulator if missing)
#   ./start.sh android    Mac: the Android emulator instead (installs the Android SDK, emulator, AVD if missing)
#   Windows: double-click start.cmd (Android emulator). Running ./start.sh in Git Bash hands over to it.
#
# Options: DEVICE=<simulator name / UDID, or AVD name> picks the device; ENV_FILE=<path> the accounts file.
# When the env file has the build (AQX_IOS_APP / AQX_ANDROID_APK), it is installed on the device too.
# Asks a person only for what needs one: the Mac password (Homebrew, Xcode setup) and the Apple ID for Xcode.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
TARGET="$(echo "${1:-}" | tr '[:upper:]' '[:lower:]')"

info() { printf '\n==> %s\n' "$*"; }
ok()   { printf '[OK]   %s\n' "$*"; }
note() { printf '[INFO] %s\n' "$*"; }
die()  { printf '\n[ERROR] %s\n' "$*" >&2; exit 1; }

case "$(uname -s)" in
  Darwin) OS=mac ;;
  MINGW*|MSYS*|CYGWIN*) OS=windows ;;
  Linux) OS=linux ;;
  *) OS=other ;;
esac

if [[ "$OS" == windows ]]; then
  echo "Windows detected: handing over to start.cmd (PowerShell)."
  exec powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$ROOT/tools/start.ps1")" "$@"
fi
[[ "$OS" == mac ]] || die "This computer is $(uname -s). start.sh supports a Mac (iOS Simulator / Android emulator) and Windows (start.cmd)."

echo "AquaX start · Mac ($(uname -m)) · macOS $(sw_vers -productVersion)"
env_val() { [[ -f "$ENV_FILE" ]] && grep -E "^[[:space:]]*$1=" "$ENV_FILE" | tail -1 | cut -d= -f2- | sed -E "s/^[\"']//; s/[\"']$//" || true; }

# ---------- 1. Homebrew, Java 17 and Maestro ----------
if ! command -v brew >/dev/null; then
  for b in /opt/homebrew/bin/brew /usr/local/bin/brew; do [[ -x "$b" ]] && eval "$("$b" shellenv)"; done
fi
if ! command -v brew >/dev/null; then
  info "Homebrew (asks for the Mac password)"
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  for b in /opt/homebrew/bin/brew /usr/local/bin/brew; do [[ -x "$b" ]] && eval "$("$b" shellenv)"; done
  command -v brew >/dev/null || die "Homebrew did not install. Install it from https://brew.sh, then run ./start.sh again."
fi
ok "brew"
"$ROOT/tools/setup.sh" maestro
export PATH="$HOME/.maestro/bin:$PATH"
command -v maestro >/dev/null || die "Maestro is not on PATH after the install. Open a new terminal and run ./start.sh again."

# ---------- 2a. Android emulator (./start.sh android) ----------
if [[ "$TARGET" == android ]]; then
  "$ROOT/tools/setup.sh" android
  if [[ -n "$(env_val AQX_ANDROID_APK)" ]]; then
    PLATFORM=android "$ROOT/maestro/step.sh" prepare        # boots the emulator it finds and installs the APK
  else
    SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
    ADB="$SDK/platform-tools/adb"; EMU="$SDK/emulator/emulator"
    SERIAL="$("$ADB" devices | awk '$2 == "device" && $1 ~ /^emulator-/ {print $1; exit}')"
    if [[ -z "$SERIAL" ]]; then
      AVD="${DEVICE:-$(env_val AQX_ANDROID_AVD)}"; AVD="${AVD:-$("$EMU" -list-avds | head -1)}"
      info "Booting Android emulator $AVD"
      nohup "$EMU" -avd "$AVD" -no-snapshot-save -no-boot-anim >/dev/null 2>&1 &
      "$ADB" wait-for-device
      for _ in $(seq 1 150); do
        [[ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == 1 ]] && break; sleep 2
      done
      SERIAL="$("$ADB" devices | awk '$2 == "device" && $1 ~ /^emulator-/ {print $1; exit}')"
    fi
    ok "Android emulator ready: $SERIAL"
    note "AQX_ANDROID_APK is empty: get the .apk from Dev, then ./tools/setup.sh apk <file> and PLATFORM=android ./maestro/step.sh prepare"
  fi
  echo; echo "Next: ./tools/preflight.sh, then ./tools/agent-login.sh app O1 android"
  exit 0
fi

# ---------- 2b. Xcode and the iOS Simulator ----------
info "Xcode and the iOS Simulator"
if ! xcrun simctl help >/dev/null 2>&1; then
  XCODE="$(ls -d /Applications/Xcode*.app 2>/dev/null | head -1 || true)"
  if [[ -n "$XCODE" ]]; then
    note "Xcode is installed but not selected: setting it up (asks for the Mac password)"
    sudo xcode-select -s "$XCODE/Contents/Developer"
    sudo xcodebuild -license accept
    sudo xcodebuild -runFirstLaunch
  else
    open "macappstore://apps.apple.com/app/id497799835" 2>/dev/null || true
    die "Xcode is not installed. It needs your Apple ID, so install it yourself: the App Store page is open (or https://developer.apple.com/xcode/). Open Xcode once, then run ./start.sh again."
  fi
  xcrun simctl help >/dev/null 2>&1 || die "simctl still does not work. Open Xcode once (it finishes the setup), then run ./start.sh again."
fi
ok "Xcode $(xcodebuild -version 2>/dev/null | head -1 | awk '{print $2}')"

ios_runtime() {   # newest available iOS runtime identifier
  xcrun simctl list -j runtimes | python3 -c '
import json, sys
r = [x for x in json.load(sys.stdin)["runtimes"] if x.get("platform") == "iOS" and x.get("isAvailable")]
r.sort(key=lambda x: [int(p) for p in x["version"].split(".")])
print(r[-1]["identifier"] if r else "")'
}
RUNTIME="$(ios_runtime)"
if [[ -z "$RUNTIME" ]]; then
  info "iOS Simulator runtime (download about 8 GB)"
  xcodebuild -downloadPlatform iOS
  RUNTIME="$(ios_runtime)"
  [[ -n "$RUNTIME" ]] || die "No iOS runtime after the download. Install one in Xcode > Settings > Components, then run ./start.sh again."
fi
ok "iOS runtime: ${RUNTIME##*.}"

# Same choice as maestro/step.sh: DEVICE if set, else a booted simulator, else any available one (iPhone first).
UDID_RE='[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}'
if [[ -n "${DEVICE:-}" ]]; then
  UDID="$(xcrun simctl list devices available | grep -F "$DEVICE" | grep -m1 -oE "$UDID_RE" || true)"
  [[ -n "$UDID" ]] || die "Simulator '$DEVICE' not found. See: xcrun simctl list devices available"
else
  UDID="$(xcrun simctl list devices booted | grep 'iPhone' | grep -m1 -oE "$UDID_RE" || true)"
  [[ -n "$UDID" ]] || UDID="$(xcrun simctl list devices booted | grep -m1 -oE "$UDID_RE" || true)"
  [[ -n "$UDID" ]] || UDID="$(xcrun simctl list devices available | grep 'iPhone' | grep -m1 -oE "$UDID_RE" || true)"
  [[ -n "$UDID" ]] || UDID="$(xcrun simctl list devices available | grep -m1 -oE "$UDID_RE" || true)"
fi
if [[ -z "$UDID" ]]; then
  # No simulator at all: create one iPhone (iPhone 17 Pro when the runtime has it, else its newest "Pro").
  TYPE="$(xcrun simctl list -j runtimes | RT="$RUNTIME" python3 -c '
import json, os, re, sys
rt = next(x for x in json.load(sys.stdin)["runtimes"] if x["identifier"] == os.environ["RT"])
phones = [d for d in rt.get("supportedDeviceTypes", []) if d["name"].startswith("iPhone")]
def rank(d):
    m = re.search(r"iPhone (\d+)", d["name"])
    return (d["name"] == "iPhone 17 Pro", int(m.group(1)) if m else 0, d["name"].endswith(" Pro"))
phones.sort(key=rank)
print(phones[-1]["identifier"] + "|" + phones[-1]["name"] if phones else "")')"
  [[ -n "$TYPE" ]] || die "The iOS runtime has no iPhone device type. Add a simulator in Xcode > Window > Devices and Simulators."
  info "Creating simulator ${TYPE#*|}"
  UDID="$(xcrun simctl create "${TYPE#*|}" "${TYPE%%|*}" "$RUNTIME")"
fi
NAME="$(xcrun simctl list devices | grep -F "$UDID" | sed -E 's/^ *//; s/ \(.*//')"
if ! xcrun simctl list devices booted | grep -qF "$UDID"; then
  info "Booting $NAME"
  xcrun simctl boot "$UDID"
fi
open -a Simulator --args -CurrentDeviceUDID "$UDID" >/dev/null 2>&1 || true
xcrun simctl bootstatus "$UDID" -b >/dev/null
ok "Simulator open: $NAME"

# ---------- 3. The app build ----------
if [[ -n "$(env_val AQX_IOS_APP)" ]]; then
  DEVICE="$UDID" "$ROOT/maestro/step.sh" prepare
elif [[ ! -f "$ENV_FILE" ]]; then
  note "No env file yet: ./tools/make-env.sh (or ask the agent: create the env file), then ./tools/make-env.sh accounts, then ./start.sh again."
else
  note "AQX_IOS_APP is empty in the env file: ./tools/make-env.sh sync, then ./tools/setup.sh ios-app <file from Dev>, then ./start.sh again."
fi
echo; echo "Next: ./tools/preflight.sh, then ./tools/agent-login.sh app O1"
