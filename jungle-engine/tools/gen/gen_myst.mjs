// Makes mystery/build.mjs and mystshort/build.mjs from ants/build.mjs. Run from jungle-engine/.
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
  ['cold', 0.2, 'crowd', 'gasp', 0.6], ['setup', 28.6, 'crowd', 'laugh', 0.35],
  ['clues', 25.4, 'crowd', 'gasp', 0.5], ['clues', 30.4, 'crowd', 'murmur', 0.4],
  ['suspects1', 15.8, 'crowd', 'laugh', 0.45], ['suspects1', 34.0, 'crowd', 'murmur', 0.3],
  ['suspects2', 15.8, 'crowd', 'aww', 0.4], ['suspects2', 30.4, 'crowd', 'laugh', 0.4],
  ['accuse', 3.6, 'crowd', 'gasp', 0.4], ['accuse', 21.6, 'crowd', 'gasp', 0.5],
  ['camera', 16.4, 'crowd', 'gasp', 0.5], ['camera', 25.6, 'crowd', 'gasp', 0.7],
  ['twist', 12.6, 'leo', 'huh', 0.6], ['twist', 22.6, 'crowd', 'laugh', 0.45], ['twist', 36.4, 'crowd', 'aww', 0.5],
  ['payoff', 4.6, 'crowd', 'wow', 0.6], ['payoff', 18.4, 'crowd', 'cheer', 0.6],
  ['button', 12.6, 'crowd', 'laugh', 0.6],
];
const cue = [
  ['cold', 0.2, 'scratch', 0.7], ['cold', 6.4, 'drumroll', 0.5],
  ['setup', 0.4, 'jingle_cool', 0.5], ['setup', 17.2, 'ding', 0.4],
  ['clues', 0.6, 'ding', 0.5], ['clues', 8.6, 'ding', 0.5], ['clues', 17.6, 'ding', 0.5], ['clues', 25.6, 'scratch', 0.6],
  ['suspects1', 0.4, 'click', 0.5], ['suspects1', 16.6, 'click', 0.5], ['suspects1', 25.4, 'ding', 0.4],
  ['suspects2', 0.4, 'click', 0.5], ['suspects2', 16.6, 'click', 0.5], ['suspects2', 21.6, 'splash', 0.3],
  ['accuse', 0.6, 'scratch', 0.5], ['accuse', 9.4, 'boom', 0.3], ['accuse', 18.0, 'snore', 0.6], ['accuse', 21.4, 'ding', 0.6],
  ['camera', 0.6, 'ding', 0.6], ['camera', 5.6, 'click', 0.6], ['camera', 13.0, 'riser', 0.6], ['camera', 22.6, 'boom', 0.6],
  ['twist', 0.2, 'snore', 0.8], ...[2.0, 3.0, 4.0, 5.0].map((s) => ['twist', s, 'step_grass', 0.5]), ['twist', 13.4, 'scratch', 0.5],
  ['payoff', 0.4, 'jingle_win', 0.5], ['payoff', 5.6, 'sparkle', 0.7],
  ['button', 0.2, 'crickets', 0.6], ['button', 4.4, 'snore', 0.6], ['button', 6.0, 'chomp', 0.6], ['button', 6.6, 'chomp', 0.6], ['button', 11.6, 'jingle_funny', 0.5],
];
const music = `
sneaky(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
sneaky(P.setup + 0.2, P.setup + 30);
sneaky(P.clues + 0.2, P.clues + 36);
jungle(P.suspects1 + 0.2, P.suspects1 + 36);
sneaky(P.suspects2 + 0.2, P.suspects2 + 36);
sadPad(P.accuse + 0.2, P.accuse + 28);
night(P.camera + 0.2, P.camera + 22.6);
night(P.twist + 0.2, P.twist + 12.6);
lullaby(P.twist + 28.6, P.twist + 38);
party(P.payoff + 4.6, P.payoff + 24);
night(P.button + 0.2, P.button + 14.8);
file('theme-end-15s', P.end, 1.4);
`;
make('mystery', 'Sun 13 Dec main episode: "Who Ate the Last Mango?" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 12.6, 'crowd', 'gasp', 0.5], ['short', 22.6, 'crowd', 'gasp', 0.5], ['short', 30.6, 'crowd', 'laugh', 0.6]];
const cue2 = [['short', 0.2, 'click', 0.6], ['short', 3.6, 'riser', 0.5], ...[6.0, 7.0, 8.0, 9.0, 10.0, 11.0].map((s) => ['short', s, 'step_grass', 0.5]), ['short', 16.4, 'snore', 0.6], ['short', 20.4, 'chomp', 0.8], ['short', 21.0, 'chomp', 0.8], ['short', 21.6, 'chomp', 0.8], ['short', 22.8, 'scratch', 0.6], ['short', 32.4, 'jingle_cool', 0.5]];
const music2 = `
night(P.short + 0.2, P.short + 22.6);
sneaky(P.short + 23.0, P.short + 38);
`;
make('mystshort', 'Sun 13 Dec Short: "The Twist: Leo Was Sleepwalking" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
