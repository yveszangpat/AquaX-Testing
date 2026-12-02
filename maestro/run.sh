#!/usr/bin/env bash
# AquaX app tests (iOS Simulator or Android emulator): one command for anyone who has Maestro installed.
#
#   ./maestro/run.sh                      run TT-SMOKE (default) on the iOS Simulator
#   ./maestro/run.sh TT-SMOKE TT-3187-01  run these test tasks
#   ./maestro/run.sh all                  run every task that has flows
#   ./maestro/run.sh --list               list tasks and flows, run nothing
#   ./maestro/run-android.sh TT-SMOKE     the same on an Android emulator (= PLATFORM=android ./maestro/run.sh)
#
# Options (environment variables):
#   PLATFORM=ios|android    ios (default) or android
#   DEVICE=<id or name>     iOS: simulator UDID or name (default: booted iPhone, else first available iPhone)
#                           Android: adb serial (emulator-5554) or AVD name (default: running emulator,
#                           else AQX_ANDROID_AVD, else the first AVD)
#   ALLOW_WRITE=1           also run flows tagged writes-data (never on App Store demo accounts, RSK-010)
#   INCLUDE_DRAFT=1         also run flows tagged draft (selectors not calibrated yet)
#   AQX_ROOT=<path>         test folder (default: the folder above maestro/; old layout: ../AquaX-Testing-v2.1)
#   ENV_FILE=<path>         accounts file (default: $AQX_ROOT/aquax-accounts.local.env)
#   NO_VIDEO=1              skip screen recording
#   SKIP_INSTALL=1          do not reinstall the app
#
# Flow tags ios-only / android-only are skipped on the other platform.
# Output: iOS test-reports/<Task-ID>/, Android test-reports/android/<Task-ID>/, each with screenshots/,
# video/<Task-ID>.mp4, maestro/ logs, junit.xml and test-report.md with a PASS / FAIL / BLOCKED verdict per case
# set by tools/write-reports.py; a tester checks every FAIL and BLOCKED (test-reports/README.md §6).
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
# Test folder (test-tasks/, test-reports/, aquax-accounts.local.env): the folder above maestro/ in the combined
# layout; falls back to a sibling ../AquaX-Testing-v2.1 (old two-folder layout). AQX_ROOT overrides both.
ROOT_DEFAULT="$(cd "$HERE/.." && pwd)"
if [[ ! -d "$ROOT_DEFAULT/test-tasks" && -d "$ROOT_DEFAULT/../AquaX-Testing-v2.1/test-tasks" ]]; then
  ROOT_DEFAULT="$(cd "$ROOT_DEFAULT/../AquaX-Testing-v2.1" && pwd)"
fi
ROOT="${AQX_ROOT:-$ROOT_DEFAULT}"
FLOWS="$HERE/flows"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
PLATFORM="$(echo "${PLATFORM:-ios}" | tr '[:upper:]' '[:lower:]')"
case "$PLATFORM" in
  ios)     REPORTS="$ROOT/test-reports" ;;
  android) REPORTS="$ROOT/test-reports/android" ;;   # kept apart so iOS and Android evidence never overwrite
  *) printf '[ERROR] PLATFORM must be ios or android\n' >&2; exit 1 ;;
esac

die()  { printf '\n[ERROR] %s\n' "$*" >&2; exit 1; }
info() { printf '[aquax] %s\n' "$*"; }

task_ids() {  # unique task IDs from flow file names <TASK-ID>__<nn>-<slug>.yaml
  ls "$FLOWS"/*__*.yaml 2>/dev/null | sed -e 's#.*/##' -e 's/__.*//' | sort -u
}

if [[ "${1:-}" == "--list" ]]; then
  for t in $(task_ids); do
    echo "$t"; ls "$FLOWS/${t}__"*.yaml | sed 's#.*/#    #'
  done
  exit 0
fi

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
  [[ -x "$ADB" ]] || die "adb not found. Install Android Studio (SDK Platform-Tools) or set ANDROID_HOME. See คู่มือการเทส.md ข้อ 11."
fi

# ---------- 2. Settings and accounts (values are never printed) ----------
[[ -f "$ENV_FILE" ]] || die "Missing $ENV_FILE. Copy .env.example to aquax-accounts.local.env and fill it in."
set -a; source "$ENV_FILE"; set +a
if [[ "$PLATFORM" == ios ]]; then
  [[ -n "${AQX_IOS_APP:-}" ]] || die "AQX_IOS_APP is empty in the env file. Ask Dev for the simulator build (.app or .zip)."
  APP_ID="${AQX_IOS_BUNDLE_ID:-vn.aquax.app}"
else
  [[ -n "${AQX_ANDROID_APK:-}" ]] || die "AQX_ANDROID_APK is empty in the env file. Ask Dev for the APK (not an .aab)."
  APP_ID="${AQX_ANDROID_PACKAGE:-${AQX_IOS_BUNDLE_ID:-vn.aquax.app}}"
fi

