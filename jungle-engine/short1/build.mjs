// Short 1 audio: TTS lines -> timeline -> mix (voice + SFX + bouncy music). Run from jungle-engine/
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import ffmpeg from 'ffmpeg-static';

const S = JSON.parse(fs.readFileSync('short1/script.json', 'utf8'));
const SR = 48000, OUT = 'public/short1';
fs.mkdirSync(OUT, {recursive: true});
fs.mkdirSync('src/short1', {recursive: true});
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

async function tts(dir, voice, opts, text) {
  if (fs.existsSync(`${dir}/audio.mp3`) && fs.existsSync(`${dir}/metadata.json`)) return;
  fs.mkdirSync(dir, {recursive: true});
  for (let a = 1; a <= 5; a++) {
    const t = new MsEdgeTTS();
    try {
      await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {wordBoundaryEnabled: true});
      await t.toFile(dir, text, opts);
      t.close();
      return;
    } catch (e) { t.close(); console.warn('retry', a, e.message); await new Promise((r) => setTimeout(r, 1500 * a)); }
  }
  throw new Error('TTS failed');
}
const decode = (f) => new Float32Array(new Uint8Array(spawnSync(ffmpeg, ['-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 28}).stdout).buffer);
const trim = (a) => { let e = a.length - 1; while (e > 0 && Math.abs(a[e]) < 0.01) e--; return a.subarray(0, Math.min(a.length, e + Math.round(0.08 * SR))); };

let t = S.start;
const lines = [], words = [], pcms = [];
for (const [i, l] of S.lines.entries()) {
  if (i > 0) t += l.gap ?? 0.4;
  const [voice, opts] = S.voices[l.who];
  const dir = `${OUT}/vo/${createHash('md5').update(JSON.stringify([voice, opts, l.text])).digest('hex').slice(0, 10)}`;
  await tts(dir, voice, opts, l.text);
  const pcm = trim(decode(`${dir}/audio.mp3`));
  for (const m of JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter((m) => m.Type === 'WordBoundary')) {
    const w = m.Data.text.Text;
    if (!/[A-Za-z0-9]/.test(w)) continue;
    words.push({w, n: norm(w), who: l.who, s: +(t + m.Data.Offset / 1e7).toFixed(3), e: +(t + (m.Data.Offset + m.Data.Duration) / 1e7).toFixed(3)});
  }
  lines.push({id: l.id, who: l.who, s: +t.toFixed(3), e: +(t + pcm.length / SR).toFixed(3)});
  pcms.push({t, pcm});
  t += pcm.length / SR;
}
const duration = +(t + S.tail).toFixed(3);
const L = Object.fromEntries(lines.map((l) => [l.id, l]));
const goWord = words.find((w) => w.n === 'go' && w.s >= L.go.s);
const cues = {go: goWord ? goWord.s : L.go.e - 0.3, card: L.slow.e + 0.2, snail: L.won.s - 1.5, end: duration};
fs.writeFileSync('src/short1/tl.json', JSON.stringify({duration, lines, words, cues, L}));
console.log('duration', duration, JSON.stringify(cues));

// ---------- mix ----------
const N = Math.ceil(duration * SR);
const voice = new Float32Array(N);
for (const p of pcms) { const o = Math.round(p.t * SR); for (let i = 0; i < p.pcm.length && o + i < N; i++) voice[o + i] += p.pcm[i]; }
let pk = 0; for (const v of voice) pk = Math.max(pk, Math.abs(v));
for (let i = 0; i < N; i++) voice[i] *= 0.82 / pk;
let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const mk = (d, fn) => { const a = new Float32Array(Math.round(d * SR)); for (let i = 0; i < a.length; i++) a[i] = fn(i / SR); return a; };
const whistle = mk(0.5, (x) => Math.sin(2 * Math.PI * (2600 + 120 * Math.sin(2 * Math.PI * 38 * x)) * x) * Math.min(1, x / 0.02) * Math.min(1, (0.5 - x) / 0.05) * 0.18);
let lp = 0; const zoom = mk(0.7, (x) => { const p = x / 0.7, fc = 600 + 4000 * Math.sin(Math.PI * p), k = 1 - Math.exp(-2 * Math.PI * fc / SR); lp += k * ((rnd() * 2 - 1) - lp); return lp * Math.sin(Math.PI * p) ** 3 * 1.6; });
const tick = mk(0.05, (x) => (Math.sin(2 * Math.PI * 2000 * x) * 0.6 + (rnd() * 2 - 1) * 0.4) * Math.exp(-x / 0.008) * 0.35);
let ph = 0; const boing = mk(0.5, (x) => { ph += 2 * Math.PI * (220 + 160 * Math.sin(x * 38) * Math.exp(-x / 0.15)) / SR; return Math.sin(ph) * Math.exp(-x / 0.18) * 0.35; });
let lp2 = 0; const swish = mk(0.5, (x) => { const p = x / 0.5, fc = 500 + 2200 * Math.sin(Math.PI * p), k = 1 - Math.exp(-2 * Math.PI * fc / SR); lp2 += k * ((rnd() * 2 - 1) - lp2); return lp2 * Math.sin(Math.PI * p) ** 2; });
const ding = mk(1.2, (x) => (Math.sin(2 * Math.PI * 1046.5 * x) + 0.5 * Math.sin(2 * Math.PI * 1568 * x)) * Math.exp(-x / 0.4) * 0.2);
const fx = new Float32Array(N);
const add = (a, at, g = 1) => { const o = Math.round(at * SR); for (let i = 0; i < a.length && o + i < N; i++) if (o + i >= 0) fx[o + i] += a[i] * g; };
add(swish, 0.05, 0.6); add(whistle, cues.go, 1);
for (let s = cues.go + 0.5; s < cues.card; s += 1) add(tick, s, 0.7);
add(swish, cues.card, 0.8); add(boing, cues.card + 0.4, 0.8);
add(zoom, cues.snail, 1.2); add(ding, L.moving.e - 0.2, 0.7); add(whistle, L.rematch.e - 0.15, 0.6);

// bouncy plucked music, 112 bpm; goes quiet during the slow part for comedy
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const music = new Float32Array(N);
const pluck = (t0, m, a) => { const f = mtof(m), o = Math.round(t0 * SR); for (let i = 0; i < 0.5 * SR && o + i < N; i++) { const x = i / SR; music[o + i] += (Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x / 0.12) * a; } };
const beat = 60 / 112, prog = [[53, 57, 60], [50, 53, 57], [46, 50, 53], [48, 52, 55]];
for (let b = 0; b * beat < duration; b++) {
  const tb = b * beat, ch = prog[Math.floor(b / 4) % 4];
  const quiet = tb > L.slow.s && tb < cues.snail - 0.2;
  pluck(tb, ch[0] - 12, quiet ? 0.04 : 0.12);
  if (!quiet) { pluck(tb + beat / 2, ch[1 + (b % 2)], 0.07); if (b % 4 === 3) pluck(tb + beat * 0.75, ch[2] + 12, 0.05); }
}
let mpk = 0; for (const v of music) mpk = Math.max(mpk, Math.abs(v));
let env = 0; const aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.3 * SR));
const out = new Int16Array(N * 2);
for (let i = 0; i < N; i++) {
  const v = Math.abs(voice[i]); env += (v > env ? aA : aR) * (v - env);
  const duck = 1 - 0.45 * Math.min(1, env / 0.08), x = i / SR;
  const fade = Math.min(1, x / 0.3) * Math.min(1, (duration - x) / 0.4);
  const s = voice[i] + fx[i] * 0.6 + music[i] / mpk * 0.24 * duck * fade;
  const l = Math.round(Math.max(-1, Math.min(1, s)) * 32767); out[2 * i] = l; out[2 * i + 1] = l;
}
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + out.byteLength, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(out.byteLength, 40);
fs.writeFileSync(`${OUT}/mix.wav`, Buffer.concat([h, Buffer.from(out.buffer)]));
console.log('mix ok');
