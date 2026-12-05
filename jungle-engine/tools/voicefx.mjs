// Cartoon voice effects for every character (free, ffmpeg only).
// Each character gets its own pitch + tone so the free Microsoft voices sound less like a computer.
// IMPORTANT: pitch is shifted WITHOUT changing speed, so line length, word timings and lip-sync stay exactly the same.
//
// Usage inside a build.mjs (run from jungle-engine/), replacing your decode of the TTS mp3:
//   import {decodeVoice} from '../tools/voicefx.mjs';
//   const pcm = trim(decodeVoice(`${dir}/audio.mp3`, who, SR));   // who = 'turtel' | 'zip' | 'mango' | ...
// Unknown characters get only a light clean-up (no pitch change). Add new animals to FX below.
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const clean = 'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2';
// pitch: >1 higher, <1 lower (1.06 is about one semitone). tone: extra ffmpeg filters.
export const FX = {
  turtel: {pitch: 1.0, tone: 'equalizer=f=180:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1:g=1.5'},          // warm, clear host
  zip: {pitch: 1.07, tone: 'equalizer=f=2800:t=q:w=1:g=3'},                                               // brighter, excited bunny
  mango: {pitch: 1.05, tone: 'vibrato=f=6.5:d=0.10,equalizer=f=900:t=q:w=1:g=2'},                         // bouncy, cheeky
  pip: {pitch: 1.10, tone: 'equalizer=f=3500:t=q:w=1:g=3.5,highpass=f=200'},                              // small bird, sharp
  ellie: {pitch: 0.96, tone: 'equalizer=f=250:t=q:w=1:g=3,lowpass=f=7500'},                               // big, soft, kind
  snooze: {pitch: 0.92, tone: 'equalizer=f=150:t=q:w=1:g=3,lowpass=f=4500'},                              // deep, sleepy, muffled
  leo: {pitch: 0.90, tone: 'equalizer=f=110:t=q:w=1:g=4,aecho=0.8:0.6:35:0.16'},                          // big lion, a little echo
  // new animals (CONTENT-PLAN-v2.md): tune when they are built
  fifi: {pitch: 1.06, tone: 'equalizer=f=3000:t=q:w=1:g=2'},
  coco: {pitch: 0.93, tone: 'equalizer=f=160:t=q:w=1:g=3'},
  jaya: {pitch: 0.98, tone: 'equalizer=f=2500:t=q:w=1:g=2'},
  hugo: {pitch: 0.88, tone: 'equalizer=f=120:t=q:w=1:g=4,lowpass=f=6000'},
  ollie: {pitch: 0.95, tone: 'equalizer=f=400:t=q:w=1:g=2'},
  penny: {pitch: 1.08, tone: 'equalizer=f=3200:t=q:w=1:g=2.5'},
};

export function voiceFilter(who, SR = 48000) {
  const f = FX[who] || {pitch: 1.0, tone: ''};
  const parts = [`aresample=${SR}`];
  if (Math.abs(f.pitch - 1) > 0.001) {
    // shift pitch, then stretch time back so the length stays the same
    let tempo = 1 / f.pitch; const tempos = [];
    while (tempo > 2) { tempos.push(2); tempo /= 2; }
    while (tempo < 0.5) { tempos.push(0.5); tempo /= 0.5; }
    tempos.push(+tempo.toFixed(5));
    parts.push(`asetrate=${Math.round(SR * f.pitch)}`, `aresample=${SR}`, ...tempos.map((x) => `atempo=${x}`));
  }
  if (f.tone) parts.push(f.tone);
  parts.push(clean);
  return parts.join(',');
}

// Decode a TTS file with the character's voice effect. Returns mono Float32Array at SR.
export function decodeVoice(file, who, SR = 48000) {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-af', voiceFilter(who, SR), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], {maxBuffer: 1 << 28});
  if (r.status !== 0) throw new Error(`voicefx failed for ${who}: ${r.stderr}`);
  return new Float32Array(new Uint8Array(r.stdout).buffer);
}
