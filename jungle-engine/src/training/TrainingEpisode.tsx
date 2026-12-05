// Wed 16 Dec main episode (5:00, 1920x1080): "Superhero Training Day". Pairs with the Short "Mango Tries a Superhero Landing".
// Captain Shell trains the Jungle Squad: landings, brakes, voice, strength, then the obstacle course. They only pass by helping each other.
// Places: the training field (jump tree), the cone track, the evening field, the log gym, the obstacle course (stream, vine, mud).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, hops, jump} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, Rot, Zs, lerp, at} from '../sneak/SneakEpisode';
import {Floor, FG, GG, Garden} from '../ants/AntEpisode';
import {Cape} from '../power/PowerEpisode';
import {Blur, setBoil as setHeroBoil} from '../heroes/HeroesEpisode';
import tl from './tl.json';

const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setHeroBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ======================= PROPS =======================
export const JumpTree: React.FC<{x: number; by: number}> = ({x, by}) => (
  <Svg><g filter={pf_()}>
    <rect x={x - 45} y={GG - 760} width={90} height={760} fill="#6A4A30" stroke={C.charcoal} strokeWidth={4} />
    <path d={`M ${x} ${by} L ${x + 260} ${by - 10}`} stroke="#6A4A30" strokeWidth={30} strokeLinecap="round" />
    {[[-150, -800, 160, '#3F7D5A'], [140, -820, 170, '#4E8A60'], [0, -930, 170, '#5B9A6A']].map(([a, b, r, c], i) => <circle key={i} cx={x + (a as number)} cy={GG + (b as number)} r={r as number} fill={c as string} stroke={C.charcoal} strokeWidth={3} />)}
  </g></Svg>
);
export const BushT: React.FC<{x: number; s?: number; shake?: number}> = ({x, s = 1, shake = 0}) => (
  <Svg><g transform={`translate(${x + shake} ${GG}) scale(${s})`} filter={pf_()}>
    {[[-110, -70, 100, '#3F7D5A'], [100, -70, 100, '#3F7D5A'], [0, -140, 125, '#4E8A60'], [-50, -50, 90, '#4E8A60'], [60, -50, 90, '#5B9A6A']].map(([a, b, r, c], i) => <circle key={i} cx={a as number} cy={b as number} r={r as number} fill={c as string} stroke={C.charcoal} strokeWidth={3} />)}
  </g></Svg>
);
const Mud: React.FC<{x: number; y?: number; w?: number}> = ({x, y = GG, w = 260}) => <Svg><g filter={pf_()}><ellipse cx={x} cy={y + 6} rx={w / 2} ry={30} fill="#6B4A2E" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={x - 40} cy={y} rx={30} ry={8} fill="#8A6040" /></g></Svg>;
const Splats: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <Svg><g opacity={0.9}>{[[-30, -40, 16], [20, -90, 12], [-10, -140, 14], [40, -30, 10], [0, -60, 9]].map(([a, b, r], i) => <circle key={i} cx={x + a * s} cy={y + b * s} r={r * s} fill="#6B4A2E" />)}</g></Svg>;
const Cone: React.FC<{x: number; y: number; down?: number}> = ({x, y, down = 0}) => (
  <Svg><g transform={`rotate(${down * 80} ${x} ${y})`} filter={pf_()}><path d={`M ${x - 26} ${y} L ${x} ${y - 70} L ${x + 26} ${y} Z`} fill="#E8862F" stroke={C.charcoal} strokeWidth={3} /><path d={`M ${x - 14} ${y - 30} L ${x + 14} ${y - 30}`} stroke="#FBF7EE" strokeWidth={8} /></g></Svg>
);
const Banner: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => (
  <Svg><g filter={pf_()}><path d={`M ${x - 380} ${y} L ${x + 380} ${y} L ${x + 350} ${y + 90} L ${x - 350} ${y + 90} Z`} fill={C.mustard} stroke={C.charcoal} strokeWidth={4} />
    <path d={`M ${x - 380} ${y} L ${x - 380} ${y + 470} M ${x + 380} ${y} L ${x + 380} ${y + 470}`} stroke="#6A4A30" strokeWidth={12} />
    <text x={x} y={y + 64} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill={C.charcoal}>{text}</text></g></Svg>
);
const Whistle: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={pf_()}><rect x={x - 22} y={y - 12} width={44} height={24} rx={12} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={3} /></g></Svg>;
const Confetti: React.FC<{t: number; t0: number; x: number}> = ({t, t0, x}) => (
  <Svg>{Array.from({length: 26}).map((_, i) => { const k = t - t0; if (k < 0) return null; const cx = x + ((i * 137) % 900) - 450 + Math.sin(k * 3 + i) * 30, cy = -60 + k * (180 + (i % 5) * 40); return <rect key={i} x={cx} y={cy} width={18} height={10} fill={[C.brick, C.mustard, '#5B9A6A', '#7FB0D6'][i % 4]} transform={`rotate(${k * 200 + i * 40} ${cx} ${cy})`} />; })}</Svg>
);
// Mango with squash + rotation (faceplants)
export const MangoJ: React.FC<{x: number; y: number; sq?: number; rot?: number; tc: number; mouth?: number; brow?: any; shock?: number; flip?: boolean; gesture?: any; s?: number}> = ({x, y, sq = 0, rot = 0, tc, mouth = 0, brow = 'happy', shock = 0, flip, gesture, s = 0.6}) => (
  <Rot x={x} y={y - 60} deg={rot}><Squash x={x} y={y} amount={sq}><Mango x={x} y={y} scale={s} flip={flip} t={tc} mouth={mouth} brow={brow} shock={shock} gesture={gesture} autoBlink /></Squash></Rot>
);
const Faceplant: React.FC<{x: number; t: number; tc: number; k: number}> = ({x, t, tc, k}) => (
  <><MangoJ x={x} y={GG + 20} rot={-95} tc={tc} brow="sad" />{k > 0.2 && <Stars x={x + 40} y={GG - 120} t={t} />}</>
);

