// Things in the Jungle That Just Make Sense Short: TTS -> word timings -> upbeat vlog mix + SFX. Run from jungle-engine/
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('short8/script.json', 'utf8'));
const SR = 48000, OUT = 'public/short8';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/short8', {recursive: true});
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

const lines = [], words = [], pcms = [];
for (const [who, text, at] of S.lines) {
  const [voice, opts] = S.voices[who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decode(`${dir}/audio.mp3`));
  const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8'));
  for (const m of meta.Metadata.filter((m) => m.Type === 'WordBoundary')) {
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
  lines.push({who, text, s: at, e: +(at + pcm.length / SR).toFixed(3)});
  pcms.push({t: at, pcm});
  console.log(who.padEnd(7), at.toFixed(1), '->', (at + pcm.length / SR).toFixed(2), text);
}

const duration = S.duration;
fs.writeFileSync('src/short8/tl.json', JSON.stringify({duration, lines, words}, null, 2));

// ---- audio mix ----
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

let seed = 99;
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
    l += k * (rnd() * 2 - 1 - l);
    return l * env(p) * g;
  });
};

const FX = {
  whoosh: lpN(0.7, 400, 4800, (p) => Math.sin(Math.PI * p) ** 2, 1.2),
  squeak: mk(0.2, (x) => Math.sin(2 * Math.PI * (1800 + 1200 * Math.sin(x * 60)) * x) * Math.exp(-x / 0.08) * 0.25),
  bonk: (() => {
    let ph = 0;
    return mk(0.45, (x) => {
      ph += (2 * Math.PI * (350 * Math.exp(-x / 0.06) + 120)) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.12) * 0.7;
    });
  })(),
  schwoop: (() => {
    let ph = 0;
    return mk(0.35, (x) => {
      ph += (2 * Math.PI * (700 - 450 * (x / 0.35))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.18) * 0.6;
    });
  })(),
  ping: mk(0.6, (x) => Math.sin(2 * Math.PI * 2200 * x) * Math.exp(-x / 0.15) * 0.45),
  ding: mk(0.8, (x) => (Math.sin(2 * Math.PI * 2093 * x) + 0.3 * Math.sin(2 * Math.PI * 4186 * x)) * Math.exp(-x / 0.25) * 0.35),
  pop: (() => {
    let ph = 0;
    return mk(0.12, (x) => {
      ph += (2 * Math.PI * (400 + 600 * Math.exp(-x / 0.02))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.035) * 0.5;
    });
  })(),
};

const fx = new Float32Array(N);
const add = (n, at, g = 1) => {
  const a = FX[n],
    o = Math.round(at * SR);
  if (!a) return;
  for (let i = 0; i < a.length && o + i < N; i++) {
    if (o + i >= 0) fx[o + i] += a[i] * g;
  }
};

// SFX Cues
[
  [4.5, 'whoosh', 1.1],
  [8.2, 'squeak', 0.8],
  [18.9, 'bonk', 1.0],
  [21.6, 'schwoop', 1.0],
  [22.2, 'ping', 1.2],
  [25.0, 'pop', 0.8],
  [25.15, 'ding', 0.9],
].forEach(([at, n, g]) => add(n, at, g));

// ---- Upbeat Cheerful Lo-fi / Pizzicato Vlog Music (112 BPM) ----
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const put = (t, a, fn, d) => {
  const o = Math.round(t * SR),
    L = Math.round(d * SR);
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
      return (Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.2);
    },
    0.6,
  );
const marimba = (t, m, a) =>
  put(
    t,
    a,
    (x) => {
      const f = mtof(m);
      return (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(3 * Math.PI * f * x)) * Math.exp(-x / 0.12);
    },
    0.3,
  );
const kick = (t, a) => {
  let ph = 0;
  put(
    t,
    a,
    (x) => {
      ph += (2 * Math.PI * (48 + 80 * Math.exp(-x / 0.03))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.18);
    },
    0.35,
  );
};
const snare = (t, a) => put(t, a, (x) => ((rnd() * 2 - 1) * 0.5 + Math.sin(2 * Math.PI * 180 * x) * 0.2) * Math.exp(-x / 0.07), 0.18);
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.04);

const bpm = 112;
const bt = 60 / bpm;
const ch = [
  [60, 64, 67], // C
  [62, 65, 69], // Dm
  [65, 69, 72], // F
  [55, 59, 62], // G
];
const mel = [72, 74, 76, 79, 76, 74, 72, 67];

for (let k = 0; k * bt < duration; k++) {
  const t0 = k * bt;
  const chord = ch[Math.floor(k / 4) % ch.length];

  pluck(t0, chord[0] - 12, 0.10);
  pluck(t0 + bt / 2, chord[1], 0.06);
  if (k % 2 === 0) marimba(t0, mel[(k / 2) % mel.length], 0.08);

  kick(t0, k % 2 === 0 ? 0.32 : 0.12);
  if (k % 2 === 1) snare(t0, 0.16);
  hat(t0 + bt / 2, 0.04);
}

// Duck music under dialogue lines
for (const p of pcms) {
  const s = Math.max(0, Math.round((p.t - 0.04) * SR));
  const e = Math.min(N, Math.round((p.t + p.pcm.length / SR + 0.12) * SR));
  for (let i = s; i < e; i++) {
    music[i] *= 0.5;
  }
}

let mpk = 0;
for (const v of music) mpk = Math.max(mpk, Math.abs(v));
if (mpk > 0) {
  for (let i = 0; i < N; i++) music[i] *= 0.22 / mpk;
}

// Master
const master = new Float32Array(N);
for (let i = 0; i < N; i++) {
  master[i] = voice[i] + fx[i] * 0.7 + music[i];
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
