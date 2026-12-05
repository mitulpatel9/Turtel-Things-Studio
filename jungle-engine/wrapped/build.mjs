// Jungle Wrapped 2026: TTS synthesis + SFX + procedural fanfare + stereo WAV mix for Main & Short
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('wrapped/script.json', 'utf8'));
const SR = 48000, OUT = 'public/wrapped';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('src/wrapped', { recursive: true });

const VOICES = {
  turtel: ['en-US-AndrewNeural', { rate: '-6%', pitch: '-2Hz' }],
  zip: ['en-US-AnaNeural', { rate: '+18%', pitch: '+6Hz' }],
  mango: ['en-US-GuyNeural', { rate: '+10%', pitch: '+14Hz' }],
  pip: ['en-GB-MaisieNeural', { rate: '+22%', pitch: '+12Hz' }],
  ellie: ['en-US-JennyNeural', { rate: '-10%', pitch: '-8Hz' }],
  snooze: ['en-US-GuyNeural', { rate: '-42%', pitch: '-14Hz' }],
  leo: ['en-US-ChristopherNeural', { rate: '-4%', pitch: '-2Hz' }]
};

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

async function tts(dir, voice, opts, text) {
  if (fs.existsSync(`${dir}/audio.mp3`) && fs.existsSync(`${dir}/metadata.json`)) return;
  fs.mkdirSync(dir, { recursive: true });
  for (let a = 1; a <= 6; a++) {
    const t = new MsEdgeTTS();
    try {
      await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
      await t.toFile(dir, text, opts);
      t.close();
      return;
    } catch (e) {
      t.close();
      await new Promise((r) => setTimeout(r, 1200 * a));
    }
  }
  throw new Error('TTS failed ' + text);
}

