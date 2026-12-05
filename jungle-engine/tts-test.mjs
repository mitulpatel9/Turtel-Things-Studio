import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
const lines = [
  { id: 'l1', who: 'turtel', text: "Hey, jungle! I'm Turtel." },
  { id: 'l2', who: 'turtel', text: "Welcome to my home. Every day, we share stories, songs, and big life lessons." },
  { id: 'l3', who: 'zip', text: "Too slow, Turtel!" },
  { id: 'l4', who: 'turtel', text: "Slow... but I never stop. Come on, let's explore!" },
];
const V = { turtel: ['en-US-AndrewNeural', { rate: '-6%', pitch: '-2Hz' }], zip: ['en-US-AnaNeural', { rate: '+18%', pitch: '+6Hz' }] };
const out = [];
for (const l of lines) {
  const dir = `public/vo/${l.id}`; fs.mkdirSync(dir, { recursive: true });
  for (let a = 0; a < 4; a++) {
    const tts = new MsEdgeTTS();
    try { await tts.setMetadata(V[l.who][0], OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true }); await tts.toFile(dir, l.text, V[l.who][1]); tts.close(); break; }
    catch (e) { tts.close(); console.warn('retry', e.message); }
  }
  const r = spawnSync(ffmpeg, ['-i', `${dir}/audio.mp3`, '-f', 'null', '-'], { encoding: 'utf8' });
  const m = r.stderr.match(/time=(\d+):(\d+):([\d.]+)/g).pop().match(/(\d+):(\d+):([\d.]+)/);
  const dur = +m[1] * 3600 + +m[2] * 60 + +m[3];
  const words = JSON.parse(fs.readFileSync(`${dir}/metadata.json`, 'utf8')).Metadata.filter(x => x.Type === 'WordBoundary').map(x => ({ w: x.Data.text.Text, s: x.Data.Offset / 1e7, e: (x.Data.Offset + x.Data.Duration) / 1e7 }));
  out.push({ ...l, dur, words, src: `vo/${l.id}/audio.mp3` });
  console.log(l.id, dur.toFixed(2));
}
fs.writeFileSync('src/vo.json', JSON.stringify(out, null, 1));
