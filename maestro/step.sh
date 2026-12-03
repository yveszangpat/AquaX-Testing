#!/usr/bin/env bash
# Reusable app steps for the agent (and testers) running cases by hand. There is no script per test case: the
# agent does each case's own steps itself and calls this only for the steps that repeat across cases.
#
#   ./maestro/step.sh prepare               boot the iOS Simulator (or Android emulator) and install the build
#   ./maestro/step.sh launch                fresh app start (clears data and keychain)
#   ./maestro/step.sh open-pond             open farm AQX_DATA_FARM_NAME, then pond AQX_DATA_POND_NAME
#   ./maestro/step.sh open-pond POND_NAME="QA-Ao 02"    override a variable for this call
#   ./maestro/step.sh assert-no-error       fail if an error message is on screen
#   ./maestro/step.sh do <<'EOF'            several Maestro commands in ONE call (saves agent turns and tokens), e.g.
#     - tapOn: "Thông báo"
#     - assertVisible: "Cài đặt thông báo"
#     - takeScreenshot: 01-access-01-u1-opens-the-thong-bao   # name only: saved as <name>.png in the report folder
#     EOF                                   TASK=<Task-ID> → test-reports/[android/]<Task-ID>/screenshots; SHOTS=<folder> overrides
#   ./maestro/step.sh --list                list the steps (maestro/subflows/*.yaml)
#   Log in as a data code: ./tools/agent-login.sh app O1 [android]   (password never shown)
#
# Options (environment variables): PLATFORM=ios|android (default ios), DEVICE=<simulator name / UDID, adb serial
# or AVD>, AQX_ROOT=<test folder>, ENV_FILE=<accounts file>.
# Every AQX_<ROLE>_EMAIL / _PASSWORD becomes <ROLE>_EMAIL / <ROLE>_PASSWORD and every AQX_DATA_<NAME> becomes
# <NAME> inside the step. Passwords and login emails are masked in the output. Screen recording is the agent's job
# (xcrun simctl io booted recordVideo …), started after logging in.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="${AQX_ROOT:-$(cd "$HERE/.." && pwd)}"
STEPS="$HERE/subflows"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
PLATFORM="$(echo "${PLATFORM:-ios}" | tr '[:upper:]' '[:lower:]')"
[[ "$PLATFORM" == ios || "$PLATFORM" == android ]] || { printf '[ERROR] PLATFORM must be ios or android\n' >&2; exit 1; }

die()  { printf '\n[ERROR] %s\n' "$*" >&2; exit 1; }
info() { printf '[aquax] %s\n' "$*"; }

STEP="${1:-}"
if [[ -z "$STEP" || "$STEP" == --list || "$STEP" == -h || "$STEP" == --help ]]; then
  echo "Steps: prepare (boot + install)"
  for f in "$STEPS"/*.yaml; do printf '  %-18s %s\n' "$(basename "$f" .yaml)" "$(sed -n '1s/^# *//p' "$f")"; done
  [[ -n "$STEP" ]] && exit 0 || exit 1
fi
shift
DO_FLOW=""
if [[ "$STEP" == do ]]; then
  # commands from stdin become a temporary flow next to the subflows, so "- runFlow: open-pond.yaml" works too
  [[ -t 0 ]] && die "usage: ./maestro/step.sh do <<'EOF' … Maestro commands … EOF"
  DO_FLOW="$STEPS/.do-$$.yaml"
  trap 'rm -f "$DO_FLOW"' EXIT
  { printf 'appId: ${APP_ID}\n---\n'; cat; } > "$DO_FLOW"
  grep -qE '^[[:space:]]*-' "$DO_FLOW" || die "No commands on stdin (lines starting with '- ')."
  grep -qiE '(inputText|input).*(PASSWORD|EMAIL)' "$DO_FLOW" && die "Log in with ./tools/agent-login.sh app <code>, not inside 'do'."
elif [[ "$STEP" != prepare ]]; then
  [[ -f "$STEPS/$STEP.yaml" ]] || die "No step '$STEP' (see ./maestro/step.sh --list)."
  [[ "$STEP" == agent-login || "$STEP" == login ]] && die "Log in with ./tools/agent-login.sh app <code> (it passes the account safely)."
