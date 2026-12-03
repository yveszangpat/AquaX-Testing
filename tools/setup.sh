#!/usr/bin/env bash
# Install the tools for the AquaX tests on a Mac. Safe to run again: every step skips what is already there.
# An AI agent runs it when the user asks to set up a machine (installs tools only; no test runs, no login, no app data).
#
#   ./tools/setup.sh web                 Playwright packages + Chromium (web and API tests)
#   ./tools/setup.sh android             Android SDK (command-line tools, no Android Studio), emulator, one AVD, Maestro
#   ./tools/setup.sh apk <file.apk|zip>  check the APK from Dev and put its path / package name into the env file
#   ./tools/setup.sh maestro             Java 17 + Maestro only (start.sh uses it before the iOS Simulator)
#   ./tools/setup.sh all                 web + android
#
# Android goes to ~/Library/Android/sdk (where maestro/step.sh looks). Needs about 6 GB of free disk.
# Not done here (needs a person): passwords in aquax-accounts.local.env, the APK / iOS build from Dev, Xcode.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
API_LEVEL="${API_LEVEL:-34}"
AVD_NAME="${AVD_NAME:-AquaX_Pixel_7_API_${API_LEVEL}}"
case "$(uname -m)" in arm64) ABI=arm64-v8a ;; *) ABI=x86_64 ;; esac
IMAGE="system-images;android-${API_LEVEL};google_apis;${ABI}"

info() { printf '\n==> %s\n' "$*"; }
ok()   { printf '[OK]   %s\n' "$*"; }
die()  { printf '[ERROR] %s\n' "$*" >&2; exit 1; }

need_brew() { command -v brew >/dev/null || die "Homebrew is missing: install it from https://brew.sh first (needs the Mac password, so a person does it)."; }

# Write KEY=value into the env file only when the key is empty there (never touches passwords).
set_env_if_empty() {
  local key="$1" value="$2"
  if [[ ! -f "$ENV_FILE" ]]; then
    printf '[INFO] no env file yet: after "cp .env.example aquax-accounts.local.env" set %s=%s\n' "$key" "$value"; return
  fi
  if grep -qE "^${key}=.+" "$ENV_FILE"; then
    ok "$key already set in the env file (left as is)"
  elif grep -qE "^${key}=" "$ENV_FILE"; then
    /usr/bin/sed -i '' "s|^${key}=.*|${key}=${value}|" "$ENV_FILE"; ok "$key=$value written to the env file"
  else
    printf '%s=%s\n' "$key" "$value" >> "$ENV_FILE"; ok "$key=$value added to the env file"
  fi
}

java17_home() {
  local h
  h="$(/usr/libexec/java_home -v 17+ 2>/dev/null || true)"
  [[ -z "$h" && -d /opt/homebrew/opt/openjdk@17 ]] && h=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
  [[ -z "$h" && -d /usr/local/opt/openjdk@17 ]] && h=/usr/local/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
  printf '%s' "$h"
}

setup_web() {
  info "Web + API: Node packages and Chromium"
  command -v node >/dev/null || { need_brew; brew install node; }
  local major; major="$(node -p 'process.versions.node.split(".")[0]')"
  (( major >= 18 )) || die "Node $major is too old: Node 18+ is needed"
  ok "node $(node -v)"
  command -v python3 >/dev/null && ok "python3" || die "python3 is missing: xcode-select --install"
  cd "$ROOT/playwright"
  npm ci --no-audit --no-fund
  npx playwright install chromium
  ok "Playwright ready (run from playwright/)"
}

setup_java() {
  if [[ -z "$(java17_home)" ]]; then need_brew; brew install openjdk@17; fi
  export JAVA_HOME; JAVA_HOME="$(java17_home)"
  [[ -n "$JAVA_HOME" ]] || die "Java 17+ not found after install"
  ok "java: $JAVA_HOME"
}

setup_maestro() {
  if command -v maestro >/dev/null || [[ -x "$HOME/.maestro/bin/maestro" ]]; then ok "maestro"; return; fi
  info "Maestro"
  curl -fsSL "https://get.maestro.mobile.dev" | bash
  ok "maestro installed in ~/.maestro/bin (open a new terminal so it is on PATH)"
}

