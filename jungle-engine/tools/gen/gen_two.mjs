// Makes twoday/build.mjs and twoshort/build.mjs from ants/build.mjs (same mixer, new cues/music). Run from jungle-engine/.
import fs from 'node:fs';
const base = fs.readFileSync('ants/build.mjs', 'utf8');
function make(name, title, R, cue, music, short) {
  let s = base.replace("const NAME = 'ants';", `const NAME = '${name}';`);
  s = s.replace(/^\/\/ Sat 5 Dec.*$/m, `// ${title}`).replace('node ants/build.mjs', `node ${name}/build.mjs`);
  s = s.replace(/^const R = .*$/m, 'const R = ' + JSON.stringify(R) + ';');
  s = s.replace(/^const cue = .*$/m, 'const cue = ' + JSON.stringify(cue) + ';');
  const a = s.indexOf('const P = SC;') + 'const P = SC;'.length, b = s.indexOf('// make the end-screen music');
  s = s.slice(0, a) + '\n' + music + '\n' + s.slice(b);
  if (short) s = s.replace(/const endPeak = [^\n]*\n/, 'const endPeak = 1;\n').replace('for (let i = 0; i < Math.round(P.end * SR); i++)', 'for (let i = 0; i < N; i++)').replace('x >= P.end ?', 'false ?');
  for (const k of ["const NAME = '" + name + "'", 'const R = [', 'const cue = [']) if (!s.includes(k)) throw new Error('missing ' + k);
  fs.writeFileSync(`${name}/build.mjs`, s);
}
const R = [
  ['cold', 4.2, 'turtel', 'yawn', 0.6], ['cold', 1.0, 'zip', 'yay', 0.5],
  ['setup', 18.6, 'crowd', 'laugh', 0.45],
  ['morning', 0.2, 'turtel', 'yawn', 0.5], ['morning', 21.6, 'crowd', 'laugh', 0.45], ['morning', 33.0, 'crowd', 'laugh', 0.0],
  ['breakfast', 3.0, 'mango', 'gasp', 0.6], ['breakfast', 21.8, 'snooze', 'yawn', 0.7], ['breakfast', 25.6, 'crowd', 'laugh', 0.4],
  ['gift', 12.6, 'crowd', 'laugh', 0.4], ['gift', 16.6, 'crowd', 'aww', 0.5],
  ['journey', 10.8, 'crowd', 'laugh', 0.4], ['journey', 21.4, 'zip', 'giggle', 0.5], ['journey', 34.6, 'zip', 'uhoh', 0.6],
  ['river', 8.6, 'zip', 'scream', 0.5], ['river', 16.6, 'zip', 'whoa', 0.6], ['river', 24.6, 'crowd', 'laugh', 0.4],
  ['low', 0.6, 'zip', 'gasp', 0.6], ['low', 12.4, 'zip', 'sigh', 0.5],
  ['solution', 4.0, 'zip', 'gasp', 0.5], ['solution', 22.8, 'crowd', 'gasp', 0.4],
  ['payoff', 1.0, 'crowd', 'cheer', 0.6], ['payoff', 14.6, 'crowd', 'aww', 0.5], ['payoff', 21.4, 'crowd', 'laugh', 0.5], ['payoff', 25.4, 'crowd', 'cheer', 0.5],
  ['button', 12.8, 'crowd', 'laugh', 0.55],
];
const cue = [
  ['cold', 0.2, 'bell', 0.8], ['cold', 0.5, 'bell', 0.8], ['cold', 0.8, 'bell', 0.7], ['cold', 1.0, 'boing', 0.6], ['cold', 1.4, 'swoosh_up', 0.6], ['cold', 1.8, 'swoosh_down', 0.5], ['cold', 2.0, 'pop', 0.5], ['cold', 7.6, 'boing', 0.5],
  ['setup', 0.2, 'swoosh_up', 0.6], ['setup', 0.5, 'sparkle', 0.4], ['setup', 16.0, 'scratch', 0.5],
  ['morning', 2.8, 'swoosh_up', 0.5], ['morning', 3.1, 'swoosh_down', 0.5], ['morning', 3.4, 'pop', 0.5], ...[14.8, 15.2, 15.6, 16.0].map((s) => ['morning', s, 'pop', 0.4]), ['morning', 21.2, 'ding', 0.6], ['morning', 23.2, 'crickets', 0.6], ['morning', 32.2, 'snore', 0.7],
  ...[0.8, 1.2, 1.6, 2.0, 2.4].map((s) => ['breakfast', s, 'chomp', 0.8]), ['breakfast', 9.0, 'chomp', 0.6], ['breakfast', 10.6, 'chomp', 0.6], ['breakfast', 12.4, 'swoosh_up', 0.6],
  ...[4.2, 4.4, 4.6, 4.8].map((s) => ['gift', s, 'rustle', 0.8]), ['gift', 6.2, 'ding', 0.5], ['gift', 16.0, 'sparkle', 0.6], ['gift', 19.6, 'swoosh_up', 0.6], ['gift', 22.2, 'scratch', 0.6],
  ...[0.5, 1.9, 3.3, 4.7, 6.1].map((s) => ['journey', s, 'step_grass', 0.4]), ...[4.6, 5.2, 5.8, 6.4].map((s) => ['journey', s, 'boing', 0.35]), ['journey', 9.0, 'swoosh_up', 0.8], ['journey', 15.6, 'swoosh_up', 0.8], ['journey', 22.6, 'swoosh_down', 0.6], ['journey', 31.4, 'scratch', 0.6],
  ['river', 0.6, 'scratch', 0.5], ['river', 6.0, 'boing', 0.5], ['river', 6.8, 'boing', 0.5], ['river', 7.6, 'boing', 0.5], ['river', 8.4, 'splash', 1.0], ...[15.0, 16.4, 17.8, 19.2].map((s) => ['river', s, 'wade', 0.6]), ['river', 20.0, 'swoosh_up', 0.5],
  ['low', 0.6, 'scratch', 0.5], ['low', 9.6, 'wah', 0.5],
  ['solution', 4.4, 'ding', 0.6], ['solution', 6.0, 'riser', 0.7], ...[7.4, 8.0, 8.6, 9.2, 9.8].map((s) => ['solution', s, 'swoosh_up', 0.6]), ...[12.6, 14.0, 15.4].map((s) => ['solution', s, 'step_grass', 0.4]), ['solution', 17.0, 'drumroll', 0.6],
  ['payoff', 0.2, 'jingle_win', 0.6], ['payoff', 1.6, 'smash', 0.4], ['payoff', 14.8, 'pop', 0.5], ['payoff', 18.4, 'pop', 0.5], ['payoff', 18.6, 'bell', 0.8], ['payoff', 18.9, 'bell', 0.8],
  ['button', 0.0, 'crickets', 0.8], ['button', 6.6, 'ding', 0.4],
];
const music = `
adventure(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.setup + 0.2, P.setup + 8.4);
file('motif-zip', P.setup + 8.6, 1);
jungle(P.setup + 11.6, P.morning);
file('motif-turtel', P.morning + 0.4, 1);
jungle(P.morning + 4.0, P.morning + 23.0);
lullaby(P.morning + 26.0, P.breakfast);
jungle(P.breakfast + 0.2, P.breakfast + 18.2);
file('motif-snooze', P.breakfast + 18.4, 0.8);
sneaky(P.gift + 0.2, P.gift + 22.0);
jungle(P.gift + 22.6, P.journey);
adventure(P.journey + 0.2, P.river + 8.2);
adventure(P.river + 12.0, P.low);
sadPad(P.low + 0.4, P.low + 20.0);
adventure(P.solution + 6.8, P.solution + 17.0);
party(P.payoff + 0.2, P.payoff + 28);
file('motif-ellie', P.payoff + 14.8, 0.8);
night(P.button + 0.2, P.button + 14.8);
file('theme-end-15s', P.end, 1.4);
`;
make('twoday', 'Sun 6 Dec main episode: "Two Versions of the Same Day: Turtel vs Zip" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 2.0, 'turtel', 'yawn', 0.5], ['short', 24.0, 'crowd', 'laugh', 0.4], ['short', 34.8, 'crowd', 'laugh', 0.5]];
const cue2 = [['short', 0.0, 'bell', 0.8], ['short', 0.3, 'boing', 0.5], ['short', 0.6, 'swoosh_up', 0.5], ...[5.2, 5.4, 5.6, 5.8].map((s) => ['short', s, 'chomp', 0.7]), ['short', 8.4, 'chomp', 0.6],
  ...[10.6, 11.0, 11.4, 11.8, 12.2].map((s) => ['short', s, 'pop', 0.4]), ['short', 22.2, 'ding', 0.6], ['short', 28.4, 'boing', 0.5], ['short', 31.8, 'snore', 0.7], ['short', 34.0, 'scratch', 0.6]];
const music2 = `
jungle(P.short + 0.2, P.short + 31.4);
lullaby(P.short + 31.6, P.short + 38);
`;
make('twoshort', 'Sun 6 Dec Short: "Slow Morning vs Fast Morning" (38 s, vertical split screen).', R2, cue2, music2, true);
console.log('written');
