// Zip's Slowest Day Ever: TTS synthesis + SFX + score + stereo WAV mix
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('slowest/script.json', 'utf8'));
const SR = 48000, OUT = 'public/slowest';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('src/slowest', { recursive: true });

const VOICES = {
  turtel: ['en-US-AndrewNeural', { rate: '-6%', pitch: '-2Hz' }],
  zip: ['en-US-AnaNeural', { rate: '+18%', pitch: '+6Hz' }],
  mango: ['en-US-GuyNeural', { rate: '+10%', pitch: '+14Hz' }],
  pip: ['en-GB-MaisieNeural', { rate: '+22%', pitch: '+12Hz' }],
  ellie: ['en-US-JennyNeural', { rate: '-10%', pitch: '-8Hz' }],
  snooze: ['en-US-GuyNeural', { rate: '-42%', pitch: '-14Hz' }]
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

console.log('=== Synthesizing Spoken Dialogue ===');
const lines = [], words = [], pcms = [];
let prevEnd = 0;
let overlapFound = false;

for (const item of S.lines) {
  const { who, s: at, text } = item;
  const [voice, opts] = VOICES[who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, text);
  const pcm = trim(decode(`${dir}/audio.mp3`));
  const endTime = +(at + pcm.length / SR).toFixed(3);

  if (at < prevEnd) {
    console.error(`⚠️ OVERLAP DETECTED: ${who} starts at ${at} but previous line ended at ${prevEnd}!`);
    overlapFound = true;
  }
  prevEnd = endTime;

  const meta = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8'));
  for (const m of meta.Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    words.push({
      w,
      n: norm(w),
      who,
      s: +(at + m.Data.Offset / 1e7).toFixed(3),
      e: +(at + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3)
    });
  }

  lines.push({ who, text, s: at, e: endTime });
  pcms.push({ t: at, pcm });
  console.log(`${who.padEnd(8)} ${at.toFixed(1)}s -> ${endTime.toFixed(2)}s  "${text}"`);
}

if (overlapFound) {
  throw new Error('Overlapping lines detected! Fix start times in script.json.');
}

const duration = S.dur;
fs.writeFileSync('src/slowest/tl.json', JSON.stringify({ duration, lines, words }, null, 2));
console.log(`✅ Dialogue processed cleanly: ${lines.length} lines, 0 overlaps.`);

// ---- mix audio ----
const N = Math.ceil(duration * SR);
const voiceTrack = new Float32Array(N);
for (const p of pcms) {
  const o = Math.round(p.t * SR);
  for (let i = 0; i < p.pcm.length && o + i < N; i++) voiceTrack[o + i] += p.pcm[i];
}

let pk = 0;
for (const v of voiceTrack) pk = Math.max(pk, Math.abs(v));
if (pk > 0) {
  for (let i = 0; i < N; i++) voiceTrack[i] *= 0.82 / pk;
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
    const p = x / d, fc = f0 + (f1 - f0) * p, k = 1 - Math.exp(-2 * Math.PI * fc / SR);
    l += k * ((rnd() * 2 - 1) - l);
    return l * env(p) * g;
  });
};

// Procedural sound effects
const FX = {
  whoosh: lpN(0.7, 400, 4500, (p) => Math.sin(Math.PI * p) ** 2, 1.4),
  sonicBoom: mk(1.8, (x) => {
    const sweep = Math.sin(2 * Math.PI * (60 + 120 * Math.exp(-x / 0.1)) * x);
    return (sweep * Math.exp(-x / 0.8) + (rnd() * 2 - 1) * Math.exp(-x / 0.25) * 0.5) * 0.95;
  }),
  bonk: (() => {
    let ph = 0;
    return mk(0.4, (x) => {
      ph += 2 * Math.PI * (800 * Math.exp(-x / 0.07) + 260) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.1) * 0.55;
    });
  })(),
  pop: (() => {
    let ph = 0;
    return mk(0.12, (x) => {
      ph += 2 * Math.PI * (350 + 650 * Math.exp(-x / 0.02)) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.035) * 0.5;
    });
  })(),
  ding: mk(1.4, (x) => (Math.sin(2 * Math.PI * 1046.5 * x) + 0.5 * Math.sin(2 * Math.PI * 1568 * x) * Math.exp(-x / 0.3)) * Math.exp(-x / 0.5) * 0.25),
  vibrate: mk(1.2, (x) => Math.sin(2 * Math.PI * 65 * x) * (0.8 + 0.2 * Math.sin(2 * Math.PI * 8 * x)) * Math.exp(-x / 1.1) * 0.35),
  clink: mk(0.35, (x) => Math.sin(2 * Math.PI * 2400 * x) * Math.exp(-x / 0.08) * 0.3),
  fanfare: mk(2.8, (x) => {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    return chord.reduce((a, f, i) => a + (x > i * 0.08 ? Math.sin(2 * Math.PI * f * (x - i * 0.08)) * Math.exp(-(x - i * 0.08) / 0.8) : 0), 0) * 0.15;
  }),
  cheer: lpN(2.5, 300, 3000, (p) => Math.sin(Math.PI * p) ** 1.5, 0.45),
  rumble: mk(3.0, (x) => ((rnd() * 2 - 1) * 0.4 + Math.sin(2 * Math.PI * 55 * x) * 0.6) * Math.min(1, x / 0.5) * Math.exp(-x / 2.5) * 0.4)
};

