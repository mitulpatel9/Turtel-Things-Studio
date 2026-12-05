// Sun 13 Dec main episode (5:00, 1920x1080): "Who Ate the Last Mango?" (mystery). Pairs with the Short "The Twist: Leo Was Sleepwalking".
// Places: the crime-scene garden, the clue trail (forest path), the pond (suspects), evening garden, Pip's night-camera video, Leo's hill, the golden mango tree, night.
// Fact (2 sources): lions can rest up to 20 hours a day (Smithsonian's National Zoo; San Diego Zoo fact sheet).
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Leo} from '../cast/Leo';
import {Coco} from '../cast/Coco';
import {Jaya} from '../cast/Jaya';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {Floor, FG, GG, Garden, SN, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Table, RiverPlace, WaterFront, RW, setBoil as setTwoBoil} from '../twoday/TwoDay';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setTwoBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ======================= PROPS =======================
export const GoldMango: React.FC<{x: number; y: number; s?: number; bite?: number}> = ({x, y, s = 1, bite = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}><ellipse cx={0} cy={-34} rx={38} ry={30} fill="#F2B93B" stroke={C.charcoal} strokeWidth={3} transform="rotate(-20 0 -34)" /><path d="M 10 -62 q 14 -18 34 -10 q -16 12 -34 10 Z" fill="#4E8A60" stroke={C.charcoal} strokeWidth={2} /><circle cx={-12} cy={-44} r={6} fill="#FBF3D5" />{bite > 0 && <circle cx={30} cy={-30} r={20 * bite} fill={C.cream} />}</g>
    <g>{[0, 1, 2].map((i) => <text key={i} x={x - 50 + i * 40} y={y - 80 * s - (i % 2) * 14} fontSize={26} fill={C.mustard} stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke">✦</text>)}</g></Svg>
);
const Plate: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={pf_()}><ellipse cx={x} cy={y} rx={70} ry={14} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={x} cy={y - 2} rx={44} ry={7} fill="#E8E3D8" /></g></Svg>;
const DetHat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}><path d="M -60 0 Q 0 -70 60 0 Z" fill="#B07B48" stroke={C.charcoal} strokeWidth={3} /><path d="M -60 0 l -26 10 l 26 4 Z M 60 0 l 26 10 l -26 4 Z" fill="#8A6040" stroke={C.charcoal} strokeWidth={2} /><path d="M -50 -10 L 50 -10 M -40 -26 L 40 -26" stroke="#8A6040" strokeWidth={3} /></g></Svg>
);
const Glass: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(-30) scale(${s})`} filter={pf_()}><rect x={-6} y={20} width={12} height={60} rx={5} fill="#6A4A30" /><circle cx={0} cy={0} r={30} fill="rgba(191,224,238,0.55)" stroke={C.charcoal} strokeWidth={6} /></g></Svg>
);
const Tape: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <Svg><g><path d={`M ${x0} ${y} L ${x1} ${y + 20}`} stroke={C.mustard} strokeWidth={30} /><text x={(x0 + x1) / 2} y={y + 18} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={20} fill={C.charcoal} transform={`rotate(${Math.atan2(20, x1 - x0) * 57.3} ${(x0 + x1) / 2} ${y + 10})`}>MANGO CRIME SCENE · MANGO CRIME SCENE</text></g></Svg>
);
const Prints: React.FC<{x0: number; x1: number; y: number; n?: number}> = ({x0, x1, y, n = 7}) => (
  <Svg><g opacity={0.8}>{Array.from({length: n}).map((_, i) => { const x = lerp(x0, x1, i / (n - 1)), yy = y + (i % 2 ? 14 : -6); return <g key={i}><ellipse cx={x} cy={yy} rx={18} ry={10} fill="#5A3A22" />{[-12, -4, 4, 12].map((o, j) => <circle key={j} cx={x + o} cy={yy - 14} r={5} fill="#5A3A22" />)}</g>; })}</g></Svg>
);
const Drips: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <Svg>{Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={lerp(x0, x1, i / 8)} cy={y + (i % 3) * 8} rx={8} ry={5} fill={C.mustard} stroke={C.charcoal} strokeWidth={1.5} />)}</Svg>
);
const MangoTree: React.FC<{x: number; t: number; n?: number}> = ({x, t, n = 9}) => (
  <Svg><g filter={pf_()}><rect x={x - 40} y={GG - 520} width={80} height={520} fill="#6A4A30" />{[[-160, -560, 160], [120, -600, 170], [0, -700, 160]].map(([a, b, r], i) => <circle key={i} cx={x + a} cy={GG + b} r={r} fill={i % 2 ? '#3F7D5A' : '#4E8A60'} />)}</g>
    {Array.from({length: n}).map((_, i) => { const mx = x - 220 + ((i * 97) % 440), my = GG - 700 + ((i * 61) % 260); return <g key={i} transform={`rotate(${Math.sin(t * 2 + i) * 6} ${mx} ${my})`}><ellipse cx={mx} cy={my} rx={22} ry={18} fill="#F2B93B" stroke={C.charcoal} strokeWidth={2} /></g>; })}</Svg>
);
// sleepy lion with the golden mango glued to his mane (twist)
const LeoSleepwalk: React.FC<{x: number; y: number; t: number; tc: number; pf: number; awake?: boolean; flip?: boolean; s?: number}> = ({x, y, t, tc, pf, awake, flip, s = 0.55}) => (
  <Leo x={x} y={y} scale={s} flip={flip} t={tc} mouth={mouthOf('leo', t, pf)} blink={awake ? undefined : true} gesture={awake ? undefined : 'point'} shock={awake ? 1 : 0} brow={awake ? 'up' : undefined} autoBlink={awake} />
);

// ======================= SCENES =======================
const TBX = 1000;
const TX = 560, MX = 820, ZX = 1250, PX = 1420, EX = 1640;
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: TBX, cy: 820, z: 3.2, push: 0.06}, {from: 1.8, cx: MX, cy: 790, z: 3.0, push: 0.05}, {from: 4.0, cx: PX, cy: 740, z: 2.6}, {from: 6.6, cx: TX, cy: 760, z: 2.6, push: 0.05}, {from: 8.8, cx: 1000, cy: 640, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 0.6, 1.2) ? Math.sin(t * 90) * 6 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Table x={TBX} y={GG} w={260} /><Plate x={TBX} y={GG - 136} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="sad" shock={lt < 3 ? 1 : 0} gesture={gest(at(lt, 1, 3.4), 'point')} autoBlink />
      <Svg>{lt < 6 && [0, 1].map((i) => <path key={i} d={`M ${MX + 50 + i * 26} ${GG - 120 + ((t * 140 + i * 40) % 80)} c 6 10 6 16 0 20 c -6 -4 -6 -10 0 -20 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" smug={lt > 7} autoBlink />
      {lt > 7.6 && <DetHat x={TX} y={GG - 268} s={1} />}
      <Pip x={PX} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" autoBlink />
    </Garden>
  );
};

