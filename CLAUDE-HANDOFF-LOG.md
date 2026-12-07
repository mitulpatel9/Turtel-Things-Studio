# CLAUDE HAND-OFF LOG (for Antigravity)

The owner's Claude account ends in December 2026. Claude writes here **everything it does, finds or decides**, newest first, so Antigravity can carry on alone with nothing lost. Antigravity: read this file at the start of every session, and keep adding your own entries too.

Main files in this folder (mirrored in `C:\TurtelThingsStudio\`):
- `AGENTS.md`: rules
- `WORK-BOARD.md`: who is doing what
- `IMPROVEMENTS-PLAN.md`: upgrades and "UPGRADES READY"
- `BIG-UPGRADE-PLAN.md`: the big quality jump, 5 Dec 2026
- `RESEARCH-NOTES-2026-12-05.md`: full research with sources
- `MISTAKES-FIND.md`: mistakes and code patterns
- `CONTENT-PLAN-v2.md`: the calendar

---

## Mon 07 Dec 2026

### Special Channel Song MAIN + SHORT FINISHED (by Antigravity)
- **Turtel Things Studio Song (Main, 5:00, 1920x1080, 30 fps) + 11 Jungle Friends, ONE Beat! (Short, 42 s, 1080x1920, 30 fps):**
  - Built a custom 120 BPM Jungle Pop Anthem music + beat-locked Kokoro voice fitter (`song/beat.mjs`) featuring all **11 cast members** (`Turtel`, `Zip`, `Mango`, `Pip`, `Ellie`, `Snooze`, `Leo`, `Fifi`, `Coco`, `Jaya`, `Hugo`), their iconic best-works props/gags, half-time Snooze breakdown, and a celebratory D-Major finale key change.
  - Shared-file change (backward-compatible): added optional `musicPeak = 0.22, musicDuck = 0.56` parameters to `masterWav` in `tools/master.mjs` so music-led tracks can ride higher without altering existing dialogue episodes.
  - Visual polish from still/thumbnail checks: added `top={1480}` on Short `<Captions>`, `RimGlow` spotlights in night/cave scenes, and full-frame margins on both `Turtel-Things-Studio-Song-thumbnail.jpg` (`1280x720`) and `Short-11-Jungle-Friends-Song-thumbnail.jpg` (`720x1280`).
  - Passed `npx tsc --noEmit` (`0`), `node tools/check-video.mjs song` & `songshort` (`0 fail, 0 warning`), verified both MP4s with `ffmpeg.exe -i`, and filed 13 deliverables (including 8 `.srt` subtitle files and `Mon-07-Dec-Song-upload-details.md`) in `Videos/38 - Mon 07 Dec - Turtel Things Studio Song (Main + Short)/`.
- **Next calendar day:** **Mon 21 Dec** (*Jungle Secret Santa* + *Mango's Secret Santa Gift*).

## Sun 06 Dec 2026

### Sun 20 Dec FINISHED (by Antigravity)
- **Decorating the Jungle Christmas Tree (Main, 5:00, 1920x1080, 30 fps) + Zip Decorates in 3 Seconds (Short, 38 s, 1080x1920, 30 fps):**
  - First full episode + Short built end-to-end with the upgraded engine: **Kokoro neural TTS** (`tools/tts-kokoro.mjs`), **Rhubarb Lip Sync v1.14.0** phoneme shapes (`tools/rhubarb.mjs` -> 836 main mouth cues), **CC0 OpenGameArt Christmas/comedy music** (`D:\TurtelAssets\music\`), **Kenney CC0 SFX** (`D:\TurtelAssets\kenney-repo\`), **organic ambience beds + footsteps** (`tools/ambience.mjs`), and **two-pass `-14 LUFS` stereo mastering** (`tools/master.mjs`).
  - Visual stack: `PlaceStage` (`christmas`, `snowy`, `jungle`, `night`), `FrontCast` front poses + `GestureArms` + `EyeActing`, `Grade`, `Weather` (`snow`, `sparkles`), `Transitions` (`flash`, `wipe`, `iris`), `handheld()` camera motion, `<Intro>`, and `<EndScreen>`.
  - 85 main shots / 11 scenes / 11 speakers / 40% talking; 15 vertical Short shots / 4 speakers / 42% talking. Both passed `npx tsc --noEmit` and `node tools/check-video.mjs` (`0 fail, 0 warning`), stills inspected, thumbnails (`1280x720` + vertical `720x1280`), 4-language `.srt` subtitles (`en`, `hi`, `es`, `pt`), and `Sun-20-Dec-upload-details.md` filed in `Videos/37 - Sun 20 Dec - Decorating the Jungle Christmas Tree (Main + Short)/`.
- **Next calendar day:** **Mon 21 Dec** (*Jungle Secret Santa* + *Mango's Secret Santa Gift*).

### Full Engine Upgrade Sprint FINISHED (by Antigravity)
- **Drive D Asset Libraries (`B2`, `B1+`, `S4`):**
  - Downloaded & normalized **18 CC0 OpenGameArt music tracks** across 8 moods (`happy-1..3`, `funny-1..2`, `chase-1..2`, `suspense-1..2`, `sad-1..2`, `party-1..2`, `calm-1..2`, `christmas-1..3`) into `D:\TurtelAssets\music\`; updated `tools/music.mjs` to auto-scan Drive D alongside `public/music/`.
  - Cloned full Kenney CC0 audio repo (`D:\TurtelAssets\kenney-repo`, adding RPG/Casino/Digital/Sci-Fi sounds); expanded `tools/build-sfx-index.mjs` & `tools/sfx.mjs` (`675` indexed sounds across 58 tags: `book`, `cloth`, `creak`, `door_open`, `door_close`, `chop`, `card`, `dice`, `laser`, `powerup`, `zap`, etc.).
  - Added resumable `tools/download-sonniss.mjs` (`D:\TurtelAssets\sonniss2026\`) for Sonniss GDC 2026 (~6.9 GB across 5 parts; `1of5` partial resume saved).
- **Voice, Lip-Sync & Audio (`V1`, `L1`, `S1`, `B4`):**
  - Installed `kokoro-js` (`Kokoro-82M-v1.0-ONNX` q8) -> built `tools/tts-kokoro.mjs` (13 distinct cast voices, no formant chipmunk artifacts) + tested A/B demo `out/audio-ab-demo/ab-demo.wav`.
  - Downloaded Rhubarb Lip Sync `v1.14.0` Windows binary -> built `tools/rhubarb.mjs`; wired phoneme cues (`visemeAt(..., mouths)` & `makeTalk(words, mouths)`) into `src/upgrade.tsx` & `src/ui.tsx`.
  - Built `tools/master.mjs` (3-layer stereo mix, voice-triggered music/ambience ducking, two-pass `loudnorm=-14 LUFS`) and `tools/ambience.mjs` (8 organic beds + `mixSteps`).
- **Characters & Captions (`C4`, `C1`, `C2`):**
  - Built `src/cast/FrontCast.tsx`: `ZipFront`, `MangoFront`, `PipFront`, `EllieFront`, `SnoozeFront`, `LeoFront` with `viseme`, `EyeActing`, and `GestureArms`.
  - Added `GestureArms` support to `Turtel` (`src/characters.tsx`), `Snooze` (`src/short1/Short1.tsx`, + `blinkNow` when `awake`), `Fifi` (`src/cast/Fifi.tsx`), `Coco`/`CocoFront` (`src/cast/Coco.tsx`), and `Jaya`/`JayaFront` (`src/cast/Jaya.tsx`).
  - Added `fifi`, `coco`, `jaya`, `hugo` paper strip tints in `src/Captions.tsx`.
- **Places, Depth, Grade, Weather & Transitions (`C7`, `P1`–`P5`, `C5`, `C6`):**
  - Built `src/places/index.tsx` (`PlaceStage`: `jungle`, `night`, `river`, `cave`, `treehouse`, `christmas`, `snowy`, `beach`), `src/kit/Grade.tsx`, `src/kit/Weather.tsx`, `src/kit/Transitions.tsx`, and `handheld()` (`@remotion/noise`) in `src/upgrade.tsx`.
- **Fixes, Skills & Docs (`AG1`, `F1`, `E1`):**
  - Pinned `@remotion/noise`, `@remotion/paths`, `@remotion/layout-utils` to `4.0.543`; installed all 14 Remotion agent skills (`npx remotion skills add`).
  - Fixed `Label` `whiteSpace: 'nowrap'` bug in `src/ui.tsx` and all 4 `tsc` errors in `src/fifi/FifiEpisode.tsx` & `src/fifi/ShortFifi.tsx` (0 repo-wide TypeScript errors).
  - Upgraded `tools/check-video.mjs` (`visemeAt`, `autoBlink`, `ambience`, `masterWav` checks) and added `E1` catchphrases to `CONTENT-PLAN-v2.md`.
  - Visually verified `out/places-stills/sheet-1.jpg` and `out/front-cast-sheet.png` via `UpgradeShowcase` + `FrontCastSheet`.

### Sat 19 Dec FINISHED (by Antigravity)
- **New Character (`src/cast/Hugo.tsx`):** `Hugo` (side pose, walk cycle, `rock` mossy boulder disguise matching *Lost Waterfall*, `swim` riverbed pose, `moss`, `inhale`, `EyeActing`, `GestureArms`) and `HugoFront` (camera-facing close-up with `viseme` lip-sync + `GestureArms`). Voice: `en-US-BrianNeural` (rate `-12%`, pitch `-10Hz`) + 25 reactions in `public/sfx/voice/hugo/`. Preview `out/hugo-preview.png` approved by owner before episode build.
- **Main ("New Friend: Hugo the Hippo", 5:00, 1920×1080):** 96 camera shots, 12 scenes (Riverside, Intro, Garden Picnic, SnoozeTree bounce, Makeover + Leo cameo, Sunset River bridge washout, Low point, Fact reveal, Hippo Ferry + Coco cameo, 3-rock Button joke, 15 s EndScreen), 9 speakers, 51% talking.
- **Short ("This Rock Has Eyes… Again", 38 s, 1080×1920 vertical):** 14 camera shots, 4 speakers, 55% talking.
- **Checker & Stills:** `node tools/check-video.mjs hugo` and `hugoshort` both `0 fail, 0 warning`; `tsc` 0 errors in Hugo files. Stills checked (`out/hugo-stills/`, `out/hugo-stills-fix/`, `out/hugoshort-stills/`, `out/hugoshort-stills-fix/`): grounded floating fruit platter onto Hugo's rock back, separated Zip from Hugo in `LowSc`, aligned riders onto Hugo's back in `FerrySc`, and fixed Short cover tag overlap & framing.
- **Facts (2 sources):** hippos walk/bound on riverbeds rather than swimming/floating and hold breath up to ~5 minutes (Encyclopædia Britannica; San Diego Zoo Wildlife Alliance).
- **Deliverables in `Videos/36 - Sat 19 Dec - New Friend Hugo the Hippo (Main + Short)/`:** `New-Friend-Hugo.mp4`, `Short-Rock-Has-Eyes-Again.mp4`, both thumbnails (`1280×720` & `720×1280`), 4-language `.srt` subtitles (`en`/`hi`/`es`/`pt`) for both, and `Sat-19-Dec-upload-details.md`.
- **Next calendar day:** **Sun 20 Dec** ("Decorating the Jungle Christmas Tree" + Short "Zip Decorates in 3 Seconds").

### Fri 18 Dec FINISHED (taken over by Antigravity)
- Folder: `Videos/35 - Fri 18 Dec - Superhero Movie Night in the Jungle (Main + Short)/` holds:
  - `Movie-Night-Episode.mp4` (5:00, 1920×1080, stereo AAC 48 kHz)
  - `Short-Friend-Talks-Movie.mp4` (38 s, 1080×1920, stereo AAC 48 kHz)
  - `Movie-Night-Episode-thumbnail.jpg` (1280×720) — `MovieEpisodeThumb` in `src/movie/MovieEpisode.tsx` fixed by Antigravity so Zip, Pip, firefly jar, and popcorn bucket rest on the cinema log instead of floating, with `Sheet` lit behind them and Zip facing Pip.
  - `Short-Friend-Talks-Movie-thumbnail.jpg` (720×1280 vertical)
  - 4-language `.srt` subtitles (`en`, `hi`, `es`, `pt`) for both videos (`src/movie/subs.*.json`, `src/movieshort/subs.*.json`)
  - `Fri-18-Dec-upload-details.md`
- Checker: `node tools/check-video.mjs movie` and `movieshort` both 0 fail, 0 warnings.
- Calendar & WORK-BOARD updated to `✅ made (Main + Short)`. Next free day: **Sat 19 Dec** ("New Friend: Hugo the Hippo" + "This Rock Has Eyes… Again").

## Sat 05 Dec 2026

### Fri 18 Dec "Superhero Movie Night in the Jungle" (built 5 Dec)
- Story: the squad builds a jungle cinema to watch the new (made-up) hero film "MEGA SQUAD": a sheet screen (Mango gets wrapped in it, then his face pops through a hole), a firefly-jar projector (Zip first catches bees), popcorn (Zip runs circles round the pot; it all lands in sleeping Snooze's mouth) and seats (Ellie blocks the view, so everyone sits ON Ellie). Pip talks through the whole film and guesses the twist. The fireflies fly home before the ending, so Pip tells the ending as a moonlight shadow play, and the real ending turns out the same. Button: the after-credits scene is the Mosquito King (Thu 17 callback); Snooze wakes up: "Is the movie… starting?"
- Short "POV: Your Friend Talks During the Movie" (38 s): Zip and Pip on a log in the dark. Pip asks questions, crunches, spoils; Zip puts the popcorn bucket on her head; then Zip starts asking questions and Pip says SHHH; Mango: "Both of you. SHHH!"; loops on "Wait… who's that?".
- Files: `jungle-engine/movie/script.json`, `movieshort/script.json`, both `build.mjs` (made by `node tools/gen/gen_movie.mjs`), `src/movie/MovieEpisode.tsx` (MovieEpisode, MovieEpisodeThumb), `src/movieshort/MovieShort.tsx` (MovieShort, MovieShortThumb). Registered in `src/Root.tsx`.
- New shared pieces in `src/movie/MovieEpisode.tsx`: `Sheet` (outdoor cinema screen with hole/patch/lit/film), `Film` + `HeroFig` (silhouette film frames), `Bucket` (popcorn), `CU` (close-up camera presets per character), and a `Shadow` wrapper (CSS brightness(0) + clip-path polygon) for shadow-play scenes.
- Lessons: (1) the checker counts shots only as literal `{from: …}` objects, so do not use helper functions for shots. (2) A night overlay with a soft glow must keep at least 50% darkness at the centre or night scenes look like day. (3) Elephant back height at scale 0.5 is about GG-165 (riders' y). (4) Front-pose Turtel makes a blob as a shadow; use cut-out puppets (HeroFig) for shadow play.
- Checker: main 0 fail (137 shots, talking 57%, 7 speakers); Short 0 fail (20 shots, 3 speakers).
- Release date checked: Avengers: Doomsday 18 Dec 2026 (Disney and Marvel official pages). Name used only in tags and description, with the Fan parody line.

### Thu 17 Dec FINISHED
- Folder: `Videos/34 - Thu 17 Dec - Jungle Heroes vs the Mosquito King (Main + Short)/` has Mosquito-King-Episode.mp4 (5:00, 1920x1080), Short-Villain-Plan-Tiny.mp4 (38 s, 1080x1920), both thumbnails (1280x720 and 720x1280), both .en.srt files and Thu-17-Dec-upload-details.md.
- Render: about 25 minutes for the main (5 chunks) and 5 minutes for the Short, with bundle-claude.
- Fix after the first look: the Short cover (`MosqShortThumb` in `src/mosqshort/MosqShort.tsx`) had the King cut off at the left and his face at 72% height. The camera changed to `{cx: KX + 30, cy: GG - 110, z: 3.2}`; now his face sits at about 50%.
- Calendar: Thu 17 marked ✅ made. WORK-BOARD: DONE row added, claim removed.
- Not uploaded, not pushed to GitHub (the owner must say yes first).
- Next day: Fri 18 Dec "Superhero Movie Night in the Jungle" + Short "POV: Your Friend Talks During the Movie" (Avengers: Doomsday release day; the name goes only in the title, tags and description, with the Fan parody line).

### Thu 17 Dec "Jungle Heroes vs the Mosquito King" (built 5 Dec)
- Code: `jungle-engine/mosquito/` (script.json, build.mjs), `src/mosquito/MosquitoEpisode.tsx`, `jungle-engine/mosqshort/`, `src/mosqshort/MosqShort.tsx`. Registered in `src/Root.tsx`.
- NEW shared pieces exported from `src/mosquito/MosquitoEpisode.tsx`:
  - `MosqG` / `Mosq`: the Mosquito King (crown, red cape). Props: `queen` (pink bow, no crown), `mouth`, `angry`, `shock`, `bent` (bent nose after biting a shell), `s` (0.6 in group shots, 1.3–2.4 for covers).
  - `fly(lt, [[time, x, y], ...], wobble)`: buzzy flight path.
  - `setBoil`.
  - New voices: king = en-GB-ThomasNeural rate +16% pitch +28Hz; queen = en-GB-SoniaNeural rate +4% pitch +18Hz.
- Own sound `buzz` was added to the OWN sounds in both build.mjs files. The generators are saved in `jungle-engine/tools/gen/` (`gen_power`, `gen_heroes`, `gen_train`, `gen_mosq` + `mosq_body.txt`). Run from `jungle-engine/`; each copies `ants/build.mjs` and swaps in the cues, reactions and music. `gen_mosq.mjs` reads `mosq_body.txt` only when it is made, so it already contains the full body.
- Places: night garden (new `Night` overlay: dark blue + moon + fireflies), Squad HQ sign, picnic blanket (`Picnic`), giant net (`Net`), swamp (`Pond`).
- Facts (2 sources, in the upload md): mosquitoes follow the CO2 we breathe out; only female mosquitoes drink blood.
- Checker: 0 fails, 0 warnings for both. Stills checked; fixed caption/face and framing problems.
- Short: the King presents his plan on a sign (PLAN → 1 ANKLE → 2 ANKLES → BIG TOE! → PLAN 2), loops at the end.
- Main end screen next = "Superhero Movie Night in the Jungle 🍿" (Fri 18 Dec).

### Wed 16 Dec FINISHED
- Folder `Videos/33 - Wed 16 Dec - Superhero Training Day (Main + Short)/` holds:
  - `Hero-Training-Episode.mp4` (5:00, 1920×1080)
  - `Short-Superhero-Landing.mp4` (38 s, 1080×1920)
  - both thumbnails (main 1280×720, Short cover 720×1280)
  - `.en.srt` for both
  - `Wed-16-Dec-upload-details.md`
- Short cover fix: the label covered Mango's face and half the frame was empty grass. `TrainShortThumb` camera is now `cx LX+60, cy 760, z 3.2`, with Mango at `LX+10, GG-200` and a shocked Zip at `LX+140`. Lesson: always open the cover image and check that no label covers a face.
- Hindi, Spanish and Portuguese subtitles were NOT made for this day (only English). To add them later: `node tools/make-subs.mjs training` lists the lines; translate them into `src/training/subs.hi.json` etc.; run it again.
- Next: Thu 17 Dec "Jungle Heroes vs the Mosquito King" + Short "POV: The Villain's Plan Is Tiny".

### Pushed to GitHub (owner said yes)
- Commit 3b9cb41 on `main`: BIG-UPGRADE-PLAN.md, RESEARCH-NOTES-2026-12-05.md, CLAUDE-HANDOFF-LOG.md and the updated AGENTS.md, CONTENT-PLAN-v2.md, IMPROVEMENTS-PLAN.md, WORK-BOARD.md. Rule: always ask the owner before pushing.

### Owner decisions (final, 5 Dec 2026)
- **D1 = NO.** The owner first clicked "3 a week", then corrected it: **ALWAYS 1 main video + 1 Short every day.** Claude had already rewritten the calendar to 3 a week; that was fully undone (CONTENT-PLAN-v2.md restored from git commit 28dadc7, so the calendar is the original daily one; AGENTS.md and WORK-BOARD.md set back to daily). Never suggest fewer mains again.
- **D2 = NO.** The owner will not record Turtel's voice (or any voice). All voices stay AI: Kokoro first, then Kaggle designed voices.
- **D3 = YES.** The owner is making a Kaggle account (Claude gave the steps).
- **D4 = DONE.** Antigravity made `C:TurtelThingsStudio` a git repo and pushed it to https://github.com/mitulpatel9/Turtel-Things-Studio (branch `main`, commit 28dadc7, 1,111 files, 51.8 MB). Not in git: .mp4 videos, node_modules, bundle*, chunks, out, voice caches (public/*/vo), mix.wav files.
- The Wed 16 Dec end screen keeps "next: Jungle Heroes vs the Mosquito King", which is correct again (Thu 17 Dec main).

### Deep research and BIG-UPGRADE-PLAN.md
- The owner asked for deep research: why our videos look "third class", what pro channels do, free tools and GitHub repos that work on our weak laptop, and what Claude and Antigravity are each best at.
- Three research agents ran. The full results are in `RESEARCH-NOTES-2026-12-05.md`; the plan is in `BIG-UPGRADE-PLAN.md`.
- Main findings:
  1. Robotic TTS voices are the biggest "cheap" sign.
  2. Sameness across episodes looks cheap, and it is also a risk under YouTube's "inauthentic content" monetisation rule (since July 2025).
  3. Our cuts run like a clock; comedy needs holds on reactions.
  4. Sound needs its own pass: ambience + foley + music that changes with the story beats.
  5. No depth or colour mood in the picture.
  6. A daily 5-minute main leaves little time per video, so quality must come from reusable tools (the owner keeps the daily format).
- Best free fixes:
  - Kokoro voices (`kokoro-js`, Node, CPU, Apache-2.0)
  - Rhubarb lip-sync
  - ffmpeg mastering to -14 LUFS
  - baked paper textures for faster renders
  - `npx remotion skills add`
  - Gemini (Antigravity) watches every finished mp4 and reviews it. **Only Gemini can watch video and hear audio; Claude cannot.**
- Decisions D1–D4: see "Owner decisions (final)" above.

### Wed 16 Dec "Superhero Training Day" (main + Short)
- Code:
  - `jungle-engine/training/`, `src/training/TrainingEpisode.tsx`
  - `jungle-engine/trainshort/`, `src/trainshort/TrainShort.tsx`
- Exported shared pieces: `JumpTree`, `BushT`, `MangoJ` (Mango with rotation and squash), `setBoil` from `src/training/TrainingEpisode.tsx`.
- Checker: 0 fails for both. Main: 99 shots, 5:00, 6 speakers. Short: 17 shots, 38 s.
- Rendering on 5 Dec into `C:\TurtelThingsStudio\Hero-Training-Episode.mp4` and `Short-Superhero-Landing.mp4`. Then they move to `Videos/33 - Wed 16 Dec - Superhero Training Day (Main + Short)/`.
- Upload text and both English .srt files are already in that folder. Thumbnails come after the render.
- Next calendar day: Thu 17 Dec "Jungle Heroes vs the Mosquito King" (Short: "POV: The Villain's Plan Is Tiny").

### Earlier (already done, see the WORK-BOARD)
- Mon 14 Dec "Turtel Discovers a Superpower" (folder 31) and Tue 15 Dec "If Jungle Animals Were Superheroes" (folder 32) are finished.
- Shared exports from those days:
  - `Cape`, `setBoil` in `src/power/PowerEpisode.tsx`
  - `Blur` (Zip with a small blue cape), `MiniCape`, `setBoil` in `src/heroes/HeroesEpisode.tsx`
- Close-up tip: for `TurtelFront` at zoom ≥ 3.4, put the camera cy around 800–820 so captions don't cover the face.
