#!/usr/bin/env bash
# Create and fill aquax-accounts.local.env: the first step on a new machine, before start.sh, setup or any run.
# The tester gives the logins one of two ways: types them in the chat and the agent writes them with `login` (values
# go in on stdin, never shown again), or types them in a terminal with `accounts` (hidden input, never in the chat).
# The file is git-ignored and made readable by you only.
#
#   ./tools/make-env.sh                      create it from .env.example (keeps an existing file), then list what is empty
#   ./tools/make-env.sh from FILE            create it from the file the QA lead sent (never overwrites)
#   ./tools/make-env.sh set KEY=VALUE …      fill non-secret values (build path, build number, farm / pond names …)
#   ./tools/make-env.sh accounts [CODE …]    TESTER ONLY, in a terminal: type email + password (hidden) per account;
#                                            default Admin O1 T1 U1; extra codes: O2 T2 T3 U2 U3 U4 U5 S2 S3 S4
#   ./tools/make-env.sh login <<'EOF'        AGENT, logins the tester typed in the chat: one line per account,
#   Admin <email> <password>                 "CODE EMAIL PASSWORD" (CODE: Admin O1 T1 U1 or OWNER, MANAGER …).
#   EOF                                      Quoted 'EOF' so $ and ` stay as typed. Prints only "Admin: saved".
#   ./tools/make-env.sh missing              which keys are still empty (names only, never values)
#   After the accounts: Mac → ./tools/setup.sh ios-app <file>; PC (Windows) → start.cmd apk <file>.
#   ./tools/make-env.sh sync                 put the LOCKED values back from .env.example (after a git pull)
#
# LOCKED keys = every key that has a value in .env.example (environment, API, build, test data names). The QA lead
# sets them in git; every command here writes them into the local file again, so a tester's change does not stick.
# The tester only types the accounts. `set` refuses locked keys and *_EMAIL / *_PASSWORD keys.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd)"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
EXAMPLE="$ROOT/.env.example"

die()  { printf '[ERROR] %s\n' "$*" >&2; exit 1; }
info() { printf '[make-env] %s\n' "$*"; }

