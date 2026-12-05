// Guess the Shadow Short: TTS -> word timings -> game-show pizzicato mix + SFX. Run from jungle-engine/
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('short7/script.json', 'utf8'));
const SR = 48000, OUT = 'public/short7';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/short7', {recursive: true});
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
fs.writeFileSync('src/short7/tl.json', JSON.stringify({duration, lines, words}, null, 2));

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

let seed = 77;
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
  buzzer: mk(0.35, (x) => (Math.sign(Math.sin(2 * Math.PI * 180 * x)) * 0.7 + Math.sign(Math.sin(2 * Math.PI * 220 * x)) * 0.3) * Math.exp(-x / 0.15) * 0.4),
  whoosh: lpN(0.6, 500, 4000, (p) => Math.sin(Math.PI * p) ** 2, 1.1),
  chime: mk(1.2, (x) => [1046, 1318, 1568, 2093].reduce((a, f, i) => a + (x > i * 0.08 ? Math.sin(2 * Math.PI * f * (x - i * 0.08)) * Math.exp(-(x - i * 0.08) / 0.35) : 0), 0) * 0.18),
  monsterRoar: (() => {
    let ph = 0;
    return mk(1.8, (x) => {
      ph += (2 * Math.PI * (85 - 20 * Math.sin(x * 8))) / SR;
      const noise = (rnd() * 2 - 1) * Math.exp(-x / 1.2);
      return (Math.sin(ph) * 0.6 + noise * 0.4) * Math.exp(-x / 1.4) * 0.6;
    });
  })(),
  tick: mk(0.08, (x) => Math.sin(2 * Math.PI * 3200 * x) * Math.exp(-x / 0.012) * 0.5),
  snore: (() => {
    let ph = 0;
    return mk(1.4, (x) => {
      ph += (2 * Math.PI * (60 + 25 * Math.sin(x * 14))) / SR;
      const buzz = Math.sign(Math.sin(ph)) * 0.5;
      return (Math.sin(ph) * 0.5 + buzz) * Math.sin(Math.PI * (x / 1.4)) * 0.55;
    });
  })(),
  slap: lpN(0.25, 1200, 400, (p) => Math.exp(-p * 12), 0.8),
  pop: (() => {
    let ph = 0;
    return mk(0.12, (x) => {
      ph += (2 * Math.PI * (350 + 650 * Math.exp(-x / 0.02))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.035) * 0.6;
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
  [0.3, 'chime', 0.8],
  [3.7, 'buzzer', 0.9],
  [6.3, 'whoosh', 0.7],
  [8.3, 'monsterRoar', 0.8],
  [13.0, 'whoosh', 0.6],
  [15.5, 'chime', 0.8],
  [18.5, 'buzzer', 0.8],
  [20.1, 'buzzer', 0.8],
  [22.0, 'tick', 0.9],
  [22.5, 'tick', 0.9],
  [23.0, 'tick', 0.9],
  [23.5, 'snore', 1.3],
  [27.3, 'slap', 0.9],
].forEach(([at, n, g]) => add(n, at, g));

// ---- Game Show Pizzicato Music ----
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
      return (Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.18);
    },
    0.6,
  );
const kick = (t, a) => {
  let ph = 0;
  put(
    t,
    a,
    (x) => {
      ph += (2 * Math.PI * (50 + 80 * Math.exp(-x / 0.03))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.2);
    },
    0.4,
  );
};
const snare = (t, a) => put(t, a, (x) => ((rnd() * 2 - 1) * 0.6 + Math.sin(2 * Math.PI * 180 * x) * 0.3) * Math.exp(-x / 0.08), 0.22);
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.05);

const bpm = 120;
const bt = 60 / bpm;
const ch = [
  [60, 64, 67], // C
  [65, 69, 72], // F
  [57, 60, 64], // Am
  [55, 59, 62], // G
];
const mel = [72, 76, 79, 76, 74, 72, 71, 67];

// Silence window during the tension ticking (21.8s - 24.8s)
const isQuiet = (t) => t >= 21.8 && t <= 24.8;

for (let k = 0; k * bt < duration; k++) {
  const t0 = k * bt;
  if (isQuiet(t0)) continue;

  const chord = ch[Math.floor(k / 4) % ch.length];
  pluck(t0, chord[0] - 12, 0.11);
  pluck(t0 + bt / 2, chord[1], 0.06);
  if (k % 2 === 0) pluck(t0, mel[(k / 2) % mel.length], 0.06);

  kick(t0, k % 2 === 0 ? 0.35 : 0.12);
  if (k % 2 === 1) snare(t0, 0.18);
  hat(t0 + bt / 2, 0.05);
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