const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: TX, cy: 760, z: 2.6, push: 0.04}, {from: 4.4, cx: MX + 60, cy: 790, z: 2.6}, {from: 9.0, cx: TBX, cy: 840, z: 3.2}, {from: 11.4, cx: MX, cy: 790, z: 3.0, push: 0.05},
    {from: 14.2, cx: ZX, cy: 790, z: 2.8}, {from: 17.0, cx: TX, cy: 760, z: 2.8, push: 0.05}, {from: 20.6, cx: EX, cy: 760, z: 2.6, push: 0.04}, {from: 23.0, cx: TX, cy: 760, z: 2.6}, {from: 26.0, cx: EX, cy: 760, z: 2.8, push: 0.05}, {from: 28.4, cx: 1000, cy: 640, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Tape x0={TBX - 220} x1={TBX + 220} y={GG - 60} />
      <Table x={TBX} y={GG} w={260} /><Plate x={TBX} y={GG - 136} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" smug={at(lt, 0.8, 3.4)} autoBlink />
      <DetHat x={TX} y={GG - 268} s={1} /><Glass x={TX + 110} y={GG - 120} s={0.9} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="sad" gesture={gest(at(lt, 4.4, 8), 'point')} autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" autoBlink />
      <Pip x={PX} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} brow="worried" autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 25 ? 'happy' : 'up'} earFlap={at(lt, 26, 28) ? 1 : 0} autoBlink />
    </Garden>
  );
};