const decode = (f) => new Float32Array(new Uint8Array(spawnSync(ffmpeg, ['-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 28 }).stdout).buffer);
const trim = (a) => {
  let e = a.length - 1;
  while (e > 0 && Math.abs(a[e]) < 0.01) e--;
  return a.subarray(0, Math.min(a.length, e + Math.round(0.08 * SR)));
};

function writeWav(filename, pcmLeft, pcmRight, numSamples) {
  const outBuffer = new Int16Array(numSamples * 2);
  for (let i = 0; i < numSamples; i++) {
    const l = Math.round(Math.max(-1, Math.min(1, pcmLeft[i])) * 32767);
    const r = Math.round(Math.max(-1, Math.min(1, pcmRight[i])) * 32767);
    outBuffer[2 * i] = l;
    outBuffer[2 * i + 1] = r;
  }
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + outBuffer.byteLength, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);            // PCM
  header.writeUInt16LE(2, 22);            // Stereo
  header.writeUInt32LE(SR, 24);           // 48000 Hz
  header.writeUInt32LE(SR * 4, 28);       // 192000 B/s
  header.writeUInt16LE(4, 32);            // Block align
  header.writeUInt16LE(16, 34);           // 16 bits
  header.write('data', 36);
  header.writeUInt32LE(outBuffer.byteLength, 40);
  fs.writeFileSync(filename, Buffer.concat([header, Buffer.from(outBuffer.buffer)]));
}

// ==========================================
// 1. Process Main Dialogue (300s)
// ==========================================
console.log('=== Synthesizing Main Episode Dialogue ===');
const mainLines = [], mainWords = [], mainPcms = [];
let prevEnd = 0, mainOverlap = false;

for (const item of S.mainLines) {
  const { who, s: at, text } = item;
  const [voice, opts] = VOICES[who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decode(`${dir}/audio.mp3`));
  const endTime = +(at + pcm.length / SR).toFixed(3);

  if (at < prevEnd) {
    console.error(`⚠️ OVERLAP in Main: ${who} starts at ${at} but previous ended at ${prevEnd}!`);
    mainOverlap = true;
  }
  prevEnd = endTime;

  const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8'));
  for (const m of meta.Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    mainWords.push({
      w,
      n: norm(w),
      who,
      s: +(at + m.Data.Offset / 1e7).toFixed(3),
      e: +(at + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3)
    });
  }

  mainLines.push({ who, text, s: at, e: endTime });
  mainPcms.push({ t: at, pcm });
  console.log(`${who.padEnd(8)} ${at.toFixed(1)}s -> ${endTime.toFixed(2)}s  "${text}"`);
}

if (mainOverlap) {
  throw new Error('Overlapping dialogue in Main! Fix start times in script.json.');
}

const mainDuration = S.dur;
fs.writeFileSync('src/wrapped/tl.json', JSON.stringify({ duration: mainDuration, lines: mainLines, words: mainWords }, null, 2));
console.log(`✅ Main dialogue processed cleanly: ${mainLines.length} lines, 0 overlaps.`);

// ==========================================
// 2. Process Short Dialogue (34s)
// ==========================================
console.log('=== Synthesizing Short Dialogue ===');
const shortLines = [], shortWords = [], shortPcms = [];
let shortPrevEnd = 0, shortOverlap = false;

for (const item of S.shortLines) {
  const { who, s: at, text } = item;
  const [voice, opts] = VOICES[who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decode(`${dir}/audio.mp3`));
  const endTime = +(at + pcm.length / SR).toFixed(3);

  if (at < shortPrevEnd) {
    console.error(`⚠️ OVERLAP in Short: ${who} starts at ${at} but previous ended at ${shortPrevEnd}!`);
    shortOverlap = true;
  }
  shortPrevEnd = endTime;

  const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8'));
  for (const m of meta.Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    shortWords.push({
      w,
      n: norm(w),
      who,
      s: +(at + m.Data.Offset / 1e7).toFixed(3),
      e: +(at + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3)
    });
  }

  shortLines.push({ who, text, s: at, e: endTime });
  shortPcms.push({ t: at, pcm });
  console.log(`${who.padEnd(8)} ${at.toFixed(1)}s -> ${endTime.toFixed(2)}s  "${text}"`);
}

if (shortOverlap) {
  throw new Error('Overlapping dialogue in Short! Fix start times in script.json.');
}

const shortDuration = S.shortDur;
fs.writeFileSync('src/wrapped/short-tl.json', JSON.stringify({ duration: shortDuration, lines: shortLines, words: shortWords }, null, 2));
console.log(`✅ Short dialogue processed cleanly: ${shortLines.length} lines, 0 overlaps.`);

// ==========================================
// 3. Audio Mix & Sound Effects Generation
// ==========================================
let seed = 88;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => {
  const a = new Float32Array(Math.round(d * SR));
  for (let i = 0; i < a.length; i++) a[i] = fn(i / SR);
  return a;
};
const lpN = (d, f0, f1, env, g) => {
  let l = 0;
  return mk(d, (x) => {
    const p = x / d, fc = f0 + (f1 - f0) * p, k = 1 - Math.exp(-2 * Math.PI * fc / SR);
    l += k * ((rnd() * 2 - 1) - l);
    return l * env(p) * g;
  });
};

const FX = {
  whoosh: lpN(0.65, 300, 4000, (p) => Math.sin(Math.PI * p) ** 2, 1.4),
  ding: mk(1.2, (x) => (Math.sin(2 * Math.PI * 1046.5 * x) + 0.5 * Math.sin(2 * Math.PI * 1568 * x) * Math.exp(-x / 0.3)) * Math.exp(-x / 0.5) * 0.25),
  cardPop: mk(0.18, (x) => Math.sin(2 * Math.PI * (400 + 800 * Math.exp(-x / 0.03)) * x) * Math.exp(-x / 0.04) * 0.5),
  applause: lpN(2.8, 400, 3200, (p) => Math.sin(Math.PI * p) ** 1.4, 0.45),
  fanfare: mk(2.8, (x) => {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    return chord.reduce((a, f, i) => a + (x > i * 0.08 ? Math.sin(2 * Math.PI * f * (x - i * 0.08)) * Math.exp(-(x - i * 0.08) / 0.8) : 0), 0) * 0.16;
  }),
  glitch: mk(0.8, (x) => ((rnd() * 2 - 1) * (Math.floor(x * 25) % 2 ? 0.6 : 0.1) + Math.sin(2 * Math.PI * (120 + 300 * Math.sin(x * 60)) * x) * 0.35) * 0.6),
  drumroll: mk(2.4, (x) => ((rnd() * 2 - 1) * (0.3 + 0.7 * (x / 2.4)) * Math.sin(2 * Math.PI * 180 * x)) * 0.5),
  cymbalCrash: lpN(1.8, 2000, 800, (p) => Math.exp(-p * 3.5), 0.7)
};

// ---------------- Mix Main Episode (300s) ----------------
const N_main = Math.ceil(mainDuration * SR);
const mainVoice = new Float32Array(N_main);
for (const p of mainPcms) {
  const o = Math.round(p.t * SR);
  for (let i = 0; i < p.pcm.length && o + i < N_main; i++) mainVoice[o + i] += p.pcm[i];
}
let mainPk = 0;
for (const v of mainVoice) mainPk = Math.max(mainPk, Math.abs(v));
if (mainPk > 0) {
  for (let i = 0; i < N_main; i++) mainVoice[i] *= 0.82 / mainPk;
}

const mainFX = new Float32Array(N_main);
const addMainFX = (name, at, g = 1) => {
  const a = FX[name];
  if (!a) return;
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N_main; i++) {
    if (o + i >= 0) mainFX[o + i] += a[i] * g;
  }
};

const mainCues = [
  [0.8, 'fanfare', 1.2], [2.2, 'cardPop', 0.8], [6.5, 'whoosh', 0.9], [11.2, 'ding', 0.7], [27.8, 'cardPop', 0.8],
  [37.5, 'cardPop', 1.0], [43.5, 'whoosh', 1.0], [47.5, 'ding', 0.7], [57.5, 'ding', 0.8], [63.0, 'cardPop', 0.6],
  [77.0, 'cardPop', 1.0], [87.0, 'ding', 0.8], [97.0, 'whoosh', 0.7], [102.5, 'cardPop', 0.8],
  [116.5, 'cardPop', 1.0], [126.5, 'ding', 0.8], [136.5, 'whoosh', 0.8], [142.0, 'cardPop', 0.7],
  [156.5, 'cardPop', 1.0], [165.5, 'ding', 0.8], [181.0, 'whoosh', 0.8],
  [196.5, 'drumroll', 1.1], [214.0, 'glitch', 1.4], [220.0, 'glitch', 1.3], [224.0, 'glitch', 1.2],
  [247.5, 'drumroll', 1.3], [254.0, 'cymbalCrash', 1.4], [254.2, 'fanfare', 1.5], [255.0, 'applause', 1.2],
  [273.0, 'fanfare', 1.1], [278.5, 'cardPop', 0.8], [288.0, 'applause', 1.0]
];
mainCues.forEach(([at, name, g]) => addMainFX(name, at, g));

// Main musical score: Big showtime swing & fanfare
const mainMusic = new Float32Array(N_main);
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const putNote = (track, t, a, fn, d) => {
  const o = Math.round(t * SR), L = Math.round(d * SR);
  for (let i = 0; i < L && o + i < track.length; i++) {
    if (o + i >= 0) track[o + i] += fn(i / SR) * a;
  }
};
const brass = (track, t, m, a) => putNote(track, t, a, (x) => (Math.sin(2 * Math.PI * mtof(m) * x) + 0.4 * Math.sin(4 * Math.PI * mtof(m) * x)) * Math.exp(-x / 0.35), 0.5);
const kick = (track, t, a) => putNote(track, t, a, (x) => Math.sin(2 * Math.PI * (55 + 75 * Math.exp(-x / 0.04)) * x) * Math.exp(-x / 0.18), 0.35);
const snare = (track, t, a) => putNote(track, t, a, (x) => ((rnd() * 2 - 1) * 0.6 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.09), 0.25);
const hat = (track, t, a) => putNote(track, t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.02), 0.06);

const beat = 60 / 112;
const totalBeats = Math.floor(mainDuration / beat);
const chords = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]];

