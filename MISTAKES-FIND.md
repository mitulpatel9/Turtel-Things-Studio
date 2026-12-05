# MISTAKES-FIND: what Antigravity did wrong, and exactly how to do it right

**Antigravity: read this whole file before you make any video. These are YOUR mistakes, found by checking every line of your code and every frame of your finished videos (27 Nov 2026). Follow every rule here. When this file and your own habits disagree, this file wins. When this file and `C:\TurtelThingsStudio\AGENTS.md` disagree, AGENTS.md wins.**

> **FIRST, always:** read and update  (same folder as this file). Claim your task with IN PROGRESS + your files before starting; move it to DONE when finished. Never touch anything the other agent has claimed.

> **FIRST, always:** read and update `C:\Users\Mitul\OneDrive\Desktop\Turtel Things Studio\WORK-BOARD.md`. Claim your task as IN PROGRESS with all your files before starting, and move it to DONE when finished. Never touch anything the other agent has claimed.

A copy of this file is at `C:\TurtelThingsStudio\MISTAKES-FIND.md`.

---

## 0. The 12 biggest mistakes (fix these first)

| # | Mistake | Proof | Rule from now on |
|---|---|---|---|
| 1 | **You used SVG `<g transform="translate(...)">` inside HTML/`<div>`/`<Camera>`.** The browser ignores it, so characters draw at (0,0) or disappear. | `ShadowShort.tsx` has 9 of these. The "Guess the Shadow" video shows **no character at any reveal**, and its thumbnail is empty. `FamilyDinner.tsx` has 12, `Waterfall.tsx` (v1) 22, `MakeSenseShort.tsx` 6 (the crashed Zip is missing). | `<g>` is allowed **only inside an `<svg>`**. To move a character, pass `x`/`y` to it. To rotate or move a group, use a `<div style={{position:'absolute',left:0,top:0,transformOrigin:'Xpx Ypx',transform:'rotate(..deg)'}}>` (see `Rot` in `src/wifi/WifiDown.tsx`). |
| 2 | **You did not look at your still frames.** An empty video and an empty thumbnail were delivered. | The Shadow Short and thumbnail. | Always render 12–18 stills per Short and 40+ per 5-min video, tile them, **open the image and look**. Section 9 lists what to check. |
| 3 | **Too few shots.** Your videos are one long stage view. | Leo: 7 shots in 28.5 s. MakeSense: 6 shots. Family Dinner: about 2 cuts in 30 s. Feast: 33 shots in 300 s (9 s each), never closer than zoom 1.45. | **5-min main: 80–110 shots** in 6–10 places. **Short: 12–20 shots**, a new one every 2–3 s. Close-ups (zoom 2.6–3.4) for every reaction and punchline. |
| 4 | **Hooks called after an early return** (`if (...) return null; const boil = useBoil();`) | `LeoShort.tsx` lines 30–31 and 61–62 | This crashes with React error #300/#310. Use the module-level `BOIL` pattern (section 4). |
| 5 | **Shorts thumbnails were horizontal 1280×720.** | Root.tsx: LeoThumb, ShadowThumb, MakeSenseThumb, FamilyDinnerThumb are all `width={1280} height={720}`. | **Short cover = vertical 1080×1920** `Still`, rendered with `--scale=0.6667` → 720×1280 **JPEG**. Main = 1920×1080 → 1280×720 JPEG. |
| 6 | **Too much talking, one voice, overlapping lines.** | Shorts talk 75–81% of the time; the Leo Short has only one speaker. Overlaps: Shadow (mango 8.4–11.39 over zip 11.0; pip 15.6–19.79 over zip 18.6), MakeSense (turtel over mango at 9.8), Waterfall v1 (two overlaps). | Talking **under 60%**, **at least 3 speakers**, lines **under 6 s**, **zero overlaps**. Check the start → end times the build prints. |
| 7 | **Audio is mono, with a hard music duck.** | Delivered Shorts 09, 10, 11 and 13 are mono (`writeUInt16LE(1, 22)`); `music[i] *= 0.5`. | Copy `jungle-engine/wifi/build.mjs`: stereo WAV, envelope-follower ducking, music fade in/out, then `render-video.sh` does loudnorm -14. |
| 8 | **Off-model characters.** | `PuffyMango` (FamilyDinnerProps.tsx) and `ChonkyMango` (FeastProps.tsx) have **no mouth**, so Mango never moves his lips in his own episode. Hand-drawn extra eyes float above Turtel's shell (FamilyDinner.tsx 219–240). | **Only use the shared characters** (section 2). Never redraw a cast member. If you need a new pose, add a prop to the shared component without breaking old uses. |
| 9 | **Characters slide or teleport.** | Leo jumps 960→1120 (LeoShort 121); Zip "sprints" with a sine slide (Feast 133); Snooze and the snail slide (MakeSense 176, 188); in Feast everyone stands still for 280 s. | Zip hops (`running`), Turtel walks (`walking` + `stepFrame`), Mango bobs/swings, Ellie stomps (y bob). Teleport only on a camera cut, when the character is off-screen. |
| 10 | **Talking intros and weak story.** | MakeSense opens with "Things in the jungle…"; Feast opens with "Seventy-two hours of nonstop cooking…" and Mango (the title character) is unseen until 1:30; the payoff gag in MakeSense (`retractP`) is coded but never drawn. | Something funny or surprising happens **in the first 2 seconds**, with no talking intro. The title character is on screen in the first 10 s. Every gag you write must be visible in a still. |
| 11 | **Empty space and text problems.** | MakeSense: bottom 30% of the vertical frame is empty beige. Family Dinner: top 60% is empty wall and characters are tiny. Feast: beige edges of the world show. Hook banners use `whiteSpace:'nowrap'` and are cut off at the edges. The "ROUND" badge stays on screen the whole Shadow video. | Fill the frame (ground div below y 1000, oversized backgrounds). Labels wrap inside `left:40/right:40`, at most 1 per 15–20 s, never over a face or caption. |
| 12 | **Folder and file discipline.** | Loose files in the root (`Day6-*`, `rule.md` = `rules.md` duplicates); upload notes point at old root paths; thumbnails are 1.5 MB PNGs; a second engine with a different palette and 12 fps characters lives in OneDrive; **you edited Claude's in-progress files** (`jungle-engine/wifimain/`, 27 Nov). | Work **only** in `C:\TurtelThingsStudio\jungle-engine`. The OneDrive engine is OLD; don't use its styles. Claim a day before you start (section 11). Never edit another agent's in-progress folder. |

