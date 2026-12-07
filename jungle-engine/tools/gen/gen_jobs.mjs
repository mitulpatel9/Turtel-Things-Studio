// Makes jobs/build.mjs and jobshort/build.mjs from ants/build.mjs. Run from jungle-engine/.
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
  ['cold', 3.0, 'crowd', 'gasp', 0.4], ['cold', 9.0, 'crowd', 'laugh', 0.45],
  ['setup', 25.6, 'crowd', 'laugh', 0.4],
  ['mail', 18.6, 'crowd', 'laugh', 0.45], ['mail', 30.0, 'crowd', 'laugh', 0.3],
  ['chef', 14.4, 'crowd', 'gasp', 0.4], ['chef', 23.0, 'crowd', 'laugh', 0.45], ['chef', 26.6, 'crowd', 'laugh', 0.45],
  ['garden', 10.4, 'crowd', 'gasp', 0.6], ['garden', 19.6, 'crowd', 'laugh', 0.45], ['garden', 27.6, 'crowd', 'laugh', 0.45],
  ['reporter', 11.6, 'crowd', 'gasp', 0.4], ['reporter', 26.4, 'crowd', 'laugh', 0.5],
  ['dentist', 3.4, 'crowd', 'gasp', 0.4], ['dentist', 16.4, 'zip', 'scream', 0.4], ['dentist', 25.6, 'crowd', 'aww', 0.5],
  ['low', 0.4, 'turtel', 'sigh', 0.5], ['low', 22.0, 'crowd', 'laugh', 0.4],
  ['solution', 12.6, 'crowd', 'cheer', 0.5], ['solution', 28.6, 'crowd', 'cheer', 0.6],
  ['payoff', 0.2, 'crowd', 'cheer', 0.6], ['payoff', 14.0, 'crowd', 'laugh', 0.35], ['payoff', 19.6, 'crowd', 'cheer', 0.5],
  ['button', 12.0, 'crowd', 'laugh', 0.6],
];
const cue = [
  ['cold', 0.2, 'swoosh_up', 0.7], ['cold', 1.0, 'ding', 0.5], ['cold', 2.6, 'swoosh_down', 0.6],
  ['setup', 0.4, 'jingle_win', 0.4],
  ...[0.4, 7.0, 13.0].map((s) => ['mail', s, 'swoosh_up', 0.7]), ...[1.0, 7.6, 13.6].map((s) => ['mail', s, 'ding', 0.4]), ['mail', 24.4, 'scratch', 0.4],
  ['chef', 0.4, 'jingle_win', 0.4], ['chef', 10.6, 'scratch', 0.5], ['chef', 19.4, 'pop', 0.3], ['chef', 24.6, 'wah', 0.4],
  ['garden', 7.8, 'riser', 0.5], ['garden', 9.2, 'splash', 1.0], ['garden', 9.6, 'wade', 0.8], ['garden', 10.4, 'splash', 0.8], ['garden', 20.8, 'wah', 0.0],
  ['reporter', 0.4, 'jingle_game', 0.5], ['reporter', 9.0, 'scratch', 0.5], ['reporter', 24.0, 'drumroll', 0.0],
  ['dentist', 0.4, 'ding', 0.5], ['dentist', 5.4, 'swoosh_up', 0.6], ['dentist', 19.4, 'sparkle', 0.5], ['dentist', 27.2, 'jingle_win', 0.4],
  ['low', 0.2, 'crickets', 0.4], ['low', 19.0, 'snore', 0.7],
  ['solution', 0.6, 'ding', 0.6], ['solution', 10.0, 'swoosh_up', 0.6], ['solution', 10.4, 'swoosh_up', 0.6], ['solution', 14.8, 'splash', 0.3], ['solution', 27.6, 'jingle_win', 0.5],
  ['payoff', 0.2, 'jingle_game', 0.5], ['payoff', 15.4, 'splash', 0.5],
  ['button', 0.2, 'crickets', 0.6], ['button', 3.6, 'snore', 0.8], ['button', 11.8, 'jingle_funny', 0.5],
];
const music = `
party(P.cold + 0.2, P.cold + 10);
file('theme-intro-2s', P.intro, 1.4);
jungle(P.setup + 0.2, P.setup + 28);
adventure(P.mail + 0.2, P.mail + 32);
jungle(P.chef + 0.2, P.chef + 24.4);
jungle(P.garden + 0.2, P.garden + 7.4);
adventure(P.garden + 9.0, P.garden + 30);
party(P.reporter + 0.2, P.reporter + 28);
sneaky(P.dentist + 0.2, P.dentist + 18.8);
lullaby(P.dentist + 19.2, P.dentist + 32);
sadPad(P.low + 0.2, P.low + 24);
lullaby(P.solution + 0.2, P.solution + 9.6);
adventure(P.solution + 10.0, P.solution + 32);
party(P.payoff + 0.2, P.payoff + 22);
night(P.button + 0.2, P.button + 14.8);
file('theme-end-15s', P.end, 1.4);
`;
make('jobs', 'Sat 12 Dec main episode: "Jungle Job Day" (5:00 incl. 15 s end screen).', R, cue, music);
const R2 = [['short', 7.2, 'crowd', 'laugh', 0.4], ['short', 12.0, 'crowd', 'laugh', 0.4], ['short', 17.0, 'crowd', 'laugh', 0.4], ['short', 21.8, 'crowd', 'laugh', 0.4], ['short', 28.6, 'crowd', 'laugh', 0.5], ['short', 35.0, 'crowd', 'laugh', 0.5]];
const cue2 = [...[0.2, 3.0, 8.0, 12.8, 17.8, 22.6, 30.4].map((s) => ['short', s, 'pop', 0.6]), ['short', 5.0, 'swoosh_up', 0.6], ['short', 14.8, 'splash', 0.6], ['short', 19.4, 'swoosh_up', 0.4], ['short', 26.4, 'snore', 0.7], ['short', 32.6, 'jingle_game', 0.4]];
const music2 = `
party(P.short + 0.2, P.short + 38);
`;
make('jobshort', 'Sat 12 Dec Short: "If Jungle Animals Had Jobs" (38 s, vertical).', R2, cue2, music2, true);
console.log('written');
