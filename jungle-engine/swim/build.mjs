// The Jungle Swimming Race (Main Episode, 300s): TTS -> fixed scene timeline -> SFX + music -> mix.
// Run from jungle-engine/: node swim/build.mjs
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('swim/script.json', 'utf8'));
const SR = 48000, OUT = 'public/swim';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/swim', {recursive: true});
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

console.log('Generating voice lines for swim episode...');
let t0 = 0;
const scenes = [], lines = [], words = [], pcms = [];
for (const sc of S.scenes) {
  const start = t0;
  let prevLineEnd = start;
  for (const [who, text, at] of sc.lines) {
    const [voice, opts] = S.voices[who];
    const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, text])).digest('hex').slice(0, 10)}`;
    await tts(dir, voice, opts, text);
    const pcm = trim(decode(`${dir}/audio.mp3`));
    const s = start + at, e = s + pcm.length / SR;
    if (s < prevLineEnd - 0.05) {
      console.warn(`WARN line overlap in ${sc.id}: ${who} at ${s.toFixed(2)}s vs prev end ${prevLineEnd.toFixed(2)}s`);
    }
    prevLineEnd = e;
    if (e > start + sc.dur) {
      console.warn(`WARN line runs past scene end: ${sc.id} "${text}" by ${(e - start - sc.dur).toFixed(2)}s`);
    }

    for (const m of JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter((m) => m.Type === 'WordBoundary')) {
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
    console.log(sc.id.padEnd(14), who.padEnd(7), s.toFixed(2).padStart(6), '->', e.toFixed(2).padStart(6), text);
  }
  scenes.push({id: sc.id, start, end: start + sc.dur});
  t0 += sc.dur;
}

const duration = t0;
const SC = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
fs.writeFileSync('src/swim/tl.json', JSON.stringify({duration, scenes, lines, words, SC}, null, 2));
console.log(`\nTimeline written: ${duration}s total (${scenes.length} scenes, ${lines.length} lines)`);

// ---- Audio Mix ----
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N);
for (const p of pcms) {
  const o = Math.round(p.t * SR);
  const g = p.who === 'turtel' ? 1.0 : 0.95;
  for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i] * g;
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
    l += k * ((rnd() * 2 - 1) - l);
    return l * env(p) * g;
  });
};

const FX = {
  splash: lpN(1.2, 500, 3600, (p) => Math.exp(-p * 3.0), 1.3),
  bigSplash: lpN(1.8, 300, 2800, (p) => Math.exp(-p * 2.2), 1.6),
  bubbles: mk(1.5, (x) => Math.sin(2 * Math.PI * (400 + 300 * Math.sin(x * 35)) * x) * Math.exp(-x / 0.8) * 0.15),
  horn: mk(1.2, (x) => (Math.sin(2 * Math.PI * 220 * x) + 0.6 * Math.sin(2 * Math.PI * 440 * x)) * Math.min(1, x / 0.05) * Math.exp(-x / 0.9) * 0.35),
  whistle: mk(0.6, (x) => Math.sin(2 * Math.PI * (1400 + 400 * Math.sin(x * 15)) * x) * Math.exp(-x / 0.45) * 0.2),
  whoosh: lpN(0.8, 300, 4200, (p) => Math.sin(Math.PI * p) ** 2, 1.2),
  bonk: (() => {
    let ph = 0;
    return mk(0.45, (x) => {
      ph += (2 * Math.PI * (850 * Math.exp(-x / 0.08) + 260)) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.12) * 0.6;
    });
  })(),
  snap: mk(0.3, (x) => ((rnd() * 2 - 1) * Math.exp(-x / 0.015) * 0.85 + Math.sin(2 * Math.PI * 2000 * x) * Math.exp(-x / 0.02) * 0.3)),
  ding: mk(1.6, (x) => (Math.sin(2 * Math.PI * 1046.5 * x) + 0.5 * Math.sin(2 * Math.PI * 1568 * x) * Math.exp(-x / 0.3)) * Math.exp(-x / 0.5) * 0.25),
  pop: (() => {
    let ph = 0;
    return mk(0.14, (x) => {
      ph += (2 * Math.PI * (320 + 600 * Math.exp(-x / 0.02))) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.035) * 0.5;
    });
  })(),
  cheer: mk(3.0, (x) => (rnd() * 2 - 1) * Math.min(1, x / 0.3) * Math.exp(-x / 2.5) * 0.2),
  applause: mk(2.5, (x) => (rnd() * 2 - 1) * Math.exp(-x / 1.8) * 0.22),
  drip: mk(0.3, (x) => Math.sin(2 * Math.PI * 1200 * x * (1 + 0.5 * x)) * Math.exp(-x / 0.05) * 0.2),
  fanfare: mk(2.0, (x) => (Math.sin(2 * Math.PI * 523.25 * x) + Math.sin(2 * Math.PI * 659.25 * x) + Math.sin(2 * Math.PI * 783.99 * x)) * Math.exp(-x / 0.9) * 0.22),
  wink: mk(0.3, (x) => Math.sin(2 * Math.PI * (2000 + 2000 * x) * x) * Math.exp(-x / 0.08) * 0.2),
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
  // scene1: intro
  [0.8, 'whistle', 0.8], [6.5, 'whoosh', 0.6], [13.2, 'splash', 0.7],
  // scene2: rules
  [SC.rules + 1.0, 'pop', 0.6], [SC.rules + 7.5, 'ding', 0.8],
  // scene3: start
  [SC.start + 6.2, 'horn', 1.3], [SC.start + 6.8, 'bigSplash', 1.5], [SC.start + 8.5, 'splash', 1.0], [SC.start + 17.5, 'bigSplash', 1.4], [SC.start + 18.5, 'bubbles', 1.0],
  // scene4: zippanic
  [SC.zippanic + 1.2, 'splash', 0.9], [SC.zippanic + 5.0, 'whoosh', 0.8], [SC.zippanic + 14.5, 'splash', 1.1],
  // scene5: mangovines
  [SC.mangovines + 1.2, 'whoosh', 0.7], [SC.mangovines + 8.2, 'whoosh', 0.9], [SC.mangovines + 19.8, 'snap', 1.3], [SC.mangovines + 20.2, 'bigSplash', 1.4], [SC.mangovines + 22.5, 'bonk', 0.8],
  // scene6: turtelglide
  [SC.turtelglide + 1.2, 'drip', 0.8], [SC.turtelglide + 7.5, 'pop', 0.7], [SC.turtelglide + 13.8, 'wink', 0.9],
  // scene7: underwater
  [SC.underwater + 0.5, 'bubbles', 1.0], [SC.underwater + 8.0, 'bubbles', 0.8], [SC.underwater + 18.0, 'bubbles', 0.9], [SC.underwater + 26.0, 'drip', 0.7],
  // scene8: rapids
  [SC.rapids + 1.0, 'splash', 1.2], [SC.rapids + 7.2, 'pop', 1.0], [SC.rapids + 7.5, 'bigSplash', 1.3], [SC.rapids + 14.2, 'splash', 1.1], [SC.rapids + 21.0, 'splash', 1.1],
  // scene9: finalstretch
  [SC.finalstretch + 1.2, 'whoosh', 0.8], [SC.finalstretch + 8.2, 'splash', 1.2], [SC.finalstretch + 14.2, 'splash', 1.2], [SC.finalstretch + 20.5, 'cheer', 0.9],
  // scene10: twist
  [SC.twist + 5.5, 'drip', 0.9], [SC.twist + 6.0, 'ding', 1.4], [SC.twist + 13.0, 'splash', 0.8], [SC.twist + 20.5, 'bonk', 1.0],
  // scene11: fact
  [SC.fact + 1.0, 'ding', 1.0], [SC.fact + 8.2, 'applause', 1.0], [SC.fact + 17.5, 'fanfare', 1.2], [SC.fact + 23.5, 'wink', 1.1], [SC.fact + 28.0, 'cheer', 1.2],
].forEach(([at, name, g]) => addFx(name, at, g));

// ---- Music: 300 seconds of dynamic, adaptive cartoon score ----
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const put = (t, a, fn, d) => {
  const o = Math.round(t * SR), L = Math.round(d * SR);
  for (let i = 0; i < L && o + i < N; i++) {
    if (o + i >= 0) music[o + i] += fn(i / SR) * a;
  }
};
const pluck = (t, m, a, bright = 1) =>
  put(
    t,
    a,
    (x) => {
      const f = mtof(m);
      return (Math.sin(2 * Math.PI * f * x) + 0.35 * bright * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.22);
    },
    0.6,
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

// Chord progression: F - Dm - Bb - C
const ch = [
  [53, 57, 60],
  [50, 53, 57],
  [46, 50, 53],
  [48, 52, 55],
];
const mel = [65, 69, 72, 77, 72, 69, 65, 60];
const bpm = 116;
const bt = 60 / bpm;

for (let k = 0; k * bt < duration; k++) {
  const t0 = k * bt;
  const c = ch[Math.floor(k / 4) % 4];

  // Check scene mood
  const isUnderwater = t0 >= SC.underwater && t0 < SC.underwater + 30;
  const isSuspense = (t0 >= SC.start + 5.0 && t0 < SC.start + 8.0) || (t0 >= SC.twist + 4.5 && t0 < SC.twist + 8.0);
  const isHighAction = (t0 >= SC.rapids && t0 < SC.rapids + 30) || (t0 >= SC.finalstretch && t0 < SC.finalstretch + 25);

  if (isSuspense) continue;

  if (isUnderwater) {
    // Gentle underwater harp / marimba arpeggio with soft lows
    pluck(t0, c[0] + 12, 0.08, 0.2);
    pluck(t0 + bt / 2, c[1] + 12, 0.06, 0.2);
    pluck(t0 + bt / 4, c[2] + 12, 0.05, 0.2);
    pluck(t0 + (3 * bt) / 4, c[0] + 24, 0.04, 0.1);
    continue;
  }

  // Normal / race action beat
  pluck(t0, c[0] - 12, 0.11);
  pluck(t0 + bt / 2, c[1 + (k % 2)], 0.055);
  if (k % 2 === 0) pluck(t0, mel[(k / 2) % 8], 0.045);

  kick(t0, k % 2 === 0 ? 0.42 : 0);
  if (k % 2) snare(t0, 0.18);
  hat(t0 + bt / 2, 0.055);

  if (isHighAction) {
    snare(t0 + bt / 4, 0.14);
    kick(t0 + bt / 2, 0.32);
    hat(t0 + bt / 4, 0.045);
  }
}

// Master Mix & Voice Ducking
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
  const fade = Math.min(1, t / 0.5) * Math.min(1, (duration - t) / 1.0);
  finalMix[i] = (voice[i] + fx[i] * 0.68 + music[i] * 0.3 * duck) * fade;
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
