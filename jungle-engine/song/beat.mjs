// Shared 120 BPM Jungle Pop Anthem Synthesizer + Beat-Locked Voice Fitter
// Used by both song/build.mjs (Main 5:00) and songshort/build.mjs (Short 40s).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import {kokoroTTS} from '../tools/tts-kokoro.mjs';

export const BPM = 120;
export const BEAT = 60 / BPM; // 0.5 s per beat (exact 15 frames @ 30fps)
export const BAR = BEAT * 4;  // 2.0 s per bar (exact 60 frames @ 30fps)

export function decodeWavMono(file, SR = 48000) {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 26});
  if (r.status !== 0) throw new Error(`ffmpeg decode failed: ${file}`);
  return new Float32Array(new Uint8Array(r.stdout).buffer);
}

// Generate or load Kokoro voice line, nudging slightly with atempo if needed so it fits its bar pocket cleanly.
export async function fitVoiceLine({dir, who, text, maxDur, SR = 48000}) {
  const res = await kokoroTTS({dir, who, text, withRhubarb: true});
  const pcmRaw = decodeWavMono(res.wavFile, SR);
  const rawDur = pcmRaw.length / SR;
  if (!maxDur || rawDur <= maxDur) {
    return {pcm: pcmRaw, dur: rawDur, words: res.words, mouths: res.mouths, tempo: 1};
  }
  const tempo = Math.min(1.25, +(rawDur / maxDur).toFixed(4));
  const fitWav = path.join(dir, 'fitted.wav');
  const fitMeta = path.join(dir, 'fitted.json');
  if (fs.existsSync(fitWav) && fs.existsSync(fitMeta)) {
    const m = JSON.parse(fs.readFileSync(fitMeta, 'utf8'));
    if (Math.abs(m.tempo - tempo) < 0.005) {
      const pcm = decodeWavMono(fitWav, SR);
      return {pcm, dur: pcm.length / SR, words: m.words, mouths: m.mouths, tempo};
    }
  }
  const r = spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', res.wavFile, '-filter:a', `atempo=${tempo}`, '-ar', String(SR), fitWav]);
  if (r.status !== 0) {
    return {pcm: pcmRaw, dur: rawDur, words: res.words, mouths: res.mouths, tempo: 1};
  }
  const pcm = decodeWavMono(fitWav, SR);
  const scale = 1 / tempo;
  const words = res.words.map((w) => ({w: w.w, s: +(w.s * scale).toFixed(3), e: +(w.e * scale).toFixed(3)}));
  const mouths = res.mouths.map((m) => ({v: m.v, s: +(m.s * scale).toFixed(3), e: +(m.e * scale).toFixed(3)}));
  fs.writeFileSync(fitMeta, JSON.stringify({tempo, words, mouths}));
  return {pcm, dur: pcm.length / SR, words, mouths, tempo};
}

