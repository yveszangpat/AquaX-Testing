#!/usr/bin/env bash
# Make chosen AquaX API calls fail or slow down, for the "API error / slow / timeout / no network" cases of the
# app on the iOS Simulator. The Simulator uses the Mac's network, so this starts mitmproxy and points the Mac's
# proxy at it. Only the API host (AQX_API_BASE) is intercepted; every other site passes through untouched.
#
#   ./tools/net-fault.sh on  'GET /api/notifications/settings=500'     start, with one or more rules
#   ./tools/net-fault.sh rule '/api/alerts=delay:8' '/api/ponds=timeout'  change the rules while running
#   ./tools/net-fault.sh rule                                           no rules: everything passes (proxy stays on)
#   ./tools/net-fault.sh hits                                           which calls were hit (method, path, action)
#   ./tools/net-fault.sh status | off
#
# Rule: [METHOD ]PATH_REGEX=ACTION. ACTION: an HTTP status (500, 503, 401, 403, 404, 429) · delay:SECONDS (slow,
# then the real answer) · timeout[:SECONDS] (no answer, then the connection is cut; default 60 s) · drop (cut at once).
# PATH_REGEX is matched against the path, e.g. /api/tickets$ or /api/users/owner/support-team.
#
# Safety: ALWAYS run `off` when the case is done. The proxy also turns itself off after NET_FAULT_MAX_MIN minutes
# (default 30), so the Mac never stays without internet. Dev / UAT only: the API host must not be production.
# One-time set-up (done by the agent): brew install mitmproxy; xcrun simctl keychain booted add-root-cert
# ~/.mitmproxy/mitmproxy-ca-cert.pem (run again for a new or erased simulator).
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd)"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
STATE="${NET_FAULT_STATE:-$HOME/.aquax-net-fault}"
PORT="${NET_FAULT_PORT:-8899}"
MAX_MIN="${NET_FAULT_MAX_MIN:-30}"
mkdir -p "$STATE"
RULES="$STATE/rules.json"; LOG="$STATE/hits.log"; PIDF="$STATE/mitmdump.pid"; SVCF="$STATE/service"; WDF="$STATE/watchdog.pid"

die()  { printf '[ERROR] %s\n' "$*" >&2; exit 1; }
info() { printf '[net-fault] %s\n' "$*"; }

api_host() {
  local base="${AQX_API_BASE:-}"
  [[ -z "$base" && -f "$ENV_FILE" ]] && base="$(grep -E '^[[:space:]]*AQX_API_BASE=' "$ENV_FILE" | tail -1 | cut -d= -f2- | tr -d "\"'")"
  [[ -n "$base" ]] || die "AQX_API_BASE is empty (env file $ENV_FILE)."
  base="${base#*://}"; echo "${base%%[/:]*}"
}

service() {  # network service of the default route, e.g. "Wi-Fi"
  local dev; dev="$(route -n get default 2>/dev/null | awk '/interface:/{print $2}')"
  [[ -n "$dev" ]] || die "No default network route."
  networksetup -listallhardwareports | awk -v d="$dev" '/^Hardware Port:/{p=substr($0,16)} /^Device:/{if($2==d){print p; exit}}'
}

write_rules() {
  python3 -I - "$RULES" "$@" <<'PY'
import json, re, sys
out = []
for a in sys.argv[2:]:
    m = re.match(r"^(?:([A-Z]+) )?(.+)=(\d{3}|delay:[\d.]+|timeout(?::[\d.]+)?|drop)$", a)
    if not m:
        sys.exit(f"Bad rule: {a!r}  (want [METHOD ]PATH_REGEX=500|delay:8|timeout|drop)")
    re.compile(m.group(2))
    out.append({"method": m.group(1) or "*", "path": m.group(2), "action": m.group(3)})
json.dump(out, open(sys.argv[1], "w"), indent=1)
for r in out:
    print(f"[net-fault] rule: {r['method']} {r['path']} -> {r['action']}")
PY
}

running() { [[ -f "$PIDF" ]] && kill -0 "$(cat "$PIDF")" 2>/dev/null; }

proxy_off() {
  [[ -f "$SVCF" ]] || return 0
  local svc; svc="$(cat "$SVCF")"
  networksetup -setwebproxystate "$svc" off
  networksetup -setsecurewebproxystate "$svc" off
  rm -f "$SVCF"
  info "Mac proxy off ($svc)"
}

case "${1:-}" in
  on)
    shift
    command -v mitmdump >/dev/null || die "mitmproxy missing: brew install mitmproxy"
    running && die "Already on. Use: ./tools/net-fault.sh rule … or off"
    host="$(api_host)"
    [[ "$host" == *dev* || "$host" == *uat* || "$host" == *staging* || "$host" == *test* ]] \
      || die "API host '$host' does not look like Dev / UAT. Refusing."
    svc="$(service)"; [[ -n "$svc" ]] || die "Could not find the active network service."
    [[ "$(networksetup -getwebproxy "$svc" | awk '/^Enabled:/{print $2}')" == "No" ]] \
      || die "$svc already has a web proxy set; not touching it."
    write_rules "$@"
    : > "$LOG"
    NET_FAULT_RULES="$RULES" NET_FAULT_LOG="$LOG" nohup mitmdump --listen-host 127.0.0.1 -p "$PORT" -q \
      --set "allow_hosts=^${host//./\\.}(:443)?$" -s "$HERE/mitm/fault_rules.py" > "$STATE/mitmdump.log" 2>&1 &
    echo $! > "$PIDF"
    for _ in $(seq 1 40); do nc -z 127.0.0.1 "$PORT" 2>/dev/null && break; sleep 0.25; done
    nc -z 127.0.0.1 "$PORT" 2>/dev/null || { kill "$(cat "$PIDF")" 2>/dev/null || true; rm -f "$PIDF"; die "mitmdump did not start: $STATE/mitmdump.log"; }
    echo "$svc" > "$SVCF"
    networksetup -setwebproxy "$svc" 127.0.0.1 "$PORT"
    networksetup -setsecurewebproxy "$svc" 127.0.0.1 "$PORT"
    nohup bash -c "sleep $((MAX_MIN * 60)); '$0' off" > /dev/null 2>&1 &
    echo $! > "$WDF"
    info "on: intercepting $host only, via $svc proxy 127.0.0.1:$PORT; auto-off in $MAX_MIN min"
    info "Reopen the app screen (or relaunch the app) so new calls go through the proxy."
    ;;
  rule)
    shift; running || die "Not on. Start with: ./tools/net-fault.sh on RULE…"
    write_rules "$@"; [[ $# -eq 0 ]] && info "no rules: every call passes through"
    ;;
  hits)
    [[ -s "$LOG" ]] && cat "$LOG" || info "no hits yet"
    ;;
  status)
    if running; then info "on (pid $(cat "$PIDF")), service $(cat "$SVCF" 2>/dev/null || echo ?)"; cat "$RULES"
    else info "off"; fi
    ;;
  off)
    proxy_off
    if running; then kill "$(cat "$PIDF")" 2>/dev/null || true; info "mitmdump stopped"; fi
    rm -f "$PIDF"
    if [[ -f "$WDF" ]]; then kill "$(cat "$WDF")" 2>/dev/null || true; rm -f "$WDF"; fi
    ;;
  *)
    sed -n '2,20p' "$0" | sed 's/^# \{0,1\}//'; exit 1
    ;;
esac
