#!/usr/bin/env bash
# Look at only part of a screenshot: crop it (and shrink it) into a small temporary copy, then open THAT copy.
# Image tokens grow with the picture area: a full phone screenshot costs about 1,500 tokens, a strip about 300-500.
# The evidence file itself is never changed.
#
#   ./tools/peek.sh <file.png> top            top quarter (title bar, header)
#   ./tools/peek.sh <file.png> middle         middle half
#   ./tools/peek.sh <file.png> bottom         bottom quarter (tab bar, buttons)
#   ./tools/peek.sh <file.png> 0,120,400,300  x,y,width,height in pixels of the file
#   ./tools/peek.sh <file.png>                whole picture, only shrunk (long edge 1000 px)
#   MAX=700 ./tools/peek.sh …                 smaller copy (long edge in px, default 1000)
#
# Prints the path of the copy (in /tmp/aquax-peek/) and its size; open that path to look at it.
set -euo pipefail
src="${1:-}"; region="${2:-all}"; MAX="${MAX:-1000}"
[[ -f "$src" ]] || { echo "usage: ./tools/peek.sh <file.png> [top|middle|bottom|x,y,w,h]" >&2; exit 2; }
command -v ffmpeg >/dev/null || { echo "[peek] ffmpeg missing: ./tools/setup.sh media (Windows: start.cmd)" >&2; exit 1; }
case "$region" in
  top)    crop="crop=iw:ih/4:0:0" ;;
  middle) crop="crop=iw:ih/2:0:ih/4" ;;
  bottom) crop="crop=iw:ih/4:0:ih*3/4" ;;
  all)    crop="" ;;
  *,*,*,*) IFS=, read -r x y w h <<< "$region"; crop="crop=$w:$h:$x:$y" ;;
  *) echo "[peek] region must be top, middle, bottom or x,y,w,h" >&2; exit 2 ;;
esac
mkdir -p /tmp/aquax-peek
out="/tmp/aquax-peek/$(basename "${src%.*}")-${region//,/_}.png"
ffmpeg -nostdin -loglevel error -y -i "$src" -vf "${crop:+$crop,}scale='if(gt(iw,ih),min(iw,$MAX),-2)':'if(gt(iw,ih),-2,min(ih,$MAX))':flags=lanczos" "$out"
wh="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$out")"
w="${wh%x*}"; h="${wh#*x}"
echo "$out  (${wh}, about $(( w * h / 750 )) image tokens)"