fi
EXTRA=()
for kv in "$@"; do
  [[ "$kv" =~ ^[A-Z][A-Z0-9_]*= ]] || die "Arguments after the step must be NAME=value, not '$kv'."
  [[ "$kv" =~ _(EMAIL|PASSWORD)= ]] && die "Do not pass accounts on the command line; they come from the env file."
  EXTRA+=(-e "$kv")
done

# Android SDK tools: PATH first, then ANDROID_HOME / ANDROID_SDK_ROOT / the Android Studio default.
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
ADB="$(command -v adb || echo "$SDK/platform-tools/adb")"
EMULATOR="$(command -v emulator || echo "$SDK/emulator/emulator")"

# ---------- 1. Tools ----------
command -v maestro >/dev/null || die "Maestro is not installed. Run: curl -fsSL \"https://get.maestro.mobile.dev\" | bash"
command -v java    >/dev/null || die "Java 17+ is required by Maestro. Install it, e.g.: brew install openjdk@17"
if [[ "$PLATFORM" == ios ]]; then
  command -v xcrun >/dev/null || die "Xcode command-line tools missing. Install Xcode, then: xcode-select --install"
  xcrun simctl help >/dev/null 2>&1 || die "simctl is not available. Open Xcode once and install an iOS Simulator runtime."
else
  [[ -x "$ADB" ]] || die "adb not found: ./tools/setup.sh android (or set ANDROID_HOME)."
fi

# ---------- 2. Settings and accounts (values are never printed) ----------
[[ -f "$ENV_FILE" ]] || die "Missing $ENV_FILE. Copy .env.example to aquax-accounts.local.env and fill it in."
set -a; source "$ENV_FILE"; set +a
if [[ "$PLATFORM" == ios ]]; then
  [[ "$STEP" != prepare || -n "${AQX_IOS_APP:-}" ]] || die "AQX_IOS_APP is empty in the env file. Ask Dev for the simulator build (.app or .zip)."
  APP_ID="${AQX_IOS_BUNDLE_ID:-vn.aquax.app}"
else
  [[ "$STEP" != prepare || -n "${AQX_ANDROID_APK:-}" ]] || die "AQX_ANDROID_APK is empty in the env file. Ask Dev for the APK (not an .aab)."
  APP_ID="${AQX_ANDROID_PACKAGE:-${AQX_IOS_BUNDLE_ID:-vn.aquax.app}}"
fi

# Every AQX_<ROLE>_EMAIL / AQX_<ROLE>_PASSWORD becomes a Maestro variable <ROLE>_EMAIL / <ROLE>_PASSWORD.
MAESTRO_ENV=(-e "APP_ID=$APP_ID" -e "PLATFORM=$PLATFORM")
OUT_ARGS=()
if [[ -n "$DO_FLOW" ]]; then   # Maestro saves takeScreenshot only inside its output folder: a temp one, moved after
  SUB="$([[ "$PLATFORM" == android ]] && echo "android/" || true)"
  SHOTS="${SHOTS:-${TASK:+$ROOT/test-reports/$SUB$TASK/screenshots}}"
  SHOTS="${SHOTS:-$ROOT/test-reports/_shots}"
  OUTDIR="$(mktemp -d)"; OUT_ARGS=(--test-output-dir "$OUTDIR")
  trap 'rm -f "$DO_FLOW"; rm -rf "$OUTDIR"' EXIT
fi
SECRETS=()
EMAILS=()   # "email=<ROLE_EMAIL>": Maestro debug files (commands.json, logs) hold the typed email
for v in $(compgen -A variable | grep -E '^AQX_[A-Z0-9]+_(EMAIL|PASSWORD)$' || true); do
  MAESTRO_ENV+=(-e "${v#AQX_}=${!v}")
  [[ "$v" == *_PASSWORD && -n "${!v}" ]] && SECRETS+=("${!v}")
  [[ "$v" == *_EMAIL && -n "${!v}" ]] && EMAILS+=("${!v}=<${v#AQX_}>")
done
# Every AQX_DATA_<NAME> (test data such as farm / pond names) becomes a Maestro variable <NAME>.
for v in $(compgen -A variable | grep -E '^AQX_DATA_[A-Z0-9_]+$' || true); do
  MAESTRO_ENV+=(-e "${v#AQX_DATA_}=${!v}")
