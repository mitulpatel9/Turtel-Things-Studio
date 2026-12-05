// Thu 10 Dec main episode (5:00, 1920x1080): "New Friend: Jaya the Jaguar" (swim lesson). Pairs with the Short "Jaguars Love to Swim".
// Places: the pond (day), the garden, the pond at sunset, pool-party pond with bunting + intro/end screen.
// Fact (2 sources): unlike most big cats, jaguars love water and are strong swimmers (Discover Wildlife "Can jaguars swim?"; Panthera "Wild cats 101").
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Coco} from '../cast/Coco';
import {Jaya, JayaFront} from '../cast/Jaya';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Rot, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Bunting, RiverPlace, WaterFront, RW, setBoil as setTwoBoil} from '../twoday/TwoDay';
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
const Floaties: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g filter={pf_()}>{[-40, 40].map((o, i) => <g key={i}><ellipse cx={x + o} cy={y} rx={24} ry={15} fill="#E8862F" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={x + o} cy={y} rx={9} ry={5} fill="#FBF7EE" /></g>)}</g></Svg>
);
const Splash: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => k <= 0 || k >= 1 ? null : (
  <Svg><g opacity={1 - k}>{Array.from({length: 9}).map((_, i) => { const a = -Math.PI * (0.1 + 0.8 * i / 8), r = (60 + 160 * k) * s; return <ellipse key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * 1.2 + k * k * 120 * s} rx={14 * s} ry={20 * s} fill="#9CC3D5" stroke="#4A7FA8" strokeWidth={2} />; })}</g></Svg>
);
const Lilies: React.FC = () => (
  <Svg><g filter={pf_()}>{[[700, RW + 4], [1380, RW + 10], [1540, RW + 2]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={46} ry={12} fill="#6E9E5A" stroke={C.charcoal} strokeWidth={2} />{i === 1 && <circle cx={x + 10} cy={y - 8} r={9} fill="#E8A0B4" stroke={C.charcoal} strokeWidth={2} />}</g>)}
    {[560, 590, 1660, 1690].map((x, i) => <path key={i} d={`M ${x} ${GG} q ${(i % 2 ? 8 : -8)} -120 ${(i % 2 ? 14 : -14)} -170`} stroke="#4E8A60" strokeWidth={8} fill="none" />)}
  </g></Svg>
);
const Puddle: React.FC<{x: number; k: number; front?: boolean}> = ({x, k, front}) => k <= 0 ? null : <Svg><ellipse cx={x} cy={GG + 6} rx={150 * k} ry={30 * k} fill="#4A7FA8" opacity={front ? 0.85 : 1} stroke={front ? 'none' : C.charcoal} strokeWidth={3} /></Svg>;
const Pond: React.FC<{t: number; cam: any; shake?: number; eve?: number; party?: boolean; children: React.ReactNode; front?: React.ReactNode}> = ({t, cam, shake = 0, eve = 0, party, children, front}) => (
  <RiverPlace t={t} cam={cam} shake={shake} front={<><WaterFront x0={600} x1={1640} t={t} />{front}{eve > 0 && <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'linear-gradient(180deg, rgba(200,85,61,0.32) 0%, rgba(232,134,47,0.22) 50%, rgba(60,40,90,0.3) 100%)', opacity: eve}} />}</>}>
    <Lilies />
    {party && <Bunting x0={200} x1={1900} y={420} t={t} />}
    {children}
  </RiverPlace>
);
const TrueStamp: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 || k >= 1 ? null : (
  <div style={{position: 'absolute', left: x - 120, top: y - 40, width: 240, textAlign: 'center', transform: `scale(${0.6 + 0.4 * Math.min(1, k * 6)}) rotate(-8deg)`, opacity: k > 0.8 ? (1 - k) / 0.2 : 1}}>
    <span style={{display: 'inline-block', border: `5px solid #3F7D5A`, color: '#3F7D5A', background: 'rgba(251,247,238,0.9)', borderRadius: 12, padding: '4px 14px', fontFamily: F, fontWeight: 800, fontSize: 34}}>✔ TRUE FACT</span>
  </div>
);
// swimming Zip: body under the water line, head up. lie = floating on his back
const SwimZip: React.FC<{x: number; y: number; t: number; tc: number; pf: number; brow?: any; shock?: number; lie?: boolean; sink?: number; floaties?: boolean; flip?: boolean}> = ({x, y, t, tc, pf, brow, shock = 0, lie, sink = 0, floaties, flip}) => (
  <>
    <Rot x={x} y={y - 60} deg={lie ? -75 : 0}>
      <Zip x={x} y={y + sink} scale={0.55} flip={flip} t={tc} mouth={mouthOf('zip', t, pf)} brow={brow} shock={shock} autoBlink />
    </Rot>
    {floaties && <Floaties x={x + (flip ? -10 : 10)} y={y - 40} />}
  </>
);