---

## 1. Format (changed 27 Nov 2026)
- **Every day: one MAIN video of about 5 minutes (4:30–5:30, 1920×1080) + one SHORT (1080×1920, 30–50 s) related to that main video.** The Short is the funniest moment re-staged for vertical, or a spin-off/teaser. Its "Related video" is that day's main video.
- The schedule is the daily calendar in `C:\TurtelThingsStudio\CONTENT-PLAN-v2.md`. Rules: `C:\TurtelThingsStudio\AGENTS.md`.
- Model main episode: `jungle-engine/src/waterfall2/Waterfall2.tsx` + `C:\TurtelThingsStudio\Lost-Waterfall-SCRIPT-v2.md`. Model Shorts: `src/wifi/WifiDown.tsx`, `src/slow/TakeItSlow.tsx`, `src/sloth/SlothBreath.tsx`. **Read them fully before writing your own.**

---

## 2. CHARACTER BIBLE: how every character looks (use these components, never redraw them)

Each character is a React component that returns an absolutely positioned 1×1 `<svg overflow="visible">`. **(x, y) is the point on the ground under the character.** Put them as children inside `<Camera>`, give them `t={tc}` (time on twos), and only move them with `x`/`y`. Each body part has its own paper filter; bodies have **no outlines**.

**Palette `C`** (`src/paper.tsx`): cream `#F3E9D2`, ink `#1E2A3A`, leaf `#5E9E6E`, mustard `#E9B44C`, brick `#C8553D`, charcoal `#2B2B2B`, skin `#9ACD8E`, skinDark `#7DB474`, shell `#4F8F5F`, plate `#6DAA74`, rim `#E2B45A`. The page background is always `C.cream` (not `#FDF3E3` or `#FAF6EE`).
**Font:** Bricolage Grotesque, weight 800 (`F` from `src/ui.tsx`).

