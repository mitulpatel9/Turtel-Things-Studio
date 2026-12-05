// The Day the Jungle Wi-Fi Died (Main Episode, 71s): TTS -> word timings -> dynamic lo-fi beat + SFX -> mix.
// Run from jungle-engine/: node wifimain/build.mjs
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('wifimain/script.json', 'utf8'));
const SR = 48000, OUT = 'public/wifimain';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/wifimain', {recursive: true});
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

console.log('Generating TTS voices for wifimain...');
const lines = [], words = [], pcms = [];
let prevEnd = 0;
for (const [who, text, at] of S.lines) {
  const [voice, opts] = S.voices[who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decode(`${dir}/audio.mp3`));
  const s = at, e = +(at + pcm.length / SR).toFixed(3);
  if (s < prevEnd) {
    console.error(`OVERLAP DETECTED! ${who} starts at ${s} but previous line ended at ${prevEnd}`);
    process.exit(1);
  }
  prevEnd = e;

  for (const m of JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    words.push({
      w,
      n: norm(w),
      who,
      s: +(at + m.Data.Offset / 1e7).toFixed(3),
      e: +(at + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3),
    });
  }
  lines.push({who, text, s, e});
  pcms.push({t: at, pcm});
  console.log(who.padEnd(7), at.toFixed(2).padStart(5), '->', e.toFixed(2).padStart(5), text);
}

const duration = S.duration;
fs.writeFileSync('src/wifimain/tl.json', JSON.stringify({duration, lines, words}, null, 2));

// ---- Audio Mix ----
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N);
for (const p of pcms) {
  const o = Math.round(p.t * SR);
  for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i];
}
let pk = 0;
for (const v of voice) pk = Math.max(pk, Math.abs(v));
if (pk > 0) {
  for (let i = 0; i < N; i++) voice[i] *= 0.82 / pk;
}

let seed = 42;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => {
  const a = new Float32Array(Math.round(d * SR));
  for (let i = 0; i < a.length; i++) a[i] = fn(i / SR);
  return a;
};
const lpN = (d, f0, f1, env, g) => {
  let l = 0;
  return mk(d, (x) => {
    const p = x / d,
      fc = f0 + (f1 - f0) * p,
      k = 1 - Math.exp((-2 * Math.PI * fc) / SR);
    l += k * ((rnd() * 2 - 1) - l);
    return l * env(p) * g;
  });
};

const FX = {
  whoosh: lpN(0.7, 300, 4500, (p) => Math.sin(Math.PI * p) ** 2, 1.3),
  crash: mk(0.8, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.15) * 0.9 + Math.sin(2 * Math.PI * 70 * x) * Math.exp(-x / 0.2)) * 0.8),
  bonk: (() => {
    let ph = 0;
    return mk(0.45, (x) => {
      ph += (2 * Math.PI * (900 * Math.exp(-x / 0.08) + 280)) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.12) * 0.55;
    });
  })(),
  bass: (() => {
    let ph = 0;
    return mk(1.6, (x) => {
      ph += (2 * Math.PI * (42 + 75 * Math.exp(-x / 0.05))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.55) * 0.9;
    });
  })(),
  squawk: mk(0.45, (x) => Math.sign(Math.sin(2 * Math.PI * (880 + 380 * Math.sin(x * 40)) * x)) * Math.exp(-x / 0.18) * 0.14),
  wink: mk(0.3, (x) => Math.sin(2 * Math.PI * (2000 + 2000 * x) * x) * Math.exp(-x / 0.08) * 0.2),
  scratch: lpN(0.45, 2800, 500, (p) => (1 - p) * (Math.floor(p * 18) % 2 ? 1 : 0.3), 1.0),
  bwomp: (() => {
    let ph = 0;
    return mk(1.2, (x) => {
      ph += (2 * Math.PI * (230 * Math.pow(0.5, x / 0.6))) / SR;
      return (Math.sign(Math.sin(ph)) * 0.3 + Math.sin(ph) * 0.7) * Math.exp(-x / 0.6) * 0.26;
    });
  })(),
  thud: (() => {
    let ph = 0;
    return mk(0.4, (x) => {
      ph += (2 * Math.PI * (45 + 70 * Math.exp(-x / 0.06))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.14) * 0.85;
    });
  })(),
  pop: (() => {
    let ph = 0;
    return mk(0.12, (x) => {
      ph += (2 * Math.PI * (300 + 600 * Math.exp(-x / 0.02))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.035) * 0.5;
    });
  })(),
  laugh: mk(1.2, (x) => Math.sin(2 * Math.PI * (500 + 80 * Math.sin(x * 50)) * x) * (Math.floor(x * 8) % 2 ? 0.12 : 0.02) * Math.exp(-x / 0.8)),
  beep: mk(0.14, (x) => Math.sin(2 * Math.PI * 1200 * x) * Math.min(1, x / 0.005) * Math.min(1, (0.14 - x) / 0.01) * 0.16),
  ding: mk(1.5, (x) => (Math.sin(2 * Math.PI * 1046.5 * x) + 0.5 * Math.sin(2 * Math.PI * 1568 * x) * Math.exp(-x / 0.3)) * Math.exp(-x / 0.5) * 0.24),
  sparkle: mk(1.2, (x) => [784, 988, 1175, 1568].reduce((a, f, i) => a + (x > i * 0.07 ? Math.sin(2 * Math.PI * f * (x - i * 0.07)) * Math.exp(-(x - i * 0.07) / 0.4) : 0), 0) * 0.12),
  buzz: mk(0.3, (x) => Math.sign(Math.sin(2 * Math.PI * 120 * x)) * Math.exp(-x / 0.25) * 0.15),
  whistle: mk(0.6, (x) => Math.sin(2 * Math.PI * (1200 + 600 * Math.sin(x * 12)) * x) * Math.exp(-x / 0.5) * 0.15),
  click: mk(0.2, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.01) * 0.8 + Math.sin(2 * Math.PI * 3000 * x) * Math.exp(-x / 0.02) * 0.3)),
  cricket: mk(1.5, (x) => Math.sin(2 * Math.PI * 4200 * x) * (Math.floor(x * 18) % 3 === 0 && x % 0.8 < 0.5 ? 0.06 : 0)),
  splash: lpN(1.0, 400, 3200, (p) => Math.exp(-p * 3.5), 1.2),
  snap: mk(0.25, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.02) * 0.9 + Math.sin(2 * Math.PI * 1800 * x) * Math.exp(-x / 0.03) * 0.4)),
};