// ======================= SCENES =======================
const LB = {m: 40, z: 200, t: 360, e: -220, p: 480};
// ---------- COLD: a cat dives in ----------
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 700, cy: 700, z: 1.3}, {from: 1.6, cx: LB.m + 80, cy: 790, z: 2.8, push: 0.05}, {from: 4.2, cx: LB.z, cy: 800, z: 2.8}, {from: 5.6, cx: 1100, cy: 860, z: 2.4}, {from: 6.6, cx: 1100, cy: 820, z: 3.0, push: 0.06}, {from: 9.0, cx: 800, cy: 700, z: 1.2}], lt);
  const dj = jump(lt, {t0: 0.1, dur: 0.6, from: [520, GG], to: [880, RW + 40], h: 240});
  const jx = lt < 0.7 ? dj.x : lerp(880, 1100, (lt - 0.7) / 5);
  const close = at(lt, 6.6, 9.0);
  return (
    <Pond t={t} cam={cam} front={close ? <><JayaFront x={1100} y={RW + 40} scale={0.6} t={tc} mood="smug" viseme={visemeAt(words, 'jaya', t)} autoBlink /><WaterFront x0={600} x1={1640} t={t} /></> : <>{at(lt, 0.7, 1.7) && <Splash x={880} y={RW} k={(lt - 0.7) / 1.0} s={1.2} />}</>}>
      {!close && <Jaya x={jx} y={lt < 0.7 ? dj.y : RW + 30} scale={0.55} t={tc} swim={lt < 0.7 ? 0 : 0.6} dive={lt < 0.7 ? 1 : 0} mood="cool" mouth={mouthOf('jaya', t, pf)} autoBlink />}
      <Mango x={LB.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" shock={lt > 0.8 ? 1 : 0} gesture={gest(at(lt, 1.6, 4), 'point')} autoBlink />
      <Zip x={LB.z} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" shock={lt > 0.8 ? 1 : 0} autoBlink />
      <TurtelFront x={LB.t} y={GG} scale={0.6} t={tc} brow="up" shock={at(lt, 0.8, 3) ? 0.7 : 0} autoBlink />
    </Pond>
  );
};

// ---------- SETUP: the pool party (garden) ----------
const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1100, cy: 620, z: 1.0}, {from: 0.8, cx: 1160, cy: 790, z: 2.6, push: 0.04}, {from: 5.0, cx: 1560, cy: 760, z: 2.4}, {from: 9.6, cx: 760, cy: 790, z: 2.8, push: 0.05},
    {from: 13.0, cx: 1360, cy: 760, z: 2.8}, {from: 16.0, cx: 960, cy: 790, z: 3.0, push: 0.05}, {from: 21.0, cx: 1160, cy: 790, z: 2.8, push: 0.04}, {from: 25.0, cx: 960, cy: 790, z: 3.2, push: 0.07}, {from: 28.6, cx: 1100, cy: 620, z: 1.0}], lt);
  const nervous = lt > 15.6;
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Bunting x0={400} x1={1700} y={420} t={t} />
      <Mango x={760} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 9.8, 12), 'thumbsUp')} autoBlink />
      <Zip x={960} y={GG + (nervous ? Math.sin(lt * 30) * 2 : 0)} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={nervous ? 'worried' : 'happy'} look={nervous ? -1 : 0} gesture={gest(at(lt, 25.2, 27.4), 'shrug')} autoBlink />
      {nervous && <Sweat x={1000} y={GG - 220} t={t} />}
      <TurtelFront x={1160} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 20 ? 'up' : 'happy'} gesture={gest(at(lt, 1, 3), 'wave')} autoBlink />
      <Pip x={1360} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Ellie x={1560} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(at(lt, 5.2, 8.6), 'wave')} autoBlink />
    </Garden>
  );
};