| Character | Component / file | Look | Props you can use | Typical scale |
|---|---|---|---|---|
| **Turtel (side)** | `Turtel`, `src/characters.tsx` | Green turtle, faces **right** (no flip prop; for left, wrap in `<div style={{transformOrigin:'Xpx 0', transform:'scaleX(-1)'}}>`). Head (188,−128), eye (208,−138), shell dome up to y≈−190 with 5 plates, yellow rim at y −56. About 190 units tall. | `walking` + `stepFrame` (walk cycle), `mouth` 0–1, `blink`, `surprised` 0–1, `sad`, `wave` **0–1 only**, `squash` −1..1, `glasses`, `gear` | 0.6–1.25 |
| **Turtel (front)** | `TurtelFront`, `src/upgrade.tsx` | Faces the camera. Head (0,−330), eyes ±42,−345, cream belly plate, shell behind, arms ±150, feet ±80. About 430 units tall; the head centre is about 0.41 × height above y. | `viseme` (use `visemeAt(words,'turtel',t)` for real lip-sync), `blink`, `smug`, `shock` 0–1, `wink`, `glasses` + `glassesDown`, `walking`, `tilt` | 0.55–0.8 |
| **Zip** (rabbit) | `Zip`, `src/characters.tsx` | Cream-white `#EDE6DA`, long ears with pink inside, white tail, pink nose. Faces right; `flip` = faces left. Head (78,−152), eye (98,−164). | `flip`, `running` (hop + ears back), `mouth`, `shock` (big white eye), `ghost` (opacity for speed trails) | 0.5–0.8 |
| **Mango** (monkey) | `Mango`, `src/props.tsx` | Brown `#8B5A3C` with a cream face, round ears, curled tail; sits. Eyes (0,−166) and (30,−166). | `flip`, `mouth`, `laugh` (bounce + "HA!", now fixed so it never mirrors), `shock` | 0.58–0.95 |
| **Ellie** (elephant) | `Ellie`, `src/props.tsx` | Lilac-grey `#A9A3B8`, round spectacles, pink inner ear, trunk tip at (290,−60). Eye (186,−268). | `flip`, `talking` (boolean: the trunk moves when she talks) | 0.42–0.88 |
| **Pip** (parrot) | `Pip`, `src/props2.tsx` | Red `#C8553D` body, blue and mustard wing and tail, cream eye patch, black lower beak that opens. Head (18,−160). | `flip`, `mouth`, `flap` **0–1 only** (not `Math.sin(t)*4`) | 0.45–0.7 |
| **Snooze** (sloth) | `Snooze`, `src/short1/Short1.tsx` | Lying sloth facing right, brown-grey `#9C8A72`, cream face mask with dark eye patches, sleepy eye lines, floating "z". Face at (122,−76). | `mouth`, `reach` 0–1 (arm), `t` | 0.5–0.8 |
| **Leo** (lion) | `Leo`, `src/cast/Leo.tsx` | Golden `#E2B258` body, 12-spike mustard mane, front-facing face on a side body, pink inner ears. Voice en-US-ChristopherNeural, rate -4%, pitch -2Hz. | `mood` (proud, smug, melt…), `mouth`, `swat` **0–1**, `shock`, `faint`, `glasses`, `tilt`, `flip` | 0.88–1.12 |
| Others | Snail (`Short1.tsx`), Beetle and Fish (`props2.tsx`), Butterfly (`cast/Butterfly.tsx`), Hippo (`waterfall2/Waterfall2.tsx`), Croc and Hyena (`gta/art.tsx`, neon style) | | | |

