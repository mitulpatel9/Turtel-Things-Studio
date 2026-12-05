#!/bin/bash
# Renders the video in 3 chunks (so one hang can't stall everything), then joins them and adds the audio mix.
set -e
FF=node_modules/ffmpeg-static/ffmpeg.exe
mkdir -p chunks
for r in 0-224 225-449 450-674; do
  if [ ! -s chunks/$r.mp4 ]; then
    npx remotion render src/index.ts TestScene chunks/$r.mp4 --frames=$r --muted --codec=h264 --crf=18 --concurrency=2 --timeout=120000 > chunks/$r.log 2>&1
  fi
  echo "chunk $r done"
done
printf "file '%s'\n" 0-224.mp4 225-449.mp4 450-674.mp4 > chunks/list.txt
$FF -y -v error -f concat -safe 0 -i chunks/list.txt -i public/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -af loudnorm=I=-14:TP=-1.5 -shortest ../Jungle-Test-Scene.mp4
echo ALL DONE
