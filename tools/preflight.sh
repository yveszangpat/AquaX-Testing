#!/usr/bin/env bash
# Pre-run check: what is still missing before the automated tests can run.
# Changes nothing and never prints a secret value. Exit code = number of blocking problems.
#
#   ./tools/preflight.sh
#
# Same AQX_ROOT / ENV_FILE overrides as maestro/run.sh.
set -uo pipefail

HERE="$(cd "$(dirname "$0")/.." && pwd)"
ROOT_DEFAULT="$HERE"
[[ ! -d "$ROOT_DEFAULT/test-tasks" && -d "$HERE/../AquaX-Testing-v2.1/test-tasks" ]] && ROOT_DEFAULT="$(cd "$HERE/../AquaX-Testing-v2.1" && pwd)"
ROOT="${AQX_ROOT:-$ROOT_DEFAULT}"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
FLOWS="$HERE/maestro/flows"
SPECS="$HERE/playwright/tests"

BLOCK=0
ok()   { printf '  [OK]   %s\n' "$*"; }
warn() { printf '  [WARN] %s\n' "$*"; }
bad()  { printf '  [MISS] %s\n' "$*"; BLOCK=$((BLOCK + 1)); }

echo "AquaX automation preflight · test folder: $ROOT"

echo; echo "1. Tools"
command -v maestro >/dev/null && ok "maestro" || bad "maestro: curl -fsSL \"https://get.maestro.mobile.dev\" | bash"
command -v java    >/dev/null && ok "java"    || bad "java 17+: brew install openjdk@17"
xcrun simctl help >/dev/null 2>&1 && ok "xcrun simctl" || bad "Xcode + iOS Simulator runtime"
command -v node    >/dev/null && ok "node $(node -v)" || bad "node 18+ (for Playwright)"
if [[ -d "$HERE/playwright/node_modules/@playwright/test" ]]; then ok "playwright packages installed"
else bad "playwright packages: cd playwright && npm install && npx playwright install chromium"; fi

echo; echo "2. Env file (values are not shown)"
if [[ ! -f "$ENV_FILE" ]]; then
  bad "$ENV_FILE missing: copy .env.example to aquax-accounts.local.env and fill it in"
  echo; echo "Blocking problems: $BLOCK"; exit "$BLOCK"
fi
val() { grep -E "^[[:space:]]*$1=" "$ENV_FILE" | tail -1 | cut -d= -f2- | sed -E "s/^[\"']//; s/[\"']$//"; }
need() {  # key, why
  if [[ -n "$(val "$1")" ]]; then ok "$1"; else bad "$1 empty: $2"; fi
}
need AQX_WEB_URL       "web portal URL"
need AQX_WEB_LOGIN_URL "web login URL"
need AQX_API_BASE      "ask Dev: back-end API base (all [API] tests fail without it)"
need AQX_IOS_APP       "ask Dev: Simulator build .app/.zip (maestro/run.sh stops without it)"
need AQX_BUILD         "ask Dev: build number (goes into every report)"
app="$(val AQX_IOS_APP)"
if [[ -n "$app" && ! -e "${app/#\~/$HOME}" ]]; then bad "AQX_IOS_APP points to a path that does not exist"; fi
if [[ "$app" == *.ipa ]]; then bad "AQX_IOS_APP is an .ipa: the Simulator needs a -sdk iphonesimulator .app or .zip"; fi
for r in ADMIN OWNER TECHNICIAN MANAGER; do
  [[ -n "$(val AQX_${r}_EMAIL)" && -n "$(val AQX_${r}_PASSWORD)" ]] && ok "account $r" || bad "account $r (AQX_${r}_EMAIL / _PASSWORD)"
done

echo; echo "2b. Android emulator (only for ./maestro/run-android.sh; warnings do not block iOS)"
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
ADB="$(command -v adb || echo "$SDK/platform-tools/adb")"
EMU="$(command -v emulator || echo "$SDK/emulator/emulator")"
[[ -x "$ADB" ]] && ok "adb" || warn "adb missing: install Android Studio > SDK Manager > Android SDK Platform-Tools (or set ANDROID_HOME)"
if [[ -x "$EMU" ]]; then
  avds="$("$EMU" -list-avds 2>/dev/null | tr '\n' ' ')"
  [[ -n "${avds// /}" ]] && ok "emulator · AVDs: $avds" || warn "no AVD: Android Studio > Device Manager > create one (e.g. Pixel 7, API 34)"