lock_down() {
  chmod 600 "$ENV_FILE"
  if [[ "$ENV_FILE" == "$ROOT"/* ]] && git -C "$ROOT" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    git -C "$ROOT" check-ignore -q "$ENV_FILE" || die "$ENV_FILE is NOT git-ignored. Do not commit it; fix .gitignore first."
  fi
}

# Write KEY=VALUE pairs. Values come in through the environment (MAKE_ENV_PAIRS, one pair per line; bash strings cannot
# hold NUL), never argv, so they do not show up in the process list. A commented "# KEY=" line from the template is
# filled in place; when a key appears more than once, the last line (the one every reader uses) is set, the others go.
write_pairs() {
  MAKE_ENV_FILE="$ENV_FILE" python3 -I - <<'PY'
import os, re
path = os.environ["MAKE_ENV_FILE"]
pairs = [p for p in os.environ.get("MAKE_ENV_PAIRS", "").split("\n") if p]
lines = open(path, encoding="utf-8").read().split("\n")
for pair in pairs:
    key, val = pair.split("=", 1)
    if "\r" in val:
        raise SystemExit(f"[ERROR] {key}: value has a line break")
    # Bash scripts `source` this file: a space, $, `, quote, # … would break it. Single quotes keep the value as typed;
    # every reader (env.ts, make-env, start.ps1) strips one pair of outer quotes.
    if re.search(r"[\s$`\\\"'!;&|<>()*?\[\]{}~#]", val):
        if "'" in val:
            raise SystemExit(f"[ERROR] {key}: a value with a ' and other special characters cannot be stored safely; "
                             "ask the QA lead for another test password")
        val = f"'{val}'"
    new = f"{key}={val}"
    hits = [i for i, l in enumerate(lines) if re.match(rf"^\s*(#\s*)?{re.escape(key)}\s*=", l)]
    if hits:
        lines[hits[-1]] = new
        for i in reversed(hits[:-1]):
            if not lines[i].lstrip().startswith("#"):
                del lines[i]
    else:
        if lines and lines[-1] == "":
            lines.insert(len(lines) - 1, new)
        else:
            lines.append(new)
open(path, "w", encoding="utf-8").write("\n".join(lines))
PY
}

# Copy every locked key (has a value in .env.example, not a login) into the env file; print the names reset.
sync_locked() {
  [[ -f "$ENV_FILE" && -f "$EXAMPLE" ]] || return 0
  MAKE_ENV_FILE="$ENV_FILE" MAKE_ENV_EXAMPLE="$EXAMPLE" python3 -I - <<'PY'
import os, re
path, example = os.environ["MAKE_ENV_FILE"], os.environ["MAKE_ENV_EXAMPLE"]
rx = re.compile(r"^\s*([A-Z0-9_]+)\s*=(.*)$")
locked = {}
for line in open(example, encoding="utf-8").read().split("\n"):
    m = rx.match(line)
    if m and m.group(2).strip() and not m.group(1).endswith(("_EMAIL", "_PASSWORD")):
        locked[m.group(1)] = line.strip()
lines = open(path, encoding="utf-8").read().split("\n")
changed = []
for key, want in locked.items():
    hits = [i for i, l in enumerate(lines) if re.match(rf"^\s*(#\s*)?{key}\s*=", l)]
    if hits:
        if lines[hits[-1]].strip() != want:
            lines[hits[-1]] = want; changed.append(key)
        for i in reversed(hits[:-1]):
            del lines[i]
    else:
        if lines and lines[-1] == "": lines.insert(len(lines) - 1, want)
        else: lines.append(want)
        changed.append(key)
open(path, "w", encoding="utf-8").write("\n".join(lines))
if changed:
    print("[make-env] locked values set from .env.example: " + " ".join(changed))
PY
}

is_locked() { [[ -f "$EXAMPLE" ]] && grep -qE "^[[:space:]]*$1[[:space:]]*=[[:space:]]*[^[:space:]]" "$EXAMPLE"; }

val() { [[ -f "$ENV_FILE" ]] && grep -E "^[[:space:]]*$1=" "$ENV_FILE" | tail -1 | cut -d= -f2- | sed -E "s/^[\"']//; s/[\"']$//" || true; }

is_pc() { case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) return 0 ;; *) return 1 ;; esac; }

# What the tester gives next, after the accounts: Mac → iOS Simulator .app; PC (Windows) → Android .apk.
next_build() {
  if is_pc; then
    info "Next (PC): the Android app from Dev: the .apk (or a .zip with one; not an .aab)."
    info "      start.cmd apk <file>   (or give the agent the file path), then start.cmd"
  else
    info "Next (Mac): the iOS Simulator build from Dev (.app made with -sdk iphonesimulator, or a .zip / .tar.gz with one):"
    info "      ./tools/setup.sh ios-app <file>   (or give the agent the file path)"
    info "      Android on a Mac too: ./tools/setup.sh apk <file>"
  fi
}

role_of() {  # data code -> env prefix
  case "$1" in
    Admin|ADMIN|admin) echo ADMIN ;;
    O1|OWNER|owner) echo OWNER ;;
    T1|TECHNICIAN|technician) echo TECHNICIAN ;;
    U1|S1|MANAGER|manager) echo MANAGER ;;
    O2|T2|T3|U2|U3|U4|U5|S2|S3|S4) echo "$1" ;;
    *) die "Unknown data code '$1' (Admin O1 T1 U1 O2 T2 T3 U2 U3 U4 U5 S2 S3 S4)" ;;
  esac
}

missing() {
  [[ -f "$ENV_FILE" ]] || { info "no env file yet: ./tools/make-env.sh"; return; }
  local k empty=0 group
  for group in \
    "Every run:AQX_WEB_URL AQX_API_BASE AQX_BUILD" \
    "Accounts (chat → login, or terminal → accounts):AQX_ADMIN_EMAIL AQX_ADMIN_PASSWORD AQX_OWNER_EMAIL AQX_OWNER_PASSWORD AQX_TECHNICIAN_EMAIL AQX_TECHNICIAN_PASSWORD AQX_MANAGER_EMAIL AQX_MANAGER_PASSWORD" \
    "iOS app:AQX_IOS_APP AQX_IOS_BUNDLE_ID" \
    "Android app:AQX_ANDROID_APK" \
    "Test data (smoke / data-changing cases):AQX_DATA_FARM_NAME AQX_DATA_POND_NAME AQX_DATA_POND_NO_CROP AQX_DATA_ASSIGNED_INCIDENT"; do
    local list=""
    for k in ${group#*:}; do [[ -n "$(val "$k")" ]] || list+=" $k"; done
    if [[ -n "$list" ]]; then printf '  empty  %-48s%s\n' "${group%%:*}" "$list"; empty=1
    else printf '  ok     %s\n' "${group%%:*}"; fi
  done
  local app; app="$(val AQX_IOS_APP)"; app="${app/#\~/$HOME}"
  if is_pc; then
    [[ -n "$(val AQX_ANDROID_APK)" ]] || { printf '  empty  %-48s%s\n' "Android APK file (PC tester gives it)" " start.cmd apk <file>"; empty=1; }
  elif [[ -n "$app" && ! -e "$app" ]]; then
    printf '  empty  %-48s%s\n' "iOS build file (tester gives it)" " not at ${app/#$HOME/~}: ./tools/setup.sh ios-app <file>"; empty=1
  fi
  [[ $empty -eq 0 ]] && info "nothing missing" || true
}

case "${1:-new}" in
  new)
    if [[ -f "$ENV_FILE" ]]; then
      info "$ENV_FILE exists: kept as it is"
    else
      [[ -f "$EXAMPLE" ]] || die ".env.example missing"
      cp "$EXAMPLE" "$ENV_FILE"; info "created $ENV_FILE from .env.example"
    fi
    sync_locked; lock_down; missing
    ;;
  from)
    [[ -n "${2:-}" && -f "$2" ]] || die "usage: ./tools/make-env.sh from FILE"
    [[ -f "$ENV_FILE" ]] && die "$ENV_FILE already exists. Move it away first if the lead's file should replace it."
    cp "$2" "$ENV_FILE"; info "created $ENV_FILE from the lead's file"
    sync_locked; lock_down; missing
    ;;
  set)
    shift; [[ $# -gt 0 ]] || die "usage: ./tools/make-env.sh set KEY=VALUE …"
    [[ -f "$ENV_FILE" ]] || die "no env file yet: ./tools/make-env.sh"
    pairs=""
    for a in "$@"; do
      [[ "$a" =~ ^(AQX_[A-Z0-9_]+)=(.*)$ ]] || die "Bad pair '${a%%=*}=…' (want AQX_KEY=VALUE)"
      [[ "${BASH_REMATCH[1]}" == *_EMAIL || "${BASH_REMATCH[1]}" == *_PASSWORD ]] \
        && die "${BASH_REMATCH[1]}: logins go through './tools/make-env.sh accounts' (typed by the tester), not set"
      is_locked "${BASH_REMATCH[1]}" \
        && die "${BASH_REMATCH[1]} is locked: the QA lead changes it in .env.example (git), then ./tools/make-env.sh sync"
      [[ "$a" != *$'\n'* && "$a" != *$'\r'* ]] || die "${BASH_REMATCH[1]}: value has a line break"
      pairs+="$a"$'\n'
      info "set ${BASH_REMATCH[1]}"
    done
    MAKE_ENV_PAIRS="$pairs" write_pairs; lock_down
    ;;
  accounts)
    shift; [[ -t 0 ]] || die "run this yourself in a terminal (it asks for passwords with hidden input)"
    [[ -f "$ENV_FILE" ]] || die "no env file yet: ./tools/make-env.sh"
    codes=("$@"); [[ ${#codes[@]} -gt 0 ]] || codes=(Admin O1 T1 U1)
    pairs=""
    echo "Type the Dev / UAT test account for each code. Nothing is shown; press Enter to keep the current value."
    for c in "${codes[@]}"; do
      p="$(role_of "$c")"
      read -rs -p "  $c email:    " e || die "input ended: nothing saved"; echo
      read -rs -p "  $c password: " w || die "input ended: nothing saved"; echo
      [[ -n "$e" ]] && pairs+="AQX_${p}_EMAIL=$e"$'\n'
      [[ -n "$w" ]] && pairs+="AQX_${p}_PASSWORD=$w"$'\n'
      printf '  %s: %s\n' "$c" "$([[ -n "$e$w" ]] && echo saved || echo unchanged)"
    done
    MAKE_ENV_PAIRS="$pairs" write_pairs; unset e w pairs; sync_locked; lock_down
    info "done. Tell the agent: \"accounts are in\" (it checks with ./tools/make-env.sh missing)."
    next_build
    ;;
  login)
    # For the agent: the tester typed the logins in the chat. Read "CODE EMAIL PASSWORD" lines from stdin (not argv,
    # so nothing shows in the process list); never print a value.
    [[ -f "$ENV_FILE" ]] || die "no env file yet: ./tools/make-env.sh"
    [[ -t 0 ]] && die "usage: ./tools/make-env.sh login <<'EOF'  (one line per account: CODE EMAIL PASSWORD)  EOF"
    pairs=""; n=0
    while IFS= read -r line || [[ -n "$line" ]]; do
      line="${line%$'\r'}"
      [[ -z "${line//[[:space:]]/}" || "$line" =~ ^[[:space:]]*# ]] && continue
      read -r c e w <<<"$line"
      [[ -n "${c:-}" && -n "${e:-}" && -n "${w:-}" ]] || die "line $((n + 1)): want CODE EMAIL PASSWORD (nothing saved)"
      [[ "$e" == *@*.* ]] || die "line $((n + 1)) ($c): the second word is not an email address (nothing saved)"
      p="$(role_of "$c")"
      pairs+="AQX_${p}_EMAIL=$e"$'\n'"AQX_${p}_PASSWORD=$w"$'\n'
      printf '  %s: saved\n' "$c"; n=$((n + 1))
    done
    [[ $n -gt 0 ]] || die "no account lines on stdin (nothing saved)"
    MAKE_ENV_PAIRS="$pairs" write_pairs; unset line c e w pairs; sync_locked; lock_down
    info "$n account(s) written. Do not repeat them in the chat; check with ./tools/make-env.sh missing."
    next_build
    ;;
  missing) sync_locked; missing ;;
  sync)
    [[ -f "$ENV_FILE" ]] || die "no env file yet: ./tools/make-env.sh"
    sync_locked; lock_down; info "locked values match .env.example"
    ;;
  *) sed -n '2,23p' "$0" | sed 's/^# \{0,1\}//'; exit 1 ;;
esac