# Every AQX_<ROLE>_EMAIL / AQX_<ROLE>_PASSWORD becomes a Maestro variable <ROLE>_EMAIL / <ROLE>_PASSWORD.
MAESTRO_ENV=(-e "APP_ID=$APP_ID" -e "PLATFORM=$PLATFORM")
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
  if [[ -n "${DEVICE:-}" ]]; then
    UDID="$(xcrun simctl list devices available | grep -F "$DEVICE" | grep -m1 -oE "$UDID_RE" || true)"
    [[ -n "$UDID" ]] || die "Simulator '$DEVICE' not found. See: xcrun simctl list devices available"
  else
    UDID="$(xcrun simctl list devices booted | grep 'iPhone' | grep -m1 -oE "$UDID_RE" || true)"
    [[ -n "$UDID" ]] || UDID="$(xcrun simctl list devices available | grep 'iPhone' | grep -m1 -oE "$UDID_RE" || true)"
    [[ -n "$UDID" ]] || die "No iPhone simulator found. Add one in Xcode > Window > Devices and Simulators."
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
if [[ -z "${SKIP_INSTALL:-}" ]]; then
  if [[ "$PLATFORM" == ios ]]; then
    APP_PATH="$AQX_IOS_APP"
    if [[ "$APP_PATH" == *.zip ]]; then
      TMP_APP="$(mktemp -d)"; unzip -q "$APP_PATH" -d "$TMP_APP"
      APP_PATH="$(find "$TMP_APP" -maxdepth 3 -name '*.app' -type d | head -1)"
    fi
    [[ -d "$APP_PATH" ]] || die "No .app found at AQX_IOS_APP. It must be a Simulator build (-sdk iphonesimulator), not an .ipa."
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