// ---------- MEET JAYA ----------
const Meet: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 600, cy: 820, z: 2.0}, {from: 0.8, cx: 560, cy: 780, z: 2.8, push: 0.04}, {from: 4.8, cx: LB.p, cy: 740, z: 2.8, push: 0.05}, {from: 8.8, cx: LB.m, cy: 790, z: 2.8},
    {from: 11.2, cx: LB.p, cy: 740, z: 3.0}, {from: 14.6, cx: 580, cy: 780, z: 2.6, push: 0.04}, {from: 20.6, cx: 420, cy: 760, z: 1.8}, {from: 23.6, cx: LB.z, cy: 790, z: 2.8, push: 0.05}, {from: 26.4, cx: 400, cy: 720, z: 1.3}, {from: 28.4, cx: LB.z, cy: 790, z: 3.2, push: 0.07}], lt);
  const jx = lt < 0.8 ? lerp(800, 580, lt / 0.8) : 580;
  return (
    <Pond t={t} cam={cam}>
      <Jaya x={jx} y={lt < 0.6 ? RW + 30 : GG} scale={0.55} flip t={tc} swim={lt < 0.6 ? 0.5 : 0} walking={lt < 0.8} mood={at(lt, 8.8, 11) ? 'smug' : 'cool'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      <Mango x={LB.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={at(lt, 8.8, 11) ? 'angry' : 'happy'} gesture={gest(at(lt, 9, 10.6), 'point')} autoBlink />
      <Zip x={LB.z} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 20 ? 'worried' : 'happy'} gesture={gest(at(lt, 23.8, 26), 'shrug') ?? gest(at(lt, 28.6, 30.4), 'facepalm')} autoBlink />
      <TurtelFront x={LB.t} y={GG} scale={0.6} t={tc} brow="happy" autoBlink />
      <Pip x={LB.p} y={GG - 230 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 5.0, 7.4) || at(lt, 11.4, 13.4), 'point')} autoBlink />
      <Ellie x={LB.e} y={GG} scale={0.5} t={tc} brow="happy" autoBlink />
      <TrueStamp x={LB.p} y={GG - 470} k={(lt - 15.4) / 3.2} />
    </Pond>
  );
};

// ---------- LESSON 1: floaties + cannonball ----------
const Lesson1: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 700, cy: 780, z: 2.6, push: 0.04}, {from: 3.4, cx: 900, cy: 860, z: 2.2}, {from: 5.0, cx: 960, cy: 880, z: 3.0, push: 0.05}, {from: 9.2, cx: LB.p, cy: 740, z: 2.8},
    {from: 10.6, cx: 1250, cy: 860, z: 2.2, dx: 120}, {from: 12.8, cx: 1350, cy: 880, z: 3.2, push: 0.06}, {from: 15.0, cx: 800, cy: 700, z: 1.2}, {from: 16.8, cx: LB.m, cy: 790, z: 2.8, push: 0.05},
    {from: 18.4, cx: 900, cy: 700, z: 1.3}, {from: 20.2, cx: 1100, cy: 880, z: 2.6}, {from: 22.0, cx: LB.e + 60, cy: 760, z: 2.6, push: 0.04}, {from: 25.6, cx: 900, cy: 860, z: 2.4}, {from: 28.6, cx: 700, cy: 790, z: 2.8, push: 0.05}, {from: 32.4, cx: 900, cy: 680, z: 1.1}], lt);
  const zx = lt < 3.4 ? LB.z : lt < 4.0 ? lerp(LB.z, 900, (lt - 3.4) / 0.6) : lt < 19.4 ? lerp(900, 1400, (lt - 4) / 15.4) : lerp(1400, 780, Math.min(1, (lt - 19.4) / 1.6));
  const inWater = lt > 3.9;
  const mj = jump(lt, {t0: 18.6, dur: 0.8, from: [LB.m, GG], to: [1000, RW + 40], h: 300});
  const mangoIn = lt > 19.4;
  return (
    <Pond t={t} cam={cam} shake={at(lt, 19.4, 20) ? Math.sin(t * 90) * 10 : 0} front={<>{at(lt, 19.4, 20.6) && <Splash x={1000} y={RW} k={(lt - 19.4) / 1.2} s={1.6} />}{at(lt, 19.4, 20.4) && <Bang x={1000} y={RW - 320} k={(lt - 19.4) / 1.0} text="SPLASH!" />}</>}>
      <Jaya x={650} y={RW + 30} scale={0.55} flip t={tc} swim={0.55} mood={lt > 26 ? 'sad' : 'cool'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      {inWater ? <SwimZip x={zx + Math.sin(lt * 2) * 6} y={RW + 50} t={t} tc={tc} pf={pf} brow={lt > 8 ? 'worried' : 'happy'} shock={at(lt, 12, 16) || at(lt, 19.4, 21) ? 1 : 0} floaties flip={lt > 19.4} />
        : <Zip x={zx} y={GG} scale={0.55} t={tc} brow="worried" autoBlink />}
      {lt < 18.6 ? <Mango x={LB.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 16.8, 18.4), 'thumbsUp')} autoBlink />
        : !mangoIn ? <Rot x={mj.x} y={mj.y - 60} deg={(lt - 18.6) * 400}><Mango x={mj.x} y={mj.y} scale={0.6} t={tc} brow="happy" shock={1} /></Rot>
        : <Mango x={1000} y={RW + 90} scale={0.6} t={tc} brow="happy" laugh autoBlink />}
      <TurtelFront x={LB.t} y={GG} scale={0.6} t={tc} brow="worried" autoBlink />
      <Pip x={LB.p} y={GG - 230 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" gesture={gest(at(lt, 9.4, 11.6), 'point')} autoBlink />
      <Ellie x={LB.e} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow={lt > 20 ? 'angry' : 'happy'} gesture={gest(at(lt, 22.2, 24.6), 'facepalm')} autoBlink />
    </Pond>
  );
};