const fx = new Float32Array(N);
const addFx = (name, at, g = 1) => {
  const a = FX[name], o = Math.round(at * SR);
  if (!a) return;
  for (let i = 0; i < a.length && o + i < N; i++) {
    if (o + i >= 0) fx[o + i] += a[i] * g;
  }
};

// Cues for sound effects matching story events
[
  [2.45, 'beep', 0.8], [2.65, 'beep', 0.8], [2.85, 'beep', 0.8], [3.0, 'bwomp', 0.9], [3.2, 'scratch', 0.7],
  [4.8, 'whoosh', 0.5], [5.8, 'whoosh', 0.5], [6.8, 'pop', 0.7], [8.6, 'thud', 0.6],
  [12.0, 'whoosh', 0.7], [13.6, 'click', 0.8], [15.45, 'splash', 1.2], [16.0, 'splash', 0.9],
  [19.3, 'laugh', 0.7], [21.1, 'whoosh', 0.6], [23.4, 'whoosh', 0.7], [24.0, 'whoosh', 0.7],
  [25.6, 'ding', 1.1], [28.4, 'snap', 1.2], [28.6, 'whoosh', 0.9], [29.0, 'thud', 1.0], [29.3, 'whistle', 0.7],
  [31.7, 'beep', 0.8], [32.5, 'beep', 0.8], [33.3, 'beep', 0.8], [34.1, 'beep', 0.8],
  [37.2, 'pop', 0.6], [38.3, 'pop', 0.6], [39.6, 'cricket', 1.0],
  [42.5, 'pop', 0.7], [45.1, 'whoosh', 0.7], [46.5, 'whoosh', 0.7], [48.0, 'whoosh', 0.7],
  [50.1, 'scratch', 0.8], [53.2, 'sparkle', 0.8], [56.7, 'aura', 0.8],
  [59.3, 'whoosh', 0.7], [60.5, 'splash', 0.8], [61.2, 'laugh', 0.7], [62.0, 'laugh', 0.8],
  [64.4, 'click', 0.9], [64.8, 'ding', 1.4], [65.0, 'buzz', 0.8],
  [66.8, 'bwomp', 0.9], [67.0, 'scratch', 0.8], [68.0, 'sparkle', 0.7], [69.5, 'wink', 1.0],
].forEach(([at, name, g]) => addFx(name, at, g));

