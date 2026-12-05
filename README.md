# Turtel Things Studio

Paper-cutout 2D animated jungle cartoon channel built with **Remotion + React + TypeScript**, featuring **Turtel**, **Zip**, **Mango**, **Pip**, **Ellie**, **Snooze**, **Leo**, **Fifi**, **Coco**, and **Jaya**.

## Repository Structure

- `jungle-engine/` — Remotion animation engine (`src/`, `tools/`, episode `script.json` & `build.mjs` scripts, shared `public/sfx/`, `public/music/`, `public/layers/`)
- `Videos/` — Per-day production folders containing thumbnails, 4-language `.srt` subtitles, and YouTube upload details (`.md`) *(rendered `.mp4` files are excluded from Git)*
- `AGENTS.md`, `CONTENT-PLAN-v2.md`, `IMPROVEMENTS-PLAN.md`, `MISTAKES-FIND.md`, `TRENDING-SPECIALS-SCHEDULE.md`, `WORK-BOARD.md` — Production rules, schedule, character bible, and agent coordination docs

## Quick Setup

```bash
cd jungle-engine
npm install
```

### Rebuild Episode Audio & Timeline
Each episode's `mix.wav` and TTS voice cache are excluded from Git and can be regenerated cleanly:
```bash
node <episode>/build.mjs
```

### Check & Render
```bash
node tools/check-video.mjs <episode>
npx remotion bundle src/index.ts --out-dir=bundle
BUNDLE=bundle ./render-video.sh <CompositionId> <frames> public/<episode>/mix.wav out/<Video>.mp4 1800 2
```
