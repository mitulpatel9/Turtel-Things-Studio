// Makes jaya/build.mjs and jayashort/build.mjs from ants/build.mjs. Run from jungle-engine/.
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
  ['cold', 0.8, 'crowd', 'gasp', 0.6], ['cold', 8.4, 'crowd', 'wow', 0.5],
  ['setup', 20.0, 'crowd', 'gasp', 0.3], ['setup', 28.4, 'crowd', 'laugh', 0.4],
  ['meet', 7.8, 'crowd', 'laugh', 0.4], ['meet', 26.6, 'crowd', 'laugh', 0.4], ['meet', 30.6, 'crowd', 'laugh', 0.45],
  ['lesson1', 11.6, 'zip', 'scream', 0.5], ['lesson1', 19.4, 'crowd', 'gasp', 0.5], ['lesson1', 26.0, 'crowd', 'laugh', 0.5],
  ['lesson2', 15.8, 'crowd', 'gasp', 0.4], ['lesson2', 25.6, 'crowd', 'aww', 0.4], ['lesson2', 32.4, 'crowd', 'laugh', 0.4],
  ['lesson3', 10.4, 'zip', 'scream', 0.35], ['lesson3', 20.4, 'crowd', 'laugh', 0.5], ['lesson3', 27.8, 'crowd', 'laugh', 0.4],
  ['low', 0.2, 'zip', 'sigh', 0.6], ['low', 23.2, 'crowd', 'aww', 0.3],
  ['solution', 17.0, 'crowd', 'aww', 0.4], ['solution', 30.0, 'crowd', 'cheer', 0.6],
  ['payoff', 0.2, 'crowd', 'cheer', 0.6], ['payoff', 7.0, 'crowd', 'laugh', 0.4], ['payoff', 15.8, 'crowd', 'cheer', 0.6], ['payoff', 30.0, 'crowd', 'cheer', 0.5],
  ['button', 7.4, 'crowd', 'gasp', 0.4], ['button', 12.0, 'crowd', 'laugh', 0.6],
];
const cue = [
  ['cold', 0.2, 'swoosh_down', 0.7], ['cold', 0.7, 'splash', 1.0], ['cold', 6.2, 'splash', 0.5],
  ['setup', 0.2, 'sparkle', 0.3], ['setup', 9.8, 'boing', 0.4], ['setup', 21.2, 'scratch', 0.5],
  ['meet', 0.4, 'wade', 0.5], ['meet', 5.0, 'ding', 0.5], ['meet', 8.4, 'scratch', 0.4], ['meet', 28.0, 'wah', 0.3],
  ['lesson1', 3.4, 'splash', 0.6], ...[6.0, 7.4, 8.8].map((s) => ['lesson1', s, 'wade', 0.4]), ['lesson1', 18.6, 'swoosh_down', 0.8], ['lesson1', 19.4, 'splash', 1.0], ['lesson1', 19.5, 'boom', 0.5], ['lesson1', 24.0, 'splash', 0.4],
  ...[1.2, 1.8, 2.4, 6.0, 6.6, 7.2].map((s) => ['lesson2', s, 'swoosh_up', 0.3]), ['lesson2', 13.4, 'splash', 0.6], ['lesson2', 14.8, 'wade', 0.4], ['lesson2', 17.4, 'wade', 0.6], ['lesson2', 22.4, 'sparkle', 0.4],
  ['lesson3', 0.4, 'splash', 0.5], ['lesson3', 1.2, 'wade', 0.4], ['lesson3', 12.0, 'snore', 0.7], ['lesson3', 15.0, 'snore', 0.6],
  ['low', 0.2, 'crickets', 0.0],
  ['solution', 11.4, 'wade', 0.4], ['solution', 17.2, 'sparkle', 0.5], ...[22.0, 23.4, 24.8].map((s) => ['solution', s, 'wade', 0.5]),
  ['payoff', 0.2, 'jingle_win', 0.6], ['payoff', 5.6, 'swoosh_down', 0.7], ['payoff', 6.4, 'splash', 1.0], ['payoff', 9.4, 'swoosh_down', 0.6], ['payoff', 10.4, 'splash', 0.8], ...[14.0, 15.4, 16.8].map((s) => ['payoff', s, 'wade', 0.5]),
  ['button', 4.6, 'riser', 0.6], ['button', 6.4, 'swoosh_up', 0.9], ['button', 6.6, 'splash', 1.0], ['button', 7.6, 'splash', 0.8], ['button', 11.8, 'jingle_funny', 0.5],
];
const music = `
adventure(P.cold + 1.0, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.setup + 0.2, P.setup + 20.8);
party(P.meet + 0.2, P.meet + 32);
adventure(P.lesson1 + 0.2, P.lesson1 + 36);
jungle(P.lesson2 + 0.2, P.lesson2 + 13.0);
sneaky(P.lesson2 + 13.2, P.lesson2 + 22.4);
jungle(P.lesson2 + 22.6, P.lesson2 + 34);
lullaby(P.lesson3 + 0.2, P.lesson3 + 30);
sadPad(P.low + 0.2, P.low + 28);
lullaby(P.solution + 0.2, P.solution + 24.8);
adventure(P.solution + 25.2, P.solution + 34);
party(P.payoff + 0.2, P.payoff + 34);
adventure(P.button + 4.6, P.button + 14.8);
file('theme-end-15s', P.end, 1.4);
`;
make('jaya', 'Thu 10 Dec main episode: "New Friend: Jaya the Jaguar" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 3.6, 'crowd', 'gasp', 0.4], ['short', 25.4, 'crowd', 'wow', 0.4], ['short', 35.0, 'crowd', 'laugh', 0.6]];
const cue2 = [['short', 4.0, 'swoosh_down', 0.7], ['short', 4.4, 'splash', 1.0], ['short', 12.6, 'ding', 0.5], ['short', 22.0, 'splash', 0.7], ['short', 23.2, 'chomp', 0.6], ['short', 31.6, 'scratch', 0.5]];
const music2 = `
jungle(P.short + 0.2, P.short + 4.0);
adventure(P.short + 4.4, P.short + 38);
`;
make('jayashort', 'Thu 10 Dec Short: "Jaguars Love to Swim" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