**Eye acting (all characters, since 30 Nov):** optional props `look`, `lookY`, `blink`, `autoBlink`, `brow` ("up", "happy", "angry", "sad", "worried"); Snooze `awake={1}`. Use autoBlink always, look at the speaker, and a brow on every reaction.
**Gestures (since 30 Nov):** `gesture` = point / wave / thumbsUp / facepalm / coverEyes / shrug on TurtelFront, Zip, Mango, Pip (wing), Ellie (trunk), Leo. Pass `t={tc}`.
**Facing rule:** characters look at the one they are talking to or the thing they react to. Check the eye position in your stills.
**Expressions on every reaction:** `shock` when surprised, `laugh` when happy, `sad`, `smug` for Turtel. A face that reacts without an expression is a mistake.
**New animals** (Fifi the flamingo, Coco the crocodile, Jaya the jaguar, Hugo the hippo, Ollie the owl, Penny the penguin; see CONTENT-PLAN-v2.md): build them in `src/cast/` in the same paper style (separate pieces, no outlines, the palette above, same eye style as Zip/Mango), with a side pose, a front pose, at least 5 expressions, a walk/hop cycle and a `mouth` prop. Show a still of the new character to the owner first.

---

## 3. Camera and shots (the biggest quality jump)
Use the shot system from `src/upgrade.tsx`. Never hand-write camera if/else states.

```tsx
import {Camera, Shot, shotAt} from '../upgrade';
const SHOTS: Shot[] = [
  {from: 0,   cx: 1160, cy: 560, z: 3.4, push: 0.06},  // close-up: the funny thing happens
  {from: 1.5, cx: 830,  cy: 830, z: 2.9, push: 0.05},  // close-up: who reacts
  {from: 5.1, cx: 1230, cy: 720, z: 2.0},              // medium: action
  {from: 11.3, cx: 1330, cy: 790, z: 2.3, dx: -700},   // pan while someone walks
  // ...
];
const cam = shotAt(SHOTS, t);                    // cam.cx, cam.cy, cam.z, cam.since
<Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={impact ? Math.sin(t * 90) * 10 : 0}> …world… </Camera>
const cut = iv(cam.since, [0, 0.1], [0.3, 0]);   // white flash on every cut
{cut > 0 && <AbsoluteFill style={{background: '#fff', opacity: cut * 0.35}} />}
```

