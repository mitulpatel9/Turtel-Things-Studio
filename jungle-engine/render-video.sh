#!/bin/bash
# Usage: ./render-video.sh <CompositionId> <total-frames> <audio.wav> <output.mp4> [chunk-size] [concurrency]
# Fast + safe render:
#  - bundles the project ONCE and renders every chunk from that bundle (no re-bundling per chunk)
#  - renders in chunks (resumable: finished chunks are skipped if the PC sleeps or a chunk fails)
#  - identical frames/quality to a single full render (same CRF 18, same frames)
COMP=$1; TOTAL=$2; AUDIO=$3; OUT=$4; CHUNK=${5:-1800}; CONC=${6:-3}
FF=node_modules/ffmpeg-static/ffmpeg.exe
D=chunks/$COMP; mkdir -p $D
B=${BUNDLE:-bundle}
if [ ! -f $B/index.html ] || [ -n "$(find src public -newer $B/index.html -type f 2>/dev/null | head -1)" ]; then
  echo "bundling..."; npx remotion bundle src/index.ts --out-dir=$B > /dev/null 2>&1 || { echo "bundle failed"; exit 1; }
fi
: > $D/list.txt
s=0
# reuse chunks that already exist (from earlier runs), whatever their size
while [ $s -lt $TOTAL ]; do
  existing=$(ls $D/$s-*.mp4 2>/dev/null | head -1)
  if [ -n "$existing" ] && [ -s "$existing" ]; then
    f=$(basename $existing); e=${f#*-}; e=${e%.mp4}
  else
    e=$((s+CHUNK-1)); [ $e -ge $TOTAL ] && e=$((TOTAL-1)); f=$s-$e.mp4
    for try in 1 2 3; do
      npx remotion render $B $COMP $D/$f --frames=$s-$e --muted --codec=h264 --crf=18 --concurrency=$CONC --timeout=120000 > $D/$s.log 2>&1 && break
      echo "retry $f ($try)"; rm -f $D/$f
    done
    [ -s "$D/$f" ] || { echo "FAILED $f after 3 tries, see $D/$s.log"; exit 1; }
  fi
  echo "file '$f'" >> $D/list.txt
  echo "chunk $f done $(date +%H:%M)"
  s=$((e+1))
done
$FF -y -v error -f concat -safe 0 -i $D/list.txt -i $AUDIO -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -af loudnorm=I=-14:TP=-1.5 -shortest -movflags +faststart $OUT && echo "ALL DONE $OUT"