setup_android() {
  local free_gb; free_gb="$(df -g "$HOME" | awk 'NR==2 {print $4}')"
  (( free_gb >= 6 )) || die "only ${free_gb} GB free disk: the Android SDK, emulator and AVD need about 6 GB"
  setup_java
  info "Android SDK command-line tools"
  local sdkm avdm
  sdkm="$(command -v sdkmanager || true)"
  [[ -z "$sdkm" && -x "$SDK/cmdline-tools/latest/bin/sdkmanager" ]] && sdkm="$SDK/cmdline-tools/latest/bin/sdkmanager"
  if [[ -z "$sdkm" ]]; then need_brew; brew install --cask android-commandlinetools; sdkm="$(command -v sdkmanager)"; fi
  avdm="$(dirname "$sdkm")/avdmanager"
  ok "sdkmanager: $sdkm"
  export ANDROID_HOME="$SDK" ANDROID_SDK_ROOT="$SDK"
  mkdir -p "$SDK"

  info "Licenses, platform-tools, emulator and the system image $IMAGE (download ~2 GB)"
  yes | "$sdkm" --sdk_root="$SDK" --licenses >/dev/null || true
  "$sdkm" --sdk_root="$SDK" --install "platform-tools" "emulator" "platforms;android-${API_LEVEL}" "$IMAGE"
  ok "adb: $SDK/platform-tools/adb"

  info "Android Virtual Device $AVD_NAME"
  if "$SDK/emulator/emulator" -list-avds 2>/dev/null | grep -qx "$AVD_NAME"; then
    ok "AVD $AVD_NAME exists"
  else
    echo no | "$avdm" create avd --name "$AVD_NAME" --package "$IMAGE" --device "pixel_7"
    # smaller data partition and more memory: fits on a full disk, runs the app smoothly
    local cfg="$HOME/.android/avd/${AVD_NAME}.avd/config.ini"
    if [[ -f "$cfg" ]]; then
      /usr/bin/sed -i '' '/^disk.dataPartition.size=/d; /^hw.ramSize=/d; /^hw.keyboard=/d' "$cfg"
      printf 'disk.dataPartition.size=4G\nhw.ramSize=2048\nhw.keyboard=yes\n' >> "$cfg"
    fi
    ok "AVD $AVD_NAME created"
  fi
  set_env_if_empty AQX_ANDROID_AVD "$AVD_NAME"
  setup_maestro
  cat <<EOF

Android ready. Optional, for a terminal: add to ~/.zshrc
  export ANDROID_HOME="$SDK"; export PATH="\$ANDROID_HOME/platform-tools:\$ANDROID_HOME/emulator:\$PATH"
maestro/step.sh finds the SDK without it. Next: ./tools/setup.sh apk <file from Dev>, then ./tools/preflight.sh
EOF
}

setup_apk() {
  local src="${1:-}"
  [[ -n "$src" ]] || die "usage: ./tools/setup.sh apk <path to the .apk (or a .zip with one) from Dev>"
  src="${src/#\~/$HOME}"
  [[ -f "$src" ]] || die "file not found: $src"
  [[ "$src" == *.aab ]] && die "this is an .aab (Play Store bundle): it does not install on an emulator. Ask Dev for an .apk (e.g. eas build --profile preview)."
  local apk="$src"
  if [[ "$src" == *.zip ]]; then
    local dir="$ROOT/builds/android"; mkdir -p "$dir"
    local inside; inside="$(unzip -Z1 "$src" | grep -iE '\.apk$' | head -1 || true)"
    [[ -n "$inside" ]] || die "no .apk inside $src"
    unzip -o -j -q "$src" "$inside" -d "$dir"
    apk="$dir/$(basename "$inside")"
    ok "unpacked $(basename "$inside") to builds/android/"
  fi
  [[ "$apk" == *.apk ]] || die "not an .apk: $apk"
  unzip -tq "$apk" >/dev/null 2>&1 || die "the .apk is damaged (not a valid zip): download it again"
  apk="$(cd "$(dirname "$apk")" && pwd)/$(basename "$apk")"
  ok "APK: $apk ($(du -h "$apk" | cut -f1))"
  set_env_if_empty AQX_ANDROID_APK "$apk"
  if grep -qE "^AQX_ANDROID_APK=.+" "$ENV_FILE" 2>/dev/null && ! grep -qxF "AQX_ANDROID_APK=$apk" "$ENV_FILE"; then
    printf '[INFO] the env file points to another APK; to use this one, set AQX_ANDROID_APK=%s\n' "$apk"
  fi
  # package name from the manifest (apkanalyzer ships with the command-line tools)
  local ana pkg=""
  ana="$(command -v apkanalyzer || true)"
  [[ -z "$ana" && -x "$SDK/cmdline-tools/latest/bin/apkanalyzer" ]] && ana="$SDK/cmdline-tools/latest/bin/apkanalyzer"
  if [[ -n "$ana" ]]; then
    export JAVA_HOME; JAVA_HOME="$(java17_home)"
    pkg="$("$ana" manifest application-id "$apk" 2>/dev/null | tail -1 || true)"
  fi
  if [[ -n "$pkg" ]]; then ok "package: $pkg"; set_env_if_empty AQX_ANDROID_PACKAGE "$pkg"
  else printf '[INFO] package name not read (run "./tools/setup.sh android" first); maestro/step.sh uses AQX_ANDROID_PACKAGE or com.aquax.app\n'; fi
  echo "Next: ./tools/preflight.sh, then PLATFORM=android ./maestro/step.sh prepare"
}

case "${1:-}" in
  web) setup_web ;;
  android) setup_android ;;
  apk) setup_apk "${2:-}" ;;
  maestro) setup_java; setup_maestro ;;
  all) setup_web; setup_android ;;
  *) sed -n '2,12p' "$0"; exit 1 ;;
esac