// ---------- CLUES (forest path to the hill) ----------
const Clues: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 700, cy: 900, z: 3.0, push: 0.04}, {from: 5.0, cx: 300, cy: 760, z: 2.6}, {from: 9.0, cx: 1100, cy: 920, z: 3.2, push: 0.04}, {from: 13.0, cx: 1200, cy: 760, z: 1.4, dx: 300},
    {from: 18.0, cx: 1500, cy: 880, z: 3.6, push: 0.06}, {from: 22.0, cx: 560, cy: 780, z: 2.8}, {from: 26.2, cx: 1760, cy: 790, z: 2.8, push: 0.05}, {from: 29.0, cx: 900, cy: 720, z: 1.2}, {from: 31.4, cx: 420, cy: 780, z: 2.6, push: 0.04}], lt);
  const look = lt > 26 && lt < 31 ? 1 : 0;
  return (
    <Floor t={t} cam={cam}>
      <Prints x0={500} x1={1000} y={FG + 40} />
      {lt > 8.6 && <Drips x0={1000} x1={1700} y={FG + 30} />}
      {lt > 17.6 && <Svg><path d="M 1480 950 q 20 -30 40 -10 q 10 10 30 -6" stroke="#E2B258" strokeWidth={5} fill="none" /><circle cx={1500} cy={940} r={30} fill="none" stroke={C.mustard} strokeWidth={3} opacity={0.6} /></Svg>}
      <TurtelFront x={420} y={FG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" autoBlink />
      <DetHat x={420} y={FG - 260} s={0.97} /><Glass x={520} y={FG - 110} s={0.9} />
      <Pip x={300} y={FG - 230 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Mango x={600} y={FG} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" look={look} autoBlink />
      <Zip x={lt > 12.6 && lt < 16 ? lerp(760, 1500, (lt - 12.6) / 1.2) : lt >= 16 ? 1500 : 760} y={FG} scale={0.55} t={tc} running={at(lt, 12.6, 13.8)} mouth={mouthOf('zip', t, pf)} brow="up" look={look ? -1 : 0} gesture={gest(at(lt, 13.8, 16), 'point')} autoBlink />
      <Jaya x={1760} y={FG} scale={0.5} flip t={tc} mood={lt > 26 ? 'shock' : 'cool'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      {lt > 26 && lt < 30 && <Sweat x={1690} y={FG - 210} t={t} />}
    </Floor>
  );
};

// ---------- SUSPECTS 1: Zip + Ellie (interview stump) ----------
const Suspects1: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: TX + 120, cy: 780, z: 2.4}, {from: 4.8, cx: 960, cy: 790, z: 3.0, push: 0.05}, {from: 9.0, cx: TX, cy: 760, z: 2.6}, {from: 12.0, cx: PX, cy: 720, z: 2.8, push: 0.05},
    {from: 17.0, cx: TX + 200, cy: 760, z: 2.2}, {from: 21.0, cx: 1060, cy: 920, z: 3.2}, {from: 23.4, cx: 1040, cy: 760, z: 2.6, push: 0.04}, {from: 25.6, cx: TX, cy: 760, z: 2.8, push: 0.05}, {from: 30.0, cx: MX + 600, cy: 790, z: 2.6}, {from: 33.4, cx: 1000, cy: 640, z: 1.1}], lt);
  const zipOn = lt < 16.6;
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" gesture={gest(at(lt, 17.2, 19), 'point')} autoBlink />
      <DetHat x={TX} y={GG - 268} s={1} /><Glass x={TX + 110} y={GG - 120} s={0.9} />
      {zipOn ? <Zip x={960} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 5, 7), 'thumbsUp')} autoBlink />
        : <Ellie x={1040} y={GG} scale={0.55} flip t={tc} talking={talking('ellie', t)} brow={lt > 25 ? 'happy' : 'worried'} autoBlink />}
      {lt > 20.8 && lt < 25 && <Svg><circle cx={1000} cy={GG + 4} r={34} fill="none" stroke={C.brick} strokeWidth={5} /></Svg>}
      <Pip x={PX} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Mango x={MX + 600} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="sad" autoBlink />
    </Garden>
  );
};

