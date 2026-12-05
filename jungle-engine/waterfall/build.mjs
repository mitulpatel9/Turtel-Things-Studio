// Turtel and the Lost Waterfall Special: TTS -> fixed-length timeline (exactly 300 s) -> SFX + music -> mix.
// Run from jungle-engine/: node waterfall/build.mjs
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('waterfall/script.json', 'utf8'));
const SR = 48000, OUT = 'public/waterfall';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/waterfall', {recursive: true});
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

async function tts(dir, voice, opts, text) {
  if (fs.existsSync(`${dir}/audio.mp3`) && fs.existsSync(`${dir}/metadata.json`)) return;
  fs.mkdirSync(dir, {recursive: true});
  for (let a = 1; a <= 6; a++) {
    const t = new MsEdgeTTS();
    try {
      await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {wordBoundaryEnabled: true});
      await t.toFile(dir, text, opts);
      t.close();
      return;
    } catch (e) {
      t.close();
      console.warn('  retry', a, e.message);
      await new Promise((r) => setTimeout(r, 1500 * a));
    }
  }
  throw new Error('TTS failed ' + text);
}

const decode = (f) =>
  new Float32Array(
    new Uint8Array(
      spawnSync(ffmpeg, ['-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {
        maxBuffer: 1 << 28,
      }).stdout,
    ).buffer,
  );

const trim = (a) => {
  let e = a.length - 1;
  while (e > 0 && Math.abs(a[e]) < 0.01) e--;
  return a.subarray(0, Math.min(a.length, e + Math.round(0.08 * SR)));
};

console.log('--- Generating Dialogue & Timing for Waterfall Episode ---');
let t0 = 0;
const scenes = [], lines = [], words = [], pcms = [];
for (const sc of S.scenes) {
  const start = t0;
  for (const [who, text, at] of sc.lines) {
    const [voice, opts] = S.voices[who];
    const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
    await tts(dir, voice, opts, text);
    const pcm = trim(decode(`${dir}/audio.mp3`));
    const s = start + at, e = s + pcm.length / SR;
    if (e > start + sc.dur) {
      console.warn(`WARN line runs past scene end: ${sc.id} "${text}" by ${(e - start - sc.dur).toFixed(2)}s`);
    }
    const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8'));
    for (const m of meta.Metadata.filter((m) => m.Type === 'WordBoundary')) {
      const w = m.Data.text.Text;
      if (!/[A-Za-z0-9]/.test(w)) continue;
      words.push({
        w,
        n: norm(w),
        who,
        s: +(s + m.Data.Offset / 1e7).toFixed(3),
        e: +(s + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3),
      });
    }
    lines.push({scene: sc.id, who, text, s: +s.toFixed(3), e: +e.toFixed(3)});
    pcms.push({t: s, pcm, who});
    console.log(who.padEnd(7), s.toFixed(1), '->', e.toFixed(2), text);
  }
  scenes.push({id: sc.id, start, end: start + sc.dur});
  t0 += sc.dur;
}
words.sort((a, b) => a.s - b.s);

const duration = t0;
const SC = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
fs.writeFileSync('src/waterfall/tl.json', JSON.stringify({duration, scenes, lines, words, SC}, null, 2));
console.log('Total duration:', duration, 's | Total lines:', lines.length);

// ---------- mix ----------
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N);
for (const p of pcms) {
  const o = Math.round(p.t * SR);
  const g = p.who === 'turtel' ? 1 : 0.95;
  for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i] * g;
}
let pk = 0;
for (const v of voice) pk = Math.max(pk, Math.abs(v));
if (pk > 0) {
  for (let i = 0; i < N; i++) voice[i] *= 0.82 / pk;
}

let seed = 88;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => {
  const a = new Float32Array(Math.round(d * SR));
  for (let i = 0; i < a.length; i++) a[i] = fn(i / SR, i);
  return a;
};
const lpNoise = (d, fc0, fc1, env, g = 1) => {
  let l = 0;
  return mk(d, (x) => {
    const p = x / d, fc = fc0 + (fc1 - fc0) * p, k = 1 - Math.exp((-2 * Math.PI * fc) / SR);
    l += k * (rnd() * 2 - 1 - l);
    return l * env(p, x) * g;
  });
};
const tone = (d, f0, f1, tau, g) => {
  let ph = 0;
  return mk(d, (x) => {
    const p = x / d, f = f0 + (f1 - f0) * p;
    ph += (2 * Math.PI * f) / SR;
    return Math.sin(ph) * Math.exp(-x / tau) * g;
  });
};

