// Builds public/sfx/index.json: tag -> list of sound files (paths relative to jungle-engine/).
// Run from jungle-engine/:  node tools/build-sfx-index.mjs
// Sources: Kenney CC0 packs in public/sfx/kenney/ (licence: public/sfx/kenney/LICENSE-CC0.txt).
// Military lines ("war_*") and pack previews are left out on purpose (family channel).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'public/sfx/kenney';
const all = [];
for (const pack of fs.readdirSync(ROOT)) {
  const dir = path.join(ROOT, pack);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir)) if (/\.(ogg|wav|mp3)$/i.test(f)) all.push(`${ROOT}/${pack}/${f}`.replace(/\\/g, '/'));
}
const has = (...parts) => (p) => parts.some((x) => p.toLowerCase().includes(x.toLowerCase()));
const TAGS = {
  // impacts
  bonk: has('impactPunch_medium', 'impactSoft_medium', 'impactWood_light'),
  punch: has('impactPunch_heavy'),
  thud: has('impactSoft_heavy', 'impactWood_heavy', 'impactPlank_medium'),
  knock: has('impactWood_medium', 'impactWood_light'),
  clang: has('impactMetal_heavy', 'impactMetal_medium', 'impactTin_medium'),
  tink: has('impactMetal_light', 'impactGlass_light', 'impactPlate_light'),
  smash: has('impactGlass_heavy', 'impactGlass_medium', 'impactPlate_heavy'),
  bell: has('impactBell_heavy'),
  rock: has('impactMining'),
  tap: has('impactGeneric_light'),
  // footsteps
  step_grass: has('footstep_grass'),
  step_wood: has('footstep_wood'),
  step_snow: has('footstep_snow'),
  step_stone: has('footstep_concrete'),
  step_soft: has('footstep_carpet'),
  // little UI-style cartoon sounds
  pop: has('interface-sounds/drop', 'interface-sounds/pluck', 'interface-sounds/select'),
  click: has('interface-sounds/click', 'ui-audio/click', 'mouseclick', 'mouserelease'),
  ding: has('interface-sounds/confirmation', 'interface-sounds/bong'),
  boing: has('interface-sounds/question'),
  error: has('interface-sounds/error'),
  scratch: has('interface-sounds/scratch'),
  glitch: has('interface-sounds/glitch'),
  swoosh_up: has('interface-sounds/maximize', 'interface-sounds/open'),
  swoosh_down: has('interface-sounds/minimize', 'interface-sounds/close', 'interface-sounds/back'),
  tick: has('interface-sounds/tick', 'interface-sounds/scroll'),
  toggle: has('interface-sounds/toggle', 'interface-sounds/switch', 'ui-audio/switch'),
  sparkle: has('interface-sounds/glass', 'ui-audio/rollover'),
  // jingles (short musical stings)
  jingle_win: has('jingles_HIT', 'jingles_STEEL'),
  jingle_game: has('jingles_NES'),
  jingle_funny: has('jingles_PIZZI'),
  jingle_cool: has('jingles_SAX'),
  // announcer voice (game-show style)
  vo_ready: has('/ready'), vo_set: has('/set'), vo_go: has('/go.'), vo_win: has('you_win'), vo_lose: has('you_lose'),
  vo_round: has('/round'), vo_final_round: has('final_round'), vo_hurry: has('hurry_up'), vo_time_over: has('time_over'),
  vo_congrats: has('congratulations'), vo_correct: has('/correct'), vo_wrong: has('/wrong'), vo_level_up: has('level_up'),
  vo_game_over: has('game_over'), vo_tie: has('its_a_tie'), vo_power_up: has('power_up'), vo_highscore: has('new_highscore'),
};
const usable = all.filter((p) => !/war_|preview/i.test(p));
const index = {};
for (const [tag, test] of Object.entries(TAGS)) {
  const files = usable.filter(test).sort();
  if (files.length) index[tag] = files;
}
fs.writeFileSync('public/sfx/index.json', JSON.stringify({source: 'Kenney.nl packs, CC0 public domain (see public/sfx/kenney/LICENSE-CC0.txt)', tags: index}, null, 1));
console.log(Object.entries(index).map(([k, v]) => `${k}(${v.length})`).join(' '));
console.log('files indexed:', new Set(Object.values(index).flat()).size, 'of', usable.length, 'usable');
