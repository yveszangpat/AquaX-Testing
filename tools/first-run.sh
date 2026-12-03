#!/usr/bin/env bash
# The automatic start after `git clone`: tells the AI agent which step comes next, and prepares the machine without
# questions once the tester has given what only a person can give (the accounts and the build file).
#
#   ./tools/first-run.sh            (= status) where are we + the NEXT step. Changes nothing, never prints a value.
#                                    Claude Code runs it at every session start (.claude/settings.json, SessionStart).
#   ./tools/first-run.sh prepare    everything after the accounts and the build, no questions:
#                                    env sync → start.sh (tools, Simulator / emulator, installs the build) → web tools →
#                                    preflight → web login sessions. Goes on past a failed part; the summary at the end
#                                    lists what failed and the exit code is the number of failed parts.
#
# Order of the whole start (CLAUDE.md "New machine"): 1 env file → 2 the 4 test accounts → 3 the build
# (Mac: iOS Simulator .app; PC: Android .apk) → 4 prepare → 5 the whole round (skill test-round-run).
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
cd "$ROOT" || exit 0

val() { [[ -f "$ENV_FILE" ]] && grep -E "^[[:space:]]*$1=" "$ENV_FILE" | tail -1 | cut -d= -f2- | sed -E "s/^[\"']//; s/[\"']$//" || true; }
is_pc() { case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) return 0 ;; *) return 1 ;; esac; }
path_of() { local p="$1"; printf '%s' "${p/#\~/$HOME}"; }

accounts_missing() {   # role names whose email or password is empty
  local r out=""
  for r in ADMIN OWNER TECHNICIAN MANAGER; do
    [[ -n "$(val AQX_${r}_EMAIL)" && -n "$(val AQX_${r}_PASSWORD)" ]] || out+=" $r"
  done
  printf '%s' "${out# }"
}

build_ok() {   # Mac: the iOS Simulator .app at AQX_IOS_APP; PC: the APK at AQX_ANDROID_APK
  local p
  if is_pc; then p="$(val AQX_ANDROID_APK)"; else p="$(val AQX_IOS_APP)"; fi
  [[ -n "$p" && -e "$(path_of "$p")" ]]
}

sessions_ok() { [[ -f playwright/.auth/OWNER.json && -f playwright/.auth/ADMIN.json ]]; }
tools_ok() {
  [[ -d playwright/node_modules/@playwright/test ]] || return 1
  if is_pc; then command -v maestro >/dev/null || [[ -x "$HOME/.maestro/bin/maestro" ]]
  else command -v maestro >/dev/null || [[ -x "$HOME/.maestro/bin/maestro" ]] && xcrun simctl help >/dev/null 2>&1; fi
}

