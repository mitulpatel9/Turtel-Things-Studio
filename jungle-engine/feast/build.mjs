// Jungle Feast Special: TTS -> fixed-length timeline (exactly 300 s) -> SFX + music -> mix.
// Run from jungle-engine/: node feast/build.mjs
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('feast/script.json', 'utf8'));
const SR = 48000, OUT = 'public/feast';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/feast', {recursive: true});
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

// ---------- timeline with fixed scene lengths ----------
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
fs.writeFileSync('src/feast/tl.json', JSON.stringify({duration, scenes, lines, words, SC}, null, 2));
console.log('duration', duration, 'lines', lines.length);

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

let seed = 42;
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
    ph += (2 * Math.PI * (f0 + (f1 - f0) * (x / d))) / SR;
    return Math.sin(ph) * Math.exp(-x / tau) * g * Math.min(1, x / 0.004);
  });
};

const FX = {
  swish: lpNoise(0.5, 600, 3000, (p) => Math.sin(Math.PI * p) ** 2, 1.1),
  whoosh: lpNoise(0.8, 400, 5000, (p) => Math.sin(Math.PI * p) ** 2, 1.3),
  rustle: mk(0.35, (x) => (rnd() * 2 - 1) * (rnd() < 0.25 ? 1 : 0.25) * Math.exp(-x / 0.09) * 0.35),
  pop: tone(0.12, 900, 300, 0.035, 0.5),
  ding: mk(1.4, (x) => (Math.sin(2 * Math.PI * 1046.5 * x) + 0.5 * Math.sin(2 * Math.PI * 1568 * x) * Math.exp(-x / 0.3)) * Math.exp(-x / 0.5) * 0.22),
  chime: mk(2.2, (x) => [523, 659, 784, 1046].reduce((a, f, i) => a + (x > i * 0.12 ? Math.sin(2 * Math.PI * f * (x - i * 0.12)) * Math.exp(-(x - i * 0.12) / 0.8) : 0), 0) * 0.14),
  thud: (() => {
    let ph = 0;
    return mk(0.45, (x) => {
      ph += (2 * Math.PI * (45 + 70 * Math.exp(-x / 0.06))) / SR;
      return (Math.sin(ph) * Math.exp(-x / 0.14) + (rnd() * 2 - 1) * Math.exp(-x / 0.008) * 0.4) * 0.9;
    });
  })(),
  boom: (() => {
    let ph = 0, l = 0;
    return mk(2.2, (x) => {
      ph += (2 * Math.PI * (35 + 60 * Math.exp(-x / 0.15))) / SR;
      const k = 1 - Math.exp((-2 * Math.PI * 900 * Math.exp(-x / 0.4)) / SR);
      l += k * (rnd() * 2 - 1 - l);
      return (Math.sin(ph) * Math.exp(-x / 0.6) + l * 2.2 * Math.exp(-x / 0.7)) * 0.9;
    });
  })(),
  cheer: mk(2.5, (x) => (rnd() * 2 - 1) * 0.12 * Math.sin((Math.PI * x) / 2.5) * (0.7 + 0.3 * Math.sin(x * 23))),
  creak: mk(0.9, (x) => Math.sin(2 * Math.PI * (120 + 60 * Math.sin(x * 9)) * x) * Math.exp(-x / 0.6) * 0.25 * (0.6 + 0.4 * Math.sin(x * 80))),
  snore: mk(1.8, (x) => {
    const p = x / 1.8;
    return (rnd() * 2 - 1) * 0.25 * Math.sin(Math.PI * Math.min(1, p * 1.6)) ** 2 * (p < 0.65 ? 1 : 0) * (0.6 + 0.4 * Math.sin(x * 2 * Math.PI * 30));
  }),
  drumroll: mk(4.5, (x) => (rnd() * 2 - 1) * (0.5 + 0.5 * Math.abs(Math.sin(x * 2 * Math.PI * 14))) * Math.min(1, x / 0.5) * (0.12 + 0.12 * x / 4.5)),
  scratch: lpNoise(0.5, 3000, 600, (p) => (1 - p) * (Math.floor(p * 18) % 2 ? 1 : 0.3), 1.0),
  wah: (() => {
    let ph = 0;
    return mk(2.2, (x) => {
      const seg = Math.min(3, Math.floor(x / 0.5));
      const f = [233, 220, 207, 196][seg] * (seg === 3 ? 1 + 0.02 * Math.sin(x * 40) : 1);
      ph += (2 * Math.PI * f) / SR;
      return (2 * ((ph / (2 * Math.PI)) % 1) - 1) * 0.12 * Math.min(1, (x % 0.5) / 0.04) * (seg === 3 ? Math.exp(-(x - 1.5) / 0.6) : 1);
    });
  })(),
  burp: (() => {
    let ph = 0;
    return mk(1.2, (x) => {
      const f = 110 - 65 * (x / 1.2) + 20 * Math.sin(x * 90);
      ph += (2 * Math.PI * f) / SR;
      const saw = 2 * ((ph / (2 * Math.PI)) % 1) - 1;
      return saw * 0.35 * Math.sin(Math.PI * (x / 1.2)) * (0.8 + 0.2 * (rnd() * 2 - 1));
    });
  })(),
  bounce: (() => {
    let ph = 0;
    return mk(0.8, (x) => {
      const f = 160 + 340 * Math.sin(Math.min(1, x / 0.25) * Math.PI * 0.5);
      ph += (2 * Math.PI * f) / SR;
      return Math.sin(ph) * Math.exp(-x / 0.25) * 0.45;
    });
  })(),
};

