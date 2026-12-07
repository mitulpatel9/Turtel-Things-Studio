// Background Ambience & Character Footsteps Helper (upgrade B4).
// Generates organic stereo-compatible nature beds + character-specific footsteps from Kenney CC0 + shaped synthesis.
// Usage in build.mjs:
//   import {makeAmbience} from '../tools/ambience.mjs';
//   const amb = makeAmbience(SR);
//   const bed = amb.bed('jungle_day', 30);      // Float32Array mono 30 s
//   const steps = amb.steps('zip', 0.4, 6);     // 6 hop-steps for Zip across time
import {makeSfx} from './sfx.mjs';

export function makeAmbience(SR = 48000, seed0 = 42) {
  const sfx = makeSfx(SR);
  let seed = seed0;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const mk = (dur, fn) => {
    const N = Math.round(dur * SR);
    const out = new Float32Array(N);
    for (let i = 0; i < N; i++) out[i] = fn(i / SR, i);
    return out;
  };

  // Smooth fade-in/out so beds blend seamlessly across scene cuts
  const envelope = (buf, fadeSec = 0.4) => {
    const fn = Math.round(fadeSec * SR);
    for (let i = 0; i < fn && i < buf.length; i++) {
      const k = i / fn;
      buf[i] *= k;
      buf[buf.length - 1 - i] *= k;
    }
    return buf;
  };

  function addBirdChirp(buf, atSec, baseHz = 2400, gain = 0.08) {
    const start = Math.round(atSec * SR);
    const dur = 0.14 + rnd() * 0.12;
    const len = Math.round(dur * SR);
    let ph = 0;
    for (let i = 0; i < len && start + i < buf.length; i++) {
      const k = i / len;
      const f = baseHz + Math.sin(k * Math.PI * 2.2) * 650 + k * 350;
      ph += (2 * Math.PI * f) / SR;
      buf[start + i] += Math.sin(ph) * Math.sin(k * Math.PI) * gain;
    }
  }

  function addCricket(buf, atSec, gain = 0.04) {
    const start = Math.round(atSec * SR);
    const len = Math.round(0.32 * SR);
    for (let i = 0; i < len && start + i < buf.length; i++) {
      const t = i / SR;
      const pulse = Math.pow(Math.max(0, Math.sin(t * Math.PI * 22)), 2);
      buf[start + i] += Math.sin(2 * Math.PI * 4350 * t) * pulse * Math.sin((i / len) * Math.PI) * gain;
    }
  }

  function bed(kind, dur) {
    let lp = 0;
    let lp2 = 0;
    const kWind = 1 - Math.exp((-2 * Math.PI * 340) / SR);
    const kWater = 1 - Math.exp((-2 * Math.PI * 1150) / SR);

    if (kind === 'jungle_day' || kind === 'morning') {
      const b = mk(dur, (t) => {
        const n = rnd() * 2 - 1;
        lp += kWind * (n - lp);
        const breeze = lp * (0.045 + 0.025 * Math.sin(t * 0.7));
        return breeze;
      });
      for (let t = 0.6; t < dur - 0.5; t += 1.4 + rnd() * 2.1) {
        addBirdChirp(b, t, 2100 + rnd() * 1100, 0.045 + rnd() * 0.035);
        if (rnd() > 0.55 && t + 0.25 < dur - 0.3) addBirdChirp(b, t + 0.22, 2500 + rnd() * 900, 0.038);
      }
      return envelope(b);
    }

    if (kind === 'night' || kind === 'jungle_night') {
      const b = mk(dur, (t) => {
        lp += kWind * (rnd() * 2 - 1 - lp);
        return lp * 0.03 * (0.8 + 0.2 * Math.sin(t * 0.5));
      });
      for (let t = 0.2; t < dur - 0.4; t += 0.65 + rnd() * 0.9) addCricket(b, t, 0.035);
      return envelope(b);
    }

    if (kind === 'river' || kind === 'waterfall') {
      const lvl = kind === 'waterfall' ? 0.14 : 0.085;
      const b = mk(dur, (t) => {
        const n = rnd() * 2 - 1;
        lp += kWater * (n - lp);
        lp2 += kWind * (n - lp2);
        return (lp * 0.65 + lp2 * 0.35) * lvl * (0.85 + 0.15 * Math.sin(t * 1.4));
      });
      return envelope(b);
    }

    if (kind === 'rain' || kind === 'storm') {
      const lvl = kind === 'storm' ? 0.15 : 0.095;
      const b = mk(dur, (t) => {
        const n = rnd() * 2 - 1;
        lp += (1 - Math.exp((-2 * Math.PI * 1900) / SR)) * (n - lp);
        return lp * lvl * (0.88 + 0.12 * Math.sin(t * 0.9));
      });
      return envelope(b);
    }

    if (kind === 'winter' || kind === 'snowy' || kind === 'wind') {
      return envelope(
        mk(dur, (t) => {
          const kW = 1 - Math.exp((-2 * Math.PI * (240 + 180 * Math.sin(t * 0.55))) / SR);
          lp += kW * (rnd() * 2 - 1 - lp);
          return lp * (0.09 + 0.05 * Math.sin(t * 0.8));
        }),
      );
    }

    if (kind === 'cave') {
      return envelope(
        mk(dur, (t) => {
          lp += (1 - Math.exp((-2 * Math.PI * 140) / SR)) * (rnd() * 2 - 1 - lp);
          const drip = (t * 0.45) % 1 < 0.03 ? Math.sin(2 * Math.PI * 1450 * ((t * 0.45) % 1)) * 0.03 : 0;
          return lp * 0.06 + drip;
        }),
      );
    }

    // silent/quiet room fallback
    return envelope(mk(dur, () => (rnd() * 2 - 1) * 0.008));
  }

  // Mix character-matched footsteps into an FX buffer across `[from, to]` seconds
  function mixSteps(fxBuf, who, fromSec, toSec, surface = 'grass', gain = 0.25) {
    const tagMap = {grass: 'step_grass', wood: 'step_wood', snow: 'step_snow', stone: 'step_stone', soft: 'step_soft'};
    const tag = tagMap[surface] || 'step_grass';
    const cadence = {zip: 0.22, mango: 0.28, pip: 0.24, turtel: 0.45, ellie: 0.52, hugo: 0.52, leo: 0.36, fifi: 0.34, coco: 0.38, jaya: 0.28, snooze: 0.72}[who] ?? 0.36;
    const gScale = {ellie: 1.5, hugo: 1.5, leo: 1.15, zip: 0.75, pip: 0.6}[who] ?? 1.0;
    let idx = 0;
    for (let t = fromSec; t < toSec - 0.05; t += cadence) {
      const pcm = sfx(tag, idx++);
      const o = Math.round(t * SR);
      const g = gain * gScale;
      for (let i = 0; i < pcm.length && o + i < fxBuf.length; i++) if (o + i >= 0) fxBuf[o + i] += pcm[i] * g;
    }
  }

  return {bed, mixSteps};
}