- **z guide:** 1.2–1.5 wide (where are we), 1.8–2.3 medium (who does what), 2.6–3.4 close-up (faces, reactions, punchlines).
- **A shot for every line and every reaction.** The speaker gets a close-up; after a punchline, cut to the face that reacts.
- **Aim at the face, not the feet.** Face y ≈ character y − (head height × scale). Check that the face is in the middle third of the frame and not cut by the edge (Leo's face was cut off at the bottom in your Leo Short and thumbnail).
- Don't pass `camX={cam.cx-960}` to backgrounds inside `<Camera>` (double parallax). Use a constant like `camX={-80}`, as WifiDown does.
- 5-min episode: 6–10 places, a new place or angle every 20–30 s. Each place gets its own background components (see `Waterfall2.tsx`: CaveBG, MountainBG, GrottoBG, …).

---

## 4. Animation code rules
**Line boil without hooks problems (required):**
```tsx
let BOIL = 0;                                    // module level
const pf_ = () => `url(#paper${BOIL})`;          // small pieces
const pb_ = () => `url(#paperBig${BOIL})`;       // big pieces
export const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  BOIL = Math.floor(frame / 4) % 3;              // set ONCE per frame, at the top
  const pf = Math.floor(frame / 2) * 2;          // animate on twos
  const tc = pf / 30;                            // give tc to characters
  ...
```
- **Never** call a hook (`useBoil`, `useCurrentFrame`, …) inside `if`, `&&`, loops, or after an early `return`.
- **Never** put `<g>` outside an `<svg>`. To group props, draw them inside your own `<Svg>` helper:
  `const Svg = ({children}) => <svg style={{position:'absolute',left:0,top:0,overflow:'visible'}} width={1} height={1}>{children}</svg>;`
- **Rotate or flip a whole character:** wrap it in a div with `transformOrigin` at the character's point (`Rot` and `FlipX` in `src/wifimain/WifiDied.tsx`).
- **Movement:** write position functions (`zipAt(t)`, `mangoAt(t)`) that return `{x, y, flip, run}` per time range, as in WifiDied.tsx and TakeItSlow.tsx. Hops use `y − |sin(k·π·n)|·h`; jumps use arcs `y − sin(πk)·h`; falls use `k²`. Add a dust `Puff` on landings, speed lines on runs, `Stars` on bonks, `Sweat` on panic.
- **Fast actions:** a ghost trail (2 copies at t−0.06 and t−0.12 with opacity 0.25/0.15), a camera shake 0.3 s, a white flash.
- **Props in valid ranges:** `flap`, `wave`, `swat`, `surprised`, `shock` are **0–1**, never negative, never `Math.sin(...)*4`.
- **Lip-sync:** `visemeAt(words, 'turtel', t)` for `TurtelFront`; `mouthOf(who, t, pf)` for the others. Don't compute values you never use (`vMango`, `vZip`, `mEll` were computed and never used).

---

## 5. Voices and audio
- Copy `jungle-engine/wifi/build.mjs` (115 lines), not your 280–390-line copies. It does TTS with word timings, cached voices, stereo WAV, an envelope-follower duck (music drops smoothly under voices), music fades, and code-made SFX. `render-video.sh` does loudnorm to -14 LUFS.
- **Cast voices (exact):** Turtel en-US-AndrewNeural (-6%, -2Hz) · Zip en-US-AnaNeural (+18%, +6Hz) · Mango en-US-GuyNeural (+10%, +14Hz) · Pip en-GB-MaisieNeural (+22%, +12Hz) · Ellie en-US-JennyNeural (-10%, -8Hz) · Snooze en-US-GuyNeural (-42%, -14Hz) · Leo en-US-ChristopherNeural (-4%, -2Hz). Your Feast used Turtel at -4% (wrong).
- **After every build, read the printed `start → end` of each line.** If a line ends after the next one starts, move the next start time and rebuild (voices are cached). Leave 0.1–0.3 s gaps.
- Lines under 6 s (your Feast had 7.9 s and 12.8 s lines). Talking under 60% of the time. At least 3 speakers.
- **An SFX for every action** (whoosh, bonk, splash, pop, thud, ding, crickets for awkward silence). **The music changes with the mood:** quiet for suspense and reveals, faster for chaos.

---

## 6. Text on screen
- Captions: `<Captions t={t} font={F} words={words} top={1500} size={64} />` for vertical. Landscape uses the default (top 905).
- Besides captions: **at most 1 label per 15–20 s** (an opening hook in the first 3 s, maybe "20 MINUTES LATER", an end "Tag a friend…"). No permanent badges.
- Labels go in `left:40, right:40` and **must wrap**: no `whiteSpace:'nowrap'`, no text cut off at the edge. Keep them under 8 words, and never over a face or the captions.
- No text inside a flipped (`scale(-1)`) group: it reads mirrored.
- Emojis: use common ones (😱 😂 🔥 ⚡ 🌊 🦥 🐢 💦 📶 👇). Avoid 🫧 and emojis with a variation selector like 🗺️; check them in stills.
- **No fade from black at the start of Shorts** (it delays the hook and breaks the loop). A 0.15 s fade is the maximum.

---

## 7. Backgrounds and filling the frame
- Every vertical Short needs a ground layer below the horizon: `<div style={{position:'absolute',left:-600,top:1000,width:3200,height:1000,background:'linear-gradient(180deg,#6A9D5A 0%,#5E8F50 100%)'}} />`. Your MakeSense Short had 30% empty beige at the bottom.
- In vertical frames, characters stand in the **middle of the phone screen**, big. Never one small table strip at the bottom with an empty wall on top (Family Dinner).
- When the camera zooms out, the world must be wider than the view (extra sky and ground divs), so no beige edges (Feast).
- Don't put `filter: url(#paper)` on huge HTML divs every frame (slow). Use it on SVG pieces.

---

## 8. Story recipes
**5-min main episode:**
1. Cold open in the first 2 s: a funny or surprising visual (no talking intro, no "CHAPTER 1" card).
2. The problem by 0:30, and the title character on screen in the first 10 s.
3. 3 set pieces / attempts that go wrong, each bigger and funnier, with a joke every 10–15 s.
4. A low point, then a clever solution from the characters (Turtel's patience, Zip's speed, Mango's tricks).
5. The payoff, then a button joke at the very end.

**Short:** funny in the first 1–2 s, one idea, 12–20 shots, a punchline in the last 2 s, loop to the start if possible. Every gag must be **visible**, not only said. Never promise things in the title or description that are not in the video ("flesh-eating monster 🦖" was not in the Shadow video).

---

## 9. Still-frame check (REQUIRED before every render)
**First run the automatic checker:** `node tools/check-video.mjs <folder>`. Every ❌ FAIL must be fixed. Then do the still check below (the checker cannot see faces or stacking).

```
npx remotion bundle src/index.ts --out-dir=bundle
node stills.mjs <Comp> out/<dir> 0.35 <one frame per shot...>
(copy the stills to 000.png, 001.png… then)
node_modules/ffmpeg-static/ffmpeg.exe -i seq/%03d.png -vf "scale=270:-1,tile=6x3" -frames:v 1 out/sheet.png
```
Open `sheet.png` and check **every** frame:
- [ ] Every character who should be in the shot is there, in the right place (not missing, not at the top-left corner).
- [ ] The face of whoever speaks is in frame and not cut by an edge.
- [ ] No text over a face; no label over the captions; no text cut off at an edge; no mirrored text; no empty emoji boxes.
- [ ] Characters face the right way.
- [ ] No big empty areas (beige, wall, grass).
- [ ] The gag of that moment is visible.
- [ ] Props are in the right place (in hands, on the table, not floating).

Fix the problems, re-bundle, and check again. Only then render.

---

## 10. Thumbnails
- **Main (1920×1080 → 1280×720 JPEG):** one or two characters big with a strong emotion, 1–3 big words on a coloured paper tag (Bricolage 800, like `SHORTCUT?!`), text never over a face, high contrast. See `Waterfall2Thumb` and `WifiDiedThumb`.
- **Short (1080×1920 → 720×1280 JPEG):** vertical. The face and 2–4 words go in the middle (15%–70% of the height), away from the bottom 25% and the right edge (YouTube buttons). See `WifiThumb`, `SlothThumb`, `SlowThumb`.
- Render: `npx remotion still bundle <Thumb> "<day folder>/<name>-thumbnail.jpg" --image-format=jpeg --scale=0.6667`. Open it and check it.

---

## 11. Files, folders and working next to Claude
- Work only in `C:\TurtelThingsStudio\jungle-engine`. **The OneDrive engine (`C:\Users\Mitul\OneDrive\Desktop\Turtel Things Studio`) is old** (different Turtel colours, 12 fps characters, its own camera/captions). Don't use its code or rules (`rule.md`, `README.md` there are outdated).
- **Before you start a day, claim it:** in the calendar Status column of `CONTENT-PLAN-v2.md`, write `IN PROGRESS – Antigravity`. If it says `IN PROGRESS – Claude` or `✅ made`, don't touch that day or its folders (`jungle-engine/<name>/`, `src/<name>/`). On 27 Nov you edited Claude's in-progress `wifimain` files; never do that again.
- **Own bundle folder (required):** two agents bundling into the same `bundle/` folder delete each other's work (it happened on 27 Nov). Claude uses `bundle-claude`, Antigravity uses `bundle-antigravity`: `npx remotion bundle src/index.ts --out-dir=bundle-antigravity`, then `BUNDLE=bundle-antigravity node stills.mjs ...` and `BUNDLE=bundle-antigravity ./render-video.sh ...` (both scripts read the BUNDLE setting). Never bundle into `bundle/` while the other agent may be working.
- Shared files (`characters.tsx`, `props.tsx`, `props2.tsx`, `upgrade.tsx`, `paper.tsx`, `jungle.tsx`, `Captions.tsx`, `Short1.tsx`): add new props only in a backward-compatible way, and say so in your report.
- **One folder per day:** `C:\TurtelThingsStudio\Videos\NN - Ddd DD Mon - Title (Main + Short)` with the main .mp4, the Short .mp4, two JPEG thumbnails and ONE upload-details .md. Nothing loose in the root. Don't make duplicate files (`rule.md` = `rules.md`). Delete your test scripts when done (ask before deleting anything that isn't yours).
- Upload text format: copy `Videos/15 - Sat 28 Nov - Short - The Jungle Wi-Fi Is Down/Short-Wifi-Down-upload-details.md`. Title, description, tags and pinned comment each in a code block. **Only true facts** about the file: say mono/stereo, size and length only after checking with ffmpeg. Chapters must match the real scene start times (your Feast chapters were wrong).
- Never call the style "stop-motion"; it is paper-cutout animation.

---

## 12. Your report after each day (send this to the owner)
1. What you made (titles, lengths, folder).
2. The number of shots in each video and the talking %.
3. The still-sheet paths you checked and what you fixed.
4. Any change to shared files.
5. That ffmpeg confirms 1920×1080 / 1080×1920, stereo, the right duration.

---

## 13. Review of your Sun 29 + Mon 30 episodes (Claude, Sun 29 Nov)

**Better than before (keep doing this):**
- Right sizes, exact 5:00, stereo sound, vertical Short covers.
- No overlapping voice lines, talking about 50%, 6 speakers.
- `<g>` now only inside `<svg>`.
- You used the WORK-BOARD, and filed one folder per day with combined upload texts.

**Still wrong. Fix these in every new video:**
1. **Characters stacked on top of each other.**
   - In both episodes Ellie's body is drawn over Turtel, and Zip stands inside Turtel's shell or in front of his face.
   - Turtel (the main character) often has his face hidden behind Ellie, or behind sunglasses for most of the video.
   - Rule: keep **at least 200 px between character centres** at scale 0.6 (more for Ellie). **No face may be covered** by another character or a prop, and the speaker's face must always be fully visible.
   - Plan positions on paper first: one x position per character per scene.
2. **Swimming Race: only 37 camera shots in 5:00** (rule: 80–110). The whole race happens on one riverbank strip, and most frames show the cast standing at the bank instead of racing.
   - Show the action: swimmers moving across the screen, splashes, close-ups of each racer, and a new place every 20–30 s (start line, rapids, lily pads, waterfall, finish).
3. **Zip's Slowest Day: flat background.** The first ~3.5 min is one flat dark-green wall with dark circles and a flat green floor, with no paper jungle.
   - Use the shared backgrounds (`JungleMorning` + `Ground`, or your own detailed ones like `Waterfall2.tsx`), with trees, plants, flowers and light.
   - A flat colour wall is an empty background.
4. **Washed-out frames:** some frames in both episodes are covered by a strong white or pale overlay for a long time.
   - A cut flash may last only ~0.1–0.3 s at about 0.3 opacity.
5. **Facts:** "longer than even dolphins!" in the Swimming Race description is not confirmed by trusted sources.
   - Only write facts you checked with 2 trusted sources. For the sloth fact, write "up to 40 minutes".
6. **Thumbnails:**
   - The 🏊 emoji renders as a broken icon in the Swimming Race thumbnail (test emojis in a still).
   - The carrot floats in mid-air in the Slowest Day thumbnail (props must be held or rest on something).
7. **Small one:** the Take It Slow Short is 34 s, not 33 s. Check durations with ffmpeg before writing them.