// ======================= SCENES =======================
const TX = 400, TREEX = 1450, BY = GG - 420, TOPX = 1600;
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const j = jump(lt, {t0: 2.2, dur: 1.0, from: [TOPX, BY], to: [1100, GG], h: 260});
  const planted = lt > 3.2;
  const cam = shotAt([{from: 0, cx: TOPX, cy: BY - 40, z: 2.8, push: 0.04}, {from: 2.0, cx: 1300, cy: 640, z: 1.4}, {from: 3.2, cx: 1100, cy: 860, z: 3.0, push: 0.06}, {from: 5.6, cx: 800, cy: 790, z: 2.8}, {from: 7.4, cx: 1100, cy: 880, z: 3.6, push: 0.08}, {from: 9.2, cx: 1100, cy: 640, z: 1.2}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 3.2, 3.8) ? Math.sin(t * 90) * 8 : 0}>
      <JumpTree x={TREEX} by={BY} />
      {!planted && <MangoJ x={j.x} y={j.y} sq={j.squash} rot={j.air ? (lt - 2.2) * -60 : 0} tc={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(lt < 2, 'point')} />}
      {planted && <Faceplant x={1100} t={t} tc={tc} k={lt - 3.2} />}
      {at(lt, 3.2, 3.8) && <Puff x={1100} y={GG} k={(lt - 3.2) / 0.6} r={50} />}
      {at(lt, 3.2, 4.2) && <Bang x={1100} y={GG - 300} k={(lt - 3.2) / 1.0} text="THUD!" />}
      <Zip x={800} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" shock={at(lt, 3.2, 6) ? 1 : 0} autoBlink />
      <Pip x={620} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} brow="worried" autoBlink />
    </Garden>
  );
};

const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1000, cy: 600, z: 1.2}, {from: 0.8, cx: TX + 60, cy: 760, z: 2.8, push: 0.05}, {from: 5.0, cx: 1300, cy: 720, z: 3.0}, {from: 10.2, cx: TX, cy: 760, z: 3.2, push: 0.05},
    {from: 14.8, cx: 1500, cy: 790, z: 3.0, push: 0.05}, {from: 18.4, cx: TREEX, cy: 560, z: 1.6}, {from: 22.4, cx: 900, cy: 790, z: 3.0, push: 0.06}, {from: 26.0, cx: 1750, cy: 760, z: 2.8, push: 0.04}, {from: 28.4, cx: 1000, cy: 620, z: 1.2}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Banner x={1000} y={GG - 560} text="HERO TRAINING DAY" />
      {[700, 820, 1900, 2020].map((x, i) => <Cone key={i} x={x} y={GG + 10} />)}
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" smug={at(lt, 10, 13)} gesture={gest(at(lt, 18.4, 20), 'point')} autoBlink />
      <Whistle x={TX + 60} y={GG - 120} />
      <MangoJ x={900} y={GG} tc={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 22.4, 24), 'thumbsUp')} />
      <Pip x={1300} y={GG - 260 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Blur x={1500} y={GG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow="happy" />
      <Ellie x={1750} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="worried" autoBlink />
    </Garden>
  );
};