else
  warn "Android Emulator missing: Android Studio > SDK Manager > SDK Tools > Android Emulator"
fi
apk="$(val AQX_ANDROID_APK)"
if [[ -z "$apk" ]]; then warn "AQX_ANDROID_APK empty: ask Dev for the APK"
elif [[ "$apk" == *.aab ]]; then warn "AQX_ANDROID_APK is an .aab: the emulator needs an .apk"
elif [[ ! -e "${apk/#\~/$HOME}" ]]; then warn "AQX_ANDROID_APK points to a path that does not exist"
else ok "AQX_ANDROID_APK"; fi

echo; echo "3. Extra accounts the scripts use (data codes from the task files)"
# Codes that map to the 4 base roles (support/aquax.ts ROLE_OF).
base='^(O1|U1|S1|T1|Admin|OWNER|MANAGER|TECHNICIAN|ADMIN)$'
codes="$( { grep -rhoE "(webLogin\(page|apiLogin\(request), '[A-Za-z0-9]+'" "$SPECS" 2>/dev/null | grep -oE "'[^']+'" | tr -d "'";
            grep -rhoE '\$\{[A-Z0-9]+_EMAIL\}' "$FLOWS" 2>/dev/null | sed -E 's/\$\{([A-Z0-9]+)_EMAIL\}/\1/'; } | sort -u)"
missing_codes=0
for c in $codes; do
  [[ "$c" =~ $base ]] && continue
  k="$(echo "$c" | tr '[:lower:]' '[:upper:]')"
  if [[ -n "$(val AQX_${k}_EMAIL)" && -n "$(val AQX_${k}_PASSWORD)" ]]; then ok "account $c"
  else
    n=$(grep -rlE "'$c'|\\\$\{${k}_EMAIL\}" "$SPECS" "$FLOWS" 2>/dev/null | wc -l | tr -d ' ')
    warn "account $c missing (AQX_${k}_EMAIL / _PASSWORD) · used in $n script file(s) · ask BA (Q-19)"
    missing_codes=$((missing_codes + 1))
  fi
done
[[ $missing_codes -eq 0 ]] && ok "no extra accounts missing"

echo; echo "4. Test data names (AQX_DATA_*, used by TT-SMOKE)"
for d in $(grep -rhoE '\$\{(FARM_NAME|POND_NAME|POND_NO_CROP|ASSIGNED_INCIDENT)\}' "$FLOWS" "$HERE/maestro/subflows" 2>/dev/null | tr -d '${}' | sort -u); do
  [[ -n "$(val AQX_DATA_$d)" ]] && ok "AQX_DATA_$d" || bad "AQX_DATA_$d empty: see maestro/README.md \"Test data variables\""
done

echo; echo "5. Script state"
total_f=$(ls "$FLOWS"/*.yaml 2>/dev/null | wc -l | tr -d ' ')
draft_f=$(grep -lE '^[[:space:]]*-[[:space:]]*draft[[:space:]]*$' "$FLOWS"/*.yaml 2>/dev/null | wc -l | tr -d ' ')
total_t=$(grep -hcE "^test\(" "$SPECS"/*.ts 2>/dev/null | awk '{s+=$1} END {print s+0}')
draft_t=$(grep -hoE "^test\(.*'@draft'" "$SPECS"/*.ts 2>/dev/null | wc -l | tr -d ' ')
echo "  Maestro flows:    $((total_f - draft_f)) ready / $total_f   ($draft_f still draft)"
echo "  Playwright tests: $((total_t - draft_t)) ready / $total_t   ($draft_t still draft)"
ids=$(grep -lE '^[^#]*[{ ]id:[[:space:]]*"' "$FLOWS"/*.yaml "$HERE/maestro/subflows"/*.yaml 2>/dev/null | wc -l | tr -d ' ')
tids=$(grep -lE 'getByTestId' "$SPECS"/*.ts "$HERE/playwright/support"/*.ts "$HERE/playwright/pages"/*.ts 2>/dev/null | wc -l | tr -d ' ')
echo "  Files using testID selectors: Maestro $ids · Playwright $tids  (see tools/TESTID-REQUEST.md)"

echo
if [[ $BLOCK -eq 0 ]]; then echo "Ready: no blocking problems. Start with ./maestro/run.sh (TT-SMOKE)."
else echo "Blocking problems: $BLOCK. Fix the [MISS] lines first (คู่มือ ส่วนที่ 2 บอกว่าต้องขอใคร)."; fi
exit "$BLOCK"
