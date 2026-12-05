// "Who Took the Snacks?": TTS synthesis + SFX + detective mystery score + stereo WAV mix
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('snacks/script.json', 'utf8'));
const SR = 48000, OUT = 'public/snacks';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('src/snacks', { recursive: true });

const VOICES = {
  turtel: ['en-US-AndrewNeural', { rate: '-6%', pitch: '-2Hz' }],
  zip: ['en-US-AnaNeural', { rate: '+18%', pitch: '+6Hz' }],
  mango: ['en-US-GuyNeural', { rate: '+10%', pitch: '+14Hz' }],
  pip: ['en-GB-MaisieNeural', { rate: '+22%', pitch: '+12Hz' }],
  ellie: ['en-US-JennyNeural', { rate: '-10%', pitch: '-8Hz' }],
  snooze: ['en-US-GuyNeural', { rate: '-42%', pitch: '-14Hz' }],
  leo: ['en-US-ChristopherNeural', { rate: '-4%', pitch: '-2Hz' }]
};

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
  throw new Error('TTS failed: ' + text);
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

// 1. Process Main Dialogue (300s)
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
      s: +(at + m.Data.AudioOffset / 1e7).toFixed(3),
      e: +(at + (m.Data.AudioOffset + m.Data.Duration) / 1e7).toFixed(3),
      who
    });
  }

  mainLines.push({ who, text, t0: at, t1: endTime, file: `${dir}/audio.mp3` });
  mainPcms.push({ who, t: at, pcm });
  console.log(`${who.padEnd(8)} ${at}s -> ${endTime}s  "${text}"`);
}

if (mainOverlap) {
  throw new Error('Overlapping dialogue in Main! Fix start times in script.json.');
}

const mainDuration = S.dur;
fs.writeFileSync('src/snacks/tl.json', JSON.stringify({ duration: mainDuration, lines: mainLines, words: mainWords }, null, 2));
console.log(`✅ Main dialogue processed cleanly: ${mainLines.length} lines, 0 overlaps.`);

// 2. Process Short Dialogue (34s)
console.log('=== Synthesizing Short Dialogue ===');
const shortLines = [], shortWords = [], shortPcms = [];
prevEnd = 0;
let shortOverlap = false;

for (const item of S.shortLines) {
  const { who, s: at, text } = item;
  const [voice, opts] = VOICES[who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decode(`${dir}/audio.mp3`));
  const endTime = +(at + pcm.length / SR).toFixed(3);

  if (at < prevEnd) {
    console.error(`⚠️ OVERLAP in Short: ${who} starts at ${at} but previous ended at ${prevEnd}!`);
    shortOverlap = true;
  }
  prevEnd = endTime;

  const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8'));
  for (const m of meta.Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    shortWords.push({
      w,
      s: +(at + m.Data.AudioOffset / 1e7).toFixed(3),
      e: +(at + (m.Data.AudioOffset + m.Data.Duration) / 1e7).toFixed(3),
      who
    });
  }

  shortLines.push({ who, text, t0: at, t1: endTime, file: `${dir}/audio.mp3` });
  shortPcms.push({ who, t: at, pcm });
  console.log(`${who.padEnd(8)} ${at}s -> ${endTime}s  "${text}"`);
}

if (shortOverlap) {
  throw new Error('Overlapping dialogue in Short! Fix start times in script.json.');
}

const shortDuration = S.shortDur;
fs.writeFileSync('src/snacks/short-tl.json', JSON.stringify({ duration: shortDuration, lines: shortLines, words: shortWords }, null, 2));
console.log(`✅ Short dialogue processed cleanly: ${shortLines.length} lines, 0 overlaps.`);

// 3. Audio Mix & Procedural Detective SFX Generation
console.log('=== Generating Detective Sound Effects & Music ===');

let seed = 42819;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

const synth = (dur, fn) => {
  const N = Math.round(dur * SR), a = new Float32Array(N);
  for (let i = 0; i < N; i++) a[i] = fn(i / SR, i);
  return a;
};

const FX = {
  gavel: synth(0.45, (t) => Math.sin(2 * Math.PI * 140 * t) * Math.exp(-t / 0.06) + (rnd() * 2 - 1) * Math.exp(-t / 0.03) * 0.4),
  ding: synth(1.0, (t) => (Math.sin(2 * Math.PI * 1800 * t) + 0.4 * Math.sin(2 * Math.PI * 2700 * t)) * Math.exp(-t / 0.28)),
  whoosh: synth(0.4, (t) => (rnd() * 2 - 1) * Math.sin(Math.PI * t / 0.4) * 0.7),
  drumroll: synth(2.2, (t) => ((rnd() * 2 - 1) * 0.5 + Math.sin(2 * Math.PI * 160 * t) * 0.4) * (0.2 + 0.8 * (t / 2.2)) * (Math.sin(t * 45) > 0 ? 1 : 0.2)),
  dramaticChord: synth(2.5, (t) => (Math.sin(2 * Math.PI * 110 * t) + Math.sin(2 * Math.PI * 138.6 * t) + Math.sin(2 * Math.PI * 164.8 * t) + Math.sin(2 * Math.PI * 220 * t)) * 0.25 * Math.exp(-t / 0.8)),
  sirenAlert: synth(1.2, (t) => Math.sin(2 * Math.PI * (600 + 300 * Math.sin(t * 18)) * t) * 0.4 * Math.exp(-t / 1.0)),
  applause: synth(3.2, (t) => (rnd() * 2 - 1) * 0.35 * Math.min(1, t / 0.4) * Math.exp(-(t - 0.4) / 1.8)),
  snore: synth(1.6, (t) => Math.sin(2 * Math.PI * (75 + 15 * Math.sin(t * 4)) * t) * (rnd() * 0.3 + 0.7) * Math.sin(Math.PI * t / 1.6) * 0.4)
};

