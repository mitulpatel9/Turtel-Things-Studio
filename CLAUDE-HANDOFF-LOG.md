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

## Sat 05 Dec 2026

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
