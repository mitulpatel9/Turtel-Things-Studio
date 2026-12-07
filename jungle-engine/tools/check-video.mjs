// Automatic checker. Run from jungle-engine/ BEFORE every full render:
//   node tools/check-video.mjs <folder>          e.g.  node tools/check-video.mjs wifiep
// <folder> is the name used in src/<folder>/ (and usually <folder>/, public/<folder>/).
// It only READS files. Exit code 1 = at least one FAIL (fix it before rendering).
// What it checks (rules from AGENTS.md + MISTAKES-FIND.md):
//   audio:  voice overlaps, lines over 6 s, talking %, number of speakers, video length, stereo mix.wav
//   code:   camera shot count, <g> outside <svg>, hooks after an early return or inside conditions,
//           labels with nowrap, emojis that render as empty boxes, page background not C.cream
//   setup:  composition + thumbnail registered in Root.tsx with the right sizes (Short = vertical cover)
// Not checkable by code (look at the still sheet!): faces covered, characters stacked, empty frames.
import fs from 'node:fs';
import path from 'node:path';

const folder = process.argv[2];
if (!folder) { console.log('usage: node tools/check-video.mjs <folder>   (the name in src/<folder>/)'); process.exit(2); }
const SRC = path.join('src', folder);
if (!fs.existsSync(SRC)) { console.log(`no folder ${SRC}`); process.exit(2); }

const results = [];
const add = (level, where, msg) => results.push({level, where, msg});
const FAIL = (w, m) => add('FAIL', w, m), WARN = (w, m) => add('WARN', w, m), OK = (w, m) => add('ok', w, m);

// ---------- Root.tsx registrations ----------
const root = fs.readFileSync('src/Root.tsx', 'utf8');
const importsFrom = {}; // exportName -> module path
for (const m of root.matchAll(/import\s*\{([^}]+)\}\s*from\s*'\.\/([^']+)'/g)) for (const n of m[1].split(',').map((s) => s.trim().split(/\s+as\s+/).pop())) if (n) importsFrom[n] = m[2];
const regs = []; // {kind, id, comp, w, h}
for (const m of root.matchAll(/<(Composition|Still)\b([^>]*)\/>/g)) {
  const a = m[2];
  const id = (a.match(/id="([^"]+)"/) || [])[1];
  const comp = (a.match(/component=\{(\w+)\}/) || [])[1];
  const w = +((a.match(/width=\{(\d+)\}/) || [])[1] || 0), h = +((a.match(/height=\{(\d+)\}/) || [])[1] || 0);
  regs.push({kind: m[1], id, comp, w, h});
}

// ---------- JSX tag walker for <g> placement ----------
const SVGISH = new Set(['svg', 'Svg', 'g', 'defs', 'mask', 'clipPath', 'pattern', 'symbol', 'filter', 'linearGradient', 'radialGradient', 'text', 'foreignObject']);
function checkGTags(code, file) {
  const stack = []; let bad = 0, rootLevel = 0; const badLines = [];
  const lineOf = (i) => code.slice(0, i).split('\n').length;
  for (let i = 0; i < code.length; i++) {
    if (code[i] !== '<') continue;
    const nx = code[i + 1];
    if (!(nx === '/' || /[A-Za-z]/.test(nx || ''))) continue;
    // must look like JSX: previous non-space char is one of these (skips generics like React.FC<…>)
    let j = i - 1; while (j >= 0 && /\s/.test(code[j])) j--;
    const prev = code[j] || '(';
    const prevWord = code.slice(Math.max(0, j - 5), j + 1);
    if (!'(>{},?:&|=['.includes(prev) && !/return$/.test(prevWord)) continue;
    // read the tag to its closing '>' (skip braces / strings)
    let k = i + 1, depth = 0, q = '';
    for (; k < code.length; k++) {
      const c = code[k];
      if (q) { if (c === q && code[k - 1] !== '\\') q = ''; continue; }
      if (c === '"' || c === "'" || c === '`') { q = c; continue; }
      if (c === '{') depth++; else if (c === '}') depth--;
      else if (c === '>' && depth === 0 && code[k - 1] !== '=') break;
    }
    const tag = code.slice(i, k + 1);
    const closing = tag.startsWith('</');
    const name = (tag.match(/^<\/?([A-Za-z][\w.]*)/) || [])[1];
    const selfClose = /\/>$/.test(tag);
    if (!name) continue;
    if (closing) { const idx = stack.lastIndexOf(name); if (idx >= 0) stack.length = idx; continue; }
    if (name === 'g') {
      const parent = stack[stack.length - 1];
      if (!parent) rootLevel++;
      else if (!SVGISH.has(parent) && !/Svg$/.test(parent)) { bad++; badLines.push(`${lineOf(i)} (inside <${parent}>)`); }
    }
    if (!selfClose) stack.push(name);
    i = k;
  }
  if (bad) FAIL(file, `<g> outside <svg> at line ${badLines.slice(0, 6).join(', ')}${bad > 6 ? ' …' : ''}: the browser ignores it and the character is drawn at (0,0) or disappears. Put it inside <svg>/<Svg>, or move the character with its x/y props / a <div> transform.`);
  else OK(file, '<g> tags are inside <svg>' + (rootLevel ? ` (${rootLevel} component(s) return a bare <g>: make sure they are only used inside <Svg>)` : ''));
}