const fxTrack = new Float32Array(N);
const addFX = (name, at, g = 1) => {
  const a = FX[name];
  if (!a) return;
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N; i++) {
    if (o + i >= 0) fxTrack[o + i] += a[i] * g;
  }
};

// Cues across the 5 minutes
const CUES = [
  // Scene 1: Tornado start & Bet
  [0.5, 'whoosh', 1.2], [1.2, 'whoosh', 1.3], [1.9, 'whoosh', 1.4], [3.2, 'bonk', 0.8], [9.2, 'ding', 1.0], [14.0, 'pop', 0.7], [26.0, 'vibrate', 0.8],
  // Scene 2: Snail walk & leg vibration
  [38.5, 'pop', 0.5], [42.0, 'vibrate', 1.2], [46.5, 'vibrate', 1.4], [52.0, 'clink', 0.6], [57.0, 'pop', 0.7], [64.5, 'vibrate', 1.0],
  // Scene 3: Fruit stacking
  [77.5, 'pop', 0.6], [82.0, 'clink', 0.5], [87.0, 'vibrate', 0.9], [92.0, 'vibrate', 1.2], [97.0, 'whoosh', 1.0], [98.5, 'bonk', 1.2], [102.0, 'pop', 0.8],
  // Scene 4: Sloth breathing
  [117.5, 'clink', 0.5], [123.0, 'pop', 0.6], [128.0, 'vibrate', 0.6], [133.0, 'vibrate', 1.2], [137.0, 'pop', 0.7], [141.0, 'vibrate', 1.4],
  // Scene 5: Ellie's Tea Walk
  [158.0, 'clink', 0.8], [163.0, 'clink', 0.6], [168.5, 'vibrate', 0.9], [174.0, 'vibrate', 1.1], [179.0, 'clink', 0.7], [184.0, 'ding', 1.2], [189.0, 'fanfare', 0.7],
  // Scene 6: The Rolling Cart Crisis
  [198.0, 'clink', 0.5], [204.0, 'rumble', 0.7], [209.0, 'bonk', 0.9], [214.0, 'rumble', 1.2], [218.0, 'whoosh', 1.1], [223.0, 'rumble', 1.4], [229.0, 'whoosh', 1.2], [235.0, 'vibrate', 1.3], [240.0, 'ding', 1.2],
  // Scene 7: Sonic Rescue & Finish
  [252.5, 'sonicBoom', 1.5], [254.0, 'whoosh', 1.4], [255.5, 'whoosh', 1.5], [257.0, 'pop', 0.9], [258.5, 'pop', 0.9], [260.0, 'pop', 1.0], [262.0, 'bonk', 1.1],
  [269.0, 'cheer', 1.2], [274.0, 'fanfare', 1.3], [285.0, 'ding', 1.4], [291.0, 'cheer', 1.0], [296.0, 'pop', 0.7]
];
CUES.forEach(([at, name, g]) => addFX(name, at, g));

// Dynamic Musical Score
const musicTrack = new Float32Array(N);
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const putNote = (t, a, fn, d) => {
  const o = Math.round(t * SR), L = Math.round(d * SR);
  for (let i = 0; i < L && o + i < N; i++) {
    if (o + i >= 0) musicTrack[o + i] += fn(i / SR) * a;
  }
};
const pluck = (t, m, a, decay = 0.25) => putNote(t, a, (x) => Math.sin(2 * Math.PI * mtof(m) * x) * Math.exp(-x / decay), decay * 2.5);
const kick = (t, a) => putNote(t, a, (x) => Math.sin(2 * Math.PI * (50 + 80 * Math.exp(-x / 0.04)) * x) * Math.exp(-x / 0.18), 0.35);
const snare = (t, a) => putNote(t, a, (x) => ((rnd() * 2 - 1) * 0.6 + Math.sin(2 * Math.PI * 180 * x) * 0.3) * Math.exp(-x / 0.09), 0.25);
const hat = (t, a) => putNote(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.02), 0.08);

// Compose 300 seconds of music adapted to each scene
const BPM = 108;
const beat = 60 / BPM;
const totalBeats = Math.floor(duration / beat);

const chordsMajor = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]];
const chordsZen = [[60, 67, 72], [62, 69, 74], [65, 72, 77], [60, 67, 72]];
const chordsTense = [[57, 60, 64], [53, 57, 60], [55, 58, 62], [57, 60, 65]];