const fx = new Float32Array(N);
const add = (name, at, g = 1) => {
  const a = FX[name];
  if (!a) return;
  const o = Math.round(at * SR);
  for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) fx[o + i] += a[i] * g;
};

// SFX cue sheet matching the animation
const S0 = SC;
const cue = [
  ['kitchen', 0.5, 'ding', 0.8],
  ['kitchen', 1.0, 'whoosh', 0.9],
  ['kitchen', 7.5, 'pop', 0.8],
  ['kitchen', 13.5, 'whoosh', 1.1],
  ['banquet_intro', 1.0, 'chime', 1.2],
  ['banquet_intro', 7.0, 'pop', 0.8],
  ['banquet_intro', 14.0, 'creak', 0.8],
  ['wash_break', 0.8, 'ding', 1.0],
  ['wash_break', 7.5, 'whoosh', 1.4],
  ['wash_break', 12.0, 'rustle', 0.9],
  ['crime_scene', 0.5, 'chime', 0.8],
  ['crime_scene', 8.0, 'scratch', 1.2],
  ['crime_scene', 8.5, 'wah', 0.7],
  ['crime_scene', 13.5, 'thud', 0.9],
  ['investigation', 1.0, 'swish', 0.7],
  ['investigation', 8.5, 'rustle', 0.8],
  ['investigation', 15.0, 'snore', 1.2],
  ['investigation', 23.5, 'burp', 1.3],
  ['unmask_mango', 1.5, 'whoosh', 1.0],
  ['unmask_mango', 7.5, 'pop', 0.9],
  ['unmask_mango', 17.5, 'wah', 0.6],
  ['unmask_mango', 26.5, 'burp', 1.1],
  ['zip_forage', 1.0, 'whoosh', 1.5],
  ['zip_forage', 13.0, 'whoosh', 1.4],
  ['zip_forage', 13.8, 'thud', 1.1],
  ['zip_forage', 19.0, 'wah', 0.6],
  ['snooze_berry', 1.0, 'creak', 0.8],
  ['snooze_berry', 16.5, 'chime', 1.1],
  ['snooze_berry', 23.5, 'whoosh', 0.9],
  ['snooze_berry', 23.8, 'pop', 1.2],
  ['snooze_berry', 28.5, 'snore', 1.0],
  ['ellie_tree', 1.0, 'thud', 1.0],
  ['ellie_tree', 10.5, 'drumroll', 0.9],
  ['ellie_tree', 20.0, 'boom', 1.2],
  ['ellie_tree', 21.0, 'whoosh', 1.3],
  ['melon_bounce', 1.5, 'bounce', 1.5],
  ['melon_bounce', 2.5, 'whoosh', 1.4],
  ['melon_bounce', 9.5, 'boom', 1.0],
  ['melon_bounce', 10.0, 'chime', 1.3],
  ['melon_bounce', 16.0, 'pop', 0.8],
  ['melon_bounce', 16.5, 'pop', 0.8],
  ['melon_bounce', 17.0, 'pop', 0.8],
  ['feast_celebrate', 1.0, 'chime', 1.2],
  ['feast_celebrate', 11.5, 'cheer', 1.2],
  ['outro_button', 1.0, 'ding', 0.8],
  ['outro_button', 5.0, 'whoosh', 1.0],
  ['outro_button', 5.3, 'burp', 1.2],
];
for (const [scn, off, name, g] of cue) add(name, S0[scn] + off, g);

// ---------- music: cozy festive & slapstick orchestral ----------
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const put = (t, a, fn, d) => {
  const o = Math.round(t * SR), L = Math.round(d * SR);
  for (let i = 0; i < L && o + i < N; i++) if (o + i >= 0) music[o + i] += fn(i / SR) * a;
};
const piano = (t, m, d, a) =>
  put(t, a, (x) => {
    const f = mtof(m);
    return (Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 1.0) + 0.35 * Math.sin(4 * Math.PI * f * x) * Math.exp(-x / 0.5)) * Math.min(1, x / 0.004);
  }, d);
const pad = (t, m, d, a) =>
  put(t, a, (x) => {
    const f = mtof(m);
    return (Math.sin(2 * Math.PI * f * x) + 0.5 * Math.sin(2 * Math.PI * f * 1.005 * x)) * Math.min(1, x / 0.6) * Math.min(1, (d - x) / 0.8);
  }, d);