// ---------- LANDING: tries 2, 3, 4 ----------
const Landing: React.FC<P> = ({t, lt, tc, pf}) => {
  const ZX = 1150, EX = 700, BX = 950, MUDX = 300;
  // try 2 -> bush, try 3 -> onto Zip, try 4 -> bounce off Ellie -> mud
  const climb = (t0: number) => lt > t0 - 1.6 && lt < t0;
  const j2 = jump(lt, {t0: 2.4, dur: 1.6, from: [TOPX, BY], to: [BX, GG - 80], h: 220});
  const j3 = jump(lt, {t0: 11.6, dur: 1.4, from: [TOPX, BY], to: [ZX, GG - 100], h: 200});
  const j4a = jump(lt, {t0: 20.4, dur: 1.4, from: [TOPX, BY], to: [EX, GG - 260], h: 200});
  const j4b = jump(lt, {t0: 21.8, dur: 1.4, from: [EX, GG - 260], to: [MUDX, GG + 10], h: 260, antic: 0.01});
  let m: any;
  if (lt < 2.4) m = {x: TOPX, y: BY, sq: j2.squash, rot: 0, show: true};
  else if (lt < 4.0) m = {x: j2.x, y: j2.y, sq: j2.squash, rot: (lt - 2.4) * -200, show: true};
  else if (lt < 8.4) m = {inBush: true};
  else if (lt < 11.6) m = {x: TOPX, y: BY, sq: j3.squash, rot: 0, show: lt > 9.4};
  else if (lt < 13.0) m = {x: j3.x, y: j3.y, sq: j3.squash, rot: 0, show: true};
  else if (lt < 17.0) m = {x: ZX, y: GG - 100, sq: 0, rot: 0, show: true, onZip: true};
  else if (lt < 20.4) m = {x: TOPX, y: BY, sq: j4a.squash, rot: 0, show: lt > 18.0};
  else if (lt < 21.8) m = {x: j4a.x, y: j4a.y, sq: j4a.squash, rot: 0, show: true};
  else if (lt < 23.2) m = {x: j4b.x, y: j4b.y, sq: 0, rot: (lt - 21.8) * 260, show: true};
  else m = {x: MUDX, y: GG + 10, sq: 0, rot: 0, show: true, mud: true};
  const zipFlat = m.onZip;
  const cam = shotAt([{from: 0, cx: TOPX, cy: BY - 40, z: 2.6, push: 0.04}, {from: 2.4, cx: 1250, cy: 620, z: 1.3}, {from: 4.2, cx: BX, cy: 860, z: 2.8, push: 0.05}, {from: 6.2, cx: 1500, cy: 680, z: 2.8},
    {from: 9.4, cx: TOPX, cy: BY - 40, z: 2.6}, {from: 11.6, cx: 1350, cy: 640, z: 1.4}, {from: 13.0, cx: ZX, cy: 830, z: 3.2, push: 0.06}, {from: 16.0, cx: 1000, cy: 640, z: 1.3},
    {from: 18.4, cx: TOPX, cy: BY - 40, z: 2.8, push: 0.04}, {from: 20.4, cx: 1000, cy: 600, z: 1.15}, {from: 23.2, cx: MUDX + 60, cy: 840, z: 3.0, push: 0.05}, {from: 25.0, cx: EX, cy: 720, z: 2.8},
    {from: 27.4, cx: MUDX + 60, cy: 840, z: 3.2, push: 0.06}, {from: 29.2, cx: 1650, cy: 760, z: 2.8, push: 0.04}, {from: 32.8, cx: MUDX + 60, cy: 860, z: 3.6, push: 0.08}], lt);
  return (
    <Garden t={t} cam={cam}>
      <JumpTree x={TREEX} by={BY} />
      <Mud x={MUDX} w={320} />
      <Ellie x={EX} y={GG} scale={0.55} t={tc} talking={talking('ellie', t)} brow={lt > 22 ? 'worried' : 'up'} autoBlink />
      {m.mud && <><MangoJ x={MUDX} y={GG + 30} tc={tc} mouth={mouthOf('mango', t, pf)} brow="sad" /><Splats x={MUDX} y={GG + 90} s={0.7} /></>}
      {at(lt, 23.2, 24.0) && <Puff x={MUDX} y={GG} k={(lt - 23.2) / 0.8} color="#8A6040" r={60} />}
      <BushT x={BX} shake={at(lt, 4.0, 5.2) ? Math.sin(t * 60) * 12 : 0} />
      {m.inBush && <><Svg><g filter={pf_()}><path d={`M ${BX - 10} ${GG - 230} q -20 -40 -50 -40 M ${BX + 10} ${GG - 230} q 20 -40 50 -40`} stroke="#8A6040" strokeWidth={14} strokeLinecap="round" fill="none" /></g></Svg>{lt > 4.4 && <Stars x={BX} y={GG - 300} t={t} />}</>}
      {zipFlat ? <Squash x={ZX} y={GG} amount={0.4}><Zip x={ZX} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="angry" shock={1} autoBlink /></Squash>
        : <Zip x={ZX} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 17 && lt < 20 ? 'angry' : 'up'} autoBlink />}
      {zipFlat && <Stars x={ZX} y={GG - 200} t={t} />}
      {m.show && !m.mud && <MangoJ x={m.x} y={m.y} sq={m.sq} rot={m.rot} tc={tc} mouth={mouthOf('mango', t, pf)} brow={m.onZip ? 'worried' : 'happy'} gesture={gest(m.x === TOPX, 'point')} />}
      {at(lt, 21.8, 22.6) && <Bang x={EX - 300} y={GG - 620} k={(lt - 21.8) / 0.8} text="BOING!" />}
      <Cape x={1650} y={GG} s={0.99} t={t} />
      <TurtelFront x={1650} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="worried" shock={at(lt, 13, 15) ? 0.6 : 0} autoBlink />
      <Pip x={1500} y={GG - 300 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
    </Garden>
  );
};