// ---------- SUSPECTS 2: Coco + Jaya (pond) ----------
const Suspects2: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 500, cy: 790, z: 2.6}, {from: 4.6, cx: 860, cy: 880, z: 3.0, push: 0.05}, {from: 10.4, cx: 220, cy: 790, z: 2.8}, {from: 13.6, cx: 860, cy: 880, z: 3.4, push: 0.06},
    {from: 17.0, cx: 520, cy: 780, z: 2.4}, {from: 22.0, cx: 1600, cy: 790, z: 2.8, push: 0.05}, {from: 28.0, cx: 100, cy: 790, z: 3.0, push: 0.06}, {from: 31.6, cx: 400, cy: 780, z: 2.6, push: 0.04}, {from: 34.4, cx: 900, cy: 680, z: 1.1}], lt);
  return (
    <RiverPlace t={t} cam={cam}>
      <TurtelFront x={420} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" autoBlink />
      <DetHat x={420} y={GG - 260} s={0.97} /><Glass x={520} y={GG - 110} s={0.9} />
      <Zip x={220} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" autoBlink />
      <Mango x={80} y={GG} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 27 ? 'angry' : 'sad'} shock={at(lt, 28, 30) ? 1 : 0} autoBlink />
      <Coco x={880} y={RW - 10} scale={0.55} flip t={tc} swim={0.3} mood={lt > 13 ? 'shy' : 'happy'} mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />
      <Jaya x={1700} y={GG} scale={0.55} flip t={tc} mood={lt > 26 ? 'smug' : 'cool'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      {lt > 21 && <Svg><path d="M 1560 940 l -60 -120" stroke="#6A4A30" strokeWidth={6} /><path d="M 1500 820 q -40 40 -10 90" stroke="#2B2B2B" strokeWidth={2} fill="none" /></Svg>}
    </RiverPlace>
  );
};

// ---------- ACCUSE (evening) ----------
const Accuse: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: MX, cy: 790, z: 3.0, push: 0.05}, {from: 4.0, cx: ZX, cy: 790, z: 2.8}, {from: 6.4, cx: PX, cy: 740, z: 2.8, push: 0.05}, {from: 9.6, cx: EX, cy: 760, z: 2.6}, {from: 11.6, cx: 1100, cy: 640, z: 1.2},
    {from: 13.6, cx: MX, cy: 790, z: 3.2, push: 0.05}, {from: 18.4, cx: SN.x + 20, cy: 600, z: 2.8, push: 0.05}, {from: 23.6, cx: TX, cy: 760, z: 2.8, push: 0.06}, {from: 26.4, cx: 1100, cy: 620, z: 1.0}], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun mouth={mouthOf('snooze', t, pf)} awake={at(lt, 18, 23) ? 0.5 : 0} />
      <Table x={TBX} y={GG} w={260} /><Plate x={TBX} y={GG - 136} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 23 ? 'up' : 'worried'} shock={at(lt, 23.6, 25) ? 0.6 : 0} look={lt > 23 ? 1 : 0} autoBlink />
      <DetHat x={TX} y={GG - 268} s={1} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 13 ? 'sad' : 'angry'} gesture={gest(at(lt, 1, 3), 'point')} autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="angry" gesture={gest(at(lt, 4, 6), 'point')} autoBlink />
      <Pip x={PX} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="angry" gesture={gest(at(lt, 6.4, 8.4), 'point')} autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="worried" gesture={gest(at(lt, 9.8, 11.6), 'wave')} autoBlink />
    </Garden>
  );
};