const FX = {
  swish: lpNoise(0.5, 600, 3200, (p) => Math.sin(Math.PI * p) ** 2, 1.1),
  whoosh: lpNoise(0.75, 300, 4800, (p) => Math.sin(Math.PI * p) ** 2, 1.3),
  splash: lpNoise(0.65, 800, 2200, (p) => Math.exp(-p * 4) * (0.6 + 0.4 * Math.sin(p * 20)), 1.2),
  splat: mk(0.4, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.06) * 0.7 + Math.sin(2 * Math.PI * 140 * x) * Math.exp(-x / 0.12) * 0.5),
  rustle: mk(0.35, (x) => (rnd() * 2 - 1) * (rnd() < 0.3 ? 1 : 0.2) * Math.exp(-x / 0.09) * 0.4),
  pop: tone(0.12, 900, 300, 0.035, 0.55),
  crack: mk(0.25, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.02) * 0.8),
  chime: mk(2.2, (x) => [523, 659, 784, 1046].reduce((a, f, i) => a + (x > i * 0.12 ? Math.sin(2 * Math.PI * f * (x - i * 0.12)) * Math.exp(-(x - i * 0.12) / 0.8) : 0), 0) * 0.15),
  harp: mk(3.0, (x) => [440, 554, 659, 880, 1108, 1318].reduce((a, f, i) => a + (x > i * 0.09 ? Math.sin(2 * Math.PI * f * (x - i * 0.09)) * Math.exp(-(x - i * 0.09) / 0.9) : 0), 0) * 0.12),
  snore: mk(1.4, (x) => {
    const saw = 2 * (((x * 60 + Math.sin(x * 12) * 20) % 1) - 0.5);
    return saw * Math.sin(Math.PI * (x / 1.4)) * 0.22;
  }),
  thud: (() => {
    let ph = 0;
    return mk(0.45, (x) => {
      ph += (2 * Math.PI * (45 + 75 * Math.exp(-x / 0.06))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.14) * 0.8;
    });
  })(),
  ding: mk(1.0, (x) => (Math.sin(2 * Math.PI * 2093 * x) + 0.3 * Math.sin(2 * Math.PI * 4186 * x)) * Math.exp(-x / 0.25) * 0.35),
};

const fx = new Float32Array(N);
const add = (name, at, g = 1) => {
  const a = FX[name];
  if (!a) return;
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) fx[o + i] += a[i] * g;
};