// Character Stereo Panning Helper
const PAN = { turtel: -0.2, zip: 0.15, mango: 0.3, ellie: 0.5, pip: -0.35, leo: 0.35, snooze: -0.1 };

// ---------------- Mix Main Episode (300s) ----------------
const N_main = Math.ceil(mainDuration * SR);
const mainVoiceL = new Float32Array(N_main);
const mainVoiceR = new Float32Array(N_main);

for (const p of mainPcms) {
  const o = Math.round(p.t * SR);
  const pan = PAN[p.who] ?? 0;
  const gl = Math.cos((pan + 1) * Math.PI / 4);
  const gr = Math.sin((pan + 1) * Math.PI / 4);

  for (let i = 0; i < p.pcm.length && o + i < N_main; i++) {
    mainVoiceL[o + i] += p.pcm[i] * gl;
    mainVoiceR[o + i] += p.pcm[i] * gr;
  }
}

// Normalization
let mainPk = 0;
for (let i = 0; i < N_main; i++) {
  mainPk = Math.max(mainPk, Math.abs(mainVoiceL[i]), Math.abs(mainVoiceR[i]));
}
if (mainPk > 0) {
  for (let i = 0; i < N_main; i++) {
    mainVoiceL[i] *= 0.82 / mainPk;
    mainVoiceR[i] *= 0.82 / mainPk;
  }
}

const mainFXL = new Float32Array(N_main);
const mainFXR = new Float32Array(N_main);
const addMainFX = (name, at, g = 1, pan = 0) => {
  const a = FX[name];
  if (!a) return;
  const o = Math.round(at * SR);
  const gl = Math.cos((pan + 1) * Math.PI / 4) * g;
  const gr = Math.sin((pan + 1) * Math.PI / 4) * g;
  for (let i = 0; i < a.length && o + i < N_main; i++) {
    if (o + i >= 0) {
      mainFXL[o + i] += a[i] * gl;
      mainFXR[o + i] += a[i] * gr;
    }
  }
};

const mainCues = [
  [1.8, 'dramaticChord', 1.0, 0], [7.0, 'sirenAlert', 1.1, 0.2], [12.5, 'gavel', 1.2, -0.2],
  [23.0, 'ding', 0.8, -0.2], [37.5, 'gavel', 1.0, -0.2], [48.0, 'whoosh', 0.9, 0.15],
  [73.5, 'dramaticChord', 1.0, -0.3], [83.5, 'whoosh', 0.8, -0.3], [107.5, 'gavel', 1.1, -0.2],
  [129.5, 'dramaticChord', 1.1, 0.35], [148.0, 'ding', 0.9, -0.2], [184.5, 'sirenAlert', 1.2, 0.3],
  [189.0, 'whoosh', 1.0, 0.15], [205.5, 'ding', 0.8, -0.2], [227.5, 'dramaticChord', 1.2, 0],
  [234.0, 'snore', 1.2, -0.1], [240.5, 'drumroll', 1.1, 0], [250.5, 'gavel', 1.4, -0.2],
  [256.5, 'snore', 1.0, -0.1], [271.5, 'applause', 1.2, 0], [288.0, 'applause', 1.0, 0]
];
mainCues.forEach(([at, name, g, pan]) => addMainFX(name, at, g, pan));

// Detective Mystery Score: jazzy pizzicato bass + light groove
const mainMusic = new Float32Array(N_main);
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const bassNote = (track, t, m, a) => {
  const o = Math.round(t * SR), dur = 0.45, L = Math.round(dur * SR);
  for (let i = 0; i < L && o + i < track.length; i++) {
    if (o + i >= 0) {
      const x = i / SR;
      track[o + i] += (Math.sin(2 * Math.PI * mtof(m) * x) + 0.35 * Math.sin(4 * Math.PI * mtof(m) * x)) * Math.exp(-x / 0.18) * a;
    }
  }
};
const brushHat = (track, t, a) => {
  const o = Math.round(t * SR), L = Math.round(0.06 * SR);
  for (let i = 0; i < L && o + i < track.length; i++) {
    if (o + i >= 0) track[o + i] += (rnd() * 2 - 1) * Math.exp(-(i / SR) / 0.02) * a;
  }
};