// ---------- CAMERA: Pip's night video ----------
const NightCam: React.FC<{t: number; lt: number; tc: number; pf: number; leoX: number; eat?: number; cam?: any}> = ({t, tc, pf, leoX, eat = 0, cam = {cx: 1000, cy: 760, z: 1.8}}) => (
  <>
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun />
      <Table x={TBX} y={GG} w={260} /><Plate x={TBX} y={GG - 136} />
      {eat < 1 && <GoldMango x={TBX} y={GG - 130} s={1} bite={eat} />}
      <LeoSleepwalk x={leoX} y={GG} t={t} tc={tc} pf={pf} />
    </Garden>
    <AbsoluteFill style={{background: 'rgba(30,70,40,0.55)', mixBlendMode: 'multiply'}} />
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 100%)'}} />
    <div style={{position: 'absolute', left: 60, top: 60, fontFamily: F, fontWeight: 800, fontSize: 44, color: '#FBF7EE'}}><span style={{color: C.brick, opacity: Math.floor(t * 2) % 2 ? 1 : 0.2}}>●</span> REC  02:{String(Math.floor(t) % 60).padStart(2, '0')} AM</div>
  </>
);
const Camera2: React.FC<P> = ({t, lt, tc, pf}) => {
  const video = lt > 5.6;
  const lx = lerp(-300, 900, (lt - 12) / 12);
  const vcam = shotAt([{from: 5.6, cx: 1000, cy: 760, z: 1.8}, {from: 9.0, cx: 1000, cy: 820, z: 3.0, push: 0.04}, {from: 13.4, cx: 600, cy: 760, z: 2.2, dx: 200}, {from: 18.0, cx: 760, cy: 760, z: 2.8, push: 0.05}, {from: 23.0, cx: 860, cy: 740, z: 3.4, push: 0.07}], lt);
  if (video) return <NightCam t={t} lt={lt} tc={tc} pf={pf} leoX={lx} cam={vcam} />;
  const cam = shotAt([{from: 0, cx: 1100, cy: 720, z: 2.8, push: 0.05}, {from: 3.0, cx: 900, cy: 760, z: 1.6}], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <TurtelFront x={700} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" autoBlink />
      <DetHat x={700} y={GG - 268} s={1} />
      <Pip x={1100} y={GG - 200 + Math.sin(t * 4) * 8} scale={0.46} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(lt < 3, 'point')} autoBlink />
      <Svg><g transform="translate(1040 760) rotate(-15)"><rect x={-24} y={-40} width={48} height={80} rx={8} fill="#2B2B2B" /><rect x={-19} y={-34} width={38} height={68} rx={5} fill="#2E5A3A" /></g></Svg>
      <Zip x={900} y={GG} scale={0.56} t={tc} brow="up" autoBlink />
    </Garden>
  );
};

// ---------- TWIST: Leo found asleep on the hill ----------
const Twist: React.FC<P> = ({t, lt, tc, pf}) => {
  const awake = lt > 13.4;
  const cam = shotAt([{from: 0, cx: 1200, cy: 780, z: 2.4, push: 0.04}, {from: 4.2, cx: 900, cy: 700, z: 1.3}, {from: 6.0, cx: 620, cy: 790, z: 2.8}, {from: 9.0, cx: 1220, cy: 800, z: 3.0, push: 0.06},
    {from: 13.6, cx: 1220, cy: 800, z: 2.8, push: 0.05}, {from: 18.4, cx: 760, cy: 760, z: 2.6, push: 0.04}, {from: 23.8, cx: 940, cy: 720, z: 2.8}, {from: 29.0, cx: 1220, cy: 800, z: 2.8, push: 0.04}, {from: 33.4, cx: 1000, cy: 790, z: 2.8, push: 0.05}, {from: 36.0, cx: 1000, cy: 640, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <Svg><g filter={pf_()}><ellipse cx={1260} cy={GG} rx={260} ry={40} fill="#9E9A8E" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
      <LeoSleepwalk x={1220} y={GG - 20} t={t} tc={tc} pf={pf} awake={awake} flip />
      <Svg><g filter={pf_()}><ellipse cx={1165} cy={GG - 175} rx={26} ry={16} fill="#F2B93B" stroke={C.charcoal} strokeWidth={2} /></g></Svg>
      {!awake && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={1300 + k * 60} y={GG - 320 - k * 100} fontSize={34 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
      <TurtelFront x={760} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 18.6, 20.6), 'point')} autoBlink />
      <DetHat x={760} y={GG - 260} s={0.97} />
      <Zip x={620} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" autoBlink />
      <Mango x={1000} y={GG} scale={0.58} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 33 ? 'happy' : 'up'} gesture={gest(at(lt, 9.2, 11.4), 'point')} autoBlink />
      <Pip x={940} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      {at(lt, 13.4, 14.4) && <Bang x={1220} y={GG - 420} k={(lt - 13.4) / 1.0} text="HUH?!" />}
    </Garden>
  );
};