// ---------- BRAKES: the cone track ----------
const Brakes: React.FC<P> = ({t, lt, tc, pf}) => {
  const TREE2 = 1780, PILE = 1450;
  const run1 = lt > 7.0 && lt < 10.6, run2 = lt > 26.0 && lt < 27.0;
  const zx = lt < 7 ? 300 : lt < 10.6 ? lerp(300, TREE2 - 80, (lt - 7) / 3.6) : lt < 24 ? TREE2 - 80 : lt < 26 ? 300 : lt < 27 ? lerp(300, PILE, lt - 26) : PILE;
  const conesX = [600, 800, 1000, 1200];
  const cam = shotAt([{from: 0, cx: 500, cy: 760, z: 2.8, push: 0.04}, {from: 4.4, cx: 300, cy: 760, z: 3.0, push: 0.05}, {from: 7.0, cx: 1000, cy: 640, z: 1.2}, {from: 10.6, cx: TREE2 - 80, cy: 820, z: 3.0, push: 0.06},
    {from: 13.6, cx: 700, cy: 720, z: 2.6}, {from: 17.0, cx: TREE2 - 80, cy: 820, z: 3.2, push: 0.05}, {from: 21.0, cx: PILE + 100, cy: 720, z: 2.4}, {from: 25.0, cx: 300, cy: 760, z: 3.0},
    {from: 26.0, cx: 900, cy: 640, z: 1.3}, {from: 27.2, cx: PILE, cy: 820, z: 3.0, push: 0.05}, {from: 29.6, cx: 500, cy: 760, z: 3.0, push: 0.06}], lt);
  return (
    <Floor t={t} cam={cam} shake={at(lt, 10.6, 11.2) ? Math.sin(t * 90) * 8 : 0}>
      <Svg><g filter={pf_()}><rect x={TREE2 - 30} y={FG - 700} width={70} height={700} fill="#6A4A30" stroke={C.charcoal} strokeWidth={4} /></g></Svg>
      {conesX.map((x, i) => <Cone key={i} x={x} y={FG + 10} down={lt > 8.4 + i * 0.4 ? 1 : 0} />)}
      {lt > 22.0 && <BushT x={PILE} s={0.8} shake={at(lt, 27, 28) ? Math.sin(t * 60) * 10 : 0} />}
      {lt > 24.0 && lt < 26.0 && <Speed x={300} y={FG - 80} dir={1} s={0.5} />}
      {(lt < 27.0) && <Blur x={zx} y={FG + (lt > 10.6 && lt < 24 ? 10 : 0)} t={t} tc={tc} running={run1 || run2} trail={run1 || run2 ? 1 : 0} mouth={mouthOf('zip', t, pf)} brow={lt > 10.6 && lt < 20 ? 'worried' : 'happy'} shock={at(lt, 10.6, 13) ? 1 : 0} />}
      {lt >= 27.0 && <Svg><g filter={pf_()}><ellipse cx={PILE - 20} cy={FG - 150} rx={30} ry={14} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} /><path d={`M ${PILE + 20} ${FG - 210} q 10 -60 30 -70 M ${PILE + 40} ${FG - 210} q 20 -50 44 -50`} stroke="#E8DCC4" strokeWidth={14} strokeLinecap="round" fill="none" /></g></Svg>}
      {at(lt, 27.0, 27.8) && <Puff x={PILE} y={FG - 100} k={(lt - 27.0) / 0.8} color="#7FB07A" r={50} />}
      {lt > 10.6 && lt < 17 && <Stars x={TREE2 - 80} y={FG - 220} t={t} />}
      {run1 && <Speed x={zx} y={FG - 100} dir={1} s={1.2} />}
      <Cape x={500} y={FG} s={0.99} t={t} />
      <TurtelFront x={500} y={FG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 29 ? 'happy' : 'up'} gesture={gest(at(lt, 29.6, 31), 'thumbsUp')} autoBlink />
      <Pip x={700} y={FG - 280 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Ellie x={1150} y={FG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
    </Floor>
  );
};

// ---------- ECHO: the whistle chaos (evening field) ----------
const Echo: React.FC<P> = ({t, lt, tc, pf}) => {
  const line = lt > 10.6 && lt < 15.4;
  const chaos = lt > 15.4 && lt < 24;
  const dir = Math.floor((lt - 15.4) * 1.6) % 2 ? 1 : -1;
  const sway = chaos ? Math.sin((lt - 15.4) * Math.PI * 1.6) * 260 : 0;
  const pos = (base: number, ln: number) => (line ? ln : chaos ? ln + sway : base);
  const cam = shotAt([{from: 0, cx: 500, cy: 760, z: 2.8, push: 0.04}, {from: 3.8, cx: 1400, cy: 640, z: 2.8, push: 0.05}, {from: 8.0, cx: 1400, cy: 620, z: 3.4, push: 0.08}, {from: 10.6, cx: 1000, cy: 640, z: 1.3},
    {from: 15.4, cx: 1000, cy: 620, z: 1.2}, {from: 18.0, cx: 1000, cy: 760, z: 2.2, dx: -100}, {from: 20.0, cx: pos(900, 900) , cy: 790, z: 3.0, push: 0.05}, {from: 24.6, cx: 500, cy: 760, z: 3.2, push: 0.06}, {from: 28.4, cx: 1400, cy: 620, z: 3.0, push: 0.05}, {from: 30.6, cx: 1000, cy: 620, z: 1.2}], lt);
  return (
    <Garden t={t} cam={cam} eve={0.35}>
      {[1300, 1500].map((x, i) => <Cone key={i} x={x + 400} y={GG + 10} />)}
      <Cape x={500} y={GG} s={0.99} t={t} />
      <TurtelFront x={500} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 20 ? 'angry' : 'up'} shock={at(lt, 8, 10) ? 0.5 : 0} autoBlink />
      <Whistle x={560} y={GG - 120} />
      <Pip x={1400} y={GG - 380 + Math.sin(t * 4) * 8} scale={0.46} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 24 ? 'sad' : 'happy'} autoBlink />
      {(at(lt, 8.0, 9.4) || at(lt, 15.4, 17.6) || at(lt, 28.4, 29.4)) && <Bang x={1400} y={GG - 600} k={((lt * 1.4) % 1)} text="FWEEET!" />}
      <MangoJ x={pos(800, 800)} y={GG} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 19 ? 'worried' : 'up'} flip={chaos && dir < 0} />
      {lt > 19.4 && lt < 24 && <Svg>{[0, 1, 2].map((i) => <text key={i} x={pos(800, 800) - 60 + i * 50} y={GG - 230 - (i % 2) * 20} fontSize={40} fontFamily={F} fontWeight={800} fill={C.mustard} stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke" transform={`rotate(${t * 200} ${pos(800, 800)} ${GG - 230})`}>@</text>)}</Svg>}
      <Blur x={pos(1100, 1000)} y={GG} t={t} tc={tc} flip={chaos ? dir < 0 : true} running={chaos} trail={chaos ? -dir : 0} mouth={mouthOf('zip', t, pf)} brow="happy" />
      <Ellie x={pos(1500, 1200)} y={GG} scale={0.5} flip={chaos ? dir < 0 : true} t={tc} brow={chaos ? 'worried' : 'up'} autoBlink />
    </Garden>
  );
};

// ---------- STRENGTH: lift the log (forest floor gym) ----------
const Strength: React.FC<P> = ({t, lt, tc, pf}) => {
  const EX = 1100;
  const lift = iv(lt, [6.0, 8.0], [0, 1]) * (lt > 24.4 ? Math.max(0, 1 - (lt - 24.4) / 0.4) : 1);
  const ly = FG - 30 - lift * 330;
  const cam = shotAt([{from: 0, cx: 500, cy: 760, z: 2.8, push: 0.04}, {from: 4.4, cx: EX, cy: 700, z: 2.4}, {from: 7.0, cx: EX, cy: 560, z: 1.5}, {from: 10.4, cx: 1500, cy: 790, z: 3.0, push: 0.05},
    {from: 14.0, cx: EX, cy: ly + 60, z: 3.2, push: 0.06}, {from: 18.0, cx: EX, cy: 600, z: 1.6}, {from: 21.0, cx: EX - 60, cy: 760, z: 3.0, push: 0.05}, {from: 24.4, cx: EX, cy: 640, z: 1.6}, {from: 25.4, cx: 500, cy: 760, z: 3.0, push: 0.06}, {from: 28.6, cx: 1000, cy: 620, z: 1.2}], lt);
  return (
    <Floor t={t} cam={cam} shake={at(lt, 24.6, 25.2) ? Math.sin(t * 90) * 6 : 0}>
      <Ellie x={EX} y={FG} scale={0.6} t={tc} talking={talking('ellie', t)} brow={lt > 20 ? 'happy' : 'up'} earFlap={at(lt, 6, 8) ? 1 : 0} autoBlink />
      {lift > 0 && <Svg><path d={`M ${EX + 140} ${FG - 200} Q ${EX + 200} ${ly + 60} ${EX + 60} ${ly + 20}`} stroke="#A99FCB" strokeWidth={34} fill="none" strokeLinecap="round" filter={pf_()} /></Svg>}
      <Svg><g filter={pf_()}><rect x={EX - 200} y={ly - 20} width={400} height={56} rx={28} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} /><ellipse cx={EX + 190} cy={ly + 8} rx={16} ry={26} fill="#C9A06A" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
      <Snooze x={EX - 20} y={ly - 16} scale={0.42} t={tc} mouth={mouthOf('snooze', t, pf)} awake={at(lt, 14, 17.4) ? 0.4 : 0} />
      <Zs x={EX + 40} y={ly - 100} t={t} s={0.7} />
      {at(lt, 4.4, 7) && <Sweat x={EX + 200} y={FG - 330} t={t} />}
      <Cape x={500} y={FG} s={0.99} t={t} />
      <TurtelFront x={500} y={FG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" smug={lt > 25} autoBlink />
      <Blur x={1500} y={FG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow="up" shock={at(lt, 10.4, 12.4) ? 1 : 0} gesture={gest(at(lt, 10.4, 12), 'point')} />
      <MangoJ x={1700} y={FG} tc={tc} flip brow="up" />
      <Pip x={700} y={FG - 280 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} brow="happy" autoBlink />
    </Floor>
  );
};

// ---------- the obstacle course (stream + log bridge, vine, branch, mud) ----------
const SX0 = 700, SX1 = 1050, VINEX = 1350, MUDX2 = 1700, FIN = 2050;
const Course: React.FC<{t: number; broken?: number; children: React.ReactNode; vine?: number}> = ({t, broken = 0, children, vine = 1}) => (
  <>
    <Svg><g>
      <rect x={SX0} y={GG - 40} width={SX1 - SX0} height={400} fill="#4A7FA8" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${SX0 + 30 + ((i * 97 + t * 50) % 280)} ${GG + 20 + i * 30} q 20 -8 40 0`} stroke="#9CC3D5" strokeWidth={4} fill="none" />)}
      <g filter={pf_()} transform={`rotate(${broken * 18} ${SX0} ${GG - 40})`}><rect x={SX0 - 30} y={GG - 60} width={(SX1 - SX0 + 60) * (broken ? 0.5 : 1)} height={30} rx={14} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /></g>
      {broken > 0 && <g filter={pf_()} transform={`rotate(${-broken * 18} ${SX1} ${GG - 40})`}><rect x={SX0 + (SX1 - SX0 + 60) * 0.5 - 30} y={GG - 60} width={(SX1 - SX0 + 60) * 0.5} height={30} rx={14} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /></g>}
      <path d={`M ${VINEX - 200} ${GG - 820} L ${VINEX + 200} ${GG - 820}`} stroke="#6A4A30" strokeWidth={34} strokeLinecap="round" />
      {vine > 0 && <path d={`M ${VINEX} ${GG - 820} L ${VINEX} ${GG - 420}`} stroke="#3F7D5A" strokeWidth={10} />}
      <path d={`M ${FIN} ${GG} L ${FIN} ${GG - 260} M ${FIN + 300} ${GG} L ${FIN + 300} ${GG - 260}`} stroke="#6A4A30" strokeWidth={14} />
      <path d={`M ${FIN} ${GG - 230} L ${FIN + 300} ${GG - 230}`} stroke={C.brick} strokeWidth={10} strokeDasharray="30 18" />
      <text x={FIN + 150} y={GG - 262} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.charcoal}>FINISH</text>
      <path d={`M 250 ${GG} L 250 ${GG - 200}`} stroke="#6A4A30" strokeWidth={10} /><text x={250} y={GG - 214} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={C.charcoal}>START</text>
    </g></Svg>
    <Mud x={MUDX2} w={300} />
    {children}
  </>
);
const CourseSc: React.FC<P> = ({t, lt, tc, pf}) => {
  // Zip: runs 6-9 over the bridge? no: past it into the stream (9.8 splash)
  const zx = lt < 6 ? 380 : lt < 9.8 ? lerp(380, 860, (lt - 6) / 3.8) : 860;
  const zInWater = lt > 9.8;
  // Mango: swings 14-15.6, vine snaps, falls in mud 16.8
  const mSwing = lt > 14 && lt < 15.6, mFall = lt >= 15.6 && lt < 16.8, mMud = lt >= 16.8;
  const ang = mSwing ? -50 + (lt - 14) / 1.6 * 70 : 20;
  const vx = VINEX + Math.sin(ang * Math.PI / 180) * 400, vy = GG - 820 + Math.cos(ang * Math.PI / 180) * 400 + 190;
  const mx = lt < 14 ? 480 : mSwing ? vx : mFall ? lerp(vx, MUDX2, (lt - 15.6) / 1.2) : MUDX2;
  const my = lt < 14 ? GG : mSwing ? vy : mFall ? lerp(vy, GG + 20, (lt - 15.6) / 1.2) : GG + 20;
  // Pip: flies 19-22 into the branch at 22
  const px = lt < 19 ? 560 : lt < 22 ? lerp(560, VINEX + 100, (lt - 19) / 3) : VINEX + 100;
  const py = lt < 22 ? GG - 300 - (lt > 19 ? (lt - 19) * 163 : 0) : lt < 23 ? GG - 790 : lerp(GG - 790, GG - 300, Math.min(1, (lt - 23) / 0.8));
  // Ellie: walks onto the bridge 27-30, it breaks 30.4
  const ex = lt < 27 ? 380 : lerp(380, SX0 + 120, Math.min(1, (lt - 27) / 3));
  const eIn = lt > 30.6;
  const cam = shotAt([{from: 0, cx: 1100, cy: 560, z: 1.0}, {from: 3.6, cx: 500, cy: 760, z: 2.8, push: 0.05}, {from: 5.6, cx: 700, cy: 700, z: 1.6}, {from: 9.0, cx: 860, cy: 820, z: 2.8, push: 0.05},
    {from: 12.0, cx: 900, cy: 600, z: 1.3}, {from: 14.0, cx: VINEX, cy: 560, z: 1.6}, {from: 16.6, cx: MUDX2, cy: 860, z: 3.0, push: 0.06}, {from: 19.0, cx: 900, cy: 560, z: 1.4},
    {from: 22.0, cx: VINEX + 100, cy: GG - 700, z: 2.2, push: 0.05}, {from: 24.4, cx: VINEX, cy: 700, z: 2.0}, {from: 27.0, cx: 600, cy: 760, z: 2.4}, {from: 30.2, cx: SX0 + 120, cy: 780, z: 2.2, dx: 0},
    {from: 33.6, cx: 1100, cy: 580, z: 1.05}, {from: 37.0, cx: MUDX2, cy: 860, z: 3.2, push: 0.07}, {from: 40.0, cx: 1100, cy: 580, z: 1.05}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 30.4, 31.2) ? Math.sin(t * 90) * 8 : 0}>
      <Course t={t} broken={lt > 30.4 ? 1 : 0} vine={lt < 14 ? 1 : 0}>
        {mSwing && <Svg><path d={`M ${VINEX} ${GG - 820} L ${vx} ${vy - 190}`} stroke="#3F7D5A" strokeWidth={10} /></Svg>}
        {mFall && <Svg><path d={`M ${vx} ${vy - 190} l -20 -100`} stroke="#3F7D5A" strokeWidth={10} /></Svg>}
        <MangoJ x={mx} y={my} tc={tc} mouth={mouthOf('mango', t, pf)} brow={mMud ? 'sad' : 'happy'} rot={mFall ? (lt - 15.6) * 200 : 0} shock={mFall ? 1 : 0} />
        {mMud && <Splats x={MUDX2} y={GG + 80} s={0.7} />}
        {zInWater ? <><Zip x={860} y={GG + 40} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="sad" autoBlink /><Svg><rect x={SX0} y={GG - 10} width={SX1 - SX0} height={60} fill="#4A7FA8" opacity={0.9} /></Svg></>
          : <Blur x={zx} y={GG} t={t} tc={tc} running={lt > 6} trail={lt > 6 ? 1 : 0} mouth={mouthOf('zip', t, pf)} brow="happy" />}
        {at(lt, 9.8, 10.6) && <Puff x={860} y={GG} k={(lt - 9.8) / 0.8} color="#9CC3D5" r={60} />}
        {eIn ? <><Ellie x={SX0 + 160} y={GG + 60} scale={0.55} t={tc} talking={talking('ellie', t)} brow="sad" autoBlink /><Svg><rect x={SX0} y={GG + 10} width={SX1 - SX0} height={70} fill="#4A7FA8" opacity={0.9} /></Svg></>
          : <Ellie x={ex} y={GG - (lt > 29 ? 30 : 0)} scale={0.55} t={tc} talking={talking('ellie', t)} brow={lt > 28 ? 'worried' : 'happy'} autoBlink />}
        {at(lt, 30.4, 31.4) && <Puff x={SX0 + 160} y={GG} k={(lt - 30.4) / 1.0} color="#9CC3D5" r={90} />}
        {at(lt, 30.4, 31.6) && <Bang x={SX0 + 160} y={GG - 420} k={(lt - 30.4) / 1.2} text="CRACK!" />}
        <Pip x={px} y={py + Math.sin(t * 6) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 22 ? 'worried' : 'happy'} autoBlink />
        {lt > 22 && lt < 23 && <Stars x={VINEX + 100} y={GG - 900} t={t} />}{lt >= 23 && lt < 27 && <Stars x={VINEX + 100} y={GG - 420} t={t} />}
        <Cape x={250} y={GG} s={0.99} t={t} />
        <TurtelFront x={250} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 32 ? 'worried' : 'up'} gesture={gest(at(lt, 5, 7), 'point')} autoBlink />
      </Course>
    </Garden>
  );
};

// ---------- LOW: muddy and tired ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 790, z: 3.0, push: 0.05}, {from: 5.6, cx: 1300, cy: 700, z: 2.8}, {from: 10.4, cx: 1150, cy: 790, z: 3.0, push: 0.04}, {from: 12.6, cx: 1000, cy: 620, z: 1.3}, {from: 14.6, cx: 500, cy: 760, z: 3.2, push: 0.06}, {from: 18.4, cx: 1650, cy: 740, z: 2.8, push: 0.05}], lt);
  return (
    <Garden t={t} cam={cam} eve={0.6}>
      <Cape x={500} y={GG} s={0.99} t={t} droop={1} />
      <TurtelFront x={500} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 14 ? 'up' : 'sad'} autoBlink />
      <MangoJ x={900} y={GG} tc={tc} mouth={mouthOf('mango', t, pf)} brow="sad" /><Splats x={900} y={GG + 70} s={0.7} />
      <Zip x={1150} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="sad" autoBlink />
      <Svg><path d={`M 1080 ${GG - 160} q 20 10 40 0 M 1150 ${GG - 120} q 20 10 40 0`} stroke="#4A7FA8" strokeWidth={6} fill="none" /></Svg>
      <Pip x={1300} y={GG - 220 + Math.sin(t * 3) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="sad" autoBlink />
      <Ellie x={1650} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 18 ? 'up' : 'sad'} autoBlink />
    </Garden>
  );
};

// ---------- PAYOFF: help each other ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  // Ellie wades the stream with friends on her back (5-10); Zip runs to the finish and Mango catches him (13.4)
  const ex = lt < 5 ? 560 : lerp(560, 1250, iv(lt, [5, 10], [0, 1]));
  const ride = lt > 5;
  const eDip = lt > 6 && lt < 9.4 ? 40 : 0;
  const zx = lt < 11.6 ? 1300 : lt < 13.4 ? lerp(1300, FIN + 120, (lt - 11.6) / 1.8) : FIN + 120;
  const cheer = lt > 19;
  const hh = hops(lt, {speed: 3.4, h: 40});
  const cam = shotAt([{from: 0, cx: 500, cy: 760, z: 2.8, push: 0.05}, {from: 3.0, cx: 900, cy: 600, z: 1.3}, {from: 5.0, cx: 700, cy: 740, z: 2.2, dx: 300}, {from: 10.6, cx: 1500, cy: 700, z: 2.0},
    {from: 13.4, cx: FIN + 140, cy: 800, z: 3.0, push: 0.06}, {from: 17.0, cx: 1500, cy: 600, z: 1.4}, {from: 19.0, cx: 1600, cy: 700, z: 2.0}, {from: 23.4, cx: FIN - 300, cy: 760, z: 3.2, push: 0.07}, {from: 27.0, cx: 1400, cy: 580, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Course t={t} vine={0}>
        <Ellie x={ex} y={GG + eDip} scale={0.6} t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
        {lt < 10.6 && <Blur x={ex - 40} y={GG - 215 + eDip} s={0.42} t={t} tc={tc} brow="happy" />}
        {ride && lt < 10.6 && <MangoJ x={ex + 60} y={GG - 215 + eDip} s={0.45} tc={tc} brow="happy" />}
        {eDip > 0 && <Svg><rect x={SX0} y={GG + 10} width={SX1 - SX0} height={70} fill="#4A7FA8" opacity={0.9} /></Svg>}
        <Cape x={lt < 10 ? ex - 140 : FIN - 300} y={lt < 10 ? GG - 200 + eDip : GG} s={lt < 10 ? 0.6 : 0.99} t={t} />
        <TurtelFront x={lt < 10 ? ex - 140 : FIN - 300} y={lt < 10 ? GG - 200 + eDip : GG} scale={lt < 10 ? 0.38 : 0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" smug={lt > 23} autoBlink />
        {lt >= 10.6 && <Blur x={zx} y={GG} t={t} tc={tc} running={lt < 13.4} trail={lt < 13.4 ? 1 : 0} mouth={mouthOf('zip', t, pf)} brow="happy" />}
        {lt >= 10.6 && <Squash x={FIN + 230} y={GG} amount={at(lt, 13.4, 14) ? 0.3 : cheer ? hh.squash : 0}><MangoJ x={FIN + 230} y={GG + (cheer ? hh.y : 0)} flip tc={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 11, 13.4), 'wave')} /></Squash>}
        {at(lt, 13.4, 14.2) && <Puff x={FIN + 170} y={GG} k={(lt - 13.4) / 0.8} />}
        <Pip x={lt < 10 ? ex : 1700} y={GG - 420 + Math.sin(t * 5) * 10} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
        {cheer && <Confetti t={lt} t0={19} x={1700} />}
      </Course>
    </Garden>
  );
};

// ---------- BUTTON: the perfect landing... and the branch ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const j = jump(lt, {t0: 3.8, dur: 1.4, from: [TOPX, BY], to: [1100, GG], h: 220});
  const fall = iv(lt, [9.4, 10.2], [0, 1]);
  const cam = shotAt([{from: 0, cx: TOPX, cy: BY - 40, z: 2.8, push: 0.04}, {from: 3.6, cx: 1300, cy: 620, z: 1.3}, {from: 5.2, cx: 1100, cy: 820, z: 3.2, push: 0.06}, {from: 6.0, cx: 800, cy: 790, z: 3.0},
    {from: 8.0, cx: 1100, cy: 800, z: 3.4, push: 0.06}, {from: 9.4, cx: 1250, cy: 620, z: 1.6}, {from: 10.4, cx: 1100, cy: 840, z: 3.6, push: 0.08}, {from: 12.4, cx: 1000, cy: 620, z: 1.2}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 10.2, 10.8) ? Math.sin(t * 90) * 8 : 0}>
      <Svg><g filter={pf_()}><rect x={TREEX - 45} y={GG - 760} width={90} height={760} fill="#6A4A30" stroke={C.charcoal} strokeWidth={4} />
        {[[-150, -800, 160, '#3F7D5A'], [140, -820, 170, '#4E8A60'], [0, -930, 170, '#5B9A6A']].map(([a, b, r, c], i) => <circle key={i} cx={TREEX + (a as number)} cy={GG + (b as number)} r={r as number} fill={c as string} stroke={C.charcoal} strokeWidth={3} />)}</g></Svg>
      {lt < 9.4 && <Svg><path d={`M ${TREEX} ${BY} L ${TREEX + 260} ${BY - 10}`} stroke="#6A4A30" strokeWidth={30} strokeLinecap="round" /></Svg>}
      <MangoJ x={j.x} y={j.y} sq={lt > 10.2 ? 0.45 : j.squash} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 10.2 ? 'sad' : 'happy'} gesture={gest(at(lt, 5.4, 9.4), 'thumbsUp')} />
      {at(lt, 5.2, 6.4) && <Svg>{[0, 1, 2, 3, 4].map((i) => <text key={i} x={1100 - 140 + i * 70} y={GG - 300 - (i % 2) * 30} fontSize={40} fill={C.mustard} stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke">✦</text>)}</Svg>}
      {lt >= 9.4 && <Svg><path d={`M ${1000} ${lerp(BY, GG - 110, fall)} L ${1260} ${lerp(BY - 10, GG - 115, fall)}`} stroke="#6A4A30" strokeWidth={30} strokeLinecap="round" filter={pf_()} /></Svg>}
      {lt > 10.2 && <Stars x={1100} y={GG - 260} t={t} />}
      <Zip x={800} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" shock={at(lt, 10.2, 12.4) ? 1 : 0} autoBlink />
      <Cape x={450} y={GG} s={0.99} t={t} />
      <TurtelFront x={450} y={GG} scale={0.62} t={tc} brow="up" shock={at(lt, 10.2, 12) ? 0.6 : 0} autoBlink />
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Jungle Heroes vs the Mosquito King 🦟" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, landing: Landing, brakes: Brakes, echo: Echo, strength: Strength, course: CourseSc, low: Low, payoff: Payoff, button: Button, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 64}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const TrainingEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 && sc.id !== 'end' ? iv(lt, [0, 0.25], [0.35, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.12], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {sc.id === 'cold' && lt > 0.3 && lt < 2.6 && <Tag text="Superhero landing in 3… 2… 1…" lt={lt} t0={0.3} />}
      {sc.id === 'brakes' && lt < 2.6 && <Tag text="STATION 2: BRAKES 🛑" lt={lt} t0={0} />}
      {sc.id === 'echo' && lt < 2.6 && <Tag text="STATION 3: VOICE 🦜" lt={lt} t0={0} />}
      {sc.id === 'strength' && lt < 2.6 && <Tag text="STATION 4: STRENGTH 💪" lt={lt} t0={0} />}
      {sc.id === 'course' && lt < 2.6 && <Tag text="FINAL TEST: OBSTACLE COURSE 🏁" lt={lt} t0={0} size={58} />}
      {sc.id === 'button' && lt > 12.4 && <Tag text="Tag the friend who never gives up 😂" lt={lt} t0={12.4} size={54} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const TrainingEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 1000, cy: 800, z: 2.2}}>
        <MangoJ x={1150} y={GG - 280} rot={-25} tc={t} brow="happy" shock={1} gesture="point" />
        <Speed x={1150} y={GG - 300} dir={-1} s={1} />
        <Cape x={720} y={GG} s={0.99} t={0.3} />
        <TurtelFront x={720} y={GG} scale={0.62} t={t} brow="up" shock={1} viseme="open" />
        <Whistle x={780} y={GG - 120} />
      </Garden>
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 112, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>HERO TRAINING!</span></div>
      <div style={{position: 'absolute', right: 70, bottom: 70}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 70, padding: '6px 30px', transform: 'rotate(2deg)'}}>IT GOES WRONG 😂</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
