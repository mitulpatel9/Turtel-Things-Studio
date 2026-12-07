// Makes power/build.mjs and powershort/build.mjs from ants/build.mjs. Run from jungle-engine/.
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
  fs.writeFileSync(`${name}/build.mjs`, s);
}
const R = [
  ['cold', 4.0, 'crowd', 'gasp', 0.4], ['cold', 7.6, 'crowd', 'laugh', 0.5],
  ['heroes1', 13.4, 'crowd', 'laugh', 0.45], ['heroes1', 22.6, 'crowd', 'wow', 0.5], ['heroes1', 27.4, 'crowd', 'laugh', 0.5],
  ['heroes2', 11.4, 'crowd', 'gasp', 0.3], ['heroes2', 14.0, 'crowd', 'laugh', 0.6], ['heroes2', 25.0, 'crowd', 'wow', 0.5],
  ['heroes3', 11.0, 'crowd', 'laugh', 0.4], ['heroes3', 28.0, 'crowd', 'laugh', 0.5],
  ['alarm', 12.0, 'crowd', 'panic', 0.5],
  ['try1', 9.4, 'crowd', 'gasp', 0.4], ['try1', 24.0, 'crowd', 'laugh', 0.5],
  ['try2', 9.6, 'crowd', 'gasp', 0.5], ['try2', 28.4, 'crowd', 'laugh', 0.4],
  ['try3', 12.4, 'crowd', 'laugh', 0.4], ['try3', 17.6, 'crowd', 'gasp', 0.5],
  ['save', 13.0, 'crowd', 'wow', 0.6], ['save', 25.0, 'crowd', 'cheer', 0.7],
  ['payoff', 11.0, 'crowd', 'cheer', 0.6], ['button', 9.4, 'crowd', 'laugh', 0.6],
];
const cue = [
  ['cold', 0.4, 'swoosh_up', 0.8], ['cold', 0.8, 'rustle', 0.6], ['cold', 4.6, 'swoosh_down', 0.8],
  ['heroes1', 4.4, 'vo_power_up', 0.4], ['heroes1', 6.0, 'swoosh_up', 0.7], ['heroes1', 7.0, 'swoosh_down', 0.7], ['heroes1', 16.0, 'vo_power_up', 0.4], ['heroes1', 18.6, 'creak', 0.6], ['heroes1', 23.4, 'boom', 0.3],
  ['heroes2', 0.8, 'vo_power_up', 0.4], ['heroes2', 8.4, 'swoosh_up', 0.6], ['heroes2', 10.4, 'swoosh_down', 0.6], ['heroes2', 11.4, 'bonk', 0.8], ['heroes2', 16.0, 'vo_power_up', 0.4],
  ['heroes3', 0.8, 'vo_power_up', 0.4], ['heroes3', 3.4, 'bigsnore', 0.6], ['heroes3', 13.6, 'sparkle', 0.5],
  ['alarm', 0.4, 'error', 0.6], ['alarm', 2.0, 'riser', 0.5], ['alarm', 7.4, 'bigsnore', 0.5], ['alarm', 15.6, 'jingle_cool', 0.5],
  ['try1', 2.4, 'swoosh_up', 0.8], ['try1', 4.6, 'swoosh_down', 0.8], ['try1', 13.4, 'rustle', 0.7], ['try1', 14.0, 'thud', 0.6], ['try1', 17.8, 'swoosh_up', 0.8], ['try1', 19.6, 'swoosh_down', 0.8],
  ['try2', 2.8, 'splash', 0.7], ['try2', 4.0, 'splash', 0.6], ['try2', 18.0, 'swoosh_up', 0.6], ['try2', 23.6, 'wah', 0.4], ['try2', 25.0, 'splash', 0.9],
  ['try3', 4.4, 'tick', 0.4], ['try3', 9.0, 'bigsnore', 0.8], ['try3', 14.0, 'riser', 0.5],
  ['save', 3.6, 'splash', 0.8], ['save', 8.0, 'swoosh_up', 0.6], ['save', 16.0, 'wade', 0.6], ['save', 21.0, 'wade', 0.6], ['save', 23.4, 'thud', 0.5],
  ['payoff', 0.4, 'jingle_win', 0.5], ['payoff', 9.0, 'sparkle', 0.5],
  ['button', 0.2, 'snore', 0.5], ['button', 8.6, 'swoosh_up', 0.8], ['button', 12.2, 'jingle_funny', 0.5],
];
const music = `
adventure(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
party(P.heroes1 + 0.2, P.heroes1 + 30);
adventure(P.heroes2 + 0.2, P.heroes2 + 30);
jungle(P.heroes3 + 0.2, P.heroes3 + 30);
sneaky(P.alarm + 0.2, P.alarm + 15.4);
adventure(P.alarm + 15.6, P.alarm + 24);
adventure(P.try1 + 0.2, P.try1 + 30);
adventure(P.try2 + 0.2, P.try2 + 32);
sadPad(P.try3 + 0.2, P.try3 + 26);
adventure(P.save + 0.2, P.save + 34);
party(P.payoff + 0.2, P.payoff + 22);
lullaby(P.button + 0.2, P.button + 8.4);
jungle(P.button + 8.6, P.button + 14.8);
file('theme-end-15s', P.end, 1.4);
`;
make('heroes', 'Tue 15 Dec main episode: "If Jungle Animals Were Superheroes" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 6.0, 'crowd', 'laugh', 0.4], ['short', 12.8, 'crowd', 'laugh', 0.5], ['short', 26.6, 'crowd', 'wow', 0.4], ['short', 37.0, 'crowd', 'laugh', 0.6]];
const cue2 = [['short', 2.4, 'swoosh_up', 0.8], ['short', 3.0, 'swoosh_down', 0.8], ['short', 9.0, 'swoosh_up', 0.8], ['short', 9.6, 'sparkle', 0.7], ['short', 19.6, 'swoosh_up', 0.9], ['short', 21.0, 'crickets', 0.4], ['short', 23.8, 'swoosh_down', 0.9], ['short', 33.0, 'rustle', 0.6], ['short', 36.0, 'swoosh_up', 0.8], ['short', 36.6, 'swoosh_down', 0.8]];
const music2 = `
adventure(P.short + 0.2, P.short + 21);
adventure(P.short + 23.6, P.short + 38);
`;
make('heroshort', 'Tue 15 Dec Short: "The Speedy Rabbit Is TOO Fast" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