const saw = (f, x) => 2 * ((f * x) % 1) - 1;
const synthBass = (t, m, d, a) =>
  put(t, a, (x) => {
    const f = mtof(m);
    return (saw(f, x) * 0.6 + Math.sin(2 * Math.PI * f * x)) * Math.exp(-x / 0.25) * Math.min(1, x / 0.005);
  }, d);
const kick = (t, a) => {
  let ph = 0;
  put(t, a, (x) => {
    ph += (2 * Math.PI * (50 + 120 * Math.exp(-x / 0.03))) / SR;
    return Math.sin(ph) * Math.exp(-x / 0.18);
  }, 0.4);
};
const snare = (t, a) =>
  put(t, a, (x) => ((rnd() * 2 - 1) * 0.7 + Math.sin(2 * Math.PI * 190 * x) * 0.3) * Math.exp(-x / 0.08), 0.25);
const hat = (t, a) => put(t, a, (x) => (rnd() * 2 - 1) * Math.exp(-x / 0.015), 0.06);

// Section 1: Kitchen & Banquet Prep (warm bouncy acoustic 100 bpm)
const harvestAcoustic = (from, to, bpm = 100) => {
  const b = 60 / bpm, ch = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]];
  for (let k = 0; from + k * b * 4 < to; k++) {
    const t = from + k * b * 4, c = ch[k % 4];
    for (const m of c) pad(t, m, b * 4 + 0.8, 0.025);
    for (let e = 0; e < 8; e++) piano(t + e * b / 2, c[[0, 2, 1, 3, 2, 1, 3, 1][e]] + 12, 1.4, 0.04 * (e % 2 ? 0.6 : 1));
    for (let q = 0; q < 4; q++) {
      if (q === 0 || q === 2) kick(t + q * b, 0.35);
      if (q === 1 || q === 3) snare(t + q * b, 0.15);
      hat(t + q * b + b / 2, 0.05);
    }
  }
};

// Section 2: Slapstick Comedy / Chaos Investigation (96 bpm, sneaky staccato bass)
const sneakyComedy = (from, to, bpm = 96) => {
  const b = 60 / bpm, ch = [[45, 48, 52], [41, 45, 48], [43, 47, 50], [40, 44, 47]];
  for (let k = 0; from + k * b * 4 < to; k++) {
    const t = from + k * b * 4, c = ch[k % 4];
    for (let e = 0; e < 8; e++) synthBass(t + e * b / 2, c[e % 3] - 12, b / 2, 0.08);
    for (let q = 0; q < 4; q++) {
      kick(t + q * b, 0.3);
      if (q % 2) snare(t + q * b, 0.16);
      hat(t + q * b + b / 2, 0.06);
    }
  }
};

// Section 3: Climax & Sunset Celebration (112 bpm, grand four-on-the-floor harvest brass)
const grandHarvest = (from, to, bpm = 112) => {
  const b = 60 / bpm, ch = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]];
  for (let k = 0; from + k * b * 4 < to; k++) {
    const t = from + k * b * 4, c = ch[k % 4];
    for (let q = 0; q < 4; q++) {
      kick(t + q * b, 0.45);
      hat(t + q * b + b / 2, 0.08);
      if (q % 2) snare(t + q * b, 0.2);
    }
    for (let e = 0; e < 8; e++) synthBass(t + e * b / 2, c[e % 2 ? 1 : 0] - 12, b / 2, 0.1);
    for (const m of c) pad(t, m + 12, b * 4, 0.03);
  }
};

// Map music sections
harvestAcoustic(S0.kitchen, S0.crime_scene);
sneakyComedy(S0.crime_scene, S0.melon_bounce);
grandHarvest(S0.melon_bounce, duration);

let mpk = 0;
for (const v of music) mpk = Math.max(mpk, Math.abs(v));
let env = 0;
const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
const out = new Int16Array(N * 2);
for (let i = 0; i < N; i++) {
  const v = Math.abs(voice[i]);
  env += (v > env ? aA : aR) * (v - env);
  const duck = 1 - 0.5 * Math.min(1, env / 0.08);
  const x = i / SR;
  const fade = Math.min(1, x / 0.4) * Math.min(1, (duration - x) / 1.8);
  const s = voice[i] + fx[i] * 0.55 + (music[i] / mpk) * 0.22 * duck * fade;
  const l = Math.round(Math.max(-1, Math.min(1, s)) * 32767);
  out[2 * i] = l;
  out[2 * i + 1] = l;
}

const h = Buffer.alloc(44);
h.write('RIFF', 0);
h.writeUInt32LE(36 + out.byteLength, 4);
h.write('WAVE', 8);
h.write('fmt ', 12);
h.writeUInt32LE(16, 16);
h.writeUInt16LE(1, 20);
h.writeUInt16LE(2, 22);
h.writeUInt32LE(SR, 24);
h.writeUInt32LE(SR * 4, 28);
h.writeUInt16LE(4, 32);
h.writeUInt16LE(16, 34);
h.write('data', 36);
h.writeUInt32LE(out.byteLength, 40);
fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([h, Buffer.from(out.buffer)]));
console.log('mix written: 300 seconds (5:00)');