# ---------- 5. Which tasks ----------
TASKS=("$@"); [[ ${#TASKS[@]} -gt 0 ]] || TASKS=(TT-SMOKE)
[[ "${TASKS[0]}" == "all" ]] && TASKS=($(task_ids))
EXCLUDE=()
EXCLUDE+=(agent-run)            # the AI agent runs these cases; reason in SCRIPT-INDEX.md (tools/route-to-agent.py)
[[ -n "${ALLOW_WRITE:-}" ]]   || EXCLUDE+=(writes-data)
[[ -n "${INCLUDE_DRAFT:-}" ]] || EXCLUDE+=(draft)
[[ "$PLATFORM" == ios ]] && EXCLUDE+=(android-only) || EXCLUDE+=(ios-only)
excluded() {  # true if the flow's tags list holds an excluded tag
  local t; for t in "${EXCLUDE[@]+"${EXCLUDE[@]}"}"; do
    grep -qE "^[[:space:]]*-[[:space:]]*$t[[:space:]]*$" "$1" && return 0
  done; return 1
}

scrub() {  # replace every password value in text output with ****
  local dir="$1" s f
  for s in "${SECRETS[@]+"${SECRETS[@]}"}"; do
    grep -rlF -- "$s" "$dir" 2>/dev/null | while read -r f; do
      PW="$s" perl -pi -e 's/\Q$ENV{PW}\E/****/g' "$f"
    done || true  # grep finds nothing -> exit 1; without this, set -e stops the run before the report
  done
  for s in "${EMAILS[@]+"${EMAILS[@]}"}"; do
    grep -rlF -- "${s%%=*}" "$dir" 2>/dev/null | while read -r f; do
      EM="${s%%=*}" CODE="${s#*=}" perl -pi -e 's/\Q$ENV{EM}\E/$ENV{CODE}/g' "$f"
    done || true
  done
}

# Screen recording. iOS: one simctl recording. Android: screenrecord stops after 3 minutes, so record
# 3-minute parts in a loop, then pull them (joined into one file when ffmpeg is installed).
VPID=""; STOP_FILE=""
start_video() {  # $1 = output .mp4
  if [[ "$PLATFORM" == ios ]]; then
    xcrun simctl io "$UDID" recordVideo --codec h264 --force "$1" >/dev/null 2>&1 &
    VPID=$!
  else
    STOP_FILE="$(mktemp)"; rm -f "$STOP_FILE"
    "$ADB" -s "$UDID" shell 'rm -f /sdcard/aqx-rec-*.mp4' >/dev/null 2>&1 || true
    ( i=0; while [[ ! -e "$STOP_FILE" ]]; do i=$((i + 1))
        "$ADB" -s "$UDID" shell screenrecord --time-limit 180 "/sdcard/aqx-rec-$(printf %02d $i).mp4" >/dev/null 2>&1 || break
      done ) &
    VPID=$!
  fi
  sleep 2
}
stop_video() {  # $1 = output .mp4
  [[ -n "$VPID" ]] || return 0
  if [[ "$PLATFORM" == ios ]]; then
    kill -INT "$VPID" 2>/dev/null || true; wait "$VPID" 2>/dev/null || true
  else
    touch "$STOP_FILE"
    "$ADB" -s "$UDID" shell pkill -INT screenrecord >/dev/null 2>&1 || true
    wait "$VPID" 2>/dev/null || true; rm -f "$STOP_FILE"; sleep 1
    local dir parts=() p
    dir="$(dirname "$1")"
    for p in $("$ADB" -s "$UDID" shell 'ls /sdcard/aqx-rec-*.mp4 2>/dev/null' | tr -d '\r'); do
      "$ADB" -s "$UDID" pull "$p" "$dir/" >/dev/null 2>&1 && parts+=("$dir/$(basename "$p")")
    done
    "$ADB" -s "$UDID" shell 'rm -f /sdcard/aqx-rec-*.mp4' >/dev/null 2>&1 || true
    if [[ ${#parts[@]} -eq 1 ]]; then
      mv "${parts[0]}" "$1"
    elif [[ ${#parts[@]} -gt 1 ]] && command -v ffmpeg >/dev/null; then
      printf "file '%s'\n" "${parts[@]}" > "$dir/parts.txt"
      ffmpeg -loglevel error -f concat -safe 0 -i "$dir/parts.txt" -c copy "$1" && rm -f "${parts[@]}" "$dir/parts.txt"
    elif [[ ${#parts[@]} -gt 1 ]]; then
      local n=0; for p in "${parts[@]}"; do n=$((n + 1)); mv "$p" "${1%.mp4}-part$n.mp4"; done
      info "video kept in ${#parts[@]} parts (install ffmpeg to join them: brew install ffmpeg)"
    fi
  fi
  VPID=""
}

OVERALL=0
for TASK in "${TASKS[@]}"; do
  FILES=()
  for f in "$FLOWS/${TASK}__"*.yaml; do
    [[ -e "$f" ]] || continue
    if excluded "$f"; then info "$TASK: skip $(basename "$f") (tag excluded)"; else FILES+=("$f"); fi
  done
  [[ ${#FILES[@]} -gt 0 ]] || { info "$TASK: no runnable flows in maestro/flows yet, skipped"; continue; }
  OUT="$REPORTS/$TASK"
  RUN=1; [[ -f "$OUT/test-report.md" ]] && RUN=$(( $(grep -m1 -oE 'Run:\*\* [0-9]+' "$OUT/test-report.md" | grep -oE '[0-9]+' || echo 0) + 1 ))
  rm -rf "$OUT"; mkdir -p "$OUT/screenshots" "$OUT/video" "$OUT/maestro"
  info "$TASK ($PLATFORM): ${#FILES[@]} flow(s), run $RUN, excluded tags: ${EXCLUDE[*]:-none}"

  [[ -z "${NO_VIDEO:-}" ]] && start_video "$OUT/video/$TASK.mp4"

  set +e
  # Maestro 2.x refuses absolute takeScreenshot paths: a relative one lands in
  # $OUT/maestro/<time>/<flow>/takeScreenshot/screenshots/, and is moved to $OUT/screenshots/ below.
  maestro --device "$UDID" test "${MAESTRO_ENV[@]}" -e "SHOT_DIR=screenshots" \
    --format junit --output "$OUT/junit.xml" --test-output-dir "$OUT/maestro" \
    "${FILES[@]}" 2>&1 | tee "$OUT/maestro/console.log"
  RC=${PIPESTATUS[0]}
  set -e

  stop_video "$OUT/video/$TASK.mp4"
  find "$OUT/maestro" -path '*/takeScreenshot/*' -name '*.png' -exec mv {} "$OUT/screenshots/" \; 2>/dev/null || true
  scrub "$OUT"

  TOTAL=$(grep -m1 -oE 'tests="[0-9]+"'    "$OUT/junit.xml" 2>/dev/null | grep -oE '[0-9]+' || echo 0)
  FAILS=$(grep -m1 -oE 'failures="[0-9]+"' "$OUT/junit.xml" 2>/dev/null | grep -oE '[0-9]+' || echo 0)
  ERRS=$( grep -m1 -oE 'errors="[0-9]+"'   "$OUT/junit.xml" 2>/dev/null | grep -oE '[0-9]+' || echo 0)
  BAD=$(( FAILS + ERRS )); [[ $RC -ne 0 && $BAD -eq 0 ]] && BAD=1
  VERDICT=PASS; [[ $BAD -gt 0 ]] && { VERDICT=FAIL; OVERALL=1; }

  # Case-by-case report with PASS / FAIL / BLOCKED set by the script (tools/write-reports.py).
  if ! AQX_ROOT="$ROOT" AQX_REPORTS="$REPORTS" ENV_FILE="$ENV_FILE" python3 -I "$HERE/../tools/write-reports.py" \
      maestro "$TASK" --run "$RUN" --device "$DEVICE_NAME ($RUNTIME)"; then
    [[ -f "$OUT/test-report.md" ]] || info "$TASK: could not write test-report.md (see the error above)"
  fi
  info "$TASK ($PLATFORM): flows $VERDICT (flows $TOTAL · failed $BAD) → ${OUT#$ROOT/}/test-report.md"
done

exit $OVERALL