// SFX cue sheet matching the animation beats
const S0 = SC;
const cue = [
  // Scene 1 intro_legend
  ['intro_legend', 1.0, 'swish', 0.8],
  ['intro_legend', 9.0, 'whoosh', 1.3],
  ['intro_legend', 9.4, 'thud', 0.9],
  ['intro_legend', 24.0, 'whoosh', 1.4],

  // Scene 2 river_rapids
  ['river_rapids', 1.0, 'swish', 0.7],
  ['river_rapids', 10.0, 'whoosh', 1.0],
  ['river_rapids', 14.5, 'splash', 1.4],
  ['river_rapids', 16.5, 'splat', 1.2],
  ['river_rapids', 22.0, 'pop', 0.7],

  // Scene 3 shortcut_peril
  ['shortcut_peril', 1.0, 'pop', 0.8],
  ['shortcut_peril', 14.0, 'whoosh', 1.2],
  ['shortcut_peril', 17.5, 'rustle', 1.1],
  ['shortcut_peril', 19.0, 'whoosh', 1.3],

  // Scene 4 echo_cave
  ['echo_cave', 1.5, 'chime', 0.8],
  ['echo_cave', 9.0, 'whoosh', 0.7],
  ['echo_cave', 15.0, 'snore', 1.3],
  ['echo_cave', 22.5, 'chime', 0.9],

  // Scene 5 cave_tunnels
  ['cave_tunnels', 1.0, 'snore', 1.0],
  ['cave_tunnels', 7.0, 'whoosh', 0.8],
  ['cave_tunnels', 16.5, 'whoosh', 0.9],

  // Scene 6 foggy_toll
  ['foggy_toll', 1.0, 'swish', 0.8],
  ['foggy_toll', 14.0, 'pop', 1.0],
  ['foggy_toll', 14.2, 'ding', 0.8],

  // Scene 7 rapids_danger
  ['rapids_danger', 1.0, 'splash', 0.9],
  ['rapids_danger', 7.5, 'whoosh', 1.3],
  ['rapids_danger', 16.0, 'crack', 1.3],
  ['rapids_danger', 16.4, 'splash', 1.5],
  ['rapids_danger', 22.0, 'splash', 1.2],

  // Scene 8 turtle_rescue
  ['turtle_rescue', 1.0, 'splash', 1.0],
  ['turtle_rescue', 7.0, 'swish', 0.9],
  ['turtle_rescue', 21.5, 'whoosh', 1.2],
  ['turtle_rescue', 22.2, 'thud', 1.1],
  ['turtle_rescue', 28.0, 'pop', 0.8],

  // Scene 9 grotto_reveal
  ['grotto_reveal', 1.0, 'harp', 1.3],
  ['grotto_reveal', 5.5, 'chime', 1.2],
  ['grotto_reveal', 14.0, 'splash', 0.8],

  // Scene 10 golden_harvest
  ['golden_harvest', 1.0, 'chime', 0.9],
  ['golden_harvest', 18.0, 'pop', 0.8],

  // Scene 11 outro_loop
  ['outro_loop', 1.0, 'swish', 0.7],
  ['outro_loop', 5.5, 'whoosh', 1.5],
  ['outro_loop', 9.5, 'splat', 1.1],
  ['outro_loop', 14.0, 'ding', 0.9],
];
for (const [scn, off, name, g] of cue) add(name, S0[scn] + off, g);

// ---------- Continuous ambient river & waterfall rushing layer ----------
const ambientRush = lpNoise(duration, 350, 1800, (p) => {
  // Louder during rapids and waterfall climax (t: 25-55s and 165-240s)
  const t = p * duration;
  if ((t >= 25 && t <= 55) || (t >= 165 && t <= 240)) return 0.22;
  return 0.08;
}, 0.6);
for (let i = 0; i < N && i < ambientRush.length; i++) fx[i] += ambientRush[i];

// ---------- Adventure Orchestral Music ----------
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const put = (t, a, fn, d) => {
  const o = Math.round(t * SR), L = Math.round(d * SR);
  for (let i = 0; i < L && o + i < N; i++) if (o + i >= 0) music[o + i] += fn(i / SR, i) * a;
};

const pizz = (t, m, a) =>
  put(t, a, (x) => {
    const f = mtof(m);
    return (Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.2);
  }, 0.55);

const marimba = (t, m, a) =>
  put(t, a, (x) => {
    const f = mtof(m);
    return (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(3 * Math.PI * f * x)) * Math.exp(-x / 0.14);
  }, 0.35);

const horn = (t, m, a, d = 1.0) =>
  put(t, a, (x) => {
    const f = mtof(m);
    return (Math.sin(2 * Math.PI * f * x) + 0.4 * Math.sin(4 * Math.PI * f * x) + 0.2 * Math.sin(6 * Math.PI * f * x)) * Math.sin(Math.PI * Math.min(1, x / d));
  }, d);

const kick = (t, a) => {
  let ph = 0;
  put(t, a, (x) => {
    ph += (2 * Math.PI * (48 + 80 * Math.exp(-x / 0.03))) / SR;
    return Math.sin(ph) * Math.exp(-x / 0.16);
  }, 0.3);
};
const snare = (t, a) => put(t, a, (x) => ((rnd() * 2 - 1) * 0.4 + Math.sin(2 * Math.PI * 180 * x) * 0.2) * Math.exp(-x / 0.07), 0.18);
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.04);