// ---- Music: Upbeat, dynamic cartoon jungle beat ----
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const put = (t, a, fn, d) => {
  const o = Math.round(t * SR), L = Math.round(d * SR);
  for (let i = 0; i < L && o + i < N; i++) {
    if (o + i >= 0) music[o + i] += fn(i / SR) * a;
  }
};
const pluck = (t, m, a) =>
  put(
    t,
    a,
    (x) => {
      const f = mtof(m);
      return (Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.18);
    },
    0.55,
  );
const kick = (t, a) => {
  let ph = 0;
  put(
    t,
    a,
    (x) => {
      ph += (2 * Math.PI * (48 + 90 * Math.exp(-x / 0.03))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.2);
    },
    0.4,
  );
};
const snare = (t, a) =>
  put(t, a, (x) => ((rnd() * 2 - 1) * 0.6 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.08), 0.25);
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.06);

// Chord progression: C - Am - F - G
const ch = [
  [60, 64, 67],
  [57, 60, 64],
  [53, 57, 60],
  [55, 59, 62],
];
const mel = [72, 74, 76, 79, 76, 74, 72, 67];
const bpm = 114;
const bt = 60 / bpm;

// Dynamic quiet / dramatic zones
const isQuiet = (t) => (t > 2.8 && t < 4.2) || (t > 39.5 && t < 42.5) || (t > 50.0 && t < 53.2) || (t > 66.5 && t < 68.0);

for (let k = 0; k * bt < duration; k++) {
  const t0 = k * bt;
  if (isQuiet(t0)) continue;
  const c = ch[Math.floor(k / 4) % 4];
  const isFastScene = (t0 > 12.0 && t0 < 29.5) || (t0 > 59.0 && t0 < 64.0);

  pluck(t0, c[0] - 12, 0.11);
  pluck(t0 + bt / 2, c[1 + (k % 2)], 0.05);
  if (k % 2 === 0) pluck(t0, mel[(k / 2) % 8], 0.045);

  kick(t0, k % 2 === 0 ? 0.42 : 0);
  if (k % 2) snare(t0, 0.17);
  hat(t0 + bt / 2, 0.055);

  if (isFastScene) {
    snare(t0 + bt / 4, 0.13);
    kick(t0 + bt / 2, 0.28);
    hat(t0 + bt / 4, 0.04);
  }
}

// ---- Master Mix & Ducking ----
const finalMix = new Float32Array(N);
const envVoice = new Float32Array(N);
let env = 0;
for (let i = 0; i < N; i++) {
  const target = Math.abs(voice[i]);
  if (target > env) env += (target - env) * 0.005;
  else env += (target - env) * 0.0003;
  envVoice[i] = env;
}

for (let i = 0; i < N; i++) {
  const duck = 1.0 - Math.min(0.55, envVoice[i] * 0.65);
  const t = i / SR;
  const fade = Math.min(1, t / 0.4) * Math.min(1, (duration - t) / 0.8);
  finalMix[i] = (voice[i] + fx[i] * 0.65 + music[i] * 0.32 * duck) * fade;
}

let maxPk = 0;
for (const x of finalMix) maxPk = Math.max(maxPk, Math.abs(x));
if (maxPk > 0.95) {
  const scale = 0.95 / maxPk;
  for (let i = 0; i < N; i++) finalMix[i] *= scale;
}

// Encode to 48kHz stereo 16-bit WAV
const wavHeader = Buffer.alloc(44);
const dataLen = N * 2 * 2;
wavHeader.write('RIFF', 0);
wavHeader.writeUInt32LE(36 + dataLen, 4);
wavHeader.write('WAVE', 8);
wavHeader.write('fmt ', 12);
wavHeader.writeUInt32LE(16, 16);
wavHeader.writeUInt16LE(1, 20);
wavHeader.writeUInt16LE(2, 22);
wavHeader.writeUInt32LE(SR, 24);
wavHeader.writeUInt32LE(SR * 2 * 2, 28);
wavHeader.writeUInt16LE(4, 32);
wavHeader.writeUInt16LE(16, 34);
wavHeader.write('data', 36);
wavHeader.writeUInt32LE(dataLen, 40);

const pcmOut = Buffer.alloc(dataLen);
for (let i = 0; i < N; i++) {
  const sample = Math.max(-32767, Math.min(32767, Math.round(finalMix[i] * 32767)));
  pcmOut.writeInt16LE(sample, i * 4);
  pcmOut.writeInt16LE(sample, i * 4 + 2);
}

fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([wavHeader, pcmOut]));
console.log(`\nALL DONE! Audio written to ${OUT}/mix.wav (duration: ${duration}s)`);