// ---------- PAYOFF: the golden mango tree ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1100, cy: 760, z: 2.4}, {from: 4.6, cx: 1300, cy: 520, z: 1.2}, {from: 6.0, cx: 900, cy: 790, z: 2.8, push: 0.05}, {from: 11.0, cx: 1100, cy: 760, z: 2.6}, {from: 16.0, cx: 900, cy: 780, z: 3.0, push: 0.07}, {from: 20.0, cx: 600, cy: 760, z: 2.6, push: 0.04}, {from: 22.0, cx: 1100, cy: 600, z: 1.0}], lt);
  const mh = hops(lt, {speed: 3.4, h: 40});
  return (
    <Garden t={t} cam={cam}>
      <MangoTree x={1400} t={t} n={12} />
      <Leo x={1100} y={GG} scale={0.55} t={tc} mouth={mouthOf('leo', t, pf)} brow="happy" gesture={gest(at(lt, 0.8, 3), 'point')} autoBlink />
      <Squash x={900} y={GG} amount={lt > 6 ? mh.squash : 0}><Mango x={900} y={GG + (lt > 6 ? mh.y : 0)} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" shock={at(lt, 5.4, 7) ? 1 : 0} autoBlink /></Squash>
      <TurtelFront x={600} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" smug={lt > 19.6} autoBlink />
      <DetHat x={600} y={GG - 260} s={0.97} />
      <Zip x={420} y={GG} scale={0.55} t={tc} brow="happy" autoBlink />
      <Pip x={760} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} brow="happy" autoBlink />
    </Garden>
  );
};

// ---------- BUTTON: Mango sleepwalks ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1100, cy: 640, z: 1.2}, {from: 4.6, cx: 900, cy: 790, z: 2.6}, {from: 6.8, cx: 1250, cy: 640, z: 2.2, push: 0.05}, {from: 9.4, cx: 1260, cy: 600, z: 3.0, push: 0.07}, {from: 12.4, cx: 1100, cy: 600, z: 1.0}], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'rgba(14,22,50,0.5)'}} />
      <MangoTree x={1400} t={t} n={Math.max(0, 12 - Math.floor(Math.max(0, lt - 6) * 2))} />
      <Svg><path d={`M 1260 -200 L 1260 ${GG - 520}`} stroke="#3F7D5A" strokeWidth={10} /></Svg>
      <Mango x={1260} y={GG - 400} scale={0.6} t={tc} mouth={lt > 6 ? Math.abs(Math.sin(t * 12)) * 0.7 : mouthOf('mango', t, pf)} blink brow="happy" gesture="point" />
      <Zip x={900} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" shock={1} gesture={gest(at(lt, 5, 7), 'point')} autoBlink />
      <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={1320 + k * 60} y={GG - 560 - k * 100} fontSize={34 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Turtel Discovers a Superpower?! 🦸" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, clues: Clues, suspects1: Suspects1, suspects2: Suspects2, accuse: Accuse, camera: Camera2, twist: Twist, payoff: Payoff, button: Button, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const MysteryEpisode: React.FC = () => {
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
      {sc.id === 'cold' && lt > 0.4 && lt < 3.4 && <Tag text="WHO ATE THE GOLDEN MANGO? 🥭🔍" lt={lt} t0={0.4} size={62} />}
      {sc.id === 'suspects1' && lt < 2.4 && <Tag text="SUSPECTS 1 & 2 🔍" lt={lt} t0={0} size={60} />}
      {sc.id === 'suspects2' && lt < 2.4 && <Tag text="SUSPECTS 3 & 4 🔍" lt={lt} t0={0} size={60} />}
      {sc.id === 'button' && lt > 12.2 && <Tag text="Tag the friend who eats in their sleep 😂" lt={lt} t0={12.2} size={54} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const MysteryEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 900, cy: 800, z: 2.4}}>
        <Table x={TBX} y={GG} w={260} /><Plate x={TBX} y={GG - 136} />
        <TurtelFront x={TX + 160} y={GG} scale={0.62} t={t} brow="up" smug />
        <DetHat x={TX + 160} y={GG - 268} s={1} /><Glass x={TX + 270} y={GG - 120} s={1} />
        <Mango x={TBX + 220} y={GG} scale={0.6} flip t={t} shock={1} brow="sad" mouth={1} />
      </Garden>
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 118, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>WHO ATE IT?!</span></div>
      <div style={{position: 'absolute', right: 60, bottom: 60}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 72, padding: '6px 30px', transform: 'rotate(2deg)'}}>MANGO MYSTERY 🔍</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
