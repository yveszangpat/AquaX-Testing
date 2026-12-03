#!/usr/bin/env bash
# AquaX first run on a Mac, by double-click in Finder (the Windows twin is start.cmd). It does the same as the AI
# agent's automatic start (CLAUDE.md "New machine"), asking in this window only for what a person gives:
#   1 env file (./tools/make-env.sh)  2 the 4 test accounts (hidden input)  3 the iOS Simulator build (drag the file
#   into this window)  4 ./tools/first-run.sh prepare (tools, Simulator + app, web tools, preflight, web logins).
# Safe to run again: every step skips what is already there. The Mac password is asked by Homebrew / Xcode setup only.
cd "$(dirname "$0")" || exit 1
ENV_FILE="${ENV_FILE:-$PWD/aquax-accounts.local.env}"
val() { [[ -f "$ENV_FILE" ]] && grep -E "^[[:space:]]*$1=" "$ENV_FILE" | tail -1 | cut -d= -f2- | sed -E "s/^[\"']//; s/[\"']$//" || true; }
step() { printf '\n\033[1m==== %s\033[0m\n' "$*"; }
finish() { echo; read -r -p "Press Enter to close this window. " _; exit "${1:-0}"; }

step "1/4 Env file"
./tools/make-env.sh || finish 1

step "2/4 Test accounts (Admin, O1, T1, U1)"
need=0
for r in ADMIN OWNER TECHNICIAN MANAGER; do
  [[ -n "$(val AQX_${r}_EMAIL)" && -n "$(val AQX_${r}_PASSWORD)" ]] || need=1
done
if [[ $need -eq 1 ]]; then
  echo "Type the Dev/UAT test accounts (input is hidden; Enter keeps the current value)."
  ./tools/make-env.sh accounts || finish 1
else
  echo "[OK] accounts are in"
fi

step "3/4 iOS Simulator build from Dev"
app="$(val AQX_IOS_APP)"; app="${app/#\~/$HOME}"
if [[ -n "$app" && -e "$app" ]]; then
  ./tools/setup.sh ios-app || true
else
  echo "Drag the build from Dev into this window (.app made with -sdk iphonesimulator, or a .zip / .tar.gz with one),"
  echo "then press Enter. Only Enter: skip for now (web and API tests still get ready)."
  read -r -p "> " file
  file="${file%"${file##*[![:space:]]}"}"            # trailing spaces from the drag
  file="${file#\'}"; file="${file%\'}"; file="${file#\"}"; file="${file%\"}"
  file="${file//\\ / }"                              # Finder escapes spaces as "\ "
  if [[ -n "$file" ]]; then ./tools/setup.sh ios-app "$file" || echo "[!] build not taken (see above): ask Dev for the simulator build, then run start.command again"; fi
fi

step "4/4 Install tools, open the Simulator, check the machine, save the web logins"
./tools/first-run.sh prepare
rc=$?

echo
./tools/first-run.sh status | grep -vE '^(Ask the tester|Write to the tester)'
echo
if [[ $rc -eq 0 ]]; then
  echo "Done. Open Claude Code in this folder and type \"start\" (เริ่ม): the agent runs the whole round."
else
  echo "Some parts failed (list above). Fix what it says (or ask the AI agent in this folder), then run start.command again."
fi
finish "$rc"
