#!/usr/bin/env bash
# OPTIONAL since 2026-12-03: the repository is private and screenshots / videos go into git with the report
# (test-reports/README.md §8). Use this only to send a run to someone without access to the repository.
# Pack the screenshots, videos and attachments of a test run into one zip; the text results (test-report.md, results.json,
# agent-results.json) go into git with a pull request. test-reports/README.md §8.
#
#   ./tools/pack-evidence.sh <label> [Task-ID ...]     e.g. ./tools/pack-evidence.sh round1-tester-a TT-SMOKE TT-3188-01
#   ./tools/pack-evidence.sh <label>                   every task folder that has evidence
#
# Writes evidence-packs/<date>-<label>.zip (git-ignored) and adds a row to test-reports/EVIDENCE-PACKS.md.
# Upload the zip to the team's private folder and paste its link into that row. Refuses to pack a file that holds a
# token or a password from the env file; never packs Playwright traces, sessions or env files.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REPORTS="$ROOT/test-reports"
ENV_FILE="${ENV_FILE:-$ROOT/aquax-accounts.local.env}"
LABEL="${1:-}"
[[ -n "$LABEL" && "$LABEL" != TT-* ]] || { sed -n '2,11p' "$0"; exit 1; }
[[ "$LABEL" =~ ^[A-Za-z0-9._-]+$ ]] || { echo "label: letters, digits, . _ - only (no names of people)" >&2; exit 1; }
shift

# task folders: given, or every folder with media (iOS / web and android/)
folders=()
if [[ $# -gt 0 ]]; then
  for t in "$@"; do
    for d in "$REPORTS/$t" "$REPORTS/android/$t"; do [[ -d "$d" ]] && folders+=("${d#$ROOT/}"); done
  done
else
  while IFS= read -r d; do folders+=("${d#$ROOT/}"); done < <(find "$REPORTS" "$REPORTS/android" -mindepth 1 -maxdepth 1 -type d -name 'TT-*' 2>/dev/null | sort)
fi
[[ ${#folders[@]} -gt 0 ]] || { echo "no task folder found in test-reports/" >&2; exit 1; }

# files to pack: media and evidence only, never traces, sessions, env files or the text results already in git
list="$(mktemp)"; trap 'rm -f "$list"' EXIT
(cd "$ROOT" && for f in "${folders[@]}"; do
  find "$f" -type f \( -path '*/screenshots/*' -o -path '*/video/*' -o -path '*/attachments/*' -o -path '*/maestro/*' \
    -o -path '*/test-data/*' -o -name 'junit.xml' \) \
    ! -name '*.zip' ! -name 'trace*' ! -name '*.env' ! -path '*/.auth/*' ! -name '.DS_Store'
done) | sort > "$list"
count="$(wc -l < "$list" | tr -d ' ')"
[[ "$count" -gt 0 ]] || { echo "no screenshots, videos or attachments in: ${folders[*]}" >&2; exit 1; }

# secret check on the text files (values are never printed)
bad=0
while IFS= read -r f; do
  case "$f" in *.json|*.md|*.txt|*.log|*.xml|*.yaml|*.yml|*.html|*.csv) ;; *) continue ;; esac
  if grep -qE 'eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}|Bearer [A-Za-z0-9._-]{12,}' "$ROOT/$f"; then
    echo "[ERROR] $f holds a token: mask it before packing" >&2; bad=1
  fi
  if [[ -f "$ENV_FILE" ]]; then
    while IFS= read -r v; do
      [[ ${#v} -ge 4 ]] && grep -qF -- "$v" "$ROOT/$f" && { echo "[ERROR] $f holds a password from the env file" >&2; bad=1; break; }
    done < <(grep -E '^AQX_[A-Z0-9_]*PASSWORD=' "$ENV_FILE" | cut -d= -f2- | sed 's/^["'\'']//; s/["'\'']$//')
  fi
done < "$list"
[[ $bad -eq 0 ]] || exit 1

mkdir -p "$ROOT/evidence-packs"
zip_name="$(date +%Y-%m-%d)-$LABEL.zip"
zip_path="$ROOT/evidence-packs/$zip_name"
rm -f "$zip_path"
(cd "$ROOT" && zip -q -X "$zip_path" -@ < "$list")
size="$(du -h "$zip_path" | cut -f1 | tr -d ' ')"
sha="$(shasum -a 256 "$zip_path" | cut -c1-12)"
tasks="$(printf '%s\n' "${folders[@]}" | sed 's#^test-reports/##' | paste -sd ' ' -)"

index="$REPORTS/EVIDENCE-PACKS.md"
[[ -f "$index" ]] || cat > "$index" <<'EOF'
# Evidence packs

Screenshots, videos and attachments of each run, packed by `tools/pack-evidence.sh` (they are not in git: the
repository is public). Upload the zip to the team's private folder and replace `(paste link)` with its link.
`sha256` lets a reviewer check that the downloaded zip is the one listed here.

| Date | Pack | Tasks | Files | Size | sha256 (start) | Link |
|---|---|---|---|---|---|---|
EOF
printf '| %s | %s | %s | %s | %s | %s | (paste link) |\n' "$(date +%Y-%m-%d)" "$zip_name" "$tasks" "$count" "$size" "$sha" >> "$index"

echo "[OK] evidence-packs/$zip_name · $count files · $size"
echo "Next: upload it to the team's private folder, paste the link into test-reports/EVIDENCE-PACKS.md,"
echo "      then commit the text results + EVIDENCE-PACKS.md on a qa/results-<label> branch and open a pull request."
