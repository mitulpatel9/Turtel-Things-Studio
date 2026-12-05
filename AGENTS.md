# Turtel Things Studio: agent instructions

You are continuing a YouTube animation project. **Before doing anything, read these, completely and in this order:**
0. **The WORK BOARD: `C:\Users\Mitul\OneDrive\Desktop\Turtel Things Studio\WORK-BOARD.md`**. It shows what each agent is doing right now. Claim a task there (IN PROGRESS + your files) before you start, and mark it DONE when finished. Never touch anything the other agent has claimed.
0b. **`CLAUDE-HANDOFF-LOG.md` and `BIG-UPGRADE-PLAN.md`** (5 Dec 2026): everything Claude did and the big quality plan. Claude's account ends in Dec 2026; after that Antigravity follows these alone. Every agent adds an entry to the log after each piece of work.
1. This file (`AGENTS.md`), then `IMPROVEMENTS-PLAN.md` (free upgrades; who builds what; every new video must use the upgrades listed under "UPGRADES READY").
2. `MISTAKES-FIND.md`: the mistakes found in earlier videos, the CHARACTER BIBLE and the exact code patterns to use. Required for every agent.
3. `CONTENT-PLAN-v2.md`, especially **"NEW DAILY FORMAT"** and the **daily calendar**. It is the schedule; it wins over older plans.
4. `TRENDING-SPECIALS-SCHEDULE.md` (trend videos and parody rules).
5. `Turtel-Things-Studio-Production-Guide.pdf` (or the `.html` copy if the PDF can't be read): style numbers, engine, commands and solved problems. Its old 30-day calendar and formats are replaced.
6. The best recent examples in code (read them before writing a new video): `jungle-engine/src/waterfall2/Waterfall2.tsx` (main episode with a shot list), `jungle-engine/src/wifi/WifiDown.tsx` and `jungle-engine/src/slow/TakeItSlow.tsx` (vertical Shorts), `jungle-engine/src/upgrade.tsx` (camera, Turtel front pose, lip-sync), and their `build.mjs` audio scripts (`jungle-engine/waterfall2/`, `wifi/`, `slow/`).

## What this project is
- Channel **Turtel Things Studio** (spelled "Turtel"). A paper-cutout animated jungle world hosted by **Turtel** the turtle, with Zip (rabbit), Mango (monkey), Pip (parrot), Ellie (elephant), Snooze (sloth) and Leo (lion). New animals are being added (see the plan).
- **DAILY FORMAT (from 27 Nov 2026, confirmed again by the owner on 5 Dec 2026: ALWAYS 1 main + 1 Short every day, never fewer mains):** every day = **1 main video of about 5 minutes (4:30–5:30, 1920×1080) + 1 Short (1080×1920, 30–50 s) related to that main video** (its funniest moment re-staged for vertical, or a spin-off/teaser). The Short's "Related video" is that day's main video. Never repeat a topic or joke.
- **"Make today's video"** means: find today's date in the calendar in `CONTENT-PLAN-v2.md`, check `Videos/` for what is already made, research this week's trends, write a script that can go viral, then build both videos, both thumbnails and the upload text, check still frames, render, and file everything in today's folder. If the calendar has no good topic, research trends and add one yourself.

## Where things are
- Engine (open this as the workspace): `C:\TurtelThingsStudio\jungle-engine`. Remotion 4.0.543 + React 19 + TypeScript.
- Finished files: **`C:\TurtelThingsStudio\Videos\`**, **one folder per day**, named `NN - Ddd DD Mon - Title (Main + Short)`, for example `19 - Tue 01 Dec - Jungle Wrapped 2026 (Main + Short)`. Each folder holds that day's main .mp4, Short .mp4, both thumbnails and one upload-details .md with the texts for both. Render to the root if a path with spaces causes trouble, then move the files in. Never leave finished files loose in the root.
- Shared building blocks: `src/paper.tsx` (style, filters, texture), `src/characters.tsx`, `src/props.tsx`, `src/props2.tsx`, `src/jungle.tsx` (backgrounds), `src/Captions.tsx`, `src/ui.tsx` (helpers), `src/upgrade.tsx` (Camera, shotAt, TurtelFront, visemeAt, Stars, Sweat).

## How to make one day (main + Short)
1. `<name>/script.json`: lines with voice and start time, using the cast voices (see the voices table below).
2. `<name>/build.mjs`: copy from `wifi/build.mjs` or `waterfall2/build.mjs`; set the sound-effect cues and music; run `node <name>/build.mjs`. It writes `public/<name>/mix.wav` and `src/<name>/tl.json`. Check the printed start → end time of each line: **no two lines may overlap** (move start times, rebuild; voices are cached).
3. `src/<name>/<Name>.tsx`: a `SHOTS` list (camera shots), the scene and a `<Name>Thumb` component. Register the composition and thumbnail in `src/Root.tsx`. Run `npx tsc --noEmit -p .`.
4. Bundle: `npx remotion bundle src/index.ts --out-dir=bundle`. Then render 12–18 check stills with `node stills.mjs <Comp> out/<dir> 0.35 <frame> <frame> ...`, tile them into one contact sheet with ffmpeg, **look at every frame** and fix problems. Re-bundle after every code change.
4b. **Run the checker:** `node tools/check-video.mjs <name>`. Fix every ❌ FAIL before rendering.
5. Render: `./render-video.sh <Comp> <frames> public/<name>/mix.wav ../<File>.mp4 1800 2` (Git Bash), with frames = round(duration × 30). Then move the file into the day's folder.
6. Thumbnails: `npx remotion still bundle <Name>Thumb ../<File>-thumbnail.jpg --image-format=jpeg --scale=0.6667` (see the thumbnail rules below).
7. Upload text: one .md per day with the title, description, tags and pinned comment for both videos, in code blocks (same format as `Videos/15 - Sat 28 Nov - Short - The Jungle Wi-Fi Is Down/Short-Wifi-Down-upload-details.md`).

## Quality bar: scenes, speed and animation (the most important part)
Videos with few scenes look cheap. Every video must feel like a real cartoon.
- **Shot count:** main video (5 min) **80–110 shots** in **6–10 scenes/places** (a new shot every 2–4 seconds); Short (30–50 s) **12–20 shots** (a new shot every 2–3 seconds). Mix wide shots (where are we), medium shots (who is doing what) and **close-ups on faces for every reaction and punchline**. A quick zoom (`push`) on punchlines, a camera shake on impacts, a white flash on hard cuts.
- **Story shape (main, 5 min):** a cold open with something funny or surprising in the **first 2 seconds** (no talking intro), the problem clear by 0:30, then **3 attempts or set pieces** that go wrong, each bigger and funnier, a joke every 10–15 s, a low point, a clever solution that fits the characters, the payoff, and a **button joke** at the end. Use a new place or camera angle every 20–30 s. Follow `jungle-engine/src/waterfall2/Waterfall2.tsx` and `Lost-Waterfall-SCRIPT-v2.md` as the model.
- **Story shape (Short):** funny in the first 1–2 seconds, one idea, a punchline in the last 2 seconds, loop back to the start if possible.
- **Speed and voices:** short lines (under 6 s each), 2.5–3 words per second, at least 3 characters talking, talking less than 60% of the time (the rest is action and sound effects). Leave 0.1–0.3 s between lines; comedy needs quick back-and-forth. Use the cast voices (msedge-tts) with their rate and pitch so each animal sounds different.
- **Animation rules:**
  - Animate on twos (`pf = floor(frame/2)*2`) and use the paper line boil every 4 frames.
  - Never call React hooks conditionally: set the module-level `BOIL` once per frame (see `WifiDown.tsx`), or you will crash with React error #300.
  - Real movement only: Zip hops, Mango swings, Ellie stomps, Turtel walks. Nobody slides.
  - Anticipation before a big move, squash on landing, dust puffs, speed lines, sweat drops, stars when someone gets bonked.
  - Lip-sync from the word timings (`mouthOf`, `visemeAt`), and an expression on every face that reacts (shock, smug, laugh, sad, angry).
- **Backgrounds:** at least one new or changed place per video (pond, river, cave, night jungle, rain, beach, treehouse, Christmas jungle...). Fill the frame; no empty beige gaps.
- **Vertical Shorts are staged for vertical:** characters big and in the middle of the phone screen, close-ups. Never just put the 16:9 video in the middle (exception: a short clip cut from an older episode).
- **Text on screen:** captions always (`<Captions>` at top 1500 for vertical). Besides captions, at most 1 label per 15–20 s: an opening hook label (first 3 s), maybe a "20 MINUTES LATER", and an end label ("Tag a friend who…"). Labels must never cover faces or captions.
- **Emojis:** some newer emojis (like 🫧) render as empty boxes. Check them in stills and use common ones (💦 😱 😂 🔥 ⚡ 🌊 🦥 🐢).
- **Before rendering, check stills for:** text covering faces, labels over captions, a character missing from its own scene (camera pointing at the wrong place), props in the wrong place, characters facing the wrong way, empty grass taking half of a vertical frame.

## New animals
Add one new animal about every week (the list with names, personalities and voices is in `CONTENT-PLAN-v2.md`). Build each in the same paper-cutout style as `src/characters.tsx`: side pose, front pose, at least 5 expressions, a walk or hop cycle, mouth shapes for lip-sync. Give it its own voice. Introduce it in a main video ("New Friend: …").

## Thumbnails (they decide if people click)
- **Main video thumbnail: 1920×1080** rendered at 0.6667 = 1280×720.
  - One or two characters **big**, with a **strong emotion** (shock, panic, smug).
  - 1–3 big words (`SHORTCUT?!`) in Bricolage Grotesque 800, on a coloured paper tag.
  - One clear situation, bright colours, high contrast.
  - The text must not cover a face. Readable at phone size.
- **Short thumbnail / cover: VERTICAL 1080×1920**, rendered at 0.6667 = 720×1280. **Never make a horizontal thumbnail for a Short.**
  - Put the face and the 2–4 word text in the **middle of the frame**: roughly from 15% to 70% of the height, away from the edges.
  - YouTube's buttons and title cover the bottom ~25% and the right edge.
  - Big close-up of the funniest moment, one strong face, high contrast.
- Check every thumbnail by opening it as an image before finishing.

## Two agents work here (Claude and Antigravity)
- **The WORK BOARD is the main tracker** (`C:\Users\Mitul\OneDrive\Desktop\Turtel Things Studio\WORK-BOARD.md`): claim there first, list your files, move the row to DONE at the end.
- **Claim a day before starting:** write `IN PROGRESS – <your name>` in that day's Status cell in `CONTENT-PLAN-v2.md`, and `✅ made` when finished. Never touch a day, or its `jungle-engine/<name>/` and `src/<name>/` folders, that another agent has claimed.
- Only work in `C:\TurtelThingsStudio\jungle-engine`. The old OneDrive engine is not used any more.
- **Own bundle folder (required):** two agents bundling into the same `bundle/` folder delete each other's work (it happened on 27 Nov). Claude uses `bundle-claude`, Antigravity uses `bundle-antigravity`: `npx remotion bundle src/index.ts --out-dir=bundle-antigravity`, then `BUNDLE=bundle-antigravity node stills.mjs ...` and `BUNDLE=bundle-antigravity ./render-video.sh ...` (both scripts read the BUNDLE setting). Never bundle into `bundle/` while the other agent may be working.
- Changes to shared files must keep old videos working; mention them in your report.
- `<g>` only inside `<svg>`; never inside a `<div>` or `<Camera>` (it is silently ignored and the character disappears).

## Rules you must follow
- **Never change the visual style** (paper texture, torn edges, colours, Bricolage Grotesque font, captions, motion rules). Reuse the shared components; new things must match them.
- **Always check still frames before a full render.**
- **One heavy job at a time** (render OR stills OR bundle). The PC has 4 threads; rendering runs at about 3–4 fps (a 5-minute main video takes about 45 minutes, a 30-second Short about 5).
- **Keep the computer awake** while rendering. `render-video.sh` resumes from finished chunks if interrupted. Kill stray `chrome-headless-shell.exe` if stills fail to launch.
- **Facts must be true.** Real animal facts need 2 trusted sources; say "up to" when sources say "up to". News must be from the last 7 days and confirmed by 2 trusted sources; show the user the story and sources before making it.
- **Original only:** no copyrighted characters, music, logos or real people's likeness. Trend/movie names go only in the title, tags and description, plus "Fan parody. Not affiliated with [owner]."
- **Ask the user before uploading, publishing or deleting anything.**
- Python is not installed. Use Node scripts. ffmpeg is at `jungle-engine/node_modules/ffmpeg-static/ffmpeg.exe`.
- Voice service (msedge-tts) sometimes fails with "Stream closed". Re-run the build; finished lines are cached.

## Cast voices (msedge-tts)
| Character | Voice | Settings |
|---|---|---|
| Turtel | en-US-AndrewNeural | rate -6%, pitch -2Hz |
| Zip | en-US-AnaNeural | rate +18%, pitch +6Hz |
| Mango | en-US-GuyNeural | rate +10%, pitch +14Hz |
| Pip | en-GB-MaisieNeural | rate +22%, pitch +12Hz |
| Ellie | en-US-JennyNeural | rate -10%, pitch -8Hz |
| Snooze | en-US-GuyNeural | rate -42%, pitch -14Hz |
New animals: see `CONTENT-PLAN-v2.md`.