for (let b = 0; b < totalBeats; b++) {
  const t = b * beat;
  if (t >= duration - 0.5) break;

  // Scene 1: Jungle Clearing (0 - 35s)
  if (t < 35) {
    const c = chordsMajor[Math.floor(b / 4) % 4];
    pluck(t, c[0], 0.15);
    pluck(t + beat / 2, c[1], 0.1);
    if (b % 2 === 0) kick(t, 0.35);
    if (b % 2 === 1) snare(t, 0.15);
    hat(t + beat / 2, 0.05);
  }
  // Scene 2: Snail Walk (35 - 75s) - comical stealth pizzicato
  else if (t < 75) {
    if (b % 2 === 0) pluck(t, 48 + (b % 4) * 2, 0.18, 0.12);
    if (b % 4 === 2) pluck(t, 60, 0.1, 0.15);
    hat(t, 0.04);
  }
  // Scene 3: Fruit Stacking (75 - 115s) - playful bounce
  else if (t < 115) {
    const c = chordsMajor[(Math.floor(b / 4) + 1) % 4];
    pluck(t, c[0], 0.14);
    pluck(t + beat / 2, c[2], 0.09);
    if (b % 2 === 0) kick(t, 0.3);
    if (b % 2 === 1) snare(t, 0.14);
  }
  // Scene 4: Sloth Academy (115 - 155s) - ambient calm
  else if (t < 155) {
    if (b % 8 === 0) {
      const c = chordsZen[(b / 8) % 4];
      pluck(t, c[0], 0.12, 1.2);
      pluck(t + 0.3, c[1], 0.1, 1.0);
    }
  }
  // Scene 5: Ellie's Tea Walk (155 - 195s) - suspenseful tiptoe
  else if (t < 195) {
    const c = chordsTense[Math.floor(b / 4) % 4];
    pluck(t, c[0], 0.15, 0.15);
    pluck(t + beat / 2, c[1], 0.12, 0.15);
    if (b % 4 === 0) kick(t, 0.25);
  }
  // Scene 6: Cart Crisis (195 - 250s) - dramatic driving pulse
  else if (t < 250) {
    const c = chordsTense[Math.floor(b / 2) % 4];
    pluck(t, c[0] - 12, 0.22, 0.2);
    pluck(t + beat / 2, c[1], 0.15, 0.15);
    kick(t, 0.45);
    snare(t + beat / 2, 0.2);
    hat(t + beat / 4, 0.06);
  }
  // Scene 7: Sonic Rescue & Grand Fanfare (250 - 300s)
  else {
    const c = chordsMajor[Math.floor(b / 2) % 4];
    pluck(t, c[0] + 12, 0.2, 0.3);
    pluck(t + beat / 2, c[2] + 12, 0.18, 0.3);
    kick(t, 0.45);
    snare(t + beat / 2, 0.25);
    hat(t + beat / 4, 0.07);
    hat(t + 3 * beat / 4, 0.07);
  }
}

let mpk = 0;
for (const v of musicTrack) mpk = Math.max(mpk, Math.abs(v));

// Smooth envelope follower for ducking
let env = 0;
const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
const outBuffer = new Int16Array(N * 2);

for (let i = 0; i < N; i++) {
  const v = Math.abs(voiceTrack[i]);
  env += (v > env ? aA : aR) * (v - env);
  const duck = 1 - 0.48 * Math.min(1, env / 0.08);
  const x = i / SR;
  const fadeIn = Math.min(1, x / 0.4);
  const fadeOut = Math.min(1, (duration - x) / 0.5);

  const m = mpk > 0 ? (musicTrack[i] / mpk) * 0.26 * duck * fadeIn * fadeOut : 0;
  const s = voiceTrack[i] + fxTrack[i] * 0.65 + m;
  const sample = Math.round(Math.max(-1, Math.min(1, s)) * 32767);
  outBuffer[2 * i] = sample;     // Left channel
  outBuffer[2 * i + 1] = sample; // Right channel (STEREO)
}

// Write 48kHz 16-bit STEREO WAV header
const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + outBuffer.byteLength, 4);
header.write('WAVE', 8);
header.write('fmt ', 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);            // PCM
header.writeUInt16LE(2, 22);            // 2 Channels (Stereo)
header.writeUInt32LE(SR, 24);           // 48000 Hz
header.writeUInt32LE(SR * 4, 28);       // 48000 * 2 * 2 = 192000 bytes/sec
header.writeUInt16LE(4, 32);            // Block align
header.writeUInt16LE(16, 34);           // 16 bits per sample
header.write('data', 36);
header.writeUInt32LE(outBuffer.byteLength, 40);

fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([header, Buffer.from(outBuffer.buffer)]));
console.log(`✅ mix.wav written successfully: ${duration}s, 48kHz Stereo.`);