function checkHooks(code, file) {
  const lines = code.split('\n'); const probs = [];
  lines.forEach((l, i) => { if (/(&&|\?|\|\|)\s*use[A-Z]\w*\s*\(/.test(l)) probs.push(`${i + 1}: hook inside a condition`); });
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*if\s*\(.*\)\s*return\b/.test(lines[i])) continue;
    for (let k = i + 1; k < Math.min(lines.length, i + 40); k++) {
      if (/^(export |const \w+\s*[:=]|function |\};?\s*$)/.test(lines[k])) break;
      if (/\buse[A-Z]\w*\s*\(/.test(lines[k])) { probs.push(`${k + 1}: hook after an early return (line ${i + 1})`); break; }
    }
  }
  if (probs.length) FAIL(file, 'React hooks used conditionally (crashes with React error #300): ' + probs.slice(0, 5).join('; ') + '. Use the module-level BOIL pattern (see WifiDown.tsx).');
  else OK(file, 'no conditional hooks');
}

function checkText(code, file) {
  const nowrap = (code.match(/whiteSpace:\s*['"]nowrap/g) || []).length;
  if (nowrap) WARN(file, `${nowrap} label(s) use whiteSpace:'nowrap'. Long labels get cut off at the screen edge; let them wrap.`);
  const badEmoji = [...new Set(code.match(/🫧|🏊|🗺️|🧑‍|[\u{1F000}-\u{1FAFF}]️/gu) || [])];
  if (badEmoji.length) WARN(file, `emojis that may render as boxes or broken icons: ${badEmoji.join(' ')}. Check them in a still or use common ones.`);
  const bgs = [...new Set([...code.matchAll(/AbsoluteFill style=\{\{\s*background:\s*'(#[0-9A-Fa-f]{3,6})'/g)].map((m) => m[1]))].filter((b) => !/^#(000|fff|000000|ffffff|F3E9D2)$/i.test(b));
  if (bgs.length) WARN(file, `page background colour ${bgs.join(', ')} instead of C.cream.`);
}

function countShots(code) {
  return (code.match(/\{\s*from:\s*-?[\d.(A-Za-z]/g) || []).length;
}

// ---------- per composition file ----------
const tsxFiles = fs.readdirSync(SRC).filter((f) => f.endsWith('.tsx'));
const relOf = (f) => `${folder}/${f.replace(/\.tsx$/, '')}`;
let checkedComps = 0;
for (const f of tsxFiles) {
  const code = fs.readFileSync(path.join(SRC, f), 'utf8');
  const where = `src/${folder}/${f}`;
  checkGTags(code, where); checkHooks(code, where); checkText(code, where);
  const exported = [...code.matchAll(/export const (\w+)/g)].map((m) => m[1]);
  const comps = regs.filter((r) => r.kind === 'Composition' && exported.includes(r.comp) && importsFrom[r.comp] === relOf(f));
  const stills = regs.filter((r) => r.kind === 'Still' && exported.includes(r.comp) && importsFrom[r.comp] === relOf(f));
  for (const c of comps) {
    checkedComps++;
    const short = c.h > c.w;
    const label = `${c.id} (${short ? 'SHORT 1080x1920' : 'MAIN 1920x1080'})`;
    // shots
    const shots = countShots(code);
    if (short) { if (shots < 10) FAIL(label, `only ${shots} camera shots (rule 12–20).`); else if (shots < 12) WARN(label, `${shots} camera shots (rule 12–20).`); else OK(label, `${shots} camera shots`); }
    else { if (shots < 60) FAIL(label, `only ${shots} camera shots (rule 80–110 for a 5-min main).`); else if (shots < 80) WARN(label, `${shots} camera shots (rule 80–110).`); else OK(label, `${shots} camera shots`); }
    // timeline
    const tlImport = (code.match(/import\s+(\w+)\s+from\s+'\.\/([\w.-]+\.json)'/) || []);
    const tlPath = tlImport[2] ? path.join(SRC, tlImport[2]) : null;
    if (!tlPath || !fs.existsSync(tlPath)) { WARN(label, 'no timeline json found next to the component; audio checks skipped.'); continue; }
    const tl = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
    const L = [...(tl.lines || [])].sort((a, b) => a.s - b.s);
    const dur = tl.duration;
    if (short) { if (dur < 25 || dur > 60) FAIL(label, `length ${dur.toFixed(1)} s (Short: 30–50 s).`); else if (dur < 30 || dur > 50) WARN(label, `length ${dur.toFixed(1)} s (Short: 30–50 s).`); else OK(label, `length ${dur.toFixed(1)} s`); }
    else { if (dur < 240 || dur > 360) FAIL(label, `length ${dur.toFixed(1)} s (main: 4:30–5:30).`); else if (dur < 270 || dur > 330) WARN(label, `length ${dur.toFixed(1)} s (main: 4:30–5:30).`); else OK(label, `length ${(dur / 60).toFixed(2)} min`); }
    const ov = [], quick = [];
    for (let i = 1; i < L.length; i++) if (L[i].s < L[i - 1].e - 0.05) {
      const m = `"${L[i - 1].text.slice(0, 28)}" / "${L[i].text.slice(0, 28)}" at ${L[i].s.toFixed(1)}s`;
      ((L[i].e - L[i].s) < 1.0 && (L[i - 1].e - L[i - 1].s) < 1.0 ? quick : ov).push(m);
    }
    if (quick.length) WARN(label, `${quick.length} quick overlapping one-word line(s), OK only if it is an on-purpose group gag: ${quick.slice(0, 2).join('; ')}`);
    if (ov.length) FAIL(label, `${ov.length} voice overlap(s): ${ov.slice(0, 3).join('; ')}${ov.length > 3 ? ' …' : ''}. Move start times and rebuild.`); else OK(label, 'no voice overlaps');
    const long = L.filter((l) => l.e - l.s > 6);
    if (long.length) WARN(label, `${long.length} line(s) longer than 6 s: ${long.slice(0, 3).map((l) => `"${l.text.slice(0, 30)}" ${(l.e - l.s).toFixed(1)}s`).join('; ')}`); else OK(label, 'all lines under 6 s');
    let talk = 0, last = 0; for (const l of L) { const s = Math.max(l.s, last); if (l.e > s) talk += l.e - s; last = Math.max(last, l.e); }
    const pct = Math.round(100 * talk / dur);
    if (pct > 70) FAIL(label, `talking ${pct}% of the time (rule: under 60%). Show more, say less.`); else if (pct > 60) WARN(label, `talking ${pct}% (rule: under 60%).`); else OK(label, `talking ${pct}%`);
    const who = [...new Set(L.map((l) => l.who))];
    if (who.length < 3) FAIL(label, `only ${who.length} speaker(s) (${who.join(', ')}); rule: at least 3.`); else OK(label, `${who.length} speakers (${who.join(', ')})`);
    if (tl.scenes && !short) { const n = tl.scenes.length; if (n < 6) WARN(label, `${n} scenes (rule: 6–10 places).`); else OK(label, `${n} scenes`); }
    // mix.wav next to it
    const wavGuess = [path.join('public', folder, 'mix.wav'), ...fs.existsSync(path.join('public', folder)) ? fs.readdirSync(path.join('public', folder)).filter((x) => x.endsWith('.wav')).map((x) => path.join('public', folder, x)) : []];
    const wav = wavGuess.find((p) => fs.existsSync(p));
    if (!wav) WARN(label, `no mix .wav in public/${folder}/`);
    else { const fd = fs.openSync(wav, 'r'); const b = Buffer.alloc(44); fs.readSync(fd, b, 0, 44, 0); fs.closeSync(fd); const ch = b.readUInt16LE(22), sr = b.readUInt32LE(24), bytes = b.readUInt32LE(40); const sec = bytes / (sr * ch * 2);
      if (ch !== 2) FAIL(label, `${path.basename(wav)} is ${ch === 1 ? 'MONO' : ch + ' channels'}; write stereo (copy the WAV writer from wifi/build.mjs).`); else OK(label, `${path.basename(wav)} stereo, ${sec.toFixed(1)} s`);
      if (Math.abs(sec - dur) > 1) WARN(label, `${path.basename(wav)} is ${sec.toFixed(1)} s but the timeline is ${dur.toFixed(1)} s.`); }
    const hasFront = /(TurtelFront|ZipFront|MangoFront|PipFront|EllieFront|SnoozeFront|LeoFront|CocoFront|JayaFront|HugoFront)/.test(code);
    if (hasFront && !/visemeAt|mouthShapeAt/.test(code)) WARN(where, 'Front-facing cast used without visemeAt()/mouthShapeAt() phoneme lip-sync.');
    if (!/autoBlink/.test(code)) WARN(where, 'No autoBlink prop found — characters may look stiff in pauses.');
    const buildPath = path.join(folder, 'build.mjs');
    if (fs.existsSync(buildPath)) {
      const bCode = fs.readFileSync(buildPath, 'utf8');
      if (!/makeAmbience|OWN|amb/.test(bCode)) WARN(buildPath, 'No background ambience bed detected (consider tools/ambience.mjs).');
      if (!/masterWav|loudnorm/.test(bCode)) WARN(buildPath, 'Uses manual mix writer instead of two-pass tools/master.mjs (-14 LUFS).');
    }
    // thumbnail
    const folderStills = regs.filter((r) => r.kind === 'Still' && (importsFrom[r.comp] || '').startsWith(folder + '/'));
    const th = stills.find((s) => /thumb/i.test(s.comp || s.id)) || stills[0] || folderStills.find((s) => /thumb/i.test(s.comp || s.id));
    if (!th) WARN(label, 'no thumbnail Still registered in Root.tsx.');
    else if (short && !(th.w === 1080 && th.h === 1920)) FAIL(label, `thumbnail ${th.id} is ${th.w}x${th.h}; a Short cover must be VERTICAL 1080x1920 (render with --scale=0.6667).`);
    else if (!short && !(th.w === 1920 && th.h === 1080)) WARN(label, `thumbnail ${th.id} is ${th.w}x${th.h}; main thumbnails are 1920x1080 (render with --scale=0.6667 → 1280x720).`);
    else OK(label, `thumbnail ${th.id} ${th.w}x${th.h}`);
  }
}
if (!checkedComps) WARN(folder, 'no Composition from this folder is registered in src/Root.tsx (or the import path differs).');

// ---------- report ----------
const order = {FAIL: 0, WARN: 1, ok: 2};
results.sort((a, b) => order[a.level] - order[b.level]);
const icon = {FAIL: '❌ FAIL', WARN: '⚠️  WARN', ok: '✅ ok  '};
for (const r of results) console.log(`${icon[r.level]}  [${r.where}] ${r.msg}`);
const fails = results.filter((r) => r.level === 'FAIL').length, warns = results.filter((r) => r.level === 'WARN').length;
console.log(`\n${fails ? '❌' : '✅'} ${folder}: ${fails} fail, ${warns} warning(s). ${fails ? 'Fix the FAILs before rendering.' : 'OK to render after you have LOOKED at the still sheet.'}`);
console.log('Still check by eye: faces not covered, characters not stacked, nothing missing, no empty space, labels not over captions.');
process.exit(fails ? 1 : 0);