for (let b = 0; b < totalBeats; b++) {
  const t = b * beat;
  if (t >= mainDuration - 0.5) break;
  // Glitch moment at 214-245 is silent suspense
  if (t >= 214 && t <= 245) continue;

  const c = chords[Math.floor(b / 4) % 4];
  brass(mainMusic, t, c[0], 0.15);
  brass(mainMusic, t + beat / 2, c[2], 0.1);
  if (b % 2 === 0) kick(mainMusic, t, 0.4);
  if (b % 2 === 1) snare(mainMusic, t, 0.2);
  hat(mainMusic, t + beat / 2, 0.06);
}

let mmpk = 0;
for (const v of mainMusic) mmpk = Math.max(mmpk, Math.abs(v));
const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
let mainEnv = 0;
const mainLeft = new Float32Array(N_main);
const mainRight = new Float32Array(N_main);

for (let i = 0; i < N_main; i++) {
  const v = Math.abs(mainVoice[i]);
  mainEnv += (v > mainEnv ? aA : aR) * (v - mainEnv);
  const duck = 1 - 0.45 * Math.min(1, mainEnv / 0.08);
  const x = i / SR;
  const fadeIn = Math.min(1, x / 0.3);
  const fadeOut = Math.min(1, (mainDuration - x) / 0.5);

  const m = mmpk > 0 ? (mainMusic[i] / mmpk) * 0.26 * duck * fadeIn * fadeOut : 0;
  const s = mainVoice[i] + mainFX[i] * 0.65 + m;
  mainLeft[i] = s;
  mainRight[i] = s;
}
writeWav(`${OUT}/mix.wav`, mainLeft, mainRight, N_main);
console.log(`✅ Main mix.wav written successfully: ${mainDuration}s Stereo.`);

