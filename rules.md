# Turtel Things Studio: Animation & Production Rules

> **Gold Standard Reference:** YouTube Short `https://youtube.com/shorts/MA1R_moeza4` (`Day1-Short-Slowest-Animal.mp4` / `short1`).
> **Latest Spec:** [CONTENT-PLAN-v2.md](file:///C:/TurtelThingsStudio/CONTENT-PLAN-v2.md) (Shorts-first, story cartoon episodes, and Animation Upgrades Pack).

---

## 1. The Core Paper-Cutout Aesthetic (Unchanged)

* **Never use digital / vector shortcuts:** Every shape group must use `filter="url(#paper${boil})"`, where `useBoil()` cycles seed every 4 frames (line boil).
* **Animate on Twos (15 fps feel):**
  ```ts
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  ```
  Pass `tc` (posterized time) to characters and character props. Camera, background drift, and physics props can use `t` (full 30 fps).
* **Always render `<PaperDefs />` once** at the root of the composition.
* **Paper Finish Layers (Top of Every Composition):**
  1. `<PaperTexture opacity={0.34-0.38} />` (baked `paper.png` in multiply blend).
  2. `<Finish />` (subtle film grain moving every frame + vignette gradient).
  3. Fade in (0.25–0.4s) and fade out (0.5–1.2s) black overlays.
* **Colors:** Always strictly use the channel palette `C` from `src/paper.tsx`.

---

## 2. Animation Upgrades (Required for Every Video)

1. **Cartoon Camera System (Cuts & Reaction Shots):**
   * Cut between **wide**, **medium**, and **face close-ups for reaction shots**.
   * Change shots every **2–4 seconds** in stories.
   * Quick camera zoom on punchlines; screen shake on impacts.
   * *Benchmark:* At least 30% of story shots must be close-up or medium framing.
2. **Character Expression Pack:**
   * Support: `happy`, `angry`, `shocked`, `scared`, `smug`, `embarrassed`, `crying-laughing`.
   * Animate brows, eye shapes, blush cheeks, and sweat drops. Every joke must have a reaction face.
3. **Front-Facing & 3/4 Poses:**
   * Provide front-facing or 3/4 angle poses (especially for Turtel) when addressing the camera directly in vlogs and Shorts.
4. **Gesture Poses:**
   * Characters must be able to: `point`, `facepalm`, `thumbs-up`, `shrug`, `cover eyes`, and stand on hind legs.
5. **Word-Based Lip-Sync:**
   * Don't just flap mouths randomly; map mouth shapes to word phonemes (open, wide, round, closed for M/B/P) using word boundary timings.
6. **Physical Movement (No Sliding!):**
   * **No sliding across the screen:** Zip hops with arc curves, Mango swings/climbs, Ellie stomps.
   * Anticipation before big moves, overshoot after, squash on landings.
7. **Background Library (Varied Locations):**
   * Do not reuse the identical morning jungle for every scene.
   * Build episode-specific backgrounds: river, beach, cave, market, night jungle, rainy jungle, treehouse interior, mountain peak.
8. **Show, Don't Tell (Fewer Labels):**
   * Let facial expressions, physical acting, and sound tell the joke.
   * **Limit:** Max 1 text label per 20 seconds (outside captions).
9. **Shorts Designed for Vertical (9:16):**
   * Characters are framed big and close in the center of the mobile screen.
   * Avoid shrinking characters into a tiny horizontal strip with empty grass bands.
10. **Cartoon Timing Effects:**
    * Smear frames on rapid motions, impact white flashes, dust puffs, sweat drops, and motion lines.

---

## 3. Comedic Story Structure (Long Videos: 3–5 min)

* **0:00–0:05:** Visual hook first (surprise/gag), no talking intro.
* **By 0:30:** Problem clearly established.
* **3 escalating attempts** that go wrong, with a joke every 10–15 seconds.
* **Low point & clever solution** that matches character personalities.
* **Payoff + final button joke**, then end card.
* **Talking under 50% of the duration.** At least 3 characters speak. No line longer than ~6 seconds.

---

## 4. Pre-Flight Quality Checklist

* [ ] At least 30% of shots are medium shots or close-up reaction shots.
* [ ] Every punchline has a corresponding character reaction face.
* [ ] Zero sliding—all character translations have hop/walk/crawl cycles with squash & stretch.
* [ ] No more than 1 text label per 20s (besides captions).
* [ ] Check stills inspected across all key cues before rendering.
* [ ] Render one heavy job at a time using `render-video.sh`.