// ---------- LESSON 2: paddling + Coco ----------
const Lesson2: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 460, cy: 780, z: 2.4, push: 0.04}, {from: 5.6, cx: LB.z, cy: 820, z: 3.0, push: 0.05}, {from: 9.0, cx: 560, cy: 780, z: 2.2}, {from: 12.0, cx: 900, cy: 880, z: 2.6},
    {from: 14.6, cx: 900, cy: 900, z: 3.4, push: 0.05}, {from: 17.4, cx: 950, cy: 860, z: 2.2}, {from: 18.4, cx: 1000, cy: 860, z: 2.8, push: 0.04}, {from: 22.6, cx: 800, cy: 820, z: 2.4}, {from: 26.2, cx: 1000, cy: 860, z: 3.0, push: 0.06}, {from: 29.8, cx: 1000, cy: 820, z: 2.6}, {from: 32.0, cx: 800, cy: 680, z: 1.1}], lt);
  const paddle = at(lt, 5.6, 9.0) ? Math.sin(lt * 30) : 0;
  const inWater = lt > 12.4;
  const sinkK = iv(lt, [13.4, 15.6], [0, 1]);
  const cocoUp = iv(lt, [16.8, 18.0], [1, 0.3]);
  const rides = lt > 18.0;
  return (
    <Pond t={t} cam={cam}>
      <Jaya x={lt < 12 ? 560 : 760} y={lt < 12 ? GG : RW + 30} scale={0.55} t={tc} swim={lt < 12 ? 0 : 0.55} mood={at(lt, 22, 26) ? 'happy' : 'cool'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      {lt > 16.6 && <Coco x={1000} y={RW - 10} scale={0.55} flip t={tc} swim={cocoUp} mood={lt > 26 ? 'shy' : 'happy'} mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />}
      {!inWater ? <Squash x={LB.z} y={GG} amount={Math.abs(paddle) * 0.06}><Zip x={LB.z} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(paddle !== 0 && Math.floor(lt * 8) % 2 === 0, 'wave')} autoBlink /></Squash>
        : rides ? <Zip x={1010} y={RW - 50} scale={0.5} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 29 ? 'angry' : 'up'} autoBlink />
        : <SwimZip x={900} y={RW + 50} t={t} tc={tc} pf={pf} brow="worried" shock={1} sink={sinkK * 150} />}
      {at(lt, 13.4, 16.6) && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 1.4 + i / 3) % 1; return <circle key={i} cx={900 + Math.sin(i * 3) * 20} cy={RW - k * 80} r={8 + k * 6} fill="none" stroke="#9CC3D5" strokeWidth={3} opacity={1 - k} />; })}</Svg>}
      <TurtelFront x={LB.t + 60} y={GG} scale={0.6} t={tc} brow={at(lt, 13, 18) ? 'worried' : 'happy'} shock={at(lt, 16.8, 18.4) ? 0.7 : 0} autoBlink />
      <Mango x={LB.m - 60} y={GG} scale={0.6} t={tc} brow="happy" autoBlink />
      {at(lt, 22.4, 25) && <Svg>{[0, 1, 2].map((i) => <text key={i} x={1060 + i * 30} y={RW - 160 - i * 14} fontSize={30} fill={C.brick} stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke">♥</text>)}</Svg>}
    </Pond>
  );
};

// ---------- LESSON 3: Ellie's kiddy pool + floating Snooze ----------
const KP = 260;
const Lesson3: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 200, cy: 780, z: 2.0}, {from: 0.8, cx: 120, cy: 760, z: 2.4, push: 0.04}, {from: 4.4, cx: KP, cy: 860, z: 3.0}, {from: 8.6, cx: KP, cy: 840, z: 3.4, push: 0.07},
    {from: 10.6, cx: 600, cy: 720, z: 1.3}, {from: 12.4, cx: 1100, cy: 880, z: 2.6, push: 0.04}, {from: 16.0, cx: 1100, cy: 860, z: 3.2, push: 0.05}, {from: 20.4, cx: 700, cy: 720, z: 1.2}, {from: 22.0, cx: KP, cy: 840, z: 3.2, push: 0.07}, {from: 25.4, cx: 600, cy: 700, z: 1.2}], lt);
  const fill = iv(lt, [0.6, 3.0], [0, 1]);
  const spray = at(lt, 0.6, 3.0);
  return (
    <Pond t={t} cam={cam}>
      <Puddle x={KP} k={fill} />
      <Ellie x={-60} y={GG} scale={0.55} t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(lt < 4, 'point')} autoBlink />
      {spray && <Svg>{Array.from({length: 7}).map((_, i) => { const k = ((lt * 2 + i / 7) % 1); return <circle key={i} cx={lerp(160, KP, k)} cy={GG - 130 + Math.sin(k * Math.PI) * -60 + k * 120} r={8} fill="#9CC3D5" />; })}</Svg>}
      <Zip x={KP} y={GG + 16} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" shock={at(lt, 8.6, 10.6) ? 1 : 0} autoBlink />
      <Puddle x={KP} k={fill * 0.7} front />
      {at(lt, 8.6, 10.6) && <Sweat x={KP + 40} y={GG - 200} t={t} />}
      <Snooze x={1100 + Math.sin(t * 0.6) * 30} y={RW + 14} scale={0.5} t={tc} />
      {lt > 11 && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={1180 + k * 60} y={RW - 60 - k * 100} fontSize={34 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
      <Mango x={500} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 12.6, 15), 'point')} autoBlink />
      <Pip x={600} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Jaya x={760} y={RW + 30} scale={0.55} flip t={tc} swim={0.55} mood="cool" autoBlink />
    </Pond>
  );
};