// ---------------- Mix Short (34s) ----------------
const N_short = Math.ceil(shortDuration * SR);
const shortVoice = new Float32Array(N_short);
for (const p of shortPcms) {
  const o = Math.round(p.t * SR);
  for (let i = 0; i < p.pcm.length && o + i < N_short; i++) shortVoice[o + i] += p.pcm[i];
}
let sPk = 0;
for (const v of shortVoice) sPk = Math.max(sPk, Math.abs(v));
if (sPk > 0) {
  for (let i = 0; i < N_short; i++) shortVoice[i] *= 0.82 / sPk;
}

const shortFX = new Float32Array(N_short);
const addShortFX = (name, at, g = 1) => {
  const a = FX[name];
  if (!a) return;
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N_short; i++) {
    if (o + i >= 0) shortFX[o + i] += a[i] * g;
  }
};
[[0.5, 'cardPop', 1.0], [5.2, 'cardPop', 1.2], [8.0, 'ding', 0.8], [13.8, 'cardPop', 1.2], [21.8, 'cardPop', 1.2], [28.0, 'ding', 0.8], [31.5, 'whoosh', 0.9]].forEach(([at, name, g]) => addShortFX(name, at, g));

const shortMusic = new Float32Array(N_short);
for (let b = 0; b * beat < shortDuration; b++) {
  const t = b * beat;
  const c = chords[Math.floor(b / 2) % 4];
  brass(shortMusic, t, c[0], 0.14);
  brass(shortMusic, t + beat / 2, c[1], 0.1);
  if (b % 2 === 0) kick(shortMusic, t, 0.4);
  if (b % 2 === 1) snare(shortMusic, t, 0.2);
  hat(shortMusic, t + beat / 2, 0.06);
}

let smpk = 0;
for (const v of shortMusic) smpk = Math.max(smpk, Math.abs(v));
let shortEnv = 0;
const shortLeft = new Float32Array(N_short);
const shortRight = new Float32Array(N_short);

for (let i = 0; i < N_short; i++) {
  const v = Math.abs(shortVoice[i]);
  shortEnv += (v > shortEnv ? aA : aR) * (v - shortEnv);
  const duck = 1 - 0.45 * Math.min(1, shortEnv / 0.08);
  const x = i / SR;
  const fadeIn = Math.min(1, x / 0.2);
  const fadeOut = Math.min(1, (shortDuration - x) / 0.4);

  const m = smpk > 0 ? (shortMusic[i] / smpk) * 0.26 * duck * fadeIn * fadeOut : 0;
  const s = shortVoice[i] + shortFX[i] * 0.65 + m;
  shortLeft[i] = s;
  shortRight[i] = s;
}
writeWav(`${OUT}/short-mix.wav`, shortLeft, shortRight, N_short);
console.log(`✅ Short short-mix.wav written successfully: ${shortDuration}s Stereo.`);
