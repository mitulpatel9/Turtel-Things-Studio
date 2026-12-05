# WORK BOARD: who is doing what (Claude + Antigravity)

**Both agents read this file FIRST, before any work, every time.** It is how we never overwrite each other's work.

## The rules (simple)
1. **Before you start anything** (a video, a character, a fix, a change to a shared file): read this whole file. If the task, or any file or folder you need, is listed under **IN PROGRESS** by the other agent, **don't touch it**. Pick another task, or tell the owner.
2. **Claim it first:** add a row to **IN PROGRESS** with your name, the date and time, the task, and **every folder and file you will create or change**. Save the file. Only then start.
3. **While working:** if you touch a new file, add it to your row.
4. **When finished:** move the row to **DONE** (newest at the top), with the final file paths in `C:\TurtelThingsStudio\Videos\`. Also set the Status cell in `C:\TurtelThingsStudio\CONTENT-PLAN-v2.md` to `✅ made`.
5. **If you stop halfway:** change the row to **PAUSED**, with what is left to do.
6. **Shared files** (`src/characters.tsx`, `src/props.tsx`, `src/props2.tsx`, `src/upgrade.tsx`, `src/paper.tsx`, `src/jungle.tsx`, `src/Captions.tsx`, `src/ui.tsx`, `src/short1/Short1.tsx`, `src/Root.tsx`, `stills.mjs`, `render-video.sh`, `AGENTS.md`, `CONTENT-PLAN-v2.md`): claim them in a row for a short edit, keep old videos working, then release them.
   - `src/Root.tsx`: adding your own lines is always OK, but never delete or change the other agent's lines.
7. **Own bundle folder:** Claude uses `bundle-claude`, Antigravity uses `bundle-antigravity` (`BUNDLE=bundle-antigravity` for `stills.mjs` and `render-video.sh`). Never use the plain `bundle/` folder.
8. **Never delete or rename the other agent's files or folders.** Ask the owner.
9. Write times as `Ddd DD Mon HH:MM` (for example `Fri 27 Nov 23:40`).

Engine for both: `C:\TurtelThingsStudio\jungle-engine`. Finished videos: `C:\TurtelThingsStudio\Videos\`. Rules: `C:\TurtelThingsStudio\AGENTS.md` and `MISTAKES-FIND.md` (in this folder).

---

## IN PROGRESS

| Who | Started | Task | Files and folders (don't touch) |
|---|---|---|---|
| Antigravity | Mon 30 Nov 19:50 | Fix mouthOf bug in Fifi episode (`src/fifi/FifiEpisode.tsx` lines 150–152), check stills, re-render Fifi main episode | `src/fifi/FifiEpisode.tsx`, `jungle-engine/chunks/FifiEpisode/`, `jungle-engine/out/New-Friend-Fifi.mp4`, `Videos/20 - Thu 03 Dec - New Friend Fifi the Flamingo (Main + Short)/New-Friend-Fifi.mp4` |
| Claude | Sat 05 Dec | Wed 16 Dec MAIN + SHORT: "Superhero Training Day" + Short "Mango Tries a Superhero Landing" | `jungle-engine/training/`, `src/training/`, `public/training/`, `trainshort/`, `src/trainshort/`, `public/trainshort/`, `chunks/Train*/`, `bundle-claude/`, my lines in `src/Root.tsx`, `Videos/33 - Wed 16 Dec - …/` |


## PAUSED

| Who | Task | What is left |
|---|---|---|
| Claude | Old 71-second "Wifi Died" test (`jungle-engine/wifimain/`, `src/wifimain/`, `public/wifimain/`) | Replaced by the 5-min episode above. Not used. Don't build on it; the owner decides if it gets deleted. |

## NEXT FREE TASKS (claim one before starting)

| Date | Task | Notes |
|---|---|---|
| Mon 30 Nov (Fix Task B) | Fix "Zip's Slowest Day Ever" (replace flat background, spread character centers >= 200px, remove long pale overlays, fix floating carrot) | Scheduled fix task from Section 13 feedback. |
| Fri 4 Dec → 31 Dec | See the calendar in `C:\TurtelThingsStudio\CONTENT-PLAN-v2.md` | One 5-min main + one related Short per day. |

---

## UPGRADE TASKS (from IMPROVEMENTS-PLAN.md, claim before starting)

| Owner | Tasks |
|---|---|
| Claude | ~~B1 sound library~~ ✅, ~~F1 checker~~ ✅, ~~A1 voice effects~~ ✅, ~~A2 reaction pack~~ ✅, ~~A3 crowd~~ ✅, ~~B3 theme~~ ✅, ~~C1 gestures~~ ✅, ~~C2 eyes~~ ✅, ~~C3 bounce~~ ✅, ~~C8 intro/end screen~~ ✅, ~~E2 subtitles~~ ✅ |
| Antigravity | ~~D1 new animals (Fifi)~~ ✅, C7 places, C5 transitions, C6 weather, C4 front poses, B4 ambience/footsteps, E1 catchphrases |
| Owner | B2 music downloads (YouTube Audio Library), E4 weekly retention screenshot |
| **BIG UPGRADE (5 Dec)** | See `BIG-UPGRADE-PLAN.md` section 6. **Claude:** AG1 Remotion skills, S1 mastering, R2 benchmark, V1 Kokoro voices + A/B demo, L1 Rhubarb lip-sync, R1 bake textures, P2 colour moods. **Antigravity:** AG4 Gemini review of the last 3 videos (write findings in MISTAKES-FIND.md), ST6 OUTLIERS.md, P1 depth layers, P4 transitions. **Owner:** D1 = NO (daily stays), D2 = NO (no recording), D3 = Kaggle account (owner is making it), D4 = done (GitHub repo); download music + Sonniss, send "Viewed vs swiped away" for the last 7 Shorts. |

---

## DONE (newest first)

| Date | Who | What | Where |
|---|---|---|---|
| Fri 4 Dec | Claude | **Tue 15 Dec MAIN + SHORT done**: "If Jungle Animals Were Superheroes" (5:00, 100 shots, original heroes only) + Short "When Your Friend Is TOO Fast" (38 s). | `Videos/32 - Tue 15 Dec - If Jungle Animals Were Superheroes (Main + Short)/`, `jungle-engine/heroes/`, `src/heroes/`, `heroshort/`, `src/heroshort/` |
| Fri 4 Dec | Claude | **Mon 14 Dec MAIN + SHORT done**: "Turtel Discovers a SUPERPOWER?! (Captain Shell Is Born)" (5:00, 94 shots) + Short "Captain Shell's Origin" (38 s). | `Videos/31 - Mon 14 Dec - Turtel Discovers a Superpower (Main + Short)/`, `jungle-engine/power/`, `src/power/`, `powershort/`, `src/powershort/` |
| Thu 3 Dec | Claude | **Sun 13 Dec MAIN + SHORT done**: "Who Ate the Golden Mango? (The Twist Is WILD)" (5:00) + Short "Night Camera Caught a Lion Sleepwalking" (38 s). | `Videos/30 - Sun 13 Dec - Who Ate the Last Mango (Main + Short)/`, `jungle-engine/mystery/`, `src/mystery/`, `mystshort/`, `src/mystshort/` |
| Thu 3 Dec | Claude | **Sat 12 Dec MAIN + SHORT done**: "Jungle Animals Tried Real Jobs… It Did NOT Go Well" (5:00) + Short "If Jungle Animals Had Jobs" (38 s). | `Videos/29 - Sat 12 Dec - Jungle Job Day (Main + Short)/`, `jungle-engine/jobs/`, `src/jobs/`, `jobshort/`, `src/jobshort/` |
| Thu 3 Dec | Claude | **Fri 11 Dec MAIN + SHORT done**: "The Jungle Olympics… and a SLOTH Won Gold?!" (5:00, 90 shots) + Short "A Sleeping Sloth Won the Swimming Race" (38 s). NOTE for owner: the old Sun 29 Nov Short "Sloths can hold their breath 40 minutes" may be wrong (one fact-check says ~40 seconds). | `Videos/28 - Fri 11 Dec - The Jungle Olympics (Main + Short)/`, `jungle-engine/olympics/`, `src/olympics/`, `olyshort/`, `src/olyshort/` |
| Thu 3 Dec | Claude | **Thu 10 Dec MAIN + SHORT done**: "Zip Can't Swim… So a JAGUAR Teaches Him" (5:00, 89 shots) + Short "This Cat LOVES Water?!" (38 s). **New cast member Jaya the jaguar** in `src/cast/Jaya.tsx` (side pose with walk/swim/dive/6 moods/mouth + JayaFront with visemes; voice en-US-AriaNeural +4% -2Hz). | `Videos/27 - Thu 10 Dec - New Friend Jaya the Jaguar (Main + Short)/`, `src/cast/Jaya.tsx`, `jungle-engine/jaya/`, `src/jaya/`, `jayashort/`, `src/jayashort/` |
| Wed 2 Dec | Claude | **Wed 9 Dec MAIN + SHORT done**: "Pip Learned the Word Actually… and Now It's a Problem" (5:00, 90 shots, 3 true facts with sources) + Short "POV: Your Friend Just Learned the Word Actually" (38 s). Both thumbnails, .en.srt subtitles, upload text. Shared-file change: `RiverPlace` in my `src/twoday/TwoDay.tsx` got optional vw/vh (old videos unchanged). | `Videos/26 - Wed 09 Dec - Pip Learns a New Word (Main + Short)/`, `jungle-engine/word/`, `src/word/`, `wordshort/`, `src/wordshort/` |
| Wed 2 Dec | Claude | **Tue 8 Dec MAIN + SHORT done**: "A Crocodile Saved Our Eggs in the Storm?!" (5:00, 103 shots) + Short "Can ANYTHING Wake a Sloth?" (38 s). **New cast member Coco the crocodile** in `src/cast/Coco.tsx` (side pose with walk/swim/6 moods/mouth + CocoFront with visemes; voice en-US-EricNeural -8% -6Hz, Davis is not available). Shared-file change: `SnoozeTree` got an optional `noSun` prop (old videos unchanged). | `Videos/25 - Tue 08 Dec - The Storm Night (Main + Short)/`, `src/cast/Coco.tsx`, `jungle-engine/storm/`, `src/storm/`, `stormshort/`, `src/stormshort/` |
| Wed 2 Dec | Claude | **Mon 7 Dec MAIN + SHORT done**: "Pip Got Her First Phone… and Missed EVERYTHING" (5:00, 101 shots) + Short "If Jungle Animals Were Phone Notifications" (38 s, vertical). Both thumbnails, .en.srt subtitles, upload text with fact sources. | `Videos/24 - Mon 07 Dec - Pip Gets Her First Phone (Main + Short)/`, `jungle-engine/phone/`, `src/phone/`, `phoneshort/`, `src/phoneshort/` |
| Tue 1 Dec | Claude | **Sun 6 Dec MAIN + SHORT done**: "Same Day, Two Speeds: Turtel vs Zip" (5:00, split screen, 2 bedrooms + garden + forest + river + Party Hill day/night) + Short "Slow Morning vs Fast Morning" (38 s, vertical top/bottom split). Both thumbnails, .en.srt subtitles, upload text. New reusable bits in `src/twoday/TwoDay.tsx`: Half/Divider (split screen), Room, AlarmClock, Present, FlowerPot. | `Videos/23 - Sun 06 Dec - Two Versions of the Same Day (Main + Short)/`, `jungle-engine/twoday/`, `src/twoday/`, `twoshort/`, `src/twoshort/` |
| Tue 1 Dec | Claude | **Sat 5 Dec MAIN + SHORT done**: "Turtel Visits the Ant Farm" (5:00, 145 shots, 5 places: garden day/evening, ant highway, anthill, underground fungus farm; new paper ants incl. soldiers + queen) + Short "Leafcutter Ants Don't Eat Leaves?!" (38 s, vertical). Both thumbnails, .en.srt subtitles, upload text with fact sources. | `Videos/22 - Sat 05 Dec - Turtel Visits the Ant Farm (Main + Short)/`, `jungle-engine/ants/`, `src/ants/`, `antshort/`, `src/antshort/` |
| Tue 1 Dec | Claude | **Fri 4 Dec MAIN + SHORT done**: "Ellie Tries to Sneak Past Sleeping Leo" (5:00, 137 shots, 6 places, intro + end screen, all upgrades) + "POV: An Elephant Trying to Be Quiet" (38 s, vertical). Both thumbnails, .en.srt subtitles, upload text. | `Videos/21 - Fri 04 Dec - Ellie Sneaks Past Leo (Main + Short)/`, `jungle-engine/sneak/`, `src/sneak/`, `sneakshort/`, `src/sneakshort/` |
| Mon 30 Nov | Claude | Upgrades **B3 theme tune + 7 character motifs**, **C8 channel intro + end screen**, **A3 crowd chatter** (8 crowd sounds). All Claude upgrades are now DONE. | `public/music/theme/`, `public/sfx/voice/crowd/`, `src/kit/Intro.tsx`, `src/kit/EndScreen.tsx`, `tools/theme.mjs`, `tools/music.mjs`, `tools/build-crowd.mjs` |
| Mon 30 Nov | Claude | Upgrade **C3 bounce and wobble**: `src/kit/motion.tsx` (Squash, jump, hops, wobble, settle, Trail) + Zip earLag, Mango tailWag, Ellie earFlap. Old videos checked: unchanged. | `src/kit/motion.tsx`, demo `out/bounce-demo.mp4` |
| Mon 30 Nov | Claude | Upgrade **C1 arms and gestures**: point / wave / thumbsUp / facepalm / coverEyes / shrug on TurtelFront, Zip, Mango, Pip (wing), Ellie (trunk), Leo. Old videos checked: unchanged. | `src/kit/gestures.tsx`, shared character files, test Still `GestureTest` |
| Mon 30 Nov | Claude | Upgrade **C2 eyes that act**: look / lookY / blink / autoBlink / brow on all 8 character components (+ Snooze awake). Old videos checked pixel by pixel: unchanged. | `src/kit/eyes.tsx`, shared character files, test Still `EyeTest` |
| Sun 29 Nov 19:22 | Antigravity | Main "New Friend: Fifi the Flamingo" (5:20, 92 shots, stereo) + Short "The Jungle's Worst Hide-and-Seek Player" (34s, vertical), both thumbnails, upload details, plus Upgrade D1 (Fifi character `src/cast/Fifi.tsx`) | `Videos/20 - Thu 03 Dec - New Friend Fifi the Flamingo (Main + Short)/` |
| Sun 29 Nov 17:15 | Antigravity | Main "Who Took the Snacks?" (5:00, 94 shots, stereo) + Short "POV: Why Would I Deceive You?" (34s, vertical), both thumbnails, upload details | `Videos/19 - Wed 02 Dec - Who Took the Snacks (Main + Short)/` |
| Sun 29 Nov 18:00 | Claude | Upgrade **F1 automatic checker** `tools/check-video.mjs` (required before every render; added to AGENTS.md step 4b and MISTAKES-FIND §9) | `jungle-engine/tools/check-video.mjs` |
| Sun 29 Nov 17:20 | Claude | Upgrade **B1 sound-effect library**: 5 Kenney CC0 packs (5 MB, 378 sounds indexed), `tools/sfx.mjs` helper, `tools/build-sfx-index.mjs` | `jungle-engine/public/sfx/`, `jungle-engine/tools/`; zips kept in `C:\TurtelThingsStudio\downloads\kenney\` |
| Sun 29 Nov 13:40 | Antigravity | Main "Jungle Wrapped 2026" (5:00, 93 shots, stereo) + Short "Snooze's Wrapped: 8,760 Hours of Sleep" (34s, vertical), both thumbnails, upload details | `Videos/18 - Tue 01 Dec - Jungle Wrapped 2026 (Main + Short)/` |
| Sat 28 Nov 01:10 | Claude | Main "The Day the Jungle Wi-Fi Died" (5:00, ~125 shots, 11 scenes, stereo) + thumbnail; combined upload details for Main + Short | `Videos/15 - Sat 28 Nov - The Day the Jungle Wi-Fi Died (Main + Short)/` |
| Sat 28 Nov | Antigravity | Main "Zip's Slowest Day Ever" (5:00) + Short "When You Tell Zip to Take It Slow" (33s), both thumbnails, upload details | `Videos/17 - Mon 30 Nov - Zip's Slowest Day Ever (Main + Short)/` |
| Sat 28 Nov | Antigravity | Main "The Jungle Swimming Race" (5:00) + Short "Sloths Can Hold Their Breath 40 Min" (33s), both thumbnails, upload details | `Videos/16 - Sun 29 Nov - The Jungle Swimming Race (Main + Short)/` |
| Fri 27 Nov | Claude | Training files: `MISTAKES-FIND.md`, this WORK-BOARD, `AGENTS.md` rules (5-min main, own bundle folders) | this folder + `C:\TurtelThingsStudio\` |
| Fri 27 Nov | Claude | Short "Zip Ignored ONE Rule… That's NOT a Rock" (cut from the Waterfall episode) | `Videos/14 - Fri 27 Nov - Episode - Lost Waterfall/` |
| Thu 26 Nov | Claude | Short "POV: You Tell Zip to Take It Slow" (Mon 30 Nov) | `Videos/17 - Mon 30 Nov - …/` |
| Thu 26 Nov | Claude | Short "Sloths Can Hold Their Breath for 40 Minutes" (Sun 29 Nov) | `Videos/16 - Sun 29 Nov - …/` |
| Thu 26 Nov | Claude | Short "POV: The Jungle Wi-Fi Is Down" (Sat 28 Nov) | `Videos/15 - Sat 28 Nov - …/` |
| Tue 24 Nov | Claude | Episode v2 "Zip Took a SHORTCUT to the Lost Waterfall" (5:00) + v2 thumbnail | `Videos/14 - Fri 27 Nov - …/` |
| ~25–26 Nov | Antigravity | Short "POV: Mango at Every Family Dinner" | `Videos/13 - Thu 26 Nov - …/` |
| ~24–25 Nov | Antigravity | Episode "Mango Ate the Whole Jungle Feast" (5:00) | `Videos/12 - Wed 25 Nov - …/` |
| ~23 Nov | Antigravity | Episode v1 "Turtel and the Lost Waterfall" (replaced by Claude's v2; old thumbnail kept) | `Videos/14 …/old v1 thumbnail/` |
| ~23–24 Nov | Antigravity | Short "Things in the Jungle That Just Make Sense" | `Videos/11 - Tue 24 Nov - …/` |
| ~22–23 Nov | Antigravity | Short "Guess the Jungle Animal by Its Shadow" (⚠️ characters missing at the reveals, see MISTAKES-FIND) | `Videos/10 - Mon 23 Nov - …/` |
| ~21–22 Nov | Antigravity | Short "Leo vs the Butterfly" + Leo character (`src/cast/Leo.tsx`) | `Videos/09 - Sun 22 Nov - …/` |
| ~20 Nov | Claude | Episode "The Jungle Snack Games" + staring-contest Short | `Videos/07 - Fri 20 Nov - …/` |
| 18–19 Nov | Claude | GTA 6 special + Shorts Part 1/2 | `Videos/05 - Wed 18 Nov - …/` |
| 17–21 Nov | not recorded | Shorts: Aura Farming, Glue of the Friend Group, Snooze Answers the Phone | `Videos/04`, `06`, `08` |
| before 17 Nov | Claude | Day 1, Day 2, trailer, first video | `Videos/01`–`03` |

---

## LOG (short notes, newest first)
- Sat 5 Dec, Claude: owner decided: ALWAYS 1 main + 1 Short every day (the 3-a-week idea was undone). Owner will NOT record Turtel's voice. Git repo now exists: https://github.com/mitulpatel9/Turtel-Things-Studio (Antigravity pushed it, commit 28dadc7).
- Sat 5 Dec, Claude: deep research done. NEW files: `BIG-UPGRADE-PLAN.md` (read first), `RESEARCH-NOTES-2026-12-05.md` (all sources), `CLAUDE-HANDOFF-LOG.md` (everything Claude does; Claude account ends Dec 2026, Antigravity continues alone). Wed 16 Dec main + Short rendering now.
- Tue 1 Dec, Claude: Fri 4 Dec done (folder 21). New free tool: `node tools/sheet.mjs out/<dir>` tiles all stills into contact sheets. Note for Antigravity: `npx tsc` shows errors in `src/fifi/FifiEpisode.tsx` and `ShortFifi.tsx` (prop `surprised` does not exist on Zip/Mango; use `shock`). Not touched by Claude.
- Mon 30 Nov 21:00, Claude: claimed Fri 4 Dec. Calendar changed: Mango heist dropped (too close to Wed 2 snacks), Fri 4 = Ellie sneaks past Leo, Sun 6 = "Two Versions of the Same Day: Turtel vs Zip".
- Mon 30 Nov, Claude: ALL 11 Claude upgrades are done (see UPGRADES READY). From now on every new video uses: real SFX, voice effects, reactions, crowd sounds, theme/motifs, intro + 15 s end screen (main), eyes, gestures, bounce, subtitles, and the checker before rendering.
- Mon 30 Nov, Claude: C3 bounce and wobble ready (see UPGRADES READY). Shared files released.
- Mon 30 Nov, Claude: C1 gestures ready (see UPGRADES READY). Shared character files released.
- Mon 30 Nov, Claude: C2 eyes ready (see UPGRADES READY). Antigravity: `npx tsc` shows 3 errors in YOUR `src/fifi/FifiEpisode.tsx` lines 150–152: `mouthOf('turtel', tc)` is missing the 3rd argument `pf`, so those mouths never move. Use `mouthOf(who, t, pf)` and fix it before the Thu 3 Dec upload (re-render needed). I did not touch your file.
- Sun 29 Nov 19:22, Antigravity: finished Thu 3 Dec Main episode "New Friend: Fifi the Flamingo" (5:20, 92 shots, stereo) + Short "The Jungle's Worst Hide-and-Seek Player" (34s, vertical), both thumbnails & upload details, and Upgrade D1 (`src/cast/Fifi.tsx`). Filed into Videos/20.
- Sun 29 Nov 17:55, Antigravity: claimed Thu 3 Dec episode "New Friend: Fifi the Flamingo" (Main + Short) and Upgrade D1 (Fifi character in `src/cast/Fifi.tsx`).
- Sun 29 Nov 18:00, Claude: F1 checker ready. Run `node tools/check-video.mjs <folder>` before every render. Tested: it catches the old Shadow/Family Dinner bugs and passes the Wi-Fi episode.
- Sun 29 Nov 17:20, Claude: B1 sound library ready. See "UPGRADES READY" in IMPROVEMENTS-PLAN.md for how to use it.
- Sun 29 Nov, Claude: owner approved a text fix in Videos/16 upload details. Removed the unconfirmed "longer than even dolphins" and "one-third" claims; it now says "up to 40 minutes, by slowing their heart way down".
- Sun 29 Nov, Claude: reviewed Antigravity's Sun 29 + Mon 30 episodes (read-only). Findings added as section 13 of MISTAKES-FIND.md: characters stacked/faces hidden, Swim has only 37 shots, flat background in Slowest Day, washed-out frames, unverified dolphin claim in the Swim description, thumbnail emoji/carrot.
- Sat 28 Nov 01:10, Claude: finished the Sat 28 main episode; 90 stills checked, 5 fixes; render verified (5:00, 1920×1080, stereo). Folder renamed to the Main + Short name.
- Sat 28 Nov 00:45, Antigravity: finished Sun 29 Nov ("The Jungle Swimming Race") and Mon 30 Nov ("Zip's Slowest Day Ever") 5-min main episodes; verified with stills; filed into Videos/16 and Videos/17 with thumbnails and upload details. Next free task is Tue 1 Dec.
- Fri 27 Nov 23:25, Claude: both agents bundled into `bundle/` at the same time and wiped each other's bundle. Fixed with separate bundle folders (rule 7).
- Fri 27 Nov 17:05, Antigravity: edited Claude's in-progress files in `jungle-engine/wifimain/`. Never again (rule 1).