const beat = 60 / 110;
const bassLine = [36, 39, 41, 42, 43, 42, 41, 39]; // C minor blues walk
for (let b = 0; b * beat < mainDuration; b++) {
  const t = b * beat;
  if (t >= 225 && t <= 250) continue; // Suspense pause for mastermind reveal
  const note = bassLine[b % bassLine.length];
  bassNote(mainMusic, t, note, 0.32);
  brushHat(mainMusic, t + beat / 2, 0.08);
}

let mmpk = 0;
for (const v of mainMusic) mmpk = Math.max(mmpk, Math.abs(v));
const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
let mainEnv = 0;
const mainLeft = new Float32Array(N_main);
const mainRight = new Float32Array(N_main);

for (let i = 0; i < N_main; i++) {
  const v = Math.max(Math.abs(mainVoiceL[i]), Math.abs(mainVoiceR[i]));
  mainEnv += (v > mainEnv ? aA : aR) * (v - mainEnv);
  const duck = 1 - 0.45 * Math.min(1, mainEnv / 0.08);
  const x = i / SR;
  const fadeIn = Math.min(1, x / 0.3);
  const fadeOut = Math.min(1, (mainDuration - x) / 0.5);

  const m = mmpk > 0 ? (mainMusic[i] / mmpk) * 0.25 * duck * fadeIn * fadeOut : 0;
  mainLeft[i] = mainVoiceL[i] + mainFXL[i] * 0.65 + m;
  mainRight[i] = mainVoiceR[i] + mainFXR[i] * 0.65 + m;
}
writeWav(`${OUT}/mix.wav`, mainLeft, mainRight, N_main);
console.log(`✅ Main mix.wav written successfully: ${mainDuration}s Stereo.`);

// ---------------- Mix Short (34s) ----------------
const N_short = Math.ceil(shortDuration * SR);
const shortVoiceL = new Float32Array(N_short);
const shortVoiceR = new Float32Array(N_short);

for (const p of shortPcms) {
  const o = Math.round(p.t * SR);
  const pan = PAN[p.who] ?? 0;
  const gl = Math.cos((pan + 1) * Math.PI / 4);
  const gr = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < p.pcm.length && o + i < N_short; i++) {
    shortVoiceL[o + i] += p.pcm[i] * gl;
    shortVoiceR[o + i] += p.pcm[i] * gr;
  }
}
let sPk = 0;
for (let i = 0; i < N_short; i++) sPk = Math.max(sPk, Math.abs(shortVoiceL[i]), Math.abs(shortVoiceR[i]));
if (sPk > 0) {
  for (let i = 0; i < N_short; i++) {
    shortVoiceL[i] *= 0.82 / sPk;
    shortVoiceR[i] *= 0.82 / sPk;
  }
}

const shortFXL = new Float32Array(N_short);
const shortFXR = new Float32Array(N_short);
const addShortFX = (name, at, g = 1, pan = 0) => {
  const a = FX[name];
  if (!a) return;
  const o = Math.round(at * SR);
  const gl = Math.cos((pan + 1) * Math.PI / 4) * g;
  const gr = Math.sin((pan + 1) * Math.PI / 4) * g;
  for (let i = 0; i < a.length && o + i < N_short; i++) {
    if (o + i >= 0) {
      shortFXL[o + i] += a[i] * gl;
      shortFXR[o + i] += a[i] * gr;
    }
  }
};
[[1.5, 'ding', 0.8, -0.2], [6.5, 'dramaticChord', 1.0, 0.3], [13.0, 'whoosh', 0.9, 0.15], [19.0, 'ding', 0.8, 0.3], [26.0, 'gavel', 1.2, -0.2]].forEach(([at, name, g, pan]) => addShortFX(name, at, g, pan));

const shortMusic = new Float32Array(N_short);
for (let b = 0; b * beat < shortDuration; b++) {
  const t = b * beat;
  const note = bassLine[b % bassLine.length];
  bassNote(shortMusic, t, note, 0.32);
  brushHat(shortMusic, t + beat / 2, 0.08);
}
let smpk = 0;
for (const v of shortMusic) smpk = Math.max(smpk, Math.abs(v));
let shortEnv = 0;
const shortLeft = new Float32Array(N_short);
const shortRight = new Float32Array(N_short);

for (let i = 0; i < N_short; i++) {
  const v = Math.max(Math.abs(shortVoiceL[i]), Math.abs(shortVoiceR[i]));
  shortEnv += (v > shortEnv ? aA : aR) * (v - shortEnv);
  const duck = 1 - 0.45 * Math.min(1, shortEnv / 0.08);
  const x = i / SR;
  const fadeIn = Math.min(1, x / 0.2);
  const fadeOut = Math.min(1, (shortDuration - x) / 0.4);

  const m = smpk > 0 ? (shortMusic[i] / smpk) * 0.25 * duck * fadeIn * fadeOut : 0;
  shortLeft[i] = shortVoiceL[i] + shortFXL[i] * 0.65 + m;
  shortRight[i] = shortVoiceR[i] + shortFXR[i] * 0.65 + m;
}
writeWav(`${OUT}/short-mix.wav`, shortLeft, shortRight, N_short);
console.log(`✅ Short short-mix.wav written successfully: ${shortDuration}s Stereo.`);
