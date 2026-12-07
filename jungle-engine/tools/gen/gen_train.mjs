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
  ['cold', 3.6, 'crowd', 'gasp', 0.5], ['cold', 8.8, 'crowd', 'laugh', 0.5],
  ['setup', 9.0, 'crowd', 'laugh', 0.3],
  ['landing', 4.6, 'crowd', 'laugh', 0.4], ['landing', 13.4, 'crowd', 'gasp', 0.4], ['landing', 23.6, 'crowd', 'laugh', 0.5], ['landing', 34.4, 'crowd', 'aww', 0.4],
  ['brakes', 11.0, 'crowd', 'gasp', 0.5], ['brakes', 18.6, 'crowd', 'laugh', 0.4], ['brakes', 28.0, 'crowd', 'cheer', 0.4],
  ['echo', 13.0, 'crowd', 'laugh', 0.4], ['echo', 21.6, 'crowd', 'laugh', 0.5], ['echo', 29.8, 'crowd', 'laugh', 0.5],
  ['strength', 11.6, 'crowd', 'gasp', 0.4], ['strength', 17.6, 'crowd', 'laugh', 0.5], ['strength', 27.4, 'crowd', 'laugh', 0.4],
  ['course', 10.4, 'crowd', 'gasp', 0.4], ['course', 18.0, 'crowd', 'gasp', 0.4], ['course', 31.0, 'crowd', 'gasp', 0.5], ['course', 38.0, 'crowd', 'laugh', 0.5],
  ['low', 20.4, 'crowd', 'aww', 0.4],
  ['payoff', 16.4, 'crowd', 'cheer', 0.5], ['payoff', 20.6, 'crowd', 'cheer', 0.7],
  ['button', 6.6, 'crowd', 'cheer', 0.5], ['button', 10.4, 'crowd', 'gasp', 0.4], ['button', 12.2, 'crowd', 'laugh', 0.6],
];
const cue = [
  ['cold', 2.2, 'swoosh_up', 0.7], ['cold', 3.2, 'thud', 0.8], ['cold', 3.3, 'bonk', 0.6],
  ['setup', 0.4, 'jingle_cool', 0.5], ['setup', 18.6, 'ding', 0.5],
  ['landing', 2.4, 'swoosh_up', 0.6], ['landing', 4.0, 'rustle', 0.8], ['landing', 11.6, 'swoosh_up', 0.6], ['landing', 13.0, 'thud', 0.7], ['landing', 13.1, 'bonk', 0.6], ['landing', 20.4, 'swoosh_up', 0.6], ['landing', 21.8, 'boing', 0.6], ['landing', 23.2, 'splash', 0.8],
  ['brakes', 7.0, 'swoosh_up', 0.7], ...[8.4, 8.8, 9.2, 9.6].map((s) => ['brakes', s, 'knock', 0.5]), ['brakes', 10.6, 'thud', 0.8], ['brakes', 10.7, 'bonk', 0.6], ['brakes', 22.4, 'rustle', 0.7], ['brakes', 26.0, 'swoosh_up', 0.7], ['brakes', 27.0, 'rustle', 0.8], ['brakes', 27.2, 'pop', 0.5],
  ['echo', 0.6, 'ding', 0.4], ...[10.8, 11.4, 12.0, 12.6, 13.2].map((s) => ['echo', s, 'step_grass', 0.5]), ['echo', 16.4, 'swoosh_up', 0.5], ['echo', 17.4, 'swoosh_down', 0.5], ['echo', 18.4, 'swoosh_up', 0.5], ['echo', 20.8, 'wah', 0.4],
  ['strength', 4.4, 'drumroll', 0.4], ['strength', 7.0, 'creak', 0.6], ['strength', 14.0, 'snore', 0.5], ['strength', 24.6, 'thud', 0.5],
  ['course', 5.6, 'vo_go', 0.5], ['course', 6.0, 'swoosh_up', 0.6], ['course', 9.8, 'splash', 0.8], ['course', 14.2, 'swoosh_up', 0.5], ['course', 15.6, 'creak', 0.7], ['course', 16.8, 'splash', 0.7], ['course', 22.0, 'bonk', 0.7], ['course', 28.0, 'creak', 0.7], ['course', 30.4, 'smash', 0.6], ['course', 30.8, 'splash', 0.9],
  ['payoff', 5.6, 'step_wood', 0.5], ['payoff', 7.0, 'step_wood', 0.5], ['payoff', 13.4, 'thud', 0.6], ['payoff', 19.0, 'jingle_win', 0.5],
  ['button', 3.8, 'swoosh_up', 0.6], ['button', 5.2, 'thud', 0.6], ['button', 5.6, 'sparkle', 0.6], ['button', 9.4, 'creak', 0.6], ['button', 10.2, 'bonk', 0.8], ['button', 12.4, 'jingle_funny', 0.5],
];
const music = `
adventure(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
party(P.setup + 0.2, P.setup + 30);
adventure(P.landing + 0.2, P.landing + 36);
jungle(P.brakes + 0.2, P.brakes + 32);
party(P.echo + 0.2, P.echo + 32);
sneaky(P.strength + 0.2, P.strength + 32);
adventure(P.course + 0.2, P.course + 44);
sadPad(P.low + 0.2, P.low + 22);
party(P.payoff + 0.2, P.payoff + 30);
jungle(P.button + 0.2, P.button + 14.8);
file('theme-end-15s', P.end, 1.4);
`;
make('training', 'Wed 16 Dec main episode: "Superhero Training Day" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 4.0, 'crowd', 'laugh', 0.5], ['short', 11.6, 'crowd', 'laugh', 0.4], ['short', 16.6, 'crowd', 'gasp', 0.4], ['short', 24.0, 'crowd', 'cheer', 0.6], ['short', 31.4, 'crowd', 'gasp', 0.5], ['short', 36.0, 'crowd', 'laugh', 0.6]];
const cue2 = [['short', 2.4, 'swoosh_up', 0.6], ['short', 3.4, 'thud', 0.8], ['short', 8.6, 'swoosh_up', 0.6], ['short', 9.8, 'rustle', 0.8], ['short', 14.8, 'swoosh_up', 0.6], ['short', 16.0, 'bonk', 0.8], ['short', 22.0, 'swoosh_up', 0.6], ['short', 23.4, 'thud', 0.6], ['short', 23.8, 'sparkle', 0.7], ['short', 30.4, 'creak', 0.7], ['short', 31.0, 'bonk', 0.9], ['short', 36.0, 'jingle_funny', 0.5]];
const music2 = `
adventure(P.short + 0.2, P.short + 30.4);
jungle(P.short + 31.6, P.short + 38);
`;
make('trainshort', 'Wed 16 Dec Short: "Mango Tries a Superhero Landing" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
