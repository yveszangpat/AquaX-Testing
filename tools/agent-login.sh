#!/usr/bin/env bash
# Log in as a data code for an agent or tester running cases by hand. The password goes from the env file straight
# into Maestro / Playwright; it is never printed, and Maestro's output is masked.
#
#   ./tools/agent-login.sh app O1             log in on the booted iOS Simulator (maestro/subflows/login.yaml)
#   ./tools/agent-login.sh app T1 android     the same on the running Android emulator
#   ./tools/agent-login.sh web U1             save a web session for the role: playwright/.auth/<ROLE>.json
#                                              (Playwright setup project; video and screenshots are off)
#
# Data codes (test plan §11): O1 = OWNER, U1 / S1 = MANAGER, T1 = TECHNICIAN, Admin = ADMIN; any other code
# (O2, T2 …) uses AQX_<CODE>_EMAIL / AQX_<CODE>_PASSWORD. Options: DEVICE=<udid / adb serial>, ENV_FILE=<path>.
# Start the screen recording after logging in, so the login screen is not in the video.
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"
ROOT="${AQX_ROOT:-$HERE}"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
die() { printf '[aquax] %s\n' "$*" >&2; exit 1; }

MODE="${1:-}"; CODE="${2:-}"; PLATFORM="${3:-ios}"
[[ "$MODE" == app || "$MODE" == web ]] && [[ -n "$CODE" ]] || die "usage: tools/agent-login.sh app|web <data code> [ios|android]"
[[ -f "$ENV_FILE" ]] || die "Missing $ENV_FILE (copy .env.example and fill it in)."
set -a; source "$ENV_FILE"; set +a

case "$CODE" in
  O1) ROLE=OWNER ;; U1|S1) ROLE=MANAGER ;; T1) ROLE=TECHNICIAN ;; Admin|ADMIN|A0) ROLE=ADMIN ;;
  *) ROLE="$(echo "$CODE" | tr '[:lower:]' '[:upper:]')" ;;
esac
EV="AQX_${ROLE}_EMAIL"; PV="AQX_${ROLE}_PASSWORD"
[[ -n "${!EV:-}" && -n "${!PV:-}" ]] || die "No account for data code $CODE: add $EV / $PV to the env file (Q-19)."

if [[ "$MODE" == web ]]; then
  cd "$HERE/playwright"
  npx playwright test --project=setup --grep "save login session: ${ROLE}\$" --reporter=line
  [[ -f ".auth/${ROLE}.json" ]] || die "No session saved for $ROLE (this role may not have web access)."
  printf '[aquax] web session for %s (%s) in playwright/.auth/%s.json — live token: never share or attach it\n' "$CODE" "$ROLE" "$ROLE"
  exit 0
fi

command -v maestro >/dev/null || die "Maestro is not installed (maestro/README.md)."
if [[ "$PLATFORM" == android ]]; then
  APP_ID="${AQX_ANDROID_PACKAGE:-${AQX_IOS_BUNDLE_ID:-vn.aquax.app}}"
  SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
  ADB="$(command -v adb || echo "$SDK/platform-tools/adb")"
  UDID="${DEVICE:-$("$ADB" devices | awk '$2 == "device" && $1 ~ /^emulator-/ {print $1; exit}')}"
  [[ -n "$UDID" ]] || die "No running Android emulator (PLATFORM=android ./maestro/step.sh prepare)."
else
  APP_ID="${AQX_IOS_BUNDLE_ID:-vn.aquax.app}"
  UDID="${DEVICE:-$(xcrun simctl list devices booted | grep -m1 -oE '[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}' || true)}"
  [[ -n "$UDID" ]] || die "No booted iOS Simulator (./maestro/step.sh prepare)."
fi

set +e
maestro --device "$UDID" test -e "APP_ID=$APP_ID" -e "EMAIL=${!EV}" -e "PASSWORD=${!PV}" \
  "$HERE/maestro/subflows/agent-login.yaml" 2>&1 \
  | PW="${!PV}" EM="${!EV}" CODE="$CODE" perl -pe 's/\Q$ENV{PW}\E/****/g; s/\Q$ENV{EM}\E/<$ENV{CODE}>/g' 
rc=${PIPESTATUS[0]}
set -e
[[ $rc -eq 0 ]] || die "Login as $CODE failed (see the lines above). Log in by hand now with the test account (CLAUDE.md), before recording."
printf '[aquax] logged in as %s (%s) on %s\n' "$CODE" "$ROLE" "$UDID"