done

# ---------- 3. Device ----------
if [[ "$PLATFORM" == ios ]]; then
  UDID_RE='[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}'
  # Use whichever simulator is found: DEVICE=<name / UDID> if set, else a booted one, else any available one
  # (iPhone first). No model is hard-coded.
  if [[ -n "${DEVICE:-}" ]]; then
    UDID="$(xcrun simctl list devices available | grep -F "$DEVICE" | grep -m1 -oE "$UDID_RE" || true)"
    [[ -n "$UDID" ]] || die "Simulator '$DEVICE' not found. See: xcrun simctl list devices available"
  else
    UDID="$(xcrun simctl list devices booted | grep 'iPhone' | grep -m1 -oE "$UDID_RE" || true)"
    [[ -n "$UDID" ]] || UDID="$(xcrun simctl list devices booted | grep -m1 -oE "$UDID_RE" || true)"
    [[ -n "$UDID" ]] || UDID="$(xcrun simctl list devices available | grep 'iPhone' | grep -m1 -oE "$UDID_RE" || true)"
    [[ -n "$UDID" ]] || UDID="$(xcrun simctl list devices available | grep -m1 -oE "$UDID_RE" || true)"
    [[ -n "$UDID" ]] || die "No iOS simulator found. Add one in Xcode > Window > Devices and Simulators."
  fi
  DEVICE_NAME="$(xcrun simctl list devices | grep -F "$UDID" | sed -E 's/^ *//; s/ \(.*//')"
  RUNTIME="$(xcrun simctl list devices | awk -v u="$UDID" '/^-- /{r=$0} index($0,u){print r; exit}' | sed 's/-- //; s/ --//')"
  if ! xcrun simctl list devices booted | grep -qF "$UDID"; then
    info "Booting $DEVICE_NAME"
    xcrun simctl boot "$UDID"
  fi
  open -a Simulator --args -CurrentDeviceUDID "$UDID" >/dev/null 2>&1 || true
  xcrun simctl bootstatus "$UDID" -b >/dev/null
  info "Simulator: $DEVICE_NAME ($RUNTIME)"
