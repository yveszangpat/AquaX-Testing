#!/usr/bin/env bash
# Run one Maestro test task N times in a row (default 3) to see whether it is stable before trusting it.
# A flow that passes only some of the runs is flaky: fix the wait / selector before removing its draft tag.
#
#   ./tools/stability.sh TT-SMOKE        3 runs
#   ./tools/stability.sh TT-SMOKE 5      5 runs
#
# Same env options as maestro/run.sh (ALLOW_WRITE, INCLUDE_DRAFT, DEVICE...). Video is off to save time.
# Each run's junit.xml is kept in test-reports/_stability/<Task-ID>/run-<n>.xml.
# For Playwright the same check is: cd playwright && npm run stability -- tests/<Task-ID>.spec.ts
set -uo pipefail

TASK="${1:?usage: tools/stability.sh <Task-ID> [runs]}"
RUNS="${2:-3}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
ROOT_DEFAULT="$HERE"
[[ ! -d "$ROOT_DEFAULT/test-tasks" && -d "$HERE/../AquaX-Testing-v2.1/test-tasks" ]] && ROOT_DEFAULT="$(cd "$HERE/../AquaX-Testing-v2.1" && pwd)"
ROOT="${AQX_ROOT:-$ROOT_DEFAULT}"
KEEP="$ROOT/test-reports/_stability/$TASK"
mkdir -p "$KEEP"

passes=0
for ((i = 1; i <= RUNS; i++)); do
  echo "=== $TASK run $i / $RUNS"
  NO_VIDEO=1 SKIP_INSTALL=$([[ $i -gt 1 ]] && echo 1 || echo "${SKIP_INSTALL:-}") AQX_ROOT="$ROOT" \
    "$HERE/maestro/run.sh" "$TASK" && passes=$((passes + 1))
  cp "$ROOT/test-reports/$TASK/junit.xml" "$KEEP/run-$i.xml" 2>/dev/null || true
done

echo
echo "$TASK: passed $passes of $RUNS runs"
# Per flow: how many runs it failed in.
grep -hoE '<testcase [^>]*name="[^"]*"|<failure|<error' "$KEEP"/run-*.xml 2>/dev/null \
  | awk '/<testcase/{match($0,/name="[^"]*"/); n=substr($0,RSTART+6,RLENGTH-7); seen[n]++} /<failure|<error/{bad[n]++}
         END{for (k in seen) printf "  %-60s failed %d of %d\n", k, bad[k]+0, seen[k]}' | sort
[[ $passes -eq $RUNS ]] && echo "Stable." || echo "Not stable: fix the flows that failed in some runs only (flaky) before trusting them."
[[ $passes -eq $RUNS ]]