// ---------- LOW: sunset on the bank ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 420, cy: 790, z: 2.8, push: 0.04}, {from: 5.0, cx: 420, cy: 780, z: 3.2, push: 0.05}, {from: 9.8, cx: 500, cy: 740, z: 1.6}, {from: 14.6, cx: 620, cy: 780, z: 2.6, push: 0.04}, {from: 19.0, cx: 620, cy: 760, z: 3.0, push: 0.05}, {from: 24.2, cx: 420, cy: 790, z: 3.0, push: 0.06}], lt);
  const close = at(lt, 19.0, 24.2);
  return (
    <Pond t={t} cam={cam} eve={1} front={close ? <JayaFront x={620} y={GG} scale={0.55} t={tc} mood="happy" viseme={visemeAt(words, 'jaya', t)} autoBlink /> : undefined}>
      <Zip x={420} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 24 ? 'up' : 'sad'} lookY={lt < 14 ? 0.6 : 0} look={lt > 14 ? 1 : 0} autoBlink />
      {lt < 14 && <Svg>{[0, 1].map((i) => <path key={i} d={`M ${460 + i * 24} ${GG - 120 + ((t * 120 + i * 40) % 70)} c 5 8 5 13 0 16 c -5 -3 -5 -8 0 -16 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
      {!close && <Jaya x={lt < 14 ? 900 : 640} y={GG} scale={0.55} flip t={tc} walking={at(lt, 12, 14)} mood="happy" mouth={mouthOf('jaya', t, pf)} autoBlink />}
    </Pond>
  );
};

// ---------- SOLUTION: calm, then kick ----------
const Solution: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 800, cy: 860, z: 2.6, push: 0.04}, {from: 6.6, cx: 1000, cy: 880, z: 2.6}, {from: 11.6, cx: 860, cy: 880, z: 3.0, push: 0.04}, {from: 17.6, cx: 860, cy: 880, z: 3.4, push: 0.06},
    {from: 21.8, cx: 1000, cy: 860, z: 2.2, dx: 200}, {from: 25.4, cx: 1150, cy: 870, z: 2.8, push: 0.05}, {from: 29.6, cx: 1000, cy: 720, z: 1.2}], lt);
  const lie = lt > 11.6 && lt < 21.8;
  const zx = lt < 21.8 ? 860 : lerp(860, 1300, (lt - 21.8) / 10);
  return (
    <Pond t={t} cam={cam} eve={0.5}>
      <Jaya x={720} y={RW + 30} scale={0.55} t={tc} swim={0.55} mood="happy" mouth={mouthOf('jaya', t, pf)} autoBlink />
      <Turtel x={zx + 200} y={RW + 50} scale={0.36} t={tc} mouth={mouthOf('turtel', t, pf)} autoBlink />
      <SwimZip x={zx} y={RW + 50} t={t} tc={tc} pf={pf} brow={lt > 17 ? 'happy' : 'worried'} lie={lie} />
      {lt > 25.4 && <Svg>{[0, 1, 2].map((i) => <text key={i} x={zx - 60 + i * 50} y={RW - 180 - i * 12} fontSize={36} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">✦</text>)}</Svg>}
    </Pond>
  );
};

// ---------- PAYOFF: the pool party ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 900, cy: 600, z: 1.0}, {from: 0.8, cx: 560, cy: 720, z: 2.6, push: 0.04}, {from: 4.4, cx: 300, cy: 760, z: 2.4}, {from: 6.0, cx: 1000, cy: 760, z: 1.5}, {from: 9.0, cx: 100, cy: 720, z: 2.2},
    {from: 11.4, cx: 900, cy: 700, z: 1.3}, {from: 13.6, cx: 1000, cy: 870, z: 2.6, dx: 200}, {from: 18.4, cx: 1250, cy: 870, z: 2.6}, {from: 22.0, cx: 1500, cy: 860, z: 2.6, push: 0.04}, {from: 26.4, cx: 1700, cy: 780, z: 2.6, push: 0.05}, {from: 30.0, cx: 900, cy: 600, z: 1.0}], lt);
  const mj = jump(lt, {t0: 5.2, dur: 0.9, from: [300, GG], to: [850, RW + 40], h: 320});
  const mangoIn = lt > 6.1;
  const zx = lerp(700, 1400, (lt - 13.6) / 12);
  const pipSlide = at(lt, 9.2, 11.0) ? iv(lt, [9.2, 11.0], [0, 1]) : lt > 11 ? 1 : 0;
  return (
    <Pond t={t} cam={cam} party shake={at(lt, 6.1, 6.6) ? Math.sin(t * 90) * 8 : 0} front={<>{at(lt, 6.1, 7.2) && <Splash x={850} y={RW} k={(lt - 6.1) / 1.1} s={1.4} />}{at(lt, 10.4, 11.4) && <Splash x={700} y={RW} k={(lt - 10.4) / 1.0} />}</>}>
      <Ellie x={60} y={GG} scale={0.55} t={tc} talking={talking('ellie', t)} brow="happy" gesture="wave" earFlap={at(lt, 9, 11) ? 1 : 0} autoBlink />
      {pipSlide > 0 && pipSlide < 1 && <Pip x={lerp(225, 700, pipSlide)} y={lerp(GG - 240, RW, pipSlide)} scale={0.42} t={t} brow="happy" mouth={0.6} />}
      {pipSlide >= 1 && <Pip x={720} y={RW + 10} scale={0.42} t={t} flap={1} brow="happy" mouth={mouthOf('pip', t, pf)} />}
      {pipSlide <= 0 && <Pip x={460} y={GG - 230 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />}
      {lt < 5.2 ? <Mango x={300} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" autoBlink /> : !mangoIn ? <Rot x={mj.x} y={mj.y - 60} deg={(lt - 5.2) * 400}><Mango x={mj.x} y={mj.y} scale={0.6} t={tc} brow="happy" /></Rot> : <Mango x={850} y={RW + 90} scale={0.6} t={tc} brow="happy" laugh autoBlink />}
      {lt > 13 ? <SwimZip x={zx} y={RW + 50} t={t} tc={tc} pf={pf} brow="happy" /> : <Zip x={540} y={GG} scale={0.55} t={tc} brow="happy" autoBlink />}
      <Turtel x={zx - 180} y={RW + 50} scale={0.36} t={tc} mouth={mouthOf('turtel', t, pf)} autoBlink />
      <Coco x={1500} y={RW - 10} scale={0.55} flip t={tc} swim={0.3} mood="happy" mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />
      <Jaya x={1720} y={GG} scale={0.55} flip t={tc} mood="happy" mouth={mouthOf('jaya', t, pf)} autoBlink />
      <Snooze x={1180} y={RW + 14} scale={0.5} t={tc} />
    </Pond>
  );
};

// ---------- BUTTON: speedboat Zip ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 700, cy: 860, z: 2.8, push: 0.04}, {from: 5.2, cx: 460, cy: 740, z: 2.6}, {from: 6.2, cx: 1000, cy: 760, z: 1.2}, {from: 9.0, cx: 1720, cy: 780, z: 2.8, push: 0.06}, {from: 12.0, cx: 1000, cy: 640, z: 1.0}], lt);
  const go = lt > 6.4;
  const zx = !go ? 700 : 700 + (lt - 6.4) * 900;
  return (
    <Pond t={t} cam={cam} party shake={at(lt, 6.4, 7.0) ? Math.sin(t * 90) * 6 : 0} front={go && zx < 2400 ? <><Splash x={zx - 120} y={RW} k={((lt - 6.4) * 3) % 1} s={0.8} /><Speed x={zx - 60} y={RW - 20} dir={1} s={1} /></> : undefined}>
      <SwimZip x={Math.min(zx, 2600)} y={RW + 50} t={t} tc={tc} pf={pf} brow={go ? 'angry' : 'happy'} />
      <Pip x={460} y={GG - 230} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" autoBlink />
      <Jaya x={1720} y={GG} scale={0.55} flip t={tc} mood={lt > 8 ? 'smug' : 'cool'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      {lt > 7.6 && <Sweat x={1760} y={GG - 220} t={t} />}
      <Coco x={1400} y={RW - 10} scale={0.55} flip t={tc} swim={0.3} mood={go ? 'shock' : 'happy'} autoBlink />
    </Pond>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="The Jungle Olympics 🏅" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, meet: Meet, lesson1: Lesson1, lesson2: Lesson2, lesson3: Lesson3, low: Low, solution: Solution, payoff: Payoff, button: Button, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const JayaEpisode: React.FC = () => {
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
      {sc.id === 'cold' && lt > 0.8 && lt < 3.8 && <Tag text="A CAT THAT LOVES WATER?! 🐆" lt={lt} t0={0.8} />}
      {sc.id === 'payoff' && lt < 1.0 && <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><span style={{background: C.cream, padding: '14px 44px', fontFamily: F, fontWeight: 800, fontSize: 96, color: C.charcoal, transform: `scale(${pop(lt, 0, 0.3)}) rotate(-3deg)`}}>PARTY DAY 🎉</span></AbsoluteFill>}
      {sc.id === 'button' && lt > 11.6 && <Tag text="Tag a friend who's scared of water 🌊" lt={lt} t0={11.6} size={60} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: Jaya diving into the pond, Zip in floaties shocked. Text top-left.
export const JayaEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Pond t={t} cam={{cx: 1000, cy: 780, z: 2.2}} front={<Splash x={1180} y={RW} k={0.3} s={1.2} />}>
        <Jaya x={1180} y={RW - 160} scale={0.62} t={t} dive={1} mood="happy" mouth={0.6} />
        <SwimZip x={760} y={RW + 50} t={t} tc={t} pf={0} brow="worried" shock={1} floaties />
      </Pond>
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 116, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>CATS SWIM?!</span></div>
      <div style={{position: 'absolute', right: 60, bottom: 60}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 76, padding: '6px 30px', transform: 'rotate(2deg)'}}>NEW FRIEND 🐆</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
