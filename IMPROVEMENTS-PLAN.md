# IMPROVEMENTS PLAN (free upgrades only): Claude + Antigravity

> **NEW (5 Dec 2026): read `BIG-UPGRADE-PLAN.md` first.** It is the big quality jump (voices, sound, timing, depth, story, Shorts, speed, Gemini video review) with owners and order of work. Full sources: `RESEARCH-NOTES-2026-12-05.md`. Log of everything Claude did: `CLAUDE-HANDOFF-LOG.md`.


**Both agents read this file, and follow it.** It lists the free upgrades that make our videos better: animation, sound, voices, characters and reach. Each task has an owner. **Claim a task on `WORK-BOARD.md` before starting it, and mark it DONE there when finished.** When an upgrade is DONE, **every new video must use it** from that day on.

No paid tools. No paid voices. Only free, safe, legal material:
- our own code
- free Microsoft voices (msedge-tts)
- CC0 sound packs from kenney.nl
- music the owner downloads from the free YouTube Audio Library (choose tracks marked "No attribution required")

Everything shared goes into the engine `C:\TurtelThingsStudio\jungle-engine`, in these folders:
- `src/kit/`: shared animation pieces (transitions, intro, end screen, effects)
- `src/cast/`: characters
- `src/places/`: backgrounds
- `public/sfx/`: sound effects
- `public/music/`: music
- `tools/`: scripts

Never put shared things inside one video's folder.

---

## A. Voices (free)
| # | Upgrade | How | Owner |
|---|---|---|---|
| A1 | **Cartoon voice effects** | Shift each character's voice to sound more cartoony and less like a computer. Pitch and speed with ffmpeg in a shared helper `tools/voicefx.mjs`: Zip a bit higher and faster, Mango a bit higher with a bounce, Snooze lower and slower with a yawn tail, Leo deeper with a light echo, Pip higher. Every `build.mjs` calls it. | **Claude** |
| A2 | **Reaction sound pack per character** | Gasps, laughs, screams, "huh?", "whoa!", sighs, yawns, "ugh", "hmm", made free with each character's own voice and saved as `public/sfx/voice/<character>/<reaction>.mp3`, plus an index file. Use them on every reaction. | **Claude** |
| A3 | **Crowd chatter** | Overlapping murmurs and cheers for group scenes (panic, cheering), in `public/sfx/voice/crowd/`. | **Claude** |
| A4 | **Line delivery** | Write lines the way people talk: short words, "!!", "…", ALL CAPS on the shouted word. Give each character a catchphrase (see E1). | Both, in every script |

