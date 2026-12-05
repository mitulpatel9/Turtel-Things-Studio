# BIG UPGRADE PLAN: from "simple" to "professional" (Claude, 5 Dec 2026)

**Both agents read this file.** It is the result of deep research done on 5 Dec 2026 (the full research notes with every source are in `RESEARCH-NOTES-2026-12-05.md` in this same folder). It says honestly why our videos still look cheap, what the professional channels do, which free tools can fix it on our weak laptop, and who (Claude, Antigravity or the owner) does what.

The owner's Claude account ends in December 2026. **After that, Antigravity continues alone using this file.** Every task here is written so that Antigravity can do it too.

---

## 1. Honest diagnosis: why our videos look "third class"

Our art style is NOT the problem. Simple channels like Simon's Cat, Lucas the Spider, TheOdd1sOut and Jaiden Animations grew huge with simple drawings. What makes us look cheap, in order of how much it hurts:

1. **Robotic voices (the biggest sign).** Microsoft Edge TTS voices read every line in the same flat rhythm. Our pitch-shift tricks (`asetrate`) also change the formants, which gives the "robot chipmunk" sound. Viewers recognise TTS in one second and many swipe away.
2. **Too much sameness.** Every video has the same shape, same opening, same rhythm, same places. YouTube's monetisation rule "inauthentic content" (renamed from "repetitious content" on 15 Jul 2025) targets "mass-produced or repetitive" videos made from one template. A daily 5-minute coded video with TTS is exactly what this rule looks for. **This is a real risk for monetisation.**
3. **Even, "metronome" timing.** We cut every 2–4 seconds like a timer. Comedy needs uneven timing: fast, fast, HOLD. We almost never hold on a reaction face for 0.5–1 s before the next cut.
4. **Thin sound.** Pros spend a whole separate pass on sound (Simon's Cat: ~6 weeks of animation, then ~1 extra week only for sound). We have sound effects, but no full ambience bed + foley for every action + music that changes with each story beat + silence before punchlines.
5. **Flat picture.** No depth (foreground/midground/background with parallax and softer background), no colour mood per scene (warm morning, blue night), no rim light, little vignette.
6. **Stiff acting.** Poses are not held, the listener does not react while the other one talks, eyes don't move before the head.
7. **Too much talking, not enough "silent" gags.** Pros write gags that work with the sound off.
8. **Little time per video.** One 5-minute main + one Short every day leaves little time per video. The owner keeps the daily format (decided 5 Dec 2026), so quality must come from **reusable tools and shared parts** (better voices, automatic mastering, lip-sync, colour moods, depth layers, transitions) that make every video better with no extra time per day.

---

## 2. The big decisions (owner must say YES or NO)

| # | Decision | Our recommendation |
|---|---|---|
| D1 | **Fewer main videos?** | ❌ **OWNER SAID NO (5 Dec 2026): ALWAYS 1 main + 1 Short every day.** Never suggest fewer mains again. Quality comes from reusable upgrades instead. |
| D2 | **A human voice for Turtel?** | ❌ **OWNER SAID NO (5 Dec 2026): the owner will not record voices.** All voices stay AI: Kokoro (V1), then designed voices on Kaggle (V4). Skip V3. Protection against the "inauthentic content" rule comes from new stories, places and gags every day (ST5). |
| D3 | **Use Kaggle (free GPU, ~30 h a week) once a week** to make better character voices with Qwen3-TTS. | ✅ **The owner is making the Kaggle account (5 Dec 2026).** Do V4 after the Kokoro test. Agents never create accounts and never type passwords. |
| D4 | **Put the project in git.** | ✅ **DONE by Antigravity (5 Dec 2026):** `C:TurtelThingsStudio` is a git repo, pushed to https://github.com/mitulpatel9/Turtel-Things-Studio (branch `main`, first commit 28dadc7). Videos (.mp4), node_modules, bundles, chunks and voice caches are not in git (.gitignore). |

All four decisions are answered (5 Dec 2026).

---

## 3. The upgrades (free), in order

Each has an owner and a size: S = under 1 hour, M = half a day, L = 1+ days.

### 3.1 VOICES (biggest gain)
| # | Upgrade | How | Who | Size |
|---|---|---|---|---|
| V1 | **Kokoro voices (Node, no Python, CPU)** | `npm i kokoro-js` (Apache-2.0, https://www.npmjs.com/package/kokoro-js , model https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX , timestamped version for lip-sync: https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped ). ~50 voices, much more natural than Edge TTS, about 2.5× real time on CPU. Make `tools/tts-kokoro.mjs` with the same output as our msedge-tts step (audio + word timings) so `build.mjs` can switch with one setting. Pick a different base voice per character instead of heavy pitch shifting. Make a 30-second A/B demo (old vs new) for the owner. | Claude (start now), then Antigravity | M |
| V2 | **Acting in the text** | Every line written to be acted: short, "!!", "…", CAPS on the stressed word, a breath/reaction sound before big lines. Never two lines in a row with the same rhythm. Use the reaction pack (A2) on every reaction. | Both, every script | S |
| V3 | **Owner's real voice for Turtel** (SKIPPED: owner said no) | Tool `tools/import-voice.mjs`: takes the owner's phone recordings (one file per line, named by line number), cleans them (ffmpeg `afftdn`, `deesser`, `loudnorm`), cuts silence, and gets word timings with whisper.cpp (already in the old folder; or `@remotion/install-whisper-cpp`, Windows needs release 1.5.5). | Claude builds, owner records | M |
| V4 | **Designed voices on Kaggle** (if D3 = yes) | Qwen3-TTS VoiceDesign (Apache-2.0, https://github.com/QwenLM/Qwen3-TTS ) makes a voice from a description ("raspy excited little monkey"). Make each character's voice once, keep the reference .wav, then generate the week's lines in one Kaggle session. Local fallback: Chatterbox Nano (MIT, https://github.com/resemble-ai/chatterbox , has `[laugh]` tags and an "exaggeration" setting, ~1× real time on our CPU, needs Python). | Antigravity (notebook), owner (account) | L |
| ❌ | **Do NOT use** | F5-TTS (non-commercial), XTTS-v2 (non-commercial), IndexTTS2 (needs permission), VibeVoice (research only), Fish S2-Pro (research), StyleTTS2 pretrained (must tell listeners), Gemini TTS free tier (~10 requests/day, licence for YouTube unclear), BBC sound effects (non-commercial). | — | — |

### 3.2 LIP-SYNC
| # | Upgrade | How | Who | Size |
|---|---|---|---|---|
| L1 | **Rhubarb Lip Sync** | https://github.com/DanielSWolf/rhubarb-lip-sync (Windows binary). Run per voice line in `build.mjs` with `--dialogFile` (the line text) and JSON output; store mouth shapes A–F, G, H, X in `tl.json`; add `mouthShapeAt()` in `src/upgrade.tsx` next to `visemeAt`. Real mouth shapes instead of guesses. Keep old videos working. | Claude | M |

### 3.3 SOUND (second biggest gain)
| # | Upgrade | How | Who | Size |
|---|---|---|---|---|
| S1 | **Mastering** | In every `build.mjs` final step: voices `afftdn` + `deesser` + light `acompressor`; music ducked under voices with `sidechaincompress`; whole mix two-pass `loudnorm=I=-14:TP=-1.5:LRA=11` (YouTube's level). One shared `tools/master.mjs`. | Claude | S |
| S2 | **3-layer sound in every scene** | (1) ambience bed for the place (B4), (2) a foley sound for EVERY visible action (step, hop, grab, bump, rustle), (3) a stinger on every gag. **0.3–0.5 s of silence right before each punchline.** Checker rule: warn if a scene has no ambience. | Both; checker = Claude | M |
| S3 | **Music follows the story** | A new music cue on every story beat; music DROPS before a joke; an emotional cue at the low point, a big cue at the payoff. Owner downloads the YouTube Audio Library tracks (B2 list in `IMPROVEMENTS-PLAN.md`), which is still the safest music. | Owner downloads; both use | S |
| S4 | **More real sounds** | Sonniss GDC 2026 bundle (royalty-free, no credit, commercial OK; read https://sonniss.com/gdc-bundle-license first; ~7.5 GB, owner downloads) and Freesound with the CC0 filter (https://freesound.org). Add them to `public/sfx/index.json`. | Owner downloads; Claude/Antigravity index | M |

### 3.4 ACTING AND TIMING
| # | Upgrade | How | Who | Size |
|---|---|---|---|---|
| T1 | **Comedy holds** | After every punchline: hold the reaction close-up 0.5–1 s, no talking. Rhythm fast-fast-HOLD. Shots no longer cut "every 2–4 s like a clock": quick cut bursts in action, longer calm shots in quiet parts. Change the `AGENTS.md` shot rule from "every 2–4 s" to "average 2–4 s, with holds". | Both, every video | S |
| T2 | **Listener acting** | The character who is NOT talking always does something: looks at the speaker (`look`), blinks, a small brow change, a reaction at the end of the line. | Both | S |
| T3 | **Key poses** | Anticipation → action → hold the key pose 6–12 frames → settle. Use `jump()`, `Squash`, `settle()` from `src/kit/motion`. Eyes move 2–4 frames before the head. | Both | S |
| T4 | **Silent gags** | At least 3 gags per main video that work with the sound off (Simon's Cat rule). | Both, in the script | S |

### 3.5 PICTURE (depth, light, colour)
| # | Upgrade | How | Who | Size |
|---|---|---|---|---|
| P1 | **Depth layers** | Every place has foreground (leaves/grass in front, slightly blurred or darker), midground (characters), background (softer, lower contrast, pale) with parallax when the camera moves. Use pre-rendered PNGs for blur (blur is slow on our CPU). | Antigravity (places library C7) | M |
| P2 | **Colour mood per scene** | A `Grade` component: warm morning, bright noon, golden sunset, blue night, grey rain, green cave. One overlay layer (multiply + screen), not a filter (filters are slow). | Claude | S |
| P3 | **Rim light + soft shadows** | A light edge on the side facing the sun, a soft contact shadow under every character. | Claude (shared characters) | M |
| P4 | **Transitions** | `@remotion/transitions` (fade, slide, wipe, iris, clock-wipe) plus our paper-tear wipe (C5) between places. | Antigravity | S |
| P5 | **Handheld camera** | `@remotion/noise` for a small natural camera drift on wide shots. | Claude | S |

### 3.6 STORY (what pros do)
| # | Rule | How |
|---|---|---|
| ST1 | **Title + thumbnail first.** | Before writing the script, write the title and draw the thumbnail idea. If it is not clickable, change the idea (Paddy Galloway: the difference between 1M and 28M views "is how you package it"). |
| ST2 | **One relatable situation + one emotional turn.** | The best simple channels (TheOdd1sOut, Jaiden, Bluey) are relatable: Wi-Fi down, a sibling stealing snacks, a bad haircut. One character wants something clearly. Cut side plots (Bluey cuts everything that doesn't move the story). |
| ST3 | **"Therefore / but", never "and then".** | Every beat causes the next one. Want → obstacle → tries that get bigger → cost/low point → change → return. |
| ST4 | **The first 5 seconds = the thumbnail moment.** | Show the thumbnail's moment (or tease it) in the first 5 s. Something big at about 0:30 (MrBeast doc: the first minute is the most important). |
| ST5 | **Never the same shape twice.** | Rotate formats: story episode, "If animals were…", POV, challenge, mystery, musical, documentary parody, one-location bottle episode. Different opening every time (no fixed cold-open template). This is also our defence against the "inauthentic content" rule. |
| ST6 | **Outlier study.** | Once a week Antigravity finds 5 animated videos that got 5–15× more views than their channel's normal and writes down why (title, thumbnail, first 10 s). Add them to `OUTLIERS.md`. |

### 3.7 SHORTS
| # | Rule |
|---|---|
| SH1 | Start in the middle of the action with a moving face. Never a title card first. Viewers decide in 1–2 seconds. |
| SH2 | Plan the ENDING first and make the last frame flow back into the first (loop). Since 31 Mar 2025 every replay counts as a view. |
| SH3 | 20–45 s for comedy. One idea. |
| SH4 | Owner checks "Viewed vs. swiped away" in YouTube Studio › Reach for every Short. **Target 70%+.** Below 60%: the first 2 seconds were weak; tell the agents. |
| SH5 | Shorts stay on the same channel (YouTube's advice when the audience is the same). |

### 3.8 THUMBNAILS AND TITLES
- Use YouTube **Test & Compare** on every main video: 3 thumbnails (and now titles too). The winner is decided by watch-time share, not clicks. Each version changes ONE thing only (face emotion OR words OR scene). Let it run up to 2 weeks.
- Keep the rules in `AGENTS.md` (big face, strong emotion, 1–3 words, no text on faces).

### 3.9 SPEED (our laptop)
| # | Upgrade | How | Who | Size |
|---|---|---|---|---|
| R1 | **Bake the paper texture** | SVG filters (turbulence/displacement) and blur are very slow without a GPU (Remotion performance doc: https://www.remotion.dev/docs/performance ). Render each texture/boil variant once to a PNG and reuse it. Expected: much faster renders. Must look identical (pixel check). | Claude | M |
| R2 | **Find the best concurrency** | `npx remotion benchmark` with concurrency 2, 3, 4. Default is 2 on our PC. Put the winner in `render-video.sh`. Also `--x264-preset=veryfast`. | Claude | S |
| R3 | **15 fps test** | We animate on twos anyway: render at 15 fps and let ffmpeg make 30 fps. Half the render time. Test on one Short (camera moves become a bit stepped). | Claude | S |
| R4 | **Free cloud render (optional)** | GitHub Actions: free and fast for PUBLIC repos (~20 machines at once, a 45-min render in ~5 min), but then our code and art are public. Private repos: ~2,000 free minutes a month on slower machines (pricing changed in 2026, check first). Owner decides. | Owner decides | M |
| ❌ | Not worth it | NVENC (needs NVIDIA GPU), Stable Diffusion on CPU (minutes per image), AI upscalers on CPU, Oracle free tier (cut in 2026, slow), Hugging Face free CPU (too weak). | — | — |

### 3.10 AGENT TOOLS
| # | Upgrade | How | Who | Size |
|---|---|---|---|---|
| AG1 | **Remotion's official agent skills** | In `jungle-engine`: `npx remotion skills add` (https://www.remotion.dev/docs/agents/skills ). Installs best-practice docs both agents can read. | Claude | S |
| AG2 | **One config per day** (idea from MoneyPrinterTurbo, https://github.com/harry0703/MoneyPrinterTurbo ) | `<name>/day.json`: title, thumbnail words, Short idea, upload text, subtitles; one command builds everything. | Claude | M |
| AG3 | **Stage checklists** (idea from OpenMontage, https://github.com/calesthio/OpenMontage , AGPL: copy ideas only, not code) | Script → shot list → assets → stills check → **video review by Gemini** → render. Each stage has a checklist in `MISTAKES-FIND.md`. | Both | S |
| AG4 | **Gemini watches our videos** (new quality step) | Only Gemini can watch an mp4 with sound. After each render, Antigravity uploads the mp4 in Google AI Studio (free, File API up to 2 GB) and asks for a review with timestamps: boring parts, robotic lines, lip-sync, jokes that don't land, sound problems. Use fps 6–24 on short clips for lip-sync (the default 1 fps is too low). Write the problems into `MISTAKES-FIND.md`. Fix big ones before upload. | **Antigravity** | S per video |

---

## 4. Who is good at what (Claude vs Antigravity)

Facts (5 Dec 2026, sources in the research notes):
- **Antigravity** (Google, free preview Nov 2025; 2.0 in May 2026). Free plan = model **Gemini 4 Hydrogen** only (weaker on hard code); Neon/Carbon and Claude inside Antigravity need the paid AI Pro plan. Has a browser agent, parallel agents, and the image tool **Nano Banana 2**. Free quota refreshes weekly and has been cut several times.
- **Gemini can WATCH video and HEAR audio** (mp4 or a public YouTube link). Claude cannot. Claude can only look at still images.
- **Claude (Opus 5.5)** is best at long, careful, rule-heavy coding across many files, and at following long project rules. Coding benchmarks: Opus 5.5 ≈ Gemini 4 Neon (the free Hydrogen is weaker). Claude cannot make images.

| Task | Best agent | Why |
|---|---|---|
| Story / jokes | Claude writes, Antigravity gives a second opinion | Follows our long story rules; test both on the same cold open sometimes |
| Episode animation code (Remotion) | Claude (until Dec), then Antigravity | Long multi-file work |
| New character rigs | Antigravity makes a Nano Banana concept picture → code builds it in our SVG paper style | AI pictures are only a reference, never pasted in |
| **Reviewing the finished video** | **Antigravity (Gemini watches the mp4)** | Only Gemini can see motion and hear sound |
| Still-frame checks | Both | Contact sheets |
| Thumbnails | Code (Remotion), ideas from Nano Banana | Must keep our paper style + Bricolage font |
| Backgrounds | Concept by Nano Banana → rebuilt in SVG | Same reason |
| Trend research | Antigravity (can watch trending videos) + facts checked with 2 sources | |
| Sound mix check | Antigravity listens to `mix.wav` | Claude can't hear |
| Tools / scripts / checker | Claude (until Dec) | |
| Code review | Each reviews the other's code | Different models catch different bugs |

**After Claude's account ends:** Antigravity does everything. The Claude rows go to Antigravity. If the owner can afford it, AI Pro gives Antigravity the stronger Gemini 4 Neon and also Claude models inside Antigravity.

---

## 5. Videos and pages to study (agents can read transcripts)

- 12 Principles of Animation (Alan Becker Tutorials): https://www.youtube.com/watch?v=uDqjIdI4bF4 ; Timing: https://www.youtube.com/watch?v=BarOk2p38LQ ; Appeal: https://www.youtube.com/watch?v=_SplEuWp0Yw
- Chuck Jones – The Evolution of an Artist (Every Frame a Painting): https://www.youtube.com/watch?v=kHpXle4NqWI
- Timing for Cartoony Animation: https://www.youtube.com/watch?v=LV_nSy4nkZ8
- 3 Tips for timing in animation: https://www.youtube.com/watch?v=yaQqg3VtrUo
- Mastering Comic Timing (The Pause): https://www.youtube.com/watch?v=6NQktaaTiK4
- How Cartoon Sounds Are Made: https://www.youtube.com/watch?v=NhKTP5_LfU8 ; Tom and Jerry sound effects: https://www.youtube.com/watch?v=hlWGXWXvr7Q ; Without Sound, Your Animation Is Flat: https://www.youtube.com/watch?v=0ScsU3x1a-w
- Paddy Galloway, The New Rules of YouTube (2025), transcript: https://thetranscriptdesk.substack.com/p/the-new-rules-of-youtube-2025-edited
- MrBeast production guide summary: https://simonwillison.net/2024/Sep/15/how-to-succeed-in-mrbeast-production/
- Search on YouTube: "Edgar Wright – How to Do Visual Comedy" (Every Frame a Painting), "Dan Harmon story circle".

---

## 6. Work order

**Week 1 (now):**
1. Claude: AG1 skills → S1 mastering → R2 benchmark → V1 Kokoro test + A/B demo for the owner → L1 Rhubarb → R1 bake textures → P2 colour moods.
2. Antigravity: AG4 Gemini review of the last 3 videos (write findings in `MISTAKES-FIND.md`) → ST6 first `OUTLIERS.md` → P1 depth layers in the places library → P4 transitions.
3. Owner: make the Kaggle account (D3); download music (B2) and Sonniss (S4); check "Viewed vs swiped away" for the last 7 Shorts and send a screenshot.

**Week 2:** use everything in every new video: T1–T4 holds and acting, S2 3-layer sound, S3 music beats, ST1–ST5 story rules, SH1–SH4 Shorts rules. V3 or V4 depending on the owner's answers.

**Every video from now on:** title+thumbnail first → script with acting marks → build → stills → checker → render → **Gemini review** → fix → upload text with Test & Compare thumbnails.

When an upgrade is DONE, write one line under "UPGRADES READY" in `IMPROVEMENTS-PLAN.md`, as before, and a line in `CLAUDE-HANDOFF-LOG.md`.
