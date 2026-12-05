// Builds the reaction sound pack: short reactions in each character's own voice (free msedge-tts) + cartoon voice effect.
// Output: public/sfx/voice/<who>/<reaction>.mp3 and public/sfx/voice/index.json
// Run from jungle-engine/:  node tools/build-reactions.mjs            (all characters)
//                           node tools/build-reactions.mjs fifi coco  (only these; add their voice to VOICES first)
// Re-running is safe: finished files are skipped.
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import {voiceFilter} from './voicefx.mjs';
import {pathToFileURL} from 'node:url';
const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

// voices = AGENTS.md cast table (+ Leo, + new animals from CONTENT-PLAN-v2.md)
export const VOICES = {
  turtel: ['en-US-AndrewNeural', {rate: '-6%', pitch: '-2Hz'}],
  zip: ['en-US-AnaNeural', {rate: '+18%', pitch: '+6Hz'}],
  mango: ['en-US-GuyNeural', {rate: '+10%', pitch: '+14Hz'}],
  pip: ['en-GB-MaisieNeural', {rate: '+22%', pitch: '+12Hz'}],
  ellie: ['en-US-JennyNeural', {rate: '-10%', pitch: '-8Hz'}],
  snooze: ['en-US-GuyNeural', {rate: '-42%', pitch: '-14Hz'}],
  leo: ['en-US-ChristopherNeural', {rate: '-4%', pitch: '-2Hz'}],
  fifi: ['en-GB-LibbyNeural', {rate: '+8%', pitch: '+6Hz'}],
  coco: ['en-US-DavisNeural', {rate: '-8%', pitch: '-6Hz'}],
  jaya: ['en-US-AriaNeural', {rate: '+4%', pitch: '-2Hz'}],
  hugo: ['en-US-BrianNeural', {rate: '-12%', pitch: '-10Hz'}],
  ollie: ['en-GB-RyanNeural', {rate: '-6%', pitch: '-4Hz'}],
  penny: ['en-AU-NatashaNeural', {rate: '+12%', pitch: '+8Hz'}],
};
const CORE = ['turtel', 'zip', 'mango', 'pip', 'ellie', 'snooze', 'leo'];
// reaction name -> what the voice says (short, punchy). Per-character overrides below.
const REACTIONS = {
  laugh: 'Ha ha ha!', giggle: 'Hee hee hee!', gasp: 'Huh!', whoa: 'Whoa!', wow: 'Wow!', ooh: 'Ooooh!',
  huh: 'Huh?', what: 'What?!', scream: 'Aaaaah!', no: 'Nooooo!', yay: 'Yaaay!', yes: 'Yes!',
  ugh: 'Ugh.', hmm: 'Hmmm...', uhoh: 'Uh-oh.', ow: 'Ow!', oops: 'Oops!', phew: 'Phew!',
  eww: 'Ewww!', hey: 'Hey!', shh: 'Shhh!', achoo: 'Ah... ah... ACHOO!', yawn: 'Aaaaah... hmm.', nope: 'Nope.', sigh: 'Haaah...',
};
const OVERRIDE = {
  snooze: {laugh: 'Heh... heh...', scream: 'Aaah...', yay: 'Yay...', what: 'What...?', yawn: 'Aaaaaaah... mmm... five more minutes.'},
  leo: {laugh: 'Ha HA HA!', scream: 'ROOOAR!', yay: 'Magnificent!'},
  pip: {laugh: 'Ha ha ha ha!', scream: 'SQUAAAWK!', yay: 'Yay yay yay!'},
  mango: {laugh: 'Hoo hoo ha ha!', yay: 'Woo hoo!'},
  zip: {scream: 'AAAAAAH!', yay: 'Yippee!'},
};

const SR = 48000, OUT = 'public/sfx/voice';
if (isMain) await main();
async function main() {
const who = process.argv.slice(2).length ? process.argv.slice(2) : CORE;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'react-'));
async function tts(dir, voice, opts, text) {
  fs.mkdirSync(dir, {recursive: true});
  for (let a = 1; a <= 6; a++) {
    const t = new MsEdgeTTS();
    try { await t.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3); await t.toFile(dir, text, opts); t.close(); return; }
    catch (e) { t.close(); await new Promise((r) => setTimeout(r, 1500 * a)); }
  }
  throw new Error('TTS failed ' + text);
}
const trimSilence = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse';
const index = fs.existsSync(`${OUT}/index.json`) ? JSON.parse(fs.readFileSync(`${OUT}/index.json`, 'utf8')) : {note: 'Reaction sounds in each character voice, with the cartoon voice effect already applied. Use tools/reactions.mjs.', voices: {}};
for (const w of who) {
  if (!VOICES[w]) { console.log('no voice for', w); continue; }
  const [voice, opts] = VOICES[w];
  fs.mkdirSync(`${OUT}/${w}`, {recursive: true});
  index.voices[w] = index.voices[w] || {};
  for (const [name, base] of Object.entries(REACTIONS)) {
    const text = (OVERRIDE[w] || {})[name] || base;
    const file = `${OUT}/${w}/${name}.mp3`;
    if (!fs.existsSync(file)) {
      const dir = path.join(tmp, `${w}-${name}`);
      await tts(dir, voice, opts, text);
      const r = spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', path.join(dir, 'audio.mp3'), '-af', `${voiceFilter(w, SR)},${trimSilence},loudnorm=I=-16:TP=-1.5`, '-ar', String(SR), '-ac', '1', '-b:a', '128k', file]);
      if (r.status !== 0) throw new Error(`ffmpeg failed ${file}: ${r.stderr}`);
    }
    index.voices[w][name] = {file: file.replace(/\\/g, '/'), says: text};
  }
  console.log(w, Object.keys(index.voices[w]).length, 'reactions');
}
fs.writeFileSync(`${OUT}/index.json`, JSON.stringify(index, null, 1));
fs.rmSync(tmp, {recursive: true, force: true});
console.log('index written:', `${OUT}/index.json`);
}
