// Mon 14 Dec main episode (5:00, 1920x1080): "Turtel Discovers a Superpower?!". Pairs with the Short "Captain Shell's Origin in 30 Seconds".
// Places: the garden, the forest-floor test, the race track, the big rock, the tall stump + bush, the evening garden, the tall grass at dusk.
// Fact (2 sources): turtles can feel touch through their shells (the shell has nerve endings): Olive Ridley Project; Nashville Zoo.
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {Floor, FG, GG, Garden, SnoozeTree, TRX, LeafG} from '../ants/AntEpisode';
import {setBoil as setTwoBoil} from '../twoday/TwoDay';
import tl from './tl.json';

const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setTwoBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ======================= PROPS =======================
// red paper cape behind TurtelFront (x = Turtel x, y = ground)
export const Cape: React.FC<{x: number; y: number; s?: number; t: number; droop?: number}> = ({x, y, s = 1, t, droop = 0}) => {
  const w = Math.sin(t * 6) * 10 * (1 - droop);
  return (
    <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <path d={`M -70 -190 Q 0 -210 70 -190 L ${150 + w - droop * 60} ${-30 + droop * 20} Q 0 ${-10 + w} ${-150 + w + droop * 60} ${-30 + droop * 20} Z`} fill={C.brick} stroke={C.charcoal} strokeWidth={4} />
      <path d="M -70 -190 Q 0 -170 70 -190" stroke="#8E3B2C" strokeWidth={8} fill="none" />
    </g></Svg>
  );
};
// cape trailing behind the side-pose Turtel (flying)
const CapeSide: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
    <path d={`M 0 -150 L -220 ${-160 + Math.sin(t * 14) * 30} L -230 ${-80 + Math.sin(t * 14 + 1) * 30} L 0 -100 Z`} fill={C.brick} stroke={C.charcoal} strokeWidth={4} />
  </g></Svg>
);
const Banana: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}><path d="M -50 -10 Q 0 40 50 -10 Q 0 15 -50 -10 Z" fill="#F2C94C" stroke={C.charcoal} strokeWidth={3} /><path d="M 50 -10 l 8 -8" stroke="#6A4A30" strokeWidth={5} /></g></Svg>
);
const Boulder: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}>
    <path d="M -200 0 Q -230 -180 -90 -250 Q 40 -300 160 -210 Q 240 -120 200 0 Z" fill="#9E9A8E" stroke={C.charcoal} strokeWidth={4} />
    <path d="M -120 -150 q 40 -30 90 -20 M 60 -200 q 50 10 70 50" stroke="#7E7A70" strokeWidth={6} fill="none" />
  </g></Svg>
);
const Stump: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => (
  <Svg><g filter={pf_()}><path d={`M ${x - 110} ${y} L ${x - 90} ${y - h} L ${x + 90} ${y - h} L ${x + 110} ${y} Z`} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} />
    <ellipse cx={x} cy={y - h} rx={90} ry={22} fill="#C9A06A" stroke={C.charcoal} strokeWidth={4} /><ellipse cx={x} cy={y - h} rx={50} ry={11} fill="none" stroke="#8A6040" strokeWidth={3} />
    <path d={`M ${x - 60} ${y - h + 60} l 0 ${h - 90} M ${x + 30} ${y - h + 40} l 0 ${h - 80}`} stroke="#6A4A30" strokeWidth={4} /></g></Svg>
);
const Bush: React.FC<{x: number; y: number; s?: number; shake?: number}> = ({x, y, s = 1, shake = 0}) => (
  <Svg><g transform={`translate(${x + shake} ${y}) scale(${s})`} filter={pf_()}>
    {[[-120, -80, 110, '#3F7D5A'], [110, -80, 110, '#3F7D5A'], [0, -150, 140, '#4E8A60'], [-60, -60, 100, '#4E8A60'], [70, -60, 100, '#5B9A6A']].map(([a, b, r, c], i) => <circle key={i} cx={a as number} cy={b as number} r={r as number} fill={c as string} stroke={C.charcoal} strokeWidth={3} />)}
  </g></Svg>
);
const TallGrass: React.FC<{x0: number; x1: number; y: number; h: number; t: number; part?: number; partX?: number}> = ({x0, x1, y, h, t, part = 0, partX = 0}) => (
  <Svg><g filter={pf_()}>{Array.from({length: Math.floor((x1 - x0) / 26)}).map((_, i) => {
    const x = x0 + i * 26, hh = h * (0.75 + ((i * 37) % 10) / 40), sway = Math.sin(t * 1.6 + i * 0.7) * 14;
    const push = part > 0 ? Math.max(0, 1 - Math.abs(x - partX) / 160) * part * (x < partX ? -50 : 50) : 0;
    return <path key={i} d={`M ${x - 12} ${y} Q ${x + sway / 2} ${y - hh / 2} ${x + sway + push} ${y - hh} Q ${x + 4 + sway / 2} ${y - hh / 2} ${x + 12} ${y} Z`} fill={i % 3 ? '#4E7A50' : '#3F6A48'} stroke="#2B3B2B" strokeWidth={2} />;
  })}</g></Svg>
);
const Confetti: React.FC<{t: number; t0: number; x: number}> = ({t, t0, x}) => (
  <Svg>{Array.from({length: 26}).map((_, i) => { const k = t - t0; if (k < 0) return null; const cx = x + ((i * 137) % 900) - 450 + Math.sin(k * 3 + i) * 30, cy = -60 + k * (180 + (i % 5) * 40); return <rect key={i} x={cx} y={cy} width={18} height={10} fill={[C.brick, C.mustard, '#5B9A6A', '#7FB0D6'][i % 4]} transform={`rotate(${k * 200 + i * 40} ${cx} ${cy})`} />; })}</Svg>
);
const Rings: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg>{[0, 1, 2].map((i) => { const k = (t * 1.0 + i / 3) % 1; return <ellipse key={i} cx={x} cy={y} rx={30 + k * 220} ry={8 + k * 50} fill="none" stroke={C.mustard} strokeWidth={6 * (1 - k)} opacity={1 - k} />; })}</Svg>
);