// ---- 120 BPM Afro-Tropical Jungle Pop Synth ----
export function buildJungleBeatTrack({duration, sections, SR = 48000}) {
  const N = Math.ceil(duration * SR);
  const out = new Float32Array(N);
  let seed = 42;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  const put = (a, atSec, g = 1) => {
    const o = Math.round(atSec * SR);
    for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) out[o + i] += a[i] * g;
  };
  const gen = (sec, fn) => {
    const b = new Float32Array(Math.round(sec * SR));
    for (let i = 0; i < b.length; i++) b[i] = fn(i / SR, i);
    return b;
  };

  // Pre-baked crisp drums & percussion
  const kickBuf = (() => {
    let ph = 0;
    return gen(0.38, (x) => {
      const freq = 46 + 130 * Math.exp(-x / 0.024);
      ph += freq / SR;
      const body = Math.sin(2 * Math.PI * ph) * Math.exp(-x / 0.16);
      const click = Math.sin(2 * Math.PI * 1600 * x) * Math.exp(-x / 0.004) * 0.45;
      return Math.tanh((body + click) * 1.35) * 0.9;
    });
  })();

  const clapBuf = (() => {
    let hp = 0;
    return gen(0.24, (x) => {
      const n = rnd();
      hp = n - 0.72 * hp;
      const flam =
        (x < 0.015 ? 0.55 : 0) +
        (x >= 0.012 && x < 0.03 ? 0.65 : 0) +
        Math.exp(-Math.max(0, x - 0.022) / 0.055);
      const snap = Math.sin(2 * Math.PI * 195 * x) * Math.exp(-x / 0.035) * 0.4;
      return (hp * 0.55 * flam + snap) * Math.min(1, x / 0.002);
    });
  })();

  const hatClosed = (() => {
    let prev = 0;
    return gen(0.06, (x) => {
      const n = rnd();
      const hp = n - 0.88 * prev;
      prev = n;
      return hp * Math.exp(-x / 0.016) * 0.35;
    });
  })();

  const hatOpen = (() => {
    let prev = 0;
    return gen(0.18, (x) => {
      const n = rnd();
      const hp = n - 0.85 * prev;
      prev = n;
      return hp * Math.exp(-x / 0.07) * 0.3;
    });
  })();

  const shakerBuf = gen(0.07, (x) => rnd() * Math.sin(Math.PI * x / 0.07) * 0.18);

  const conga = (midi) => {
    const f = mtof(midi);
    let ph = 0;
    return gen(0.18, (x) => {
      ph += (f * (1 + 0.35 * Math.exp(-x / 0.014))) / SR;
      return Math.sin(2 * Math.PI * ph) * Math.exp(-x / 0.065) * 0.55;
    });
  };
  const congaHi = conga(67);
  const congaLo = conga(60);

  const crashBuf = (() => {
    let lp = 0;
    return gen(1.4, (x) => {
      const n = rnd();
      lp = lp * 0.45 + n * 0.55;
      return (n - lp * 0.5) * Math.exp(-x / 0.52) * Math.min(1, x / 0.005) * 0.42;
    });
  })();

  const marimba = (midi, d = 0.55) => {
    const f = mtof(midi);
    return gen(d, (x) => {
      const env = Math.exp(-x / 0.24) * Math.min(1, x / 0.002);
      const s = Math.sin(2 * Math.PI * f * x) + 0.32 * Math.sin(2 * Math.PI * 3.98 * f * x) * Math.exp(-x / 0.045);
      return s * env * 0.55;
    });
  };

  const xylo = (midi, d = 0.28) => {
    const f = mtof(midi);
    return gen(d, (x) =>
      (Math.sin(2 * Math.PI * f * x) + 0.45 * Math.sin(2 * Math.PI * 3.01 * f * x) * Math.exp(-x / 0.03)) *
      Math.exp(-x / 0.12) * Math.min(1, x / 0.001) * 0.45
    );
  };

  const pluck = (midi, d = 0.65) => {
    const f = mtof(midi);
    const len = Math.max(8, Math.round(SR / f));
    const ring = new Float32Array(len);
    for (let i = 0; i < len; i++) ring[i] = rnd();
    const b = new Float32Array(Math.round(d * SR));
    let p = 0;
    for (let i = 0; i < b.length; i++) {
      const a = ring[p], c = ring[(p + 1) % len];
      ring[p] = (a + c) * 0.497;
      b[i] = a;
      p = (p + 1) % len;
    }
    return b;
  };

  const strum = (notes, d = 0.6, g = 0.16) => {
    const b = new Float32Array(Math.round((d + 0.08) * SR));
    notes.forEach((m, idx) => {
      const s = pluck(m, d);
      const off = Math.round(idx * 0.012 * SR);
      for (let i = 0; i < s.length && off + i < b.length; i++) b[off + i] += s[i] * g;
    });
    return b;
  };

  const bassNote = (midi, d = 0.42) => {
    const f = mtof(midi);
    let lp = 0;
    return gen(d, (x) => {
      const raw = 0.72 * Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(2 * Math.PI * 2 * f * x) * Math.exp(-x / 0.14);
      const k = 1 - Math.exp(-2 * Math.PI * (340 + 480 * Math.exp(-x / 0.09)) / SR);
      lp += k * (raw - lp);
      const env = Math.min(1, x / 0.006) * Math.min(1, Math.max(0, d - x) / 0.035);
      return lp * env * 0.78;
    });
  };

  const hornStab = (notes, d = 0.36) =>
    gen(d, (x) => {
      let s = 0;
      for (const m of notes) {
        const f = mtof(m);
        s += Math.sin(2 * Math.PI * f * x) + 0.45 * Math.sin(4 * Math.PI * f * x) + 0.22 * Math.sin(6 * Math.PI * f * x);
      }
      const env = Math.min(1, x / 0.015) * Math.exp(-x / 0.18);
      return (s / notes.length) * env * 0.36;
    });

  const tubaNote = (midi, d = 0.85) => {
    const f = mtof(midi);
    let ph = 0, lp = 0;
    return gen(d, (x) => {
      ph += f / SR;
      const saw = 2 * (ph % 1) - 1;
      const k = 1 - Math.exp(-2 * Math.PI * 420 / SR);
      lp += k * (saw - lp);
      return lp * Math.min(1, x / 0.03) * Math.min(1, Math.max(0, d - x) / 0.15) * 0.75;
    });
  };

  const riserBuf = gen(1.8, (x) => {
    const k = x / 1.8;
    const sweep = Math.sin(2 * Math.PI * (220 + 1300 * k * k) * x) * 0.22;
    return (rnd() * 0.24 + sweep) * Math.pow(k, 1.8) * Math.min(1, (1.8 - x) / 0.04);
  });

  // Chord progressions (root bass midi, chord midi array)
  const PROG_MAJOR = [
    {bass: 36, chord: [60, 64, 67, 72]}, // C
    {bass: 43, chord: [59, 62, 67, 71]}, // G
    {bass: 45, chord: [60, 64, 69, 72]}, // Am
    {bass: 41, chord: [60, 65, 69, 72]}, // F
  ];
  const PROG_BRIDGE = [
    {bass: 45, chord: [60, 64, 69, 72]}, // Am
    {bass: 41, chord: [60, 65, 69, 72]}, // F
    {bass: 38, chord: [62, 65, 69, 74]}, // Dm
    {bass: 43, chord: [59, 62, 65, 71]}, // G7
  ];

  // Infectious 4-bar marimba lead hook (in 8th notes relative to bar, transposed by `semi`)
  const HOOK_PATTERN = [
    [0.0, 79], [0.5, 76], [1.0, 79], [1.5, 84], [2.25, 81], [3.0, 79], [3.5, 76],
    [4.0, 74], [4.5, 76], [5.0, 79], [5.75, 76], [6.5, 72], [7.25, 74],
    [8.0, 79], [8.5, 76], [9.0, 79], [9.5, 84], [10.25, 81], [11.0, 79], [11.5, 76],
    [12.0, 77], [12.5, 81], [13.0, 79], [13.5, 76], [14.0, 74], [14.5, 76], [15.0, 72],
  ];

  const totalBars = Math.floor(duration / BAR);
  const styleAt = (sec) => {
    for (const s of sections) if (sec >= s.start && sec < s.end) return s;
    return {style: 'drop', keyShift: 0};
  };

  for (let bar = 0; bar < totalBars; bar++) {
    const bt0 = bar * BAR;
    const sec = styleAt(bt0 + 0.05);
    const style = sec.style || 'drop';
    if (style === 'mute') continue;

    const shift = sec.keyShift || 0;
    const prog = style === 'bridge' ? PROG_BRIDGE : PROG_MAJOR;
    const {bass, chord} = prog[bar % prog.length];
    const nextSec = styleAt(bt0 + BAR + 0.05);
    const isDropStart = bar === 0 || style !== styleAt(Math.max(0, bt0 - 0.1)).style;
    const isPreDrop = (nextSec.style === 'drop' || nextSec.style === 'finale') && nextSec.style !== style;

    // Snooze comedy half-time breakdown!
    if (style === 'snooze') {
      put(tubaNote(bass - 12 + shift, 0.9), bt0, 0.65);
      put(clapBuf, bt0 + 2 * BEAT, 0.25);
      put(shakerBuf, bt0 + 1 * BEAT, 0.15);
      put(shakerBuf, bt0 + 3 * BEAT, 0.15);
      if (isPreDrop) put(riserBuf, bt0 + 0.2, 0.75);
      continue;
    }

    if (isDropStart && (style === 'drop' || style === 'finale')) {
      put(crashBuf, bt0, 0.7);
      put(hornStab(chord.map((c) => c + shift), 0.45), bt0, 0.7);
    }

    // 4-on-the-floor kick + claps on 2 & 4
    for (let b = 0; b < 4; b++) {
      const tBeat = bt0 + b * BEAT;
      if (style !== 'count' || b === 0 || b === 2) put(kickBuf, tBeat, style === 'drop' || style === 'finale' ? 0.95 : 0.78);
      if (b % 2 === 1 && style !== 'count') put(clapBuf, tBeat, style === 'drop' || style === 'finale' ? 0.75 : 0.56);
      if (style !== 'count') {
        put(hatClosed, tBeat, 0.34);
        put(hatClosed, tBeat + 0.25 * BEAT, 0.22);
        put(hatOpen, tBeat + 0.5 * BEAT, style === 'drop' || style === 'finale' ? 0.45 : 0.28);
        put(hatClosed, tBeat + 0.75 * BEAT, 0.24);
      }
    }

    // Afro-tropical shakers & congas
    for (const sOff of [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5]) put(shakerBuf, bt0 + sOff * BEAT, 0.35);
    put(congaHi, bt0 + 0.75 * BEAT, 0.35);
    put(congaLo, bt0 + 1.5 * BEAT, 0.35);
    put(congaHi, bt0 + 2.75 * BEAT, 0.32);

    // Syncopated groovy pop bassline
    if (style !== 'count') {
      const bRoot = bass + shift;
      const bOct = bRoot + 12;
      for (const [bOff, m, d, g] of [
        [0, bRoot, 0.34, 0.85],
        [0.75, bOct, 0.24, 0.62],
        [1.5, bRoot, 0.24, 0.72],
        [2.0, bRoot, 0.34, 0.82],
        [2.75, bOct, 0.22, 0.58],
        [3.5, bRoot + 7, 0.22, 0.65],
      ]) {
        put(bassNote(m, d), bt0 + bOff * BEAT, g);
      }
    }

    // Bright ukulele syncopation
    const trChord = chord.map((c) => c + shift);
    for (const uOff of [0, 0.75, 1.5, 2.5, 3.25]) {
      put(strum(trChord, 0.45, style === 'drop' || style === 'finale' ? 0.24 : 0.16), bt0 + uOff * BEAT, 0.9);
    }

    // Catchy Marimba Hook in drop / finale / chorus breaks
    if (style === 'drop' || style === 'finale') {
      const barInFour = bar % 4;
      for (const [hb, hm] of HOOK_PATTERN) {
        if (Math.floor(hb / 4) === barInFour) {
          put(marimba(hm + shift, 0.48), bt0 + (hb % 4) * BEAT, style === 'finale' ? 0.88 : 0.76);
        }
      }
      if (bar % 2 === 1 && style === 'finale') {
        put(hornStab(trChord, 0.28), bt0 + 3.5 * BEAT, 0.65);
      }
    } else if (style === 'zip') {
      // Sparkling xylophone 8th-note run
      const arp = [trChord[0], trChord[1], trChord[2], trChord[3], trChord[2], trChord[1], trChord[3], trChord[0]];
      arp.forEach((m, idx) => put(xylo(m + 12, 0.22), bt0 + idx * 0.5 * BEAT, 0.55));
    }

    // Snare fill & riser leading into big drops
    if (isPreDrop) {
      put(riserBuf, bt0 + 0.2, 0.75);
      for (const sOff of [2.5, 3.0, 3.25, 3.5, 3.75]) put(clapBuf, bt0 + sOff * BEAT, 0.65);
    }
  }

  // Gentle soft-limiter on music bus
  for (let i = 0; i < N; i++) out[i] = Math.tanh(out[i] * 0.75);
  return out;
}