// Composition loop across the 300 seconds
const bpm = 114;
const bt = 60 / bpm;
const chAdv = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]]; // C - F - G - C
const chCave = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [57, 60, 64]]; // Am - F - G - Am
const chDanger = [[57, 60, 63], [58, 62, 65], [57, 60, 63], [52, 56, 59]]; // Tension chords
const chGrotto = [[60, 64, 67, 71], [65, 69, 72, 76], [67, 71, 74, 77], [60, 64, 67, 72]]; // Lush Major 7th

for (let k = 0; k * bt < duration; k++) {
  const t = k * bt;
  let ch = chAdv;
  let isDanger = false;
  let isCave = false;
  let isGrotto = false;

  if (t >= S0.echo_cave && t < S0.foggy_toll) {
    ch = chCave;
    isCave = true;
  } else if (t >= S0.rapids_danger && t < S0.grotto_reveal) {
    ch = chDanger;
    isDanger = true;
  } else if (t >= S0.grotto_reveal && t < S0.outro_loop) {
    ch = chGrotto;
    isGrotto = true;
  }

  const chord = ch[Math.floor(k / 4) % ch.length];
  const root = chord[0] - 12;

  // Bass
  pizz(t, root, 0.12);
  pizz(t + bt / 2, chord[1], 0.07);

  // Lead / Melody accents
  if (!isCave) {
    if (k % 2 === 0) marimba(t, chord[2] + 12, 0.08);
  } else {
    // Eerie cave chime every 4 beats
    if (k % 4 === 0) marimba(t, chord[0] + 24, 0.09);
  }

  if (isGrotto && k % 4 === 0) {
    horn(t, chord[0] + 12, 0.08, bt * 3);
  }

  // Percussion
  if (isDanger) {
    // Galloping tension percussion
    kick(t, 0.35);
    kick(t + bt / 2, 0.25);
    snare(t + bt / 2, 0.18);
    hat(t + bt / 4, 0.06);
    hat(t + (3 * bt) / 4, 0.06);
  } else {
    kick(t, k % 2 === 0 ? 0.28 : 0.08);
    if (k % 2 === 1) snare(t, 0.12);
    hat(t + bt / 2, 0.035);
  }
}

// Duck music under dialogue lines
for (const p of pcms) {
  const s = Math.max(0, Math.round((p.t - 0.05) * SR));
  const e = Math.min(N, Math.round((p.t + p.pcm.length / SR + 0.14) * SR));
  for (let i = s; i < e; i++) {
    music[i] *= 0.45;
  }
}

let mpk = 0;
for (const v of music) mpk = Math.max(mpk, Math.abs(v));
if (mpk > 0) {
  for (let i = 0; i < N; i++) music[i] *= 0.22 / mpk;
}

// Master mix
const master = new Float32Array(N);
for (let i = 0; i < N; i++) {
  master[i] = voice[i] + fx[i] * 0.72 + music[i];
}
let mmax = 0;
for (const v of master) mmax = Math.max(mmax, Math.abs(v));
if (mmax > 0.98) {
  for (let i = 0; i < N; i++) master[i] *= 0.95 / mmax;
}

const wavHeader = (numSamples, sampleRate = 48000) => {
  const b = Buffer.alloc(44);
  b.write('RIFF', 0);
  b.writeUInt32LE(36 + numSamples * 2, 4);
  b.write('WAVE', 8);
  b.write('fmt ', 12);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(sampleRate, 24);
  b.writeUInt32LE(sampleRate * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write('data', 36);
  b.writeUInt32LE(numSamples * 2, 40);
  return b;
};

const rawPcm = Buffer.alloc(N * 2);
for (let i = 0; i < N; i++) {
  const s = Math.max(-1, Math.min(1, master[i]));
  rawPcm.writeInt16LE(s < 0 ? s * 0x8000 : s * 0x7fff, i * 2);
}

const wavPath = `${OUT}/mix.wav`;
const fd = fs.openSync(wavPath, 'w');
fs.writeSync(fd, wavHeader(N, SR));
fs.writeSync(fd, rawPcm);
fs.closeSync(fd);

console.log(`Mix written successfully to ${wavPath} (${(rawPcm.length / 1024 / 1024).toFixed(2)} MB, ${duration}s)`);