else
  running_emulators() { "$ADB" devices | awk '$2 == "device" && $1 ~ /^emulator-/ {print $1}'; }
  UDID=""
  if [[ -n "${DEVICE:-}" ]] && "$ADB" devices | awk '{print $1}' | grep -qx -- "$DEVICE"; then
    UDID="$DEVICE"                                            # an adb serial that is already running
  elif [[ -z "${DEVICE:-}" ]]; then
    UDID="$(running_emulators | head -1)"
  fi
  if [[ -z "$UDID" ]]; then
    [[ -x "$EMULATOR" ]] || die "Android emulator not found. Install it in Android Studio > SDK Manager, or start an emulator first."
    AVD="${DEVICE:-${AQX_ANDROID_AVD:-$("$EMULATOR" -list-avds 2>/dev/null | head -1)}}"
    [[ -n "$AVD" ]] || die "No Android Virtual Device. Create one in Android Studio > Device Manager (e.g. Pixel 7, API 34)."
    "$EMULATOR" -list-avds 2>/dev/null | grep -qx -- "$AVD" || die "AVD '$AVD' not found. See: $EMULATOR -list-avds"
    BEFORE="$(running_emulators | tr '\n' ' ')"
    info "Booting Android emulator $AVD"
    nohup "$EMULATOR" -avd "$AVD" -no-snapshot-save -no-boot-anim >/dev/null 2>&1 &
    for _ in $(seq 1 120); do                                 # up to 4 minutes for the device to appear
      for s in $(running_emulators); do [[ " $BEFORE " == *" $s "* ]] || UDID="$s"; done
      [[ -n "$UDID" ]] && break; sleep 2
    done
    [[ -n "$UDID" ]] || die "Emulator $AVD did not start. Open it once from Android Studio to see the error."
  fi
  for _ in $(seq 1 150); do                                   # up to 5 minutes for Android to finish booting
    [[ "$("$ADB" -s "$UDID" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == 1 ]] && break; sleep 2
  done
  [[ "$("$ADB" -s "$UDID" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == 1 ]] || die "Emulator $UDID did not finish booting."
  DEVICE_NAME="$("$ADB" -s "$UDID" emu avd name 2>/dev/null | head -1 | tr -d '\r')"
  [[ -n "$DEVICE_NAME" && "$DEVICE_NAME" != OK ]] || DEVICE_NAME="$("$ADB" -s "$UDID" shell getprop ro.product.model | tr -d '\r')"
  RUNTIME="Android $("$ADB" -s "$UDID" shell getprop ro.build.version.release | tr -d '\r'), API $("$ADB" -s "$UDID" shell getprop ro.build.version.sdk | tr -d '\r')"
  info "Emulator: $DEVICE_NAME ($RUNTIME) · $UDID"
fi

# ---------- 4. Install the build ----------
if [[ "$STEP" == prepare ]]; then
  if [[ "$PLATFORM" == ios ]]; then
    APP_PATH="${AQX_IOS_APP/#\~/$HOME}"
    if [[ "$APP_PATH" == *.zip ]]; then
      TMP_APP="$(mktemp -d)"; unzip -q "$APP_PATH" -d "$TMP_APP"
      APP_PATH="$(find "$TMP_APP" -maxdepth 3 -name '*.app' -type d | head -1)"
    fi
    [[ -d "$APP_PATH" ]] || die "No .app found at AQX_IOS_APP. Put the Simulator build there: ./tools/setup.sh ios-app <file from Dev> (-sdk iphonesimulator, not an .ipa)."
    info "Installing $(basename "$APP_PATH")"
    xcrun simctl install "$UDID" "$APP_PATH"
  else
    APK="${AQX_ANDROID_APK/#\~/$HOME}"
    [[ "$APK" == *.aab ]] && die "AQX_ANDROID_APK is an .aab (Play Store bundle). Ask Dev for an .apk, e.g. eas build --profile preview."
    if [[ "$APK" == *.zip ]]; then
      TMP_APK="$(mktemp -d)"; unzip -q "$APK" -d "$TMP_APK"
      APK="$(find "$TMP_APK" -maxdepth 3 -name '*.apk' | head -1)"
    fi
    [[ -f "$APK" ]] || die "No .apk found at AQX_ANDROID_APK."
    info "Installing $(basename "$APK")"
    "$ADB" -s "$UDID" install -r -g "$APK" >/dev/null   # -r reinstall, -g grant runtime permissions
  fi
fi


# ---------- 5. Run the step ----------
[[ "$STEP" == prepare ]] && { info "ready: $DEVICE_NAME, build installed. Next: ./tools/agent-login.sh app <code>"; exit 0; }
command -v perl >/dev/null || die "perl is needed to mask passwords in the output."
set +e
FLOW="${DO_FLOW:-$STEPS/$STEP.yaml}"
maestro --device "$UDID" test ${OUT_ARGS[@]+"${OUT_ARGS[@]}"} "${MAESTRO_ENV[@]}" ${EXTRA[@]+"${EXTRA[@]}"} "$FLOW" 2>&1 \
  | SECRETS="$(printf '%s\n' ${SECRETS[@]+"${SECRETS[@]}"})" EMAILS="$(printf '%s\n' ${EMAILS[@]+"${EMAILS[@]}"})" perl -pe '
      BEGIN { @s = grep { length } split /\n/, $ENV{SECRETS}; @e = grep { length } split /\n/, $ENV{EMAILS}; }
      for my $x (@s) { s/\Q$x\E/****/g } for my $p (@e) { my ($v, $c) = split /=/, $p, 2; s/\Q$v\E/$c/g }'
rc=${PIPESTATUS[0]}
set -e
if [[ -n "$DO_FLOW" ]]; then   # screenshots taken before a failure are kept too
  saved=0
  while IFS= read -r f; do
    mkdir -p "$SHOTS"; mv -f "$f" "$SHOTS/$(basename "$f")"; saved=$((saved + 1))
  done < <(find "$OUTDIR" -name '*.png' -type f 2>/dev/null)
  info "$saved screenshot(s) -> ${SHOTS#$ROOT/}"
fi
[[ $rc -eq 0 ]] || die "Step '$STEP' failed on $DEVICE_NAME (see the lines above). Do the step by hand now and go on with the case (CLAUDE.md); note it as a deviation."
info "step '$STEP' done on $DEVICE_NAME"