status() {
  local machine build_name build_cmd step="" accts
  if is_pc; then machine="PC (Windows)"; build_name=".apk (Android, from Dev; .zip with one ok, .aab refused)"; build_cmd="start.cmd apk <file>"
  else machine="Mac"; build_name=".app made with -sdk iphonesimulator (from Dev; .zip / .tar.gz with one ok, .ipa refused)"; build_cmd="./tools/setup.sh ios-app <file>"; fi
  echo "AquaX first run · $machine · values are never shown"
  if [[ ! -f "$ENV_FILE" ]]; then
    echo "  1 env file      MISSING"; step=1
  else
    echo "  1 env file      ok"
    accts="$(accounts_missing)"
    if [[ -n "$accts" ]]; then echo "  2 accounts      MISSING: $accts"; step=2
    else echo "  2 accounts      ok"; fi
  fi
  if build_ok; then echo "  3 build         ok"
  else echo "  3 build         MISSING: $build_name"; [[ -z "$step" ]] && step=3; fi
  if tools_ok && sessions_ok; then echo "  4 machine       ok (tools + web sessions)"
  else echo "  4 machine       not prepared yet"; [[ -z "$step" ]] && step=4; fi
  local done_n; done_n="$(ls -d test-reports/TT-* 2>/dev/null | wc -l | tr -d ' ')"
  echo "  5 round         $done_n task report folder(s) so far"
  echo
  case "${step:-5}" in
    1) echo "NEXT (agent, now, no question): ./tools/make-env.sh — then ask the tester for the 4 test accounts (step 2)." ;;
    2) echo "NEXT (agent): ask the tester for the test accounts Admin O1 T1 U1 — in the chat, one line 'CODE email password'" \
            "each (→ ./tools/make-env.sh login <<'EOF' … EOF, never repeat them), or ./tools/make-env.sh accounts in their own terminal." \
            "When they are saved, ask for the build (step 3)." ;;
    3) echo "NEXT (agent): ask the tester for the build: $build_name, then $build_cmd." ;;
    4) echo "NEXT (agent, no question): ./tools/first-run.sh prepare — then start the round (skill test-round-run, defaults in CLAUDE.md)." ;;
    *) echo "NEXT (agent, no question): continue the round — skill test-round-run from Step 0 (defaults in CLAUDE.md)." ;;
  esac
  [[ "${step:-5}" -lt 5 ]] && echo "Details of the open step: docs/setup/NEW-MACHINE.md (read it now; not needed on a ready machine)."
  echo "Before each task: .claude/skills/test-report-run/references/token-saving.md (once per session)."
  echo "Ask the tester only for: the accounts, the build file, and what a step's error says only a person can do."
  echo "Write to the tester in the language of their message (Thai → Thai)."
}

FAILED=()
part() {   # name, command…  — run one part, keep going on failure
  local name="$1"; shift
  printf '\n==== %s\n' "$name"
  if "$@"; then printf '[first-run] %s: ok\n' "$name"
  else printf '[first-run] %s: FAILED (exit %s)\n' "$name" "$?"; FAILED+=("$name"); fi
}

prepare() {
  [[ -f "$ENV_FILE" ]] || { echo "[first-run] no env file: ./tools/make-env.sh first"; exit 1; }
  local accts; accts="$(accounts_missing)"
  [[ -z "$accts" ]] || { echo "[first-run] accounts missing ($accts): ask the tester first"; exit 1; }
  build_ok || echo "[first-run] no build file yet: the app part waits; web and API are prepared now"

  part "env sync (team values)" ./tools/make-env.sh sync
  # start.sh: Mac → Homebrew, Java, Maestro, Xcode check, iOS Simulator, installs AQX_IOS_APP;
  # PC → hands over to start.ps1 (Java, Maestro, Android SDK, emulator, installs AQX_ANDROID_APK). AQX_NO_PAUSE: no "press a key".
  part "device + app (start.sh)" env AQX_NO_PAUSE=1 ./start.sh
  if ! is_pc && [[ -n "$(val AQX_ANDROID_APK)" ]]; then
    part "Android emulator on the Mac (APK given)" ./start.sh android
  fi
  part "web + API tools (setup.sh web)" ./tools/setup.sh web
  is_pc || part "media tools (setup.sh media)" ./tools/setup.sh media
  part "preflight" ./tools/preflight.sh
  local code
  for code in Admin O1 U1 T1; do
    part "web session $code" ./tools/agent-login.sh web "$code"
  done

  echo
  if [[ ${#FAILED[@]} -eq 0 ]]; then
    echo "[first-run] machine ready. NEXT (agent, no question): the round, skill test-round-run."
  else
    echo "[first-run] failed parts (${#FAILED[@]}):"; printf '  - %s\n' "${FAILED[@]}"
    echo "[first-run] web session U1 / T1 failing is expected when MANAGER / TECHNICIAN have no web access: their cases run in the app."
    echo "[first-run] Fix what the agent can, ask the tester only for what needs a person (Mac password, Apple ID / Xcode, Windows admin), then run prepare again."
  fi
  exit "${#FAILED[@]}"
}

case "${1:-status}" in
  status) status; exit 0 ;;
  prepare) prepare ;;
  *) echo "usage: ./tools/first-run.sh [status|prepare]" >&2; exit 2 ;;
esac