// ======================= SCENES =======================
const TX = 560, MX = 820, ZX = 1250, PX = 1420, EX = 1640;

const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: TX + 100, cy: 760, z: 2.4, push: 0.04}, {from: 1.4, cx: TX, cy: 800, z: 3.2, push: 0.05}, {from: 4.2, cx: TX, cy: 740, z: 3.0}, {from: 7.6, cx: TX, cy: 820, z: 3.6, push: 0.08}, {from: 9.0, cx: 900, cy: 640, z: 1.2}], lt);
  const land = iv(lt, [0.2, 1.0], [0, 1]);
  const px = lerp(1300, TX, land), py = lerp(300, GG - 262, land) - (land < 1 ? Math.sin(land * Math.PI) * 120 : 0);
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={lt < 7.4} brow="up" smug={lt > 7.4} autoBlink={lt >= 7.4} />
      <Pip x={px} y={py} scale={0.38} flip={land < 1} t={t} flap={land < 1 ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow={lt > 4 ? 'worried' : 'happy'} autoBlink />
      {at(lt, 1.0, 1.6) && <Puff x={TX} y={GG - 262} k={(lt - 1.0) / 0.6} r={22} />}
      {at(lt, 8.6, 10) && <Svg>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${TX + Math.cos(i) * 150} ${GG - 200 + Math.sin(i) * 150} l ${Math.cos(i) * 50} ${Math.sin(i) * 50}`} stroke={C.mustard} strokeWidth={8} strokeLinecap="round" />)}</Svg>}
    </Garden>
  );
};

const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: PX, cy: 700, z: 2.8, push: 0.04}, {from: 4.6, cx: ZX, cy: 790, z: 3.0, push: 0.05}, {from: 8.4, cx: MX - 100, cy: 760, z: 2.4}, {from: 11.6, cx: TX, cy: 720, z: 3.0, push: 0.05},
    {from: 16.4, cx: EX, cy: 760, z: 2.6, push: 0.04}, {from: 19.6, cx: ZX, cy: 790, z: 3.0}, {from: 24.0, cx: TX, cy: 740, z: 3.6, push: 0.08}, {from: 27.0, cx: 1000, cy: 640, z: 1.2}, {from: 29.0, cx: MX, cy: 790, z: 3.2, push: 0.05}, {from: 31.6, cx: 1000, cy: 640, z: 1.1}], lt);
  const caped = lt > 11.6;
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      {caped && <Cape x={TX} y={GG} s={0.99} t={t} />}
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 13 && lt < 16 ? 'happy' : 'up'} smug={lt > 24} shock={at(lt, 11.6, 13) ? 0.6 : 0} autoBlink />
      {at(lt, 11.6, 13.4) && <Svg>{[0, 1, 2].map((i) => <text key={i} x={TX - 160 + i * 150} y={GG - 380 - (i % 2) * 30} fontSize={44} fill={C.mustard} stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke">✦</text>)}</Svg>}
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 28 ? 'happy' : 'up'} gesture={gest(at(lt, 8.4, 11), 'point')} autoBlink />
      {!caped && lt > 8.4 && <Svg><path d={`M ${MX + 40} ${GG - 200} l 120 -10 l 20 120 l -120 10 Z`} fill={C.brick} stroke={C.charcoal} strokeWidth={3} /></Svg>}
      <Zip x={ZX} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 4.6, 6.4) || at(lt, 19.6, 22), 'point')} autoBlink />
      <Pip x={PX} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" earFlap={at(lt, 16.4, 18) ? 1 : 0} autoBlink />
      {at(lt, 29, 31) && <Sweat x={MX + 60} y={GG - 280} t={t} />}
    </Garden>
  );
};

// ---------- SENSE: the blindfold test (forest floor) ----------
const Sense: React.FC<P> = ({t, lt, tc, pf}) => {
  const X = 900;
  const cam = shotAt([{from: 0, cx: 1200, cy: 780, z: 2.6}, {from: 3.4, cx: X, cy: 780, z: 3.0, push: 0.05}, {from: 6.0, cx: X, cy: 800, z: 3.4, push: 0.05}, {from: 9.2, cx: 1200, cy: 780, z: 3.0},
    {from: 10.6, cx: X + 200, cy: 700, z: 2.4}, {from: 12.6, cx: X, cy: 800, z: 3.4, push: 0.05}, {from: 16.4, cx: X + 360, cy: 700, z: 2.8, push: 0.05}, {from: 18.4, cx: X - 150, cy: 760, z: 2.6},
    {from: 20.0, cx: X, cy: 800, z: 3.4, push: 0.06}, {from: 24.0, cx: X - 260, cy: 780, z: 3.4, push: 0.08}, {from: 26.6, cx: 1400, cy: 700, z: 3.0, push: 0.04}, {from: 30.0, cx: 960, cy: 620, z: 1.1}], lt);
  const leaf = at(lt, 3.4, 9.2), trunk = at(lt, 10.6, 16.4), nana = at(lt, 18.4, 26);
  return (
    <Floor t={t} cam={cam}>
      <Cape x={X} y={FG} s={0.99} t={t} />
      <Ellie x={trunk ? X + 260 : 1650} y={FG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 16 ? 'happy' : 'up'} autoBlink />
      <TurtelFront x={X} y={FG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={lt > 2 && lt < 26} brow="up" smug={at(lt, 22, 26)} autoBlink={lt <= 2 || lt >= 26} />
      {lt > 2 && lt < 26 && <Svg><rect x={X - 110} y={FG - 236} width={220} height={36} rx={10} fill="#3F4A6A" stroke={C.charcoal} strokeWidth={3} filter={pf_()} /></Svg>}
      {leaf && <LeafG x={X - 30} y={FG - 268} s={1.2} rot={-20} />}
      {nana && <Banana x={X + 10} y={FG - 280} s={1} rot={-8} />}
      <Zip x={X - 300} y={FG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 9.2, 10.4), 'thumbsUp')} autoBlink />
      <Mango x={nana ? X - 170 : X - 520} y={FG} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 23.8 ? 'up' : 'happy'} shock={at(lt, 23.8, 26) ? 1 : 0} autoBlink />
      <Pip x={1400} y={FG - 230 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
    </Floor>
  );
};

// ---------- SPEED: the race track ----------
const SpeedSc: React.FC<P> = ({t, lt, tc, pf}) => {
  const tx = lt < 6.6 ? 500 : lerp(500, 640, (lt - 6.6) / 27);
  const zr = at(lt, 16.6, 19.4);
  const zx = zr ? 700 + Math.sin((lt - 16.6) * 14) * 520 : 1450;
  const sx = lerp(-200, 1100, Math.max(0, lt - 18) / 16);
  const cam = shotAt([{from: 0, cx: 1000, cy: 760, z: 2.6}, {from: 4.4, cx: tx, cy: 760, z: 3.2, push: 0.05}, {from: 6.6, cx: 900, cy: 640, z: 1.3}, {from: 9.0, cx: tx + 60, cy: 900, z: 3.6},
    {from: 12.0, cx: 1450, cy: 780, z: 3.0}, {from: 15.0, cx: 1200, cy: 640, z: 2.6, push: 0.04}, {from: 16.6, cx: 800, cy: 700, z: 1.6}, {from: 19.6, cx: 1450, cy: 780, z: 3.0, push: 0.05},
    {from: 25.0, cx: tx, cy: 760, z: 3.2, push: 0.05}, {from: 28.0, cx: sx - 60, cy: 860, z: 3.0, push: 0.05}, {from: 31.6, cx: 900, cy: 640, z: 1.2}], lt);
  return (
    <Floor t={t} cam={cam}>
      <Svg><g><rect x={1250} y={FG - 260} width={14} height={260} fill="#6A4A30" /><rect x={1800} y={FG - 260} width={14} height={260} fill="#6A4A30" />
        <path d={`M 1257 ${FG - 230} L 1807 ${FG - 230}`} stroke={C.brick} strokeWidth={10} strokeDasharray="30 18" />
        <text x={1530} y={FG - 260} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.charcoal}>FINISH</text>
        <rect x={360} y={FG - 4} width={1500} height={8} fill="#FBF7EE" opacity={0.7} /></g></Svg>

      <CapeSide x={tx - 20} y={FG} s={0.7} t={t * 0.3} />
      <Turtel x={tx} y={FG} scale={0.75} stepFrame={lt > 6.6 ? Math.floor(pf / 6) : 0} walking={lt > 6.6} mouth={mouthOf('turtel', t, pf)} t={tc} brow={lt > 24 ? 'up' : 'angry'} autoBlink />
      {lt > 18 && <Snooze x={sx} y={FG + 40} scale={0.42} t={tc} mouth={mouthOf('snooze', t, pf)} awake={lt > 28 ? 0.6 : 0.2} />}
      {lt > 6.6 && lt < 24 && <Sweat x={tx + 80} y={FG - 200} t={t} />}
      <Zip x={zx} y={FG} scale={0.55} flip={!zr} running={zr} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 11.6 && lt < 16 ? 'up' : 'happy'} autoBlink earLag={zr ? -20 : 0} />
      {zr && <Speed x={zx} y={FG - 100} dir={Math.cos((lt - 16.6) * 14) > 0 ? 1 : -1} s={0.8} />}
      <Pip x={1640} y={FG - 260 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Mango x={1150} y={FG} scale={0.58} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="up" laugh={at(lt, 30, 34)} autoBlink />
    </Floor>
  );
};

// ---------- STRONG: the big rock ----------
const Strong: React.FC<P> = ({t, lt, tc, pf}) => {
  const RX = 1100;
  const lift = lt < 12.8 ? 0 : lt < 28.8 ? iv(lt, [12.8, 14.4], [0, 1]) : 0;
  const drop = at(lt, 28.8, 30.2);
  const sh = drop ? Math.sin(t * 90) * 10 * (1 - (lt - 28.8) / 1.4) : 0;
  const cam = shotAt([{from: 0, cx: 800, cy: 760, z: 2.6, push: 0.04}, {from: 4.4, cx: RX, cy: 640, z: 1.6}, {from: 8.0, cx: 760, cy: 760, z: 3.4, push: 0.07}, {from: 10.4, cx: RX, cy: 820, z: 3.0},
    {from: 13.0, cx: 1500, cy: 700, z: 2.8, push: 0.05}, {from: 16.4, cx: 760, cy: 740, z: 3.2, push: 0.06}, {from: 20.6, cx: RX + 100, cy: 640, z: 1.4}, {from: 25.0, cx: RX + 300, cy: 720, z: 2.8, push: 0.05},
    {from: 28.6, cx: RX - 100, cy: 700, z: 1.8}, {from: 30.0, cx: 760, cy: 760, z: 3.2, push: 0.05}], lt);
  return (
    <Garden t={t} cam={cam} shake={sh}>
      <Svg><g transform={`translate(${RX + 280} ${GG - 120 * lift})`}><path d="M -40 -150 Q -150 -240 -240 -200" stroke="#8E9AA0" strokeWidth={34} fill="none" strokeLinecap="round" opacity={lift > 0 ? 1 : 0} /></g></Svg>
      <Ellie x={RX + 340} y={GG} scale={0.55} flip t={tc} talking={talking('ellie', t)} brow={lt > 24 ? 'worried' : 'happy'} autoBlink />
      <Boulder x={RX} y={GG - 120 * lift} s={1.25} rot={lift * -4} />
      {lift > 0 && <Svg><path d={`M ${RX + 250} ${GG - 170} Q ${RX + 200} ${GG - 60} ${RX + 120} ${GG - 120 * lift + 10}`} stroke="#A99FCB" strokeWidth={30} fill="none" strokeLinecap="round" filter={pf_()} /></Svg>}
      {drop && <Puff x={RX} y={GG} k={(lt - 28.8) / 1.4} r={70} />}
      <Cape x={760} y={GG} s={0.99} t={t} />
      <Squash x={760} y={GG} amount={at(lt, 8, 12.6) ? 0.12 + Math.sin(t * 30) * 0.03 : at(lt, 29.2, 30) ? 0.3 : 0}>
        <TurtelFront x={760} y={GG} scale={0.62} t={tc} viseme={at(lt, 8, 12.6) ? 'wide' : visemeAt(words, 'turtel', t)} brow={at(lt, 8, 12.8) ? 'angry' : lt > 22 ? 'worried' : 'happy'} smug={at(lt, 16.4, 20.4)} shock={at(lt, 20.6, 23) ? 0.7 : 0} gesture={gest(at(lt, 16.4, 19), 'thumbsUp')} autoBlink />
      </Squash>
      {at(lt, 8, 12.6) && <Sweat x={840} y={GG - 230} t={t} />}
      {lt > 29.2 && <Stars x={760} y={GG - 290} t={t} />}
      {at(lt, 28.6, 29.6) && <Bang x={RX + 150} y={GG - 480} k={(lt - 28.6) / 1.0} text="ACHOO!" />}
      <Mango x={360} y={GG} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" shock={at(lt, 4.4, 6.4) ? 1 : 0} autoBlink />
      <Zip x={200} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" gesture={gest(at(lt, 20.6, 23), 'point')} autoBlink />
      <Pip x={500} y={GG - 280 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
    </Garden>
  );
};

// ---------- FLY: the tall stump ----------
const Fly: React.FC<P> = ({t, lt, tc, pf}) => {
  const SX = 600, SH = 420, BX = 1500;
  const k = iv(lt, [10.6, 22.6], [0, 1]);
  const fx = lerp(SX, BX, k), fy = lerp(GG - SH, GG - 140, k * k) + Math.sin(lt * 5) * 20 * (k > 0 && k < 1 ? 1 : 0);
  const flying = lt > 10.6 && lt < 22.6;
  const inBush = lt >= 22.6;
  const cam = shotAt([{from: 0, cx: SX, cy: 560, z: 2.6, push: 0.04}, {from: 4.4, cx: 300, cy: 760, z: 2.8}, {from: 8.2, cx: SX + 100, cy: 480, z: 2.8, push: 0.05}, {from: 10.6, cx: 1000, cy: 560, z: 1.3},
    {from: 14.0, cx: lerp(SX, BX, iv(14, [10.6, 22.6], [0, 1])) + 40, cy: 520, z: 2.6, dx: 120}, {from: 18.4, cx: lerp(SX, BX, iv(18.4, [10.6, 22.6], [0, 1])), cy: 700, z: 3.0, push: 0.05},
    {from: 21.0, cx: 1100, cy: 620, z: 1.3}, {from: 23.6, cx: BX, cy: 820, z: 2.8}, {from: 25.0, cx: 300, cy: 760, z: 3.0, push: 0.05}, {from: 27.2, cx: BX, cy: 780, z: 2.6}, {from: 29.4, cx: BX, cy: 780, z: 3.4, push: 0.07}, {from: 32.0, cx: 1000, cy: 620, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 22.6, 23.4) ? Math.sin(t * 90) * 8 : 0}>
      <Stump x={SX} y={GG} h={SH} />
      {!flying && !inBush && <Cape x={SX} y={GG - SH} s={0.99} t={t} />}
      {!flying && !inBush && <TurtelFront x={SX} y={GG - SH} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" smug={lt < 4} shock={at(lt, 8.2, 10.6) ? 0.4 : 0} autoBlink />}
      {flying && <><CapeSide x={fx} y={fy} s={0.75} t={t} /><Turtel x={fx} y={fy} scale={0.75} t={tc} mouth={mouthOf('turtel', t, pf)} surprised={lt > 17 ? 1 : 0} brow={lt > 17 ? 'worried' : 'happy'} autoBlink /></>}
      {(flying || at(lt, 8.2, 10.6)) && <Pip x={flying ? fx + 20 : SX + 160} y={(flying ? fy - 230 : GG - SH - 220) + Math.sin(t * 9) * 10} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 13 ? 'worried' : 'happy'} autoBlink />}
      {lt > 13.6 && lt < 22.6 && <Sweat x={fx + 120} y={fy - 300} t={t} />}
      <Bush x={BX} y={GG} s={1.1} shake={at(lt, 22.6, 24) ? Math.sin(t * 60) * 12 : 0} />
      {at(lt, 22.6, 23.6) && <Puff x={BX} y={GG - 160} k={(lt - 22.6) / 1.0} color="#7FB07A" r={60} />}
      {at(lt, 22.6, 23.8) && <Bang x={BX} y={GG - 420} k={(lt - 22.6) / 1.2} text="CRUNCH!" />}
      {inBush && lt < 29.2 && <Svg><g transform={`translate(${BX - 30} ${GG - 120})`} filter={pf_()}><ellipse cx={0} cy={0} rx={22} ry={12} fill="#8DBE6A" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={50} cy={6} rx={22} ry={12} fill="#8DBE6A" stroke={C.charcoal} strokeWidth={3} /></g></Svg>}
      {lt >= 29.2 && <><TurtelFront x={BX} y={GG - 120} scale={0.5} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" smug autoBlink /><LeafG x={BX - 20} y={GG - 330} s={1.3} rot={30} /><LeafG x={BX + 40} y={GG - 320} s={1} rot={-20} /></>}
      {inBush && lt < 29.2 && <Stars x={BX} y={GG - 330} t={t} />}
      {inBush && <Pip x={BX - 200} y={GG - 380 + Math.sin(t * 4) * 8} scale={0.4} t={t} flap={1} brow="worried" autoBlink />}
      <Zip x={300} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" shock={at(lt, 4.4, 6) ? 1 : 0} autoBlink />
      <Mango x={140} y={GG} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" shock={at(lt, 22.6, 27) ? 1 : 0} gesture={gest(at(lt, 25, 27), 'point')} autoBlink />
      <Ellie x={1000} y={GG} scale={0.5} t={tc} brow={lt > 22 ? 'worried' : 'happy'} gesture={gest(at(lt, 23, 26), 'coverEyes')} autoBlink />
    </Garden>
  );
};

// ---------- LOW: evening, Turtel is sad ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 640, z: 1.4}, {from: 1.0, cx: TX, cy: 740, z: 3.2, push: 0.05}, {from: 7.0, cx: EX - 500, cy: 760, z: 2.6, push: 0.04}, {from: 11.0, cx: 1620, cy: 560, z: 2.6, push: 0.05},
    {from: 15.6, cx: TX + 200, cy: 720, z: 2.2}, {from: 18.6, cx: TX, cy: 740, z: 3.4, push: 0.05}, {from: 23.2, cx: MX + 200, cy: 780, z: 3.0, push: 0.05}, {from: 25.6, cx: 1000, cy: 640, z: 1.2}], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun mouth={mouthOf('snooze', t, pf)} awake={at(lt, 10.6, 15) ? 0.6 : 0} />
      <Cape x={TX} y={GG} s={0.99} t={t} droop={1} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 18 ? 'happy' : 'sad'} look={at(lt, 11, 15) ? 1 : 0} autoBlink />
      <Ellie x={TX + 300} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="sad" autoBlink />
      <Pip x={TX - 200} y={GG - 220 + Math.sin(t * 3) * 6} scale={0.4} t={t} flap={1} brow="sad" autoBlink />
      <Mango x={MX + 300} y={GG} scale={0.58} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 23 ? 'worried' : 'sad'} look={lt > 23 ? (Math.floor(lt * 1.5) % 2 ? 1 : -1) : 0} autoBlink />
    </Garden>
  );
};

// ---------- LOST: the tall grass at dusk ----------
const Lost: React.FC<P> = ({t, lt, tc, pf}) => {
  const walk = lt > 25.4 && lt < 30;
  const tx = lt < 25.4 ? 700 : lerp(700, 1200, iv(lt, [25.4, 30], [0, 1]));
  const found = lt > 30.4;
  const zy = found ? hops(lt, {speed: 3, h: 30}) : {y: 0, squash: 0};
  const cam = shotAt([{from: 0, cx: 1000, cy: 640, z: 1.3}, {from: 1.0, cx: 400, cy: 560, z: 2.6, push: 0.04}, {from: 5.6, cx: 300, cy: 780, z: 3.0}, {from: 9.4, cx: 1100, cy: 640, z: 1.2},
    {from: 13.0, cx: 700, cy: 760, z: 3.2, push: 0.05}, {from: 16.0, cx: 700, cy: 820, z: 4.0, push: 0.06}, {from: 18.4, cx: 1500, cy: 800, z: 2.6}, {from: 20.0, cx: 700, cy: 760, z: 3.6, push: 0.06},
    {from: 23.0, cx: 1500, cy: 820, z: 3.0, push: 0.05}, {from: 25.4, cx: 1000, cy: 700, z: 1.8, dx: 150}, {from: 30.4, cx: 1400, cy: 780, z: 2.8, push: 0.05}, {from: 34.6, cx: 1400, cy: 800, z: 3.2, push: 0.06}, {from: 38.0, cx: 1000, cy: 640, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: `rgba(40,30,80,${0.15 + 0.2 * iv(lt, [0, 30], [0, 1])})`}} />
      <TallGrass x0={-200} x1={2200} y={GG + 10} h={300} t={t} />
      {found && <Squash x={1450} y={GG} amount={zy.squash}><Zip x={1450} y={GG + zy.y} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" autoBlink /></Squash>}
      {!found && at(lt, 16.6, 25) && <Rings x={1500} y={GG} t={lt} />}
      {!found && at(lt, 17, 25) && <Svg><text x={1500} y={GG - 200 - ((lt * 2) % 1) * 30} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={60} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} paintOrder="stroke" opacity={(lt * 2) % 1 < 0.6 ? 1 : 0.3}>thump</text></Svg>}
      {walk ? <><CapeSide x={tx - 20} y={GG} s={0.7} t={t * 0.3} /><Turtel x={tx} y={GG} scale={0.75} stepFrame={Math.floor(pf / 4)} walking t={tc} brow="up" autoBlink /></>
        : <><Cape x={tx} y={GG} s={0.99} t={t} /><TurtelFront x={tx} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={at(lt, 15.4, 25)} brow={found ? 'happy' : 'up'} smug={at(lt, 20, 25)} autoBlink={!at(lt, 15.4, 25)} gesture={gest(at(lt, 13, 15), 'point')} /></>}
      <TallGrass x0={-200} x1={2200} y={GG + 140} h={180} t={t} part={walk || found ? 1 : 0} partX={found ? 1450 : tx} />
      <Pip x={420} y={GG - 420 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" autoBlink />
      <Mango x={300} y={GG} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} brow={found ? 'happy' : 'worried'} autoBlink />
      <Ellie x={140} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow={found ? 'happy' : 'worried'} autoBlink />
    </Garden>
  );
};

// ---------- PAYOFF: Captain Shell! ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: MX, cy: 790, z: 3.0, push: 0.05}, {from: 3.0, cx: 1000, cy: 640, z: 1.3}, {from: 5.0, cx: PX, cy: 700, z: 3.0, push: 0.05}, {from: 9.0, cx: ZX, cy: 780, z: 2.8},
    {from: 11.0, cx: 1000, cy: 600, z: 1.1}, {from: 15.6, cx: TX, cy: 740, z: 3.6, push: 0.08}, {from: 19.6, cx: 1000, cy: 640, z: 1.2}], lt);
  const cheer = lt > 10.8;
  const zh = hops(lt, {speed: 3.6, h: 50}), mh = hops(lt + 0.3, {speed: 3.2, h: 40});
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} awake={cheer ? 0.4 : 0} />
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" smug={lt > 15} autoBlink />
      <Squash x={MX} y={GG} amount={cheer ? mh.squash : 0}><Mango x={MX} y={GG + (cheer ? mh.y : 0)} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(lt < 3, 'point')} autoBlink /></Squash>
      <Squash x={ZX} y={GG} amount={cheer ? zh.squash : 0}><Zip x={ZX} y={GG + (cheer ? zh.y : 0)} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" autoBlink /></Squash>
      <Pip x={PX} y={GG - 240 + Math.sin(t * 6) * 16} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} brow="happy" earFlap={cheer ? Math.abs(Math.sin(t * 6)) : 0} autoBlink />
      {cheer && <Confetti t={lt} t0={10.8} x={1000} />}
    </Garden>
  );
};

// ---------- BUTTON: the banana test again ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: MX - 100, cy: 760, z: 2.6, push: 0.04}, {from: 4.6, cx: TX, cy: 780, z: 3.0}, {from: 7.6, cx: MX, cy: 800, z: 3.4, push: 0.08}, {from: 9.0, cx: 700, cy: 740, z: 2.4},
    {from: 10.4, cx: TX, cy: 820, z: 3.4, push: 0.07}, {from: 12.2, cx: 900, cy: 600, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={lt < 10} brow="up" smug={lt > 10} autoBlink={lt >= 10} />
      {lt > 4.6 && <Banana x={TX + 10} y={GG - 280} s={1} rot={-8} />}
      <Mango x={MX} y={GG} scale={0.6} flip={false} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" shock={at(lt, 7.4, 10) ? 1 : 0} gesture={gest(at(lt, 1, 3.4), 'point')} autoBlink />
      {at(lt, 7.6, 9) && <Sweat x={MX + 60} y={GG - 280} t={t} />}
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="If Jungle Animals Were Superheroes 🦸" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, sense: Sense, speed: SpeedSc, strong: Strong, fly: Fly, low: Low, lost: Lost, payoff: Payoff, button: Button, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const PowerEpisode: React.FC = () => {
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
      {sc.id === 'cold' && lt > 0.3 && lt < 3.4 && <Tag text="Eyes closed… how did he KNOW? 🐢" lt={lt} t0={0.3} size={60} />}
      {sc.id === 'speed' && lt > 4.4 && lt < 7.0 && <Tag text="POWER #1: SUPER SPEED ⚡" lt={lt} t0={4.4} size={60} />}
      {sc.id === 'strong' && lt < 2.6 && <Tag text="POWER #2: SUPER STRENGTH 💪" lt={lt} t0={0} size={60} />}
      {sc.id === 'fly' && lt < 2.6 && <Tag text="POWER #3: FLYING 🦸" lt={lt} t0={0} size={60} />}
      {sc.id === 'button' && lt > 12.2 && <Tag text="Tag a friend with a secret superpower 🐢" lt={lt} t0={12.2} size={54} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const PowerEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 760, cy: 780, z: 2.6}}>
        <Cape x={TX + 120} y={GG} s={0.99} t={0.3} />
        <TurtelFront x={TX + 120} y={GG} scale={0.62} t={t} brow="up" shock={1} viseme="open" />
        <Pip x={TX + 130} y={GG - 262} scale={0.38} t={t} brow="happy" />
        <Svg>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M ${TX + 120 + Math.cos(i * 0.8) * 190} ${GG - 170 + Math.sin(i * 0.8) * 190} l ${Math.cos(i * 0.8) * 60} ${Math.sin(i * 0.8) * 60}`} stroke={C.mustard} strokeWidth={10} strokeLinecap="round" />)}</Svg>
      </Garden>
      <div style={{position: 'absolute', right: 60, top: 70}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 120, lineHeight: 1.05, padding: '6px 40px', transform: 'rotate(3deg)', textShadow: '5px 5px 0 #2B2B2B', textAlign: 'center'}}>SUPER<br />POWER?!</span></div>
      <div style={{position: 'absolute', right: 80, bottom: 70}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 70, padding: '6px 30px', transform: 'rotate(-2deg)'}}>CAPTAIN SHELL 🐢</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
