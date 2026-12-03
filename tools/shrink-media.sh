#!/usr/bin/env bash
# Make the screenshots and videos of test reports small before they go into git (test-reports/README.md §8).
# Safe to run again: a video already done carries the tag "aquax-shrunk" and is skipped; a screenshot is only
# rewritten when the result is smaller. File names stay the same (the report links to them), except that a .webm /
# .mov video becomes .mp4 (H.264, plays on GitHub and every browser).
#
#   ./tools/shrink-media.sh                   every task folder with media that git does not have yet (new or changed)
#   ./tools/shrink-media.sh TT-SMOKE ...      these task folders (also test-reports/android/<Task-ID>)
#   ./tools/shrink-media.sh --all             every task folder
#
# Video: H.264, CRF 28, at most 15 fps, long edge at most 1600 px, no sound (UI recordings: a few MB per minute).
# Screenshot: long edge at most 1600 px; pngquant (256-colour palette, quality 70-95) when it is installed.
# Options (environment): MAX_EDGE (1600), CRF (28), FPS (15).
# Needs ffmpeg (./tools/setup.sh media; Windows: start.cmd installs it). Without ffmpeg it stops with a message.
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MAX_EDGE="${MAX_EDGE:-1600}"; CRF="${CRF:-28}"; FPS="${FPS:-15}"
TAG="aquax-shrunk"
die() { printf '[shrink] %s\n' "$*" >&2; exit 1; }
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null \
  || die "ffmpeg is not installed: ./tools/setup.sh media (Mac) or start.cmd (Windows), then run this again."
HAS_PNGQUANT=0; command -v pngquant >/dev/null && HAS_PNGQUANT=1

folders=()
if [[ "${1:-}" == --all ]]; then
  for d in "$ROOT"/test-reports/TT-* "$ROOT"/test-reports/android/TT-*; do [[ -d "$d" ]] && folders+=("$d"); done
elif [[ $# -gt 0 ]]; then
  for t in "$@"; do
    for d in "$ROOT/test-reports/$t" "$ROOT/test-reports/android/$t"; do [[ -d "$d" ]] && folders+=("$d"); done
  done
  [[ ${#folders[@]} -gt 0 ]] || die "no folder test-reports/<Task-ID> for: $*"
else   # folders with media that git does not have yet (new or changed)
  while IFS= read -r d; do [[ -n "$d" ]] && folders+=("$ROOT/$d"); done < <(
    git -C "$ROOT" status --porcelain --untracked-files=all -- test-reports 2>/dev/null \
      | sed -E 's/^.. //; s/^"//; s/"$//' | grep -E '/(screenshots|video)/' \
      | sed -E 's#^(test-reports/(android/)?TT-[^/]+)/.*#\1#' | sort -u)
fi
[[ ${#folders[@]} -gt 0 ]] || { echo "[shrink] nothing new to shrink"; exit 0; }

size() { wc -c < "$1" | tr -d ' '; }
mb() { awk -v b="$1" 'BEGIN { printf "%.1f MB", b / 1000000 }'; }
before=0; after=0; nv=0; ni=0; failed=0

for d in "${folders[@]}"; do
  rel="${d#$ROOT/}"
  # ---- videos
  for v in "$d"/video/*; do
    [[ -f "$v" ]] || continue
    ext="$(printf '%s' "${v##*.}" | tr '[:upper:]' '[:lower:]')"   # bash 3.2 on macOS: no ${v,,}
    case "$ext" in mp4|mov|webm|m4v) ;; *) continue ;; esac
    if [[ "$ext" == mp4 ]] && ffprobe -v error -show_entries format_tags=comment -of default=nw=1:nk=1 "$v" 2>/dev/null | grep -q "$TAG"; then
      continue
    fi
    out="${v%.*}.mp4"; tmp="${v%.*}.shrink-tmp.mp4"
    b=$(size "$v")
    # long edge <= MAX_EDGE, even sizes (H.264 needs them), never upscale
    vf="scale='if(gt(iw,ih),min(iw,$MAX_EDGE),-2)':'if(gt(iw,ih),-2,min(ih,$MAX_EDGE))',scale=trunc(iw/2)*2:trunc(ih/2)*2,fps=$FPS"
    if ffmpeg -nostdin -loglevel error -y -i "$v" -map 0:v:0 -vf "$vf" -c:v libx264 -preset slow -crf "$CRF" \
         -pix_fmt yuv420p -movflags +faststart -an -metadata comment="$TAG" "$tmp"; then
      a=$(size "$tmp")
      if [[ "$ext" == mp4 && $a -ge $b ]]; then
        # already small: keep the original, only add the tag so it is not tried again
        ffmpeg -nostdin -loglevel error -y -i "$v" -c copy -map 0 -metadata comment="$TAG" "$tmp" && mv -f "$tmp" "$v"; a=$(size "$v")
      else
        mv -f "$tmp" "$out"; [[ "$out" != "$v" ]] && rm -f "$v"
      fi
      before=$((before + b)); after=$((after + a)); nv=$((nv + 1))
      printf '  video %-60s %s -> %s\n' "${out#$ROOT/}" "$(mb "$b")" "$(mb "$a")"
    else
      rm -f "$tmp"; failed=$((failed + 1)); printf '  FAILED video %s (left as it is)\n' "${v#$ROOT/}"
    fi
  done
  # ---- screenshots (PNG names come from the task file: keep them)
  for p in "$d"/screenshots/*.png; do
    [[ -f "$p" ]] || continue
    b=$(size "$p"); tmp="${p%.png}.shrink-tmp.png"
    wh="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$p" 2>/dev/null | head -1)"
    w="${wh%x*}"; h="${wh#*x}"
    cp "$p" "$tmp"
    if [[ -n "${w:-}" && -n "${h:-}" ]] && (( w > MAX_EDGE || h > MAX_EDGE )); then
      ffmpeg -nostdin -loglevel error -y -i "$p" \
        -vf "scale='if(gt(iw,ih),$MAX_EDGE,-1)':'if(gt(iw,ih),-1,$MAX_EDGE)':flags=lanczos" "$tmp" || cp "$p" "$tmp"
    fi
    pix="$(ffprobe -v error -select_streams v:0 -show_entries stream=pix_fmt -of csv=p=0 "$p" 2>/dev/null | head -1)"
    if [[ $HAS_PNGQUANT -eq 1 && "$pix" != pal8 ]]; then   # already a palette image: quantised before, leave it
      pngquant --quality=70-95 --speed 3 --strip --force --skip-if-larger --output "$tmp" -- "$tmp" 2>/dev/null || true
    fi
    a=$(size "$tmp")
    if [[ $a -lt $b ]]; then mv -f "$tmp" "$p"; else rm -f "$tmp"; a=$b; fi
    before=$((before + b)); after=$((after + a)); ni=$((ni + 1))
  done
  echo "[shrink] $rel done"
done

echo "[shrink] $nv video(s), $ni screenshot(s): $(mb "$before") -> $(mb "$after")" \
     "$([[ $HAS_PNGQUANT -eq 0 ]] && echo '(pngquant not installed: screenshots only resized)')"
if [[ $failed -gt 0 ]]; then echo "[shrink] $failed video(s) failed (see above)"; exit 1; fi
echo "[shrink] Next: python3 -I tools/write-reports.py agent <Task-ID> (video links and sizes), then report-lint."
