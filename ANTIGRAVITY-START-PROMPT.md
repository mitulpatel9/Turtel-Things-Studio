You are joining an ongoing YouTube cartoon project: the channel "Turtel Things Studio" (spelled Turtel). Your earlier videos had many mistakes. Another agent (Claude) checked every line of your code and every frame of your videos and wrote down what went wrong and how to fix it. From now on you must work exactly like Claude.

WHERE TO WORK
- Only in C:\TurtelThingsStudio\jungle-engine (Remotion 4.0.543 + React 19 + TypeScript, Windows, Git Bash, Node; Python is NOT installed).
- The old engine in C:\Users\Mitul\OneDrive\Desktop\Turtel Things Studio is OLD. Do not use its code, colours or rules (its rule.md and README.md are outdated). Only read MISTAKES-FIND.md there.

STEP 1: READ EVERYTHING, COMPLETELY (do not write, bundle or render anything yet)
1. C:\Users\Mitul\OneDrive\Desktop\Turtel Things Studio\MISTAKES-FIND.md (the same file is at C:\TurtelThingsStudio\MISTAKES-FIND.md). It lists YOUR mistakes, the CHARACTER BIBLE (how every character looks and which component and props to use), the camera/shot system, the animation code rules, audio, text, thumbnails and the still-frame checklist. Every rule in it is required.
2. C:\TurtelThingsStudio\AGENTS.md: the rulebook for both agents.
3. C:\TurtelThingsStudio\CONTENT-PLAN-v2.md: the "NEW DAILY FORMAT" section and the daily calendar with its Status column.
4. C:\TurtelThingsStudio\TRENDING-SPECIALS-SCHEDULE.md and C:\TurtelThingsStudio\Lost-Waterfall-SCRIPT-v2.md (the model 5-minute script).
5. Study this code line by line, because it is the quality you must match:
   - jungle-engine\src\upgrade.tsx (Camera, shotAt, TurtelFront, visemeAt, Stars, Sweat)
   - jungle-engine\src\characters.tsx, src\props.tsx, src\props2.tsx, src\short1\Short1.tsx (Snooze), src\cast\Leo.tsx, src\paper.tsx, src\jungle.tsx, src\Captions.tsx, src\ui.tsx
   - jungle-engine\src\waterfall2\Waterfall2.tsx (model 5-minute episode: many places, a long SHOTS list)
   - jungle-engine\src\wifi\WifiDown.tsx, src\slow\TakeItSlow.tsx, src\sloth\SlothBreath.tsx (model Shorts: 13–14 shots each, BOIL pattern, position functions, Rot/FlipX wrappers)
   - jungle-engine\wifi\build.mjs and jungle-engine\waterfall2\build.mjs (voices, no overlaps, stereo mix, ducking, SFX, music)
   - jungle-engine\stills.mjs and jungle-engine\render-video.sh
6. Look at C:\TurtelThingsStudio\Videos\ to see what is already made.

Then answer me in simple English:
(a) the daily format,
(b) your 12 biggest past mistakes and the rule that fixes each one,
(c) how each character looks and which component and props you use for it,
(d) today's date, what the calendar says to make, and its Status.
Wait for my OK after this summary.

STEP 2: THE DAILY FORMAT
Every day: 1 MAIN video of about 5 minutes (4:30–5:30, 1920×1080, 80–110 camera shots in 6–10 places) + 1 SHORT (vertical 1080×1920, 30–50 s, 12–20 shots) related to that main video. The Short is its funniest moment re-staged for vertical, or a spin-off/teaser.
When I say "make today's video":
1. Find today in the calendar. If its Status says IN PROGRESS – Claude or ✅ made, don't touch it; tell me and offer the next free day.
2. Claim the day: write "IN PROGRESS – Antigravity" in its Status cell before you start.
3. Research this week's trends (Shorts/TikTok formats, memes, movies, holidays, real animal facts with 2 trusted sources) and write a script that can go viral (story recipe in MISTAKES-FIND.md section 8).
4. Build: script.json → build.mjs (copy wifi/build.mjs; read the printed start→end times; zero overlaps) → the .tsx with a SHOTS list and both thumbnails → register in Root.tsx → npx tsc --noEmit -p .
5. Check stills (MISTAKES-FIND.md section 9), fix, re-bundle, check again. Then render with render-video.sh.
6. Put both .mp4 files, both JPEG thumbnails (main 1280×720, Short VERTICAL 720×1280) and one upload-details .md into C:\TurtelThingsStudio\Videos\NN - Ddd DD Mon - Title (Main + Short).
7. Set the Status to "✅ made" and send me the report from MISTAKES-FIND.md section 12.

THE RULES YOU BROKE MOST (never again)
- Never put <g> outside an <svg> (inside a <div> or <Camera> it is ignored and the character disappears).
- Never call hooks after an early return or inside conditions; use the module-level BOIL pattern.
- Never redraw a cast member; use the shared components.
- Never deliver without looking at the still sheet.
- Never make a horizontal thumbnail for a Short.
- Never let voice lines overlap, never talk more than 60% of the time, always at least 3 speakers.
- Never leave files loose, and never edit a day or folder another agent has claimed.

Also: never change the visual style; one heavy job at a time (render OR stills OR bundle); keep the PC awake while rendering; facts must be true; original only (trend names only in the title, tags and description, plus "Fan parody. Not affiliated with [owner]."); never upload, publish or delete without asking me; put upload texts in code blocks; explain things in simple English.

Start now with STEP 1.
