// Downloads 18 curated CC0 (Public Domain, zero-attribution) OpenGameArt music tracks to D:/TurtelAssets/music/
// and converts each to normalized 48 kHz stereo MP3 (-16 LUFS).
// Run from jungle-engine/: node tools/download-cc0-music.mjs
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const TRACKS = {
  'happy-1':     ['opengameart-music-2', 'bright-song/bright_song.mp3'],
  'happy-2':     ['opengameart-music-2', 'bright-eyes/bright_eyes.ogg'],
  'happy-3':     ['opengameart-music-5', 'happy-days-sad-loop-music/happydays.mp3'],
  'funny-1':     ['opengameart-music-5', 'goofytheme/goofy_theme.mp3'],
  'funny-2':     ['opengameart-music-7', 'silly-theme-song/silly_theme_song.flac'],
  'chase-1':     ['opengameart-music-2', 'as-fast-as-you-can-drums-and-bass/as_fast_as_you_can_drams_bass_0.ogg'],
  'chase-2':     ['opengameart-music-2', 'chase-diamond-dust/chase2.wav'],
  'suspense-1':  ['opengameart-music-2', 'cave-apr-25/cave_0.mp3'],
  'suspense-2':  ['opengameart-music-3', 'cozy-puzzle-in-game-2/cozy_puzzle_in-game_2_bpm90.mp3'],
  'sad-1':       ['opengameart-music-7', 'sad-ballade/sad_ballade_0.mp3'],
  'sad-2':       ['opengameart-music-8', 'something-sad/something_sad_pizzicato_and_glissando.mp3'],
  'party-1':     ['opengameart-music-3', 'dance/dance_1.mp3'],
  'party-2':     ['opengameart-music-11', 'adventure-chiptunes-collection/action_chiptune/Action Chiptune/11 HoliznaCC0 - Dance Till You Die.mp3'],
  'calm-1':      ['opengameart-music-2', 'busy-but-calm-street/busy_but_calm_street_0.ogg'],
  'calm-2':      ['opengameart-music-2', 'chill-version-nov-8/chill_nov_8_2026_final_version_0.mp3'],
  'christmas-1': ['opengameart-music-4', 'fantasy-song-pack-volume-1/bells_of_winter.mp3'],
  'christmas-2': ['opengameart-music',   '8bit-action-stage-select/select_snow_bpm85.mp3'],
  'christmas-3': ['opengameart-music-3', 'cozy-puzzle-jingle-result/mp3_cozy_puzzle_jingle_result/mp3_Cozy Puzzle Jingle & Result/Cozy Puzzle Clear (Loop)_BPM85.mp3'],
};

fs.mkdirSync('D:/TurtelAssets/music/raw', {recursive: true});

for (const [name, [repo, rel]] of Object.entries(TRACKS)) {
  const outMp3 = `D:/TurtelAssets/music/${name}.mp3`;
  if (fs.existsSync(outMp3) && fs.statSync(outMp3).size > 50000) {
    console.log('skip', name);
    continue;
  }
  const url = 'https://raw.githubusercontent.com/zuujis-cc0/' + repo + '/main/' + rel.split('/').map(encodeURIComponent).join('/');
  const raw = `D:/TurtelAssets/music/raw/${name}.${rel.split('.').pop()}`;
  const dl = spawnSync('curl.exe', ['-fL', '-sS', '--retry', '4', '--retry-delay', '2', '--connect-timeout', '25', url, '-o', raw], {encoding: 'utf8'});
  if (dl.status !== 0) {
    console.error('DL FAIL', name, dl.stderr);
    continue;
  }
  const r = spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', raw, '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '48000', '-ac', '2', '-b:a', '192k', outMp3], {encoding: 'utf8'});
  console.log(r.status === 0 ? 'OK' : 'FFMPEG ERR', name, (fs.statSync(outMp3).size / 1e6).toFixed(2) + 'MB');
}