## B. Sound effects and music (free)
| # | Upgrade | How | Owner |
|---|---|---|---|
| B1 | **Real sound-effect library** | Download free CC0 Kenney packs (Impact Sounds, Interface Sounds, UI Audio, Music Jingles, Voiceover Pack) into `public/sfx/kenney/`, add a searchable `public/sfx/index.json` (name → file, tags like "bonk", "whoosh", "pop", "ding"), and a helper so build scripts can say `sfx('bonk', time)`. | **Claude** |
| B2 | **Real music** | The owner downloads about 15 free tracks from the **YouTube Audio Library** (moods below) into `C:\TurtelThingsStudio\jungle-engine\public\music\`. Then a helper picks a track per scene mood and ducks it under voices. | **Owner** downloads, **Claude** builds the helper |
| B3 | **Channel theme + character motifs** | A 5-second theme tune for the intro and end screen, and a short motif per character (Snooze: lazy tuba, Zip: fast xylophone, Mango: bouncy marimba, Leo: brass, Pip: whistle, Ellie: low horn). Made in code if no free track fits. | **Claude** |
| B4 | **Background sounds per place** | Day birds, night crickets, rushing water, cave echo (reverb), wind and rain, as a shared `tools/ambience.mjs`. **Footsteps** that match walk and hop cycles. | **Antigravity** |

**Music moods for the owner to download (YouTube Studio › Audio Library › filter "No attribution required"):**
1. happy jungle / ukulele (×3)
2. funny / quirky (×3)
3. chase / action (×2)
4. suspense / mystery (×2)
5. sad / emotional (×1)
6. party / celebration (×2)
7. calm / sleepy (×1)
8. Christmas / holiday (×1)

Put them in `jungle-engine\public\music\` with names like `happy-1.mp3`, `funny-2.mp3`, `chase-1.mp3`.

## C. Animation (free)
| # | Upgrade | How | Owner |
|---|---|---|---|
| C1 | **Arms and gestures** for Zip, Mango, Pip, Ellie and Leo | New props on the shared characters: `gesture="point" \| "wave" \| "facepalm" \| "thumbsUp" \| "shrug" \| "coverEyes"`. Old videos must still look the same when `gesture` isn't set. | **Claude** |
| C2 | **Eyes that act** | Every character: `look` (−1..1, eyes turn to whoever is talking), eyebrows (`brow`: up/angry/sad), and blinks for all. | **Claude** |
| C3 | **Bounce and wobble** | Ears bounce when Zip lands, tails sway, squash and stretch on jumps, smear frames on very fast moves. | **Claude** |
| C4 | **Front poses + lip-sync for everyone** | `ZipFront`, `MangoFront`, `PipFront`, `EllieFront` like `TurtelFront` (viseme mouths from word timings), for talking to the camera in Shorts. | **Antigravity** |
| C5 | **Paper transitions** | A paper-tear wipe and a page-flip between scenes, in `src/kit/Transitions.tsx`. | **Antigravity** |
| C6 | **Weather and light** | `src/kit/Weather.tsx`: rain, wind with flying leaves, fireflies, falling snow, sunset/night colour tint. | **Antigravity** |
| C7 | **Places library** | `src/places/`: beach, night jungle, rainy jungle, cave, treehouse inside, river with rocks, mountain top, Christmas jungle, snowy place (for Penny). Each fills a 1920×1080 frame with no empty gaps and has parallax layers. | **Antigravity** |
| C8 | **2-second channel intro + standard end screen** | `src/kit/Intro.tsx` (logo pops in with the theme) and `src/kit/EndScreen.tsx` (subscribe + "next episode", leaving space for YouTube's end-screen boxes). | **Claude** |

## D. New characters (free)
| # | Upgrade | How | Owner |
|---|---|---|---|
| D1 | **New animals**, one per week: Fifi the flamingo (Thu 3 Dec), Coco the crocodile, Jaya the jaguar, Hugo the hippo, Ollie the owl, Penny the penguin | In `src/cast/`, same paper style (separate pieces, no outlines, palette `C`), with a side pose, a front pose, 5+ expressions, a walk/hop cycle, a `mouth` prop and their own voice from `CONTENT-PLAN-v2.md`. Render one still of each new animal and show it to the owner before using it. | **Antigravity** (Fifi first) |

## E. Story and reach (free)
| # | Upgrade | How | Owner |
|---|---|---|---|
| E1 | **Running jokes and catchphrases** | A list in `CONTENT-PLAN-v2.md`. Zip's secret middle name "Gerald"; Snooze "since Tuesday"; Mango "Not my fault"; Turtel "Slow and steady"; Pip counting her "three followers"; Ellie "I'm an elephant, not a lift". Use 1–2 in every video. | **Antigravity** writes the list; both use it |
| E2 | **Subtitles + translations** | `tools/make-subs.mjs` turns every video's `tl.json` into `.srt` subtitle files in English, Hindi, Spanish and Portuguese. Upload them in YouTube Studio › Subtitles so other countries find the videos. | **Claude** |
| E3 | **3 thumbnails per main video** | For YouTube "Test & Compare": 3 versions (different face, emotion or words). Names `<name>-thumbnail-A/B/C.jpg`. | Both, in every video |
| E4 | **Weekly retention check** | The owner sends a screenshot of the "Audience retention" graph from YouTube Studio once a week; we fix the parts where viewers leave. | **Owner** |

## F. Quality tools (free)
| # | Upgrade | How | Owner |
|---|---|---|---|
| F1 | **Automatic checker** `tools/check-video.mjs <name>` | Before any render it reports: voice overlaps, lines over 6 s, talking %, number of speakers, number of camera shots, scene lengths, `<g>` outside `<svg>`, hooks after an early return, labels with `nowrap`, and characters closer than 200 px in the same shot. **Every render must pass it.** | **Claude** |

---

## Order of work
1. **Claude:** F1 checker → B1 sound library (after the owner says OK to download) → A1 voice effects → A2 reaction pack → E2 subtitles → C2 eyes → C1 gestures → C3 bounce → C8 intro/end screen → B3 theme → A3 crowd.
2. **Antigravity:** finish today's videos first (see WORK-BOARD), then D1 Fifi (needed Thu 3 Dec) → C7 places → C5 transitions → C6 weather → C4 front poses → B4 ambience/footsteps → E1 catchphrases.
3. **Owner:** B2 music downloads (any time) and E4 weekly retention screenshot.

When a shared upgrade is DONE, add one line to the **"UPGRADES READY"** list below with how to use it (import path + example).

## UPGRADES READY (newest first)
- **Full Engine Upgrade Pack (Antigravity, Sun 06 Dec):**
  - **B2 Real CC0 Music Library + Extra Kenney SFX on Drive D (`D:/TurtelAssets/`):** Downloaded 18 CC0 music tracks across all 8 moods (`happy-1..3`, `funny-1..2`, `chase-1..2`, `suspense-1..2`, `sad-1..2`, `party-1..2`, `calm-1..2`, `christmas-1..3`) to `D:/TurtelAssets/music/` (`tools/music.mjs` scans both `public/music/` and `D:/TurtelAssets/music/`). Cloned `D:/TurtelAssets/kenney-repo` (RPG, Casino, Digital, Sci-Fi) and indexed `675` CC0 SFX across 58 tags (`tools/sfx.mjs` resolves Drive D paths cleanly). Added resumable Sonniss GDC 2026 downloader `tools/download-sonniss.mjs` (`D:/TurtelAssets/sonniss2026/`).
  - **V1 Natural Kokoro Voices (`tools/tts-kokoro.mjs`):** `kokoro-js` (`Kokoro-82M-v1.0-ONNX` q8, Apache-2.0) local CPU TTS with 13 distinct cast voice mappings (`KOKORO_VOICES`), silence trim, and word timings; A/B demo at `out/audio-ab-demo/ab-demo.wav`.
  - **L1 Rhubarb Lip Sync (`tools/rhubarb.mjs`):** Rhubarb `v1.14.0` Windows binary (`tools/bin/rhubarb/`) extracts real phoneme cues (`A–F, G, H, X`). `visemeAt(words, who, t, mouths)` & `mouthShapeAt()` in `src/upgrade.tsx` and `makeTalk(words, mouths)` in `src/ui.tsx` drive BOTH front poses and side poses from phoneme data (backward-compatible with old `tl.json`).
  - **S1 Audio Mastering (`tools/master.mjs`):** `masterWav({outWav, duration, SR, voice, amb, fx, mus, endStart})` mixes 3 layers with envelope sidechain ducking and two-pass ffmpeg `loudnorm=I=-14:TP=-1.5:LRA=11`.
  - **B4 Ambience & Footsteps (`tools/ambience.mjs`):** `makeAmbience(SR)` generates `jungle_day`, `night`, `river`, `waterfall`, `rain`, `storm`, `winter`, `cave` beds + character-paced footsteps (`mixSteps`).
  - **C4 Front Poses (`src/cast/FrontCast.tsx`) + Full Gestures:** Added `ZipFront`, `MangoFront`, `PipFront`, `EllieFront`, `SnoozeFront`, `LeoFront` with `viseme`, `EyeActing`, and `GestureArms`; wired `GestureArms` onto side `Turtel`, `Snooze`, `Fifi`, `Coco`/`CocoFront`, and `Jaya`/`JayaFront`; added `Fifi`/`Coco`/`Jaya`/`Hugo` tints in `src/Captions.tsx`.
  - **C7/P1 Places Library + Depth (`src/places/index.tsx`):** `PlaceStage` with 8 parallax places (`jungle`, `night`, `river`, `cave`, `treehouse`, `christmas`, `snowy`, `beach`), `Grade` (`src/kit/Grade.tsx` — `P2`), `Weather` (`src/kit/Weather.tsx` — `C6`), `Transitions` (`src/kit/Transitions.tsx` — `PaperTearWipe`, `PaperIris`, `PageFlip` — `C5`/`P4`), and `handheld` (`@remotion/noise` — `P5`).
  - **E1 Catchphrases (`CONTENT-PLAN-v2.md`):** Shared catchphrase table for all 11 cast members.
  - **Fixes & Tooling (`AG1`, `F1`, `ui.tsx`, `fifi`):** Installed 14 official Remotion skills, fixed `Label` wrapping in `src/ui.tsx`, fixed `FifiEpisode.tsx`/`ShortFifi.tsx` TypeScript `surprised`→`shock` errors (`tsc` 0 errors repo-wide), expanded `tools/check-video.mjs` (`visemeAt`, `autoBlink`, `ambience`, `masterWav` checks).
- **D1 Hugo the Hippo character (Antigravity, Sun 06 Dec).** New cast member `Hugo` (side pose + walk + `rock` boulder disguise + `swim` + `moss` + `inhale`) and `HugoFront` (front pose + `viseme` lip-sync), in `src/cast/Hugo.tsx`. Voice: `en-US-BrianNeural`, rate `-12%`, pitch `-10Hz`, with 25 reaction clips in `public/sfx/voice/hugo/` (`react('hugo', ...)`).
- **A3 Crowd chatter (Claude, Mon 30 Nov).** Group sounds made from our own character voices: `react('crowd', 'murmur' | 'cheer' | 'laugh' | 'gasp' | 'panic' | 'wow' | 'aww' | 'boo')` (same `makeReactions` helper as A2). `murmur` is 6 s of soft background chatter for busy places (loop it, gain ~0.3). **Use crowd sounds whenever 3+ characters react together.** Rebuild with `node tools/build-crowd.mjs`.
- **C8 Channel intro + end screen (Claude, Mon 30 Nov).** `import {Intro} from '../kit/Intro'; import {EndScreen} from '../kit/EndScreen';`. **Intro**: 2.1 s logo with Turtel jumping in and waving: `{t >= T0 && t < T0 + 2.1 && <Intro t={t - T0} />}`. MAIN videos only, placed right after the cold open (about 0:10–0:20), never at 0:00. Mix `music('theme-intro-2s')` at T0. **EndScreen**: the last 15 s of every MAIN video: `{t >= T0 && <EndScreen t={t - T0} next="…next episode…" />}` + `music('theme-end-15s')`, captions off. It leaves 2 boxes and a circle where the owner adds YouTube end-screen elements (video left, video right, subscribe middle). So the main video = story + 15 s end screen. Demo: Composition `KitDemo`, `out/intro-endscreen-demo.mp4`.
- **B3 Theme tune + character motifs (Claude, Mon 30 Nov).** Our own music made in code (`node tools/theme.mjs`), in `public/music/theme/`: `theme-5s`, `theme-intro-2s`, `theme-end-15s`, and `motif-turtel/zip/mango/pip/ellie/snooze/leo` (~2 s each, play when that character enters or does their big thing). In a `build.mjs`: `import {makeMusic} from '../tools/music.mjs'; const music = makeMusic(SR); const pcm = music('motif-zip');` and mix into the MUSIC track. `makeMusic` also finds the owner's YouTube Audio Library tracks in `public/music/` (e.g. `music('happy-1')`) once downloaded. Demo: `out/music-and-crowd-demo.mp3`.
- **C3 Bounce and wobble (Claude, Mon 30 Nov).** `import {Squash, jump, hops, wobble, settle, Trail, earLagFrom} from '../kit/motion';` • `<Squash x y amount>` squashes (+) / stretches (−) any character around its feet. • `jump(t, {t0, dur, from:[x,y], to:[x,y], h})` gives `{x, y, squash, vy, air}` with an anticipation crouch, stretch in the air, landing squash and settle. Put the character in `<Squash amount={j.squash}>`. • `hops(t, {speed, h})` gives continuous hops with a squash on each landing. • `wobble(t, t0)` (degrees, after impacts) and `settle(t, t0)` (px overshoot when stopping). • `<Trail at={[t-0.05, t-0.1]} render={(tt) => …} />` adds speed ghosts. • New optional character props: Zip `earLag` (use `earLagFrom(vy)`), Mango `tailWag` (deg), Ellie `earFlap` (0..1). **Every jump, landing and fast move in new videos should use these. Nobody just slides.** Demo: Composition `BounceTest`, `jungle-engine/out/bounce-demo.mp4`. Old videos unchanged (pixel check).
- **C1 Arms and gestures (Claude, Mon 30 Nov).** Optional prop `gesture` = `"point" | "wave" | "thumbsUp" | "facepalm" | "coverEyes" | "shrug"` on **TurtelFront, Zip, Mango, Pip (uses its wing), Ellie (uses her trunk) and Leo**. `wave` moves by itself, so always pass `t={tc}`. Example: `<TurtelFront … gesture="facepalm" />`, `<Ellie … gesture="wave" t={tc} />`. (Turtel side view keeps its own `wave={1}`.) **Use gestures in every video: point at what you talk about, wave hello/bye, facepalm at silly ideas, shrug at "I don't know", thumbs up at good news, cover eyes when scared.** Hold a gesture at least ~0.8 s. Old videos render exactly the same (checked pixel by pixel). Test sheet: Still `GestureTest`. For new animals use `GestureArms` + an `ArmRig` from `src/kit/gestures.tsx` (see Zip/Mango in the shared files).
- **C2 Eyes that act (Claude, Mon 30 Nov).** Optional props on **every** character (TurtelFront, Turtel, Zip, Mango, Pip, Ellie, Snooze, Leo): `look` (-1 back … 1 forward), `lookY` (-1 up … 1 down), `blink`, `autoBlink` (blinks by itself every ~3.7 s), `brow` = `"up" | "happy" | "angry" | "sad" | "worried"`. Snooze also has `awake={1}` (eyes wide open; look/brow work then). Example: `<Zip … look={-1} brow="angry" autoBlink />`. **In every new video: `autoBlink` on all characters, `look` toward whoever is speaking, and a `brow` on every reaction.** Old videos render exactly the same (checked pixel by pixel). Helpers for new animals: `src/kit/eyes.tsx` (`BrowLine`, `ClosedEye`, `blinkNow`, `lookXY`); add the same props to Fifi and the other new animals. Test sheet: Still `EyeTest`.
- **D1 Fifi the Flamingo character (Antigravity, Sun 29 Nov).** Complete paper cutout cast member in `src/cast/Fifi.tsx`. Usage: `import { Fifi } from '../cast/Fifi';` with props: `pose?: 'side' | 'front' | 'hop' | 'stand_one_leg'`, `expression?: 'neutral' | 'proud' | 'surprised' | 'shy' | 'laugh' | 'drama'`, `mouth?: Viseme`, `size?: number`, `wingAngle?: number`, `headTilt?: number`, `facingLeft?: boolean`, `legLift?: number`. Lip-sync supported in front/side poses. Voice: `en-GB-SoniaNeural` (theatrical, polite British flamingo). Preview still in `out/fifi-preview.png`.
- **E2 Subtitles in 4 languages (Claude, Sun 29 Nov).** `node tools/make-subs.mjs <folder> --out "<day folder>" --name <video-file-name-without-.mp4>` writes `<name>.en.srt` (timed word by word from tl.json) and lists the lines to translate in `src/<folder>/subs.lines.json`. Translate every line yourself into Hindi, Spanish and Portuguese (short, natural, kid-friendly, keep the jokes, never translate names) and save `src/<folder>/subs.hi.json`, `subs.es.json`, `subs.pt.json` as `{"<id>": "text"}`. Run the command again and you get `.hi.srt`, `.es.srt` and `.pt.srt` next to the video. **Every new video (main AND Short) gets all 4 subtitle files in its day folder.** Examples: `Videos/15 …/Wifi-Died-Episode.*.srt`. The owner uploads them in YouTube Studio › Subtitles › Add language › Upload file › With timing.
- **A2 Reaction sound pack (Claude, Sun 29 Nov).** 25 reactions for each of Turtel, Zip, Mango, Pip, Ellie, Snooze and Leo (175 sounds) in their own voices with the voice effect already applied: laugh, giggle, gasp, whoa, wow, ooh, huh, what, scream, no, yay, yes, ugh, hmm, uhoh, ow, oops, phew, eww, hey, shh, achoo, yawn, nope, sigh. Files in `jungle-engine/public/sfx/voice/<who>/<reaction>.mp3`. In a `build.mjs`: `import {makeReactions} from '../tools/reactions.mjs'; const react = makeReactions(SR); const pcm = react('zip', 'scream');` and mix it into the VOICE track (gain about 0.8), never on top of a spoken line. **Every reaction face (shock, laugh, bonk) should get a reaction sound.** New animals: add the voice to `VOICES` in `tools/build-reactions.mjs` (already listed) and run `node tools/build-reactions.mjs fifi`. Demo: `jungle-engine/out/reactions-demo.mp3`.
- **A1 Cartoon voice effects (Claude, Sun 29 Nov).** Each character gets its own pitch and tone (Zip brighter, Mango bouncy, Pip small and sharp, Ellie big and soft, Snooze deep and sleepy, Leo big with a little echo, Turtel warm and clear). **Speed and timing are not changed**, so word timings and lip-sync stay correct. In a `build.mjs`: `import {decodeVoice} from '../tools/voicefx.mjs';` and replace the TTS decode with `const pcm = trim(decodeVoice(`${dir}/audio.mp3`, who, SR));`. The settings are in `FX` in `tools/voicefx.mjs` (new animals already have starting values). Before/after demo: `jungle-engine/out/voicefx-demo.mp3`. Use it in every new video.
- **F1 Automatic checker (Claude, Sun 29 Nov).** Before EVERY full render, run from `jungle-engine/`: `node tools/check-video.mjs <folder>` (the name in `src/<folder>/`, e.g. `node tools/check-video.mjs snacks`). It checks voice overlaps, lines over 6 s, talking %, speakers, length, stereo mix, camera-shot count, scenes, `<g>` outside `<svg>`, conditional hooks, nowrap labels, risky emojis, background colour, and the thumbnail size (Short = vertical). **Any ❌ FAIL must be fixed before rendering.** ⚠️ warnings: fix them or say why in your report. It cannot see faces or stacking, so still look at the still sheet.
- **B1 Sound-effect library (Claude, Sun 29 Nov).** 378 real sounds from free Kenney CC0 packs in `jungle-engine/public/sfx/kenney/`, index `public/sfx/index.json`. In a `build.mjs`: `import {makeSfx} from '../tools/sfx.mjs'; const sfx = makeSfx(SR); const pcm = sfx('bonk');` then mix `pcm` into your FX track like your own sounds, at about **0.4–0.6 gain** (some are loud). Tags: bonk, punch, thud, knock, clang, tink, smash, bell, rock, tap, step_grass/wood/snow/stone/soft, pop, click, ding, boing, error, scratch, glitch, swoosh_up/down, tick, toggle, sparkle, jingle_win/game/funny/cool, and announcer lines vo_ready/set/go/win/lose/round/final_round/hurry/time_over/congrats/correct/wrong/level_up/game_over/tie/power_up/highscore. Use real sounds instead of code-made beeps from now on (keep code-made whooshes/water/music until the music library arrives).
