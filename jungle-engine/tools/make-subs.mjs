// Subtitle files (.srt) for YouTube, from a video's timeline (src/<folder>/tl.json).
// Run from jungle-engine/:
//   node tools/make-subs.mjs <folder> --out "<day folder>" --name <base>
//   e.g. node tools/make-subs.mjs wifiep --out "../Videos/15 - Sat 28 Nov - …" --name Wifi-Died-Episode
// Writes:
//   <base>.en.srt                      English, timed word by word (short readable chunks)
//   <base>.hi.srt / .es.srt / .pt.srt  if src/<folder>/subs.<lang>.json exists (one cue per spoken line)
//   src/<folder>/subs.lines.json       the list of lines {id, who, text} to translate
// To add a language: translate every line in subs.lines.json and save src/<folder>/subs.<lang>.json as {"<id>": "translated text", ...}.
// Keep translations short, natural, kid-friendly, same jokes (adapt word-play), no names translated (Turtel, Zip, Mango, Pip, Ellie, Snooze, Leo).
// Upload: YouTube Studio › the video › Subtitles › Add language › Upload file › "With timing" › pick the .srt.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const folder = args[0];
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
if (!folder) { console.log('usage: node tools/make-subs.mjs <folder> --out <dir> --name <base> [--tl tl.json]'); process.exit(2); }
const SRC = path.join('src', folder);
const tlFile = path.join(SRC, opt('--tl', 'tl.json'));
const out = opt('--out', path.join('out', 'subs', folder));
const base = opt('--name', folder);
fs.mkdirSync(out, {recursive: true});
const tl = JSON.parse(fs.readFileSync(tlFile, 'utf8'));
const lines = [...tl.lines].sort((a, b) => a.s - b.s).map((l, i) => ({...l, id: String(i + 1)}));
const words = [...tl.words].sort((a, b) => a.s - b.s);

const ts = (t) => { const ms = Math.max(0, Math.round(t * 1000)); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60, r = ms % 1000; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(r).padStart(3, '0')}`; };
const wrap = (text, max = 42) => { if (text.length <= max) return text; const mid = text.length / 2; let best = -1; for (let i = 0; i < text.length; i++) if (text[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i; return best < 0 ? text : text.slice(0, best) + '\n' + text.slice(best + 1); };
const srt = (cues) => cues.map((c, i) => `${i + 1}\n${ts(c.s)} --> ${ts(c.e)}\n${c.text}\n`).join('\n');
const nextStart = (i) => (i + 1 < lines.length ? lines[i + 1].s : tl.duration);

// ---- English: chunks of up to ~7 words / 40 characters, timed by the real word timings ----
const en = [];
lines.forEach((l, li) => {
  const tokens = l.text.split(/\s+/).filter(Boolean);
  const lw = words.filter((w) => w.who === l.who && w.s >= l.s - 0.05 && w.s < l.e + 0.05);
  const spoken = tokens.filter((t) => /[A-Za-z0-9]/.test(t));
  const timed = lw.length === spoken.length;
  let chunk = [], k = 0, cStart = null;
  const flush = (endT) => { if (!chunk.length) return; en.push({s: cStart, e: endT, text: wrap(chunk.join(' '))}); chunk = []; cStart = null; };
  tokens.forEach((tok, ti) => {
    const isWord = /[A-Za-z0-9]/.test(tok);
    const w = isWord && timed ? lw[k] : null;
    const tS = w ? w.s : l.s + (l.e - l.s) * (ti / tokens.length);
    const tE = w ? w.e : l.s + (l.e - l.s) * ((ti + 1) / tokens.length);
    if (isWord) k++;
    if (cStart === null) cStart = tS;
    chunk.push(tok);
    const len = chunk.join(' ').length;
    const endOfSentence = /[.!?…]$/.test(tok) && ti < tokens.length - 1;
    if (chunk.length >= 7 || len >= 40 || endOfSentence || ti === tokens.length - 1) flush(Math.min(tE + (ti === tokens.length - 1 ? 0.35 : 0.05), nextStart(li) - 0.02));
  });
});
for (let i = 1; i < en.length; i++) if (en[i].s < en[i - 1].e) en[i - 1].e = Math.max(en[i - 1].s + 0.3, en[i].s - 0.01);
fs.writeFileSync(path.join(out, `${base}.en.srt`), srt(en));
fs.writeFileSync(path.join(SRC, 'subs.lines.json'), JSON.stringify(lines.map((l) => ({id: l.id, who: l.who, text: l.text})), null, 1));
console.log(`en: ${en.length} cues -> ${path.join(out, base + '.en.srt')}`);

// ---- other languages: one cue per line (two cues if the line is long) ----
for (const lang of ['hi', 'es', 'pt', 'fr', 'de', 'id', 'ar']) {
  const f = path.join(SRC, `subs.${lang}.json`);
  if (!fs.existsSync(f)) continue;
  const tr = JSON.parse(fs.readFileSync(f, 'utf8'));
  const missing = lines.filter((l) => !tr[l.id]).map((l) => l.id);
  if (missing.length) { console.log(`${lang}: MISSING translations for line ids ${missing.join(', ')}. Skipped.`); continue; }
  const cues = [];
  lines.forEach((l, li) => {
    const end = Math.min(l.e + 0.4, nextStart(li) - 0.02);
    const text = tr[l.id].trim();
    if (text.length > 84 || end - l.s > 6) {
      const parts = text.split(/(?<=[.!?…।])\s+/);
      const half = parts.length > 1 ? Math.ceil(parts.length / 2) : 0;
      const a = half ? parts.slice(0, half).join(' ') : text.slice(0, text.lastIndexOf(' ', text.length / 2));
      const b = half ? parts.slice(half).join(' ') : text.slice(a.length + 1);
      const mid = l.s + (end - l.s) * (a.length / (a.length + b.length));
      cues.push({s: l.s, e: mid, text: wrap(a)}, {s: mid, e: end, text: wrap(b)});
    } else cues.push({s: l.s, e: end, text: wrap(text)});
  });
  fs.writeFileSync(path.join(out, `${base}.${lang}.srt`), srt(cues));
  console.log(`${lang}: ${cues.length} cues -> ${path.join(out, base + '.' + lang + '.srt')}`);
}
