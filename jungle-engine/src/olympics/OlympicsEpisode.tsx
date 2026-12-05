// Fri 11 Dec main episode (5:00, 1920x1080): "The Jungle Olympics". Pairs with the Short "Snooze's Gold-Medal Event".
// Places: the stadium (day / evening), the forest race track, the vine gym, the swimming pond, the night track + intro/end screen.
// Fact (2 sources): sloths are good swimmers, about three times faster in water than on land (Guinness World Records 2018; National Geographic).
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Coco} from '../cast/Coco';
import {Jaya} from '../cast/Jaya';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Rot, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {Floor, FG, GG, Garden, LeafG} from '../ants/AntEpisode';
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
export const Medal: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = C.mustard}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}><path d="M -16 -40 L 0 0 L 16 -40" stroke={C.brick} strokeWidth={8} fill="none" /><circle cx={0} cy={8} r={16} fill={c} stroke={C.charcoal} strokeWidth={3} /><path d="M -5 8 l 4 4 l 7 -8" stroke={C.charcoal} strokeWidth={2.5} fill="none" /></g></Svg>
);
const Mic: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(-20)`} filter={pf_()}><rect x={-5} y={0} width={10} height={44} rx={4} fill="#2B2B2B" /><circle cx={0} cy={-6} r={12} fill="#9E9A8E" stroke={C.charcoal} strokeWidth={2.5} /></g></Svg>
);
const Podium: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g filter={pf_()}>
    {[[-200, 70, '#C0C0C0', '2'], [0, 120, C.mustard, '1'], [200, 50, '#C8763D', '3']].map(([dx, h, c, n], i) => <g key={i}><rect x={x + (dx as number) - 90} y={y - (h as number)} width={180} height={h as number} fill={c as string} stroke={C.charcoal} strokeWidth={3} /><text x={x + (dx as number)} y={y - (h as number) + 40} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={C.charcoal}>{n}</text></g>)}
  </g></Svg>
);
const FinishBanner: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g filter={pf_()}><rect x={x - 160} y={y - 300} width={12} height={300} fill="#6A4A30" /><rect x={x + 148} y={y - 300} width={12} height={300} fill="#6A4A30" />
    <rect x={x - 160} y={y - 320} width={320} height={60} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} />
    {Array.from({length: 16}).map((_, i) => <rect key={i} x={x - 160 + (i % 8) * 40} y={y - 320 + Math.floor(i / 8) * 30} width={20} height={30} fill={C.charcoal} transform={`translate(${Math.floor(i / 8) ? 20 : 0} 0)`} />)}
    <rect x={x - 4} y={y - 4} width={8} height={8} fill="none" /><path d={`M ${x - 160} ${y} L ${x + 160} ${y}`} stroke="#FBF7EE" strokeWidth={8} /></g></Svg>
);
const Log: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 360}) => (
  <Svg><g filter={pf_()}><rect x={x - w / 2} y={y - 40} width={w} height={40} rx={20} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={x + w / 2} cy={y - 20} rx={14} ry={20} fill="#C49A6C" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
);
const Confetti: React.FC<{t: number; x?: number; n?: number}> = ({t, x = 1000, n = 30}) => (
  <Svg>{Array.from({length: n}).map((_, i) => { const px = x - 900 + ((i * 137) % 1800) + Math.sin(t * 2 + i) * 30, py = ((t * (120 + (i % 5) * 30) + i * 97) % 1100) - 100; return <rect key={i} x={px} y={py} width={14} height={8} fill={[C.brick, C.mustard, '#9BC48A', '#9CC3D5'][i % 4]} transform={`rotate(${t * 200 + i * 40} ${px} ${py})`} />; })}</Svg>
);
const Waves: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg>{[0, 1, 2].map((i) => { const k = (t * 1.6 + i / 3) % 1; return <path key={i} d={`M ${x + 40 + k * 160} ${y - 60 - k * 60} q ${30 + k * 40} ${40 + k * 40} 0 ${90 + k * 100}`} stroke={C.brick} strokeWidth={6} fill="none" opacity={1 - k} />; })}</Svg>
);

// ======================= PLACES =======================
const PX = 1100; // podium
const Stadium: React.FC<{t: number; cam: any; eve?: number; shake?: number; children: React.ReactNode}> = ({t, cam, eve = 0, shake = 0, children}) => (
  <Garden t={t} cam={cam} eve={eve} shake={shake}>
    <Bunting x0={100} x1={2100} y={380} t={t} />
    <Svg><g filter={pf_()}><rect x={1700} y={GG - 430} width={240} height={160} rx={10} fill={C.brick} stroke={C.charcoal} strokeWidth={4} /><text x={1820} y={GG - 370} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill="#FBF7EE">JUNGLE</text><text x={1820} y={GG - 325} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={C.mustard}>OLYMPICS</text><rect x={1810} y={GG - 270} width={20} height={270} fill="#6A4A30" /></g></Svg>
    {children}
  </Garden>
);

// ======================= SCENES =======================
const HX = 380; // host Turtel
const POS = {z: 640, m: 820, e: 1020, p: 1210, j: 1400, c: 1640};
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1000, cy: 600, z: 1.0}, {from: 0.6, cx: HX + 40, cy: 780, z: 2.6, push: 0.05}, {from: 3.8, cx: POS.z, cy: 790, z: 3.0, push: 0.05}, {from: 6.4, cx: 1820, cy: 560, z: 2.6, push: 0.04}, {from: 9.0, cx: 1000, cy: 600, z: 1.0}], lt);
  const zh = hops(lt, {speed: 3.4, h: 34});
  return (
    <Stadium t={t} cam={cam}>
      <Svg><path d={`M 1700 ${GG - 430} L 1500 ${GG - 430}`} stroke="#6A4A30" strokeWidth={18} /></Svg>
      <Snooze x={1620} y={GG - 430} scale={0.45} t={tc} mouth={mouthOf('snooze', t, pf)} />
      <TurtelFront x={HX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 0.6, 3.2), 'wave')} autoBlink />
      <Mic x={HX + 70} y={GG - 170} />
      <Squash x={POS.z} y={GG} amount={zh.squash}><Zip x={POS.z} y={GG + zh.y} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 3.8, 6), 'thumbsUp')} earLag={zh.y < -10 ? 30 : 0} autoBlink /></Squash>
      <Mango x={POS.m} y={GG} scale={0.6} t={tc} brow="happy" autoBlink />
      <Ellie x={POS.e} y={GG} scale={0.5} t={tc} brow="happy" autoBlink />
      <Pip x={POS.p} y={GG - 230 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} brow="happy" autoBlink />
      <Jaya x={POS.j} y={GG} scale={0.5} flip t={tc} mood="cool" autoBlink />
      <Confetti t={t} />
    </Stadium>
  );
};

const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: HX + 40, cy: 780, z: 2.6, push: 0.04}, {from: 4.6, cx: POS.p, cy: 720, z: 2.8}, {from: 8.4, cx: POS.m, cy: 790, z: 2.8, push: 0.04}, {from: 12.4, cx: POS.e, cy: 760, z: 2.6},
    {from: 15.4, cx: POS.j, cy: 780, z: 2.8, push: 0.04}, {from: 18.2, cx: POS.c, cy: 800, z: 2.6, push: 0.05}, {from: 22.4, cx: POS.z, cy: 790, z: 3.0, push: 0.06}, {from: 25.6, cx: 1000, cy: 600, z: 1.0}], lt);
  return (
    <Stadium t={t} cam={cam}>
      <TurtelFront x={HX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" autoBlink />
      <Mic x={HX + 70} y={GG - 170} />
      <Zip x={POS.z} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 22.6, 25), 'thumbsUp')} autoBlink />
      <Mango x={POS.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 8.6, 11), 'point')} autoBlink />
      <Ellie x={POS.e} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(at(lt, 12.6, 14.6), 'wave')} autoBlink />
      <Pip x={POS.p} y={GG - 230 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 4.8, 7), 'wave')} autoBlink />
      <Jaya x={POS.j} y={GG} scale={0.5} flip t={tc} mood="cool" mouth={mouthOf('jaya', t, pf)} autoBlink />
      <Coco x={POS.c} y={GG} scale={0.45} flip t={tc} mood="shy" mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />
    </Stadium>
  );
};

// ---------- EVENT 1: SPRINT (forest track) ----------
const FIN = 1700, ST = 260;
const Sprint: React.FC<P> = ({t, lt, tc, pf}) => {
  const zx = lt < 7.0 ? ST + 40 : lt < 7.6 ? lerp(ST + 40, FIN + 120, (lt - 7.0) / 0.6) : FIN + 120;
  const mx = lt < 7.0 ? ST - 80 : lerp(ST - 80, 1100, (lt - 7.0) / 12);
  const ex = lt < 7.0 ? ST - 200 : lerp(ST - 200, 800, (lt - 7.0) / 14);
  const tx = lt < 7.0 ? ST - 330 : ST - 330 + (lt - 7.0) * 6;
  const cam = shotAt([{from: 0, cx: 900, cy: 720, z: 1.1}, {from: 0.8, cx: ST - 200, cy: 790, z: 2.4, push: 0.04}, {from: 5.0, cx: ST - 60, cy: 820, z: 2.8, push: 0.05}, {from: 7.0, cx: 1000, cy: 760, z: 1.2},
    {from: 9.0, cx: FIN, cy: 700, z: 2.4}, {from: 12.4, cx: FIN + 120, cy: 800, z: 2.8, push: 0.05}, {from: 16.8, cx: 1100, cy: 800, z: 2.6}, {from: 19.4, cx: 800, cy: 760, z: 2.4}, {from: 21.4, cx: 700, cy: 700, z: 1.2},
    {from: 23.4, cx: ST - 300, cy: 820, z: 3.0, push: 0.06}, {from: 28.2, cx: FIN, cy: 700, z: 2.6}, {from: 31.4, cx: 900, cy: 720, z: 1.0}], lt);
  return (
    <Floor t={t} cam={cam} shake={at(lt, 7.0, 7.4) ? Math.sin(t * 90) * 6 : 0}>
      <Svg><rect x={ST + 100} y={FG - 4} width={8} height={10} fill="#FBF7EE" /><path d={`M ${ST + 104} ${FG + 2} L ${ST + 104} ${FG + 120}`} stroke="#FBF7EE" strokeWidth={8} /></Svg>
      <FinishBanner x={FIN} y={FG} />
      <Pip x={FIN} y={FG - 330} scale={0.42} t={t} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 9.2, 11.6) || at(lt, 28.4, 30.6), 'point')} autoBlink />
      <Turtel x={tx} y={FG} scale={0.36} t={tc} walking={lt > 7.0} stepFrame={pf} mouth={mouthOf('turtel', t, pf)} autoBlink />
      <Ellie x={ex} y={FG} scale={0.45} t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
      <Mango x={mx} y={FG + (lt > 7 ? hops(lt, {speed: 3, h: 24}).y : 0)} scale={0.55} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 16 ? 'up' : 'angry'} look={lt > 16.8 ? -1 : 0} autoBlink />
      <Zip x={zx} y={FG} scale={0.55} flip={lt > 12 && lt < 14} t={tc} running={at(lt, 7.0, 7.6)} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 12.4, 15), 'thumbsUp')} earLag={at(lt, 7, 7.6) ? 30 : 0} autoBlink />
      {at(lt, 7.0, 7.8) && <Speed x={zx - 40} y={FG - 80} dir={1} s={1} />}
      {lt > 7.6 && lt < 16 && <Medal x={FIN + 150} y={FG - 75} s={0.9} />}
      {at(lt, 7.2, 8.4) && <Bang x={FIN} y={FG - 500} k={(lt - 7.2) / 1.2} text="1.0 SEC!" />}
    </Floor>
  );
};

// ---------- EVENT 2: WEIGHTLIFTING (stadium) ----------
const Lifting: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: HX + 40, cy: 780, z: 2.6}, {from: 3.8, cx: 1000, cy: 720, z: 1.6}, {from: 7.4, cx: POS.m - 60, cy: 790, z: 2.8, push: 0.05}, {from: 10.2, cx: 1000, cy: 640, z: 1.4},
    {from: 13.2, cx: 1000, cy: 560, z: 2.0}, {from: 15.2, cx: 1000, cy: 520, z: 2.6, push: 0.04}, {from: 18.8, cx: 1450, cy: 820, z: 2.4}, {from: 21.8, cx: 1450, cy: 860, z: 3.6, push: 0.05}, {from: 24.8, cx: 1450, cy: 820, z: 3.0, push: 0.06}, {from: 27.6, cx: 1000, cy: 640, z: 1.1}], lt);
  const lift = iv(lt, [4.6, 6.4], [0, 1]) * (lt < 8.6 ? 1 : 0) + iv(lt, [11.2, 13.2], [0, 1]) * (lt > 10.6 && lt < 18.4 ? 1 : 0);
  const crew = lt > 10.6 && lt < 18.4;
  const ly = GG - 40 - lift * 200;
  const wob = crew ? Math.sin(lt * 6) * 8 : 0;
  return (
    <Stadium t={t} cam={cam} shake={at(lt, 13.0, 13.6) ? Math.sin(t * 90) * 8 : 0}>
      <TurtelFront x={HX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={crew ? 'up' : 'happy'} autoBlink />
      <Mic x={HX + 70} y={GG - 170} />
      <Ellie x={1000} y={GG} scale={0.55} t={tc} talking={talking('ellie', t)} brow={lift > 0.5 ? 'angry' : 'happy'} gesture={gest(lift > 0.2, 'wave')} earFlap={lift > 0.9 ? 1 : 0} autoBlink />
      <Rot x={1100} y={ly} deg={wob}>
        <Log x={1100} y={ly} />
        {crew && <><Mango x={1000} y={ly - 40} scale={0.45} t={tc} brow="worried" shock={1} autoBlink /><Zip x={1180} y={ly - 40} scale={0.42} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" shock={1} autoBlink /><Pip x={1260} y={ly - 40} scale={0.34} flip t={t} brow="up" autoBlink /></>}
      </Rot>
      {!crew && <Mango x={POS.m - 60} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 7 ? 'up' : 'happy'} gesture={gest(at(lt, 7.6, 9.6), 'shrug')} autoBlink />}
      {!crew && lt < 10.6 && <Zip x={POS.z - 120} y={GG} scale={0.5} t={tc} brow="happy" autoBlink />}
      <Coco x={1450} y={GG} scale={0.5} flip t={tc} mood={lt > 24 ? 'shy' : 'happy'} mouth={at(lt, 21, 24) ? 0.2 : mouthOf('coco', t, pf) * 0.6} autoBlink />
      {at(lt, 21, 30) && <Svg><circle cx={1450 - 170} cy={GG - 70 - (lt > 22 ? 10 : 0)} r={7} fill="#9E9A8E" stroke={C.charcoal} strokeWidth={2} /></Svg>}
      {lt > 28 && <Medal x={1080} y={GG - 120} s={1} />}
    </Stadium>
  );
};

// ---------- EVENT 3: VINE GYMNASTICS (forest) ----------
const VX = 900, VY = -100;
const swingPos = (k: number, len = 760) => { const a = lerp(-55, 55, k) * Math.PI / 180; return {x: VX + Math.sin(a) * len, y: VY + Math.cos(a) * len}; };
const Gym: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 500, cy: 790, z: 2.6}, {from: 4.6, cx: 900, cy: 600, z: 1.1}, {from: 7.2, cx: 1500, cy: 800, z: 2.6, push: 0.05}, {from: 9.6, cx: 400, cy: 720, z: 2.8},
    {from: 13.2, cx: 500, cy: 800, z: 2.8}, {from: 15.2, cx: 900, cy: 600, z: 1.0}, {from: 18.4, cx: 1820, cy: 820, z: 2.4}, {from: 20.6, cx: 1500, cy: 800, z: 2.6, push: 0.04}, {from: 24.4, cx: 1820, cy: 820, z: 3.0, push: 0.06}, {from: 28.0, cx: 500, cy: 790, z: 2.6, push: 0.04}, {from: 30.4, cx: 900, cy: 600, z: 1.0}], lt);
  const mk = iv(lt, [4.6, 6.6], [0, 1]);
  const mp = lt < 4.6 ? {x: 500, y: FG} : lt < 6.6 ? swingPos(mk) : lt < 7.2 ? {x: lerp(swingPos(1).x, 1500, (lt - 6.6) / 0.6), y: lerp(swingPos(1).y, FG, (lt - 6.6) / 0.6) - Math.sin(((lt - 6.6) / 0.6) * Math.PI) * 200} : {x: 1500, y: FG};
  const flipDeg = at(lt, 6.6, 7.2) ? ((lt - 6.6) / 0.6) * 360 : 0;
  const zk = (lt - 15.2) / 3.2;
  const zp = lt < 15.2 ? {x: 640, y: FG} : lt < 18.4 ? swingPos(0.5 + Math.sin(zk * Math.PI * 4) * 0.5) : lt < 19.4 ? {x: lerp(swingPos(1).x, 1820, (lt - 18.4)), y: lerp(swingPos(1).y, FG - 60, lt - 18.4) - Math.sin((lt - 18.4) * Math.PI) * 300} : {x: 1820, y: FG - 40 + (lt > 24.2 ? -40 : 0)};
  return (
    <Floor t={t} cam={cam} shake={at(lt, 19.4, 19.8) ? Math.sin(t * 90) * 8 : 0}>
      <Svg><path d={`M ${VX} ${VY} L ${lt > 4.6 && lt < 6.6 ? mp.x : lt > 15.2 && lt < 18.4 ? zp.x : VX + Math.sin(t) * 30} ${lt > 4.6 && lt < 6.6 ? mp.y - 120 : lt > 15.2 && lt < 18.4 ? zp.y - 120 : VY + 640}`} stroke="#3F7D5A" strokeWidth={12} /></Svg>
      <Pip x={400} y={FG - 220 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 9.8, 12), 'wave')} autoBlink />
      <TurtelFront x={260} y={FG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" autoBlink />
      <Rot x={mp.x} y={mp.y - 60} deg={flipDeg}><Mango x={mp.x} y={mp.y} scale={0.55} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 7.2, 9.6), 'thumbsUp')} autoBlink /></Rot>
      {lt < 24.2 && lt > 19.4 ? null : <Rot x={zp.x} y={zp.y - 60} deg={at(lt, 15.2, 19.4) ? (lt - 15.2) * 500 : 0}><Zip x={zp.x} y={zp.y} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 18 ? 'worried' : 'happy'} shock={at(lt, 17.6, 19.4) ? 1 : 0} earLag={at(lt, 15.2, 19.4) ? 30 : 0} autoBlink /></Rot>}
      {lt > 24.2 && <Svg><g filter={pf_()}><LeafG x={1800} y={FG - 210} s={0.6} rot={-30} /><LeafG x={1850} y={FG - 220} s={0.5} rot={40} /></g></Svg>}
      {lt > 24.2 && <Stars x={1830} y={FG - 260} t={t} r={40} />}
      {at(lt, 19.4, 20.4) && <Puff x={1820} y={FG - 60} k={(lt - 19.4) / 1.0} color="#7FB07A" />}
      {at(lt, 7.2, 8.2) && <Bang x={1500} y={FG - 420} k={(lt - 7.2) / 1.0} text="TA-DA!" />}
      {at(lt, 9.6, 12) && <Svg>{[0, 1, 2].map((i) => <g key={i}><rect x={300 + i * 110} y={FG - 520} width={90} height={70} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /><text x={345 + i * 110} y={FG - 470} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.brick}>10</text></g>)}</Svg>}
      {lt > 28 && <Medal x={1500} y={FG - 55} s={0.9} />}
    </Floor>
  );
};

// ---------- EVENT 4: SWIMMING (pond) ----------
const SW0 = 680, SWF = 1560;
const Swim: React.FC<P> = ({t, lt, tc, pf}) => {
  const go = lt > 12.6;
  const k = go ? lt - 12.6 : 0;
  const jx = lerp(SW0, 1380, k / 20), cx = lerp(SW0 - 40, 1300, k / 20), zx = lerp(SW0 - 80, 900, k / 24);
  const sx = lt < 20.6 ? 0 : lerp(800, SWF + 60, (lt - 21.2) / 7.6);
  const fall = jump(lt, {t0: 20.4, dur: 0.8, from: [800, 560], to: [800, RW + 20], h: -20});
  const cam = shotAt([{from: 0, cx: 520, cy: 780, z: 2.6}, {from: 4.4, cx: SW0, cy: 860, z: 2.4}, {from: 8.6, cx: SW0 - 80, cy: 880, z: 3.0, push: 0.05}, {from: 12.0, cx: 1000, cy: 720, z: 1.2},
    {from: 15.4, cx: 1000, cy: 860, z: 2.0, dx: 200}, {from: 19.6, cx: 800, cy: 640, z: 1.6}, {from: 21.4, cx: 900, cy: 860, z: 2.4, dx: 300}, {from: 23.4, cx: 300, cy: 760, z: 2.4}, {from: 25.6, cx: 1200, cy: 880, z: 2.4, dx: 300},
    {from: 30.8, cx: 1380, cy: 860, z: 2.8, push: 0.04}, {from: 33.6, cx: SWF, cy: 820, z: 2.6, push: 0.05}, {from: 35.4, cx: 1000, cy: 640, z: 1.0}], lt);
  return (
    <RiverPlace t={t} cam={cam} front={<><WaterFront x0={600} x1={1640} t={t} />{at(lt, 21.2, 22.2) && <Puff x={800} y={RW} k={(lt - 21.2) / 1.0} color="#9CC3D5" r={40} />}{lt > 21.4 && lt < 28.8 && <Speed x={sx - 40} y={RW - 20} dir={1} s={0.9} />}</>}>
      <Svg><g filter={pf_()}><path d={`M 700 560 L 1000 540`} stroke="#6A4A30" strokeWidth={18} /><rect x={980} y={500} width={60} height={500} fill="#6A4A30" /><circle cx={1010} cy={460} r={120} fill="#4E8A60" /></g><rect x={SWF} y={RW - 120} width={10} height={140} fill={C.brick} /></Svg>
      {lt < 20.4 && <Snooze x={800} y={560} scale={0.45} t={tc} />}
      {at(lt, 20.4, 21.2) && <Snooze x={fall.x} y={fall.y} scale={0.45} t={tc} awake={0.3} />}
      {lt >= 21.2 && <Snooze x={sx} y={RW + 16} scale={0.5} t={tc} mouth={mouthOf('snooze', t, pf)} />}
      <Jaya x={go ? jx : SW0} y={go ? RW + 30 : GG} scale={0.5} t={tc} swim={go ? 0.55 : 0} mood={lt > 26 ? 'shock' : 'cool'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      <Coco x={go ? cx : SW0 - 40} y={RW - 10} scale={0.45} t={tc} swim={0.35} mood={lt > 26 ? 'shock' : 'happy'} mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />
      {go ? <Zip x={zx} y={RW + 60} scale={0.5} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" autoBlink /> : <Zip x={SW0 - 120} y={GG} scale={0.5} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" autoBlink />}
      <TurtelFront x={300} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 33 ? 'up' : 'happy'} shock={lt > 34 ? 0.7 : 0} autoBlink />
      <Mic x={370} y={GG - 170} />
      <Ellie x={120} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="up" gesture={gest(at(lt, 23.4, 25.6), 'point')} autoBlink />
      <Pip x={440} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 20 ? 'up' : 'happy'} gesture={gest(at(lt, 20.6, 23), 'point')} autoBlink />
      {at(lt, 28.8, 30.0) && <Bang x={SWF} y={RW - 300} k={(lt - 28.8) / 1.2} text="WINNER!" />}
      {lt > 30 && <Medal x={SWF + 80} y={RW - 50} s={0.9} />}
    </RiverPlace>
  );
};

// ---------- LOW: Pip has no medal (evening) ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: POS.p, cy: 760, z: 3.0, push: 0.04}, {from: 5.0, cx: POS.p, cy: 740, z: 3.4, push: 0.05}, {from: 10.0, cx: POS.z, cy: 790, z: 2.8}, {from: 12.6, cx: POS.p, cy: 760, z: 3.0}, {from: 16.6, cx: POS.e, cy: 760, z: 2.6}, {from: 21.0, cx: POS.m, cy: 790, z: 2.8, push: 0.05}, {from: 25.0, cx: 1000, cy: 620, z: 1.0}], lt);
  return (
    <Stadium t={t} cam={cam} eve={1}>
      <Zip x={POS.z} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 10, 12), 'point')} autoBlink /><Medal x={POS.z + 20} y={GG - 75} s={0.8} />
      <Mango x={POS.m} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" autoBlink /><Medal x={POS.m + 10} y={GG - 50} s={0.8} />
      <Ellie x={POS.e} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="worried" autoBlink /><Medal x={POS.e - 10} y={GG - 110} s={0.8} />
      <Pip x={POS.p} y={GG} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow="sad" lookY={0.6} autoBlink />
      {lt < 10 && <Svg>{[0, 1].map((i) => <path key={i} d={`M ${POS.p + 20 + i * 18} ${GG - 150 + ((t * 120 + i * 40) % 70)} c 5 8 5 13 0 16 c -5 -3 -5 -8 0 -16 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
      <Jaya x={POS.j} y={GG} scale={0.5} flip t={tc} mood="sad" autoBlink />
    </Stadium>
  );
};

// ---------- SOLUTION: the cheering contest ----------
const Solution: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: HX + 40, cy: 780, z: 2.6, push: 0.04}, {from: 4.8, cx: POS.p, cy: 740, z: 3.0, push: 0.06}, {from: 7.0, cx: 1000, cy: 640, z: 1.3}, {from: 11.6, cx: POS.z, cy: 790, z: 3.0, push: 0.05},
    {from: 14.4, cx: POS.j, cy: 780, z: 2.8}, {from: 19.6, cx: HX + 40, cy: 780, z: 2.6}, {from: 21.4, cx: POS.p, cy: 720, z: 2.8, push: 0.05}, {from: 26.8, cx: 1820, cy: 560, z: 2.6}, {from: 29.6, cx: 1000, cy: 620, z: 1.0}], lt);
  const loud = at(lt, 7.0, 11.4);
  return (
    <Stadium t={t} cam={cam} shake={loud ? Math.sin(t * 60) * 5 : 0}>
      <Svg><path d={`M 1700 ${GG - 430} L 1500 ${GG - 430}`} stroke="#6A4A30" strokeWidth={18} /></Svg>
      <Snooze x={1620} y={GG - 430} scale={0.45} t={tc} mouth={mouthOf('snooze', t, pf)} awake={at(lt, 26.6, 29) ? 0.6 : 0} brow={at(lt, 26.6, 29) ? 'angry' : undefined} />
      <TurtelFront x={HX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" autoBlink />
      <Mic x={HX + 70} y={GG - 170} />
      <Zip x={POS.z} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="worried" gesture={gest(loud || at(lt, 11.6, 13.4), 'coverEyes')} autoBlink /><Medal x={POS.z + 20} y={GG - 75} s={0.8} />
      <Mango x={POS.m} y={GG} scale={0.6} t={tc} brow={loud ? 'worried' : 'happy'} autoBlink />
      <Ellie x={POS.e} y={GG} scale={0.5} t={tc} brow={loud ? 'worried' : 'happy'} earFlap={loud ? 1 : 0} autoBlink />
      <Pip x={POS.p} y={GG - (loud || lt > 23 ? 200 : 0) + Math.sin(t * 4) * 6} scale={0.46} flip t={t} flap={loud || lt > 23 ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow={loud ? 'angry' : 'happy'} gesture={gest(loud, 'wave')} autoBlink />
      {loud && <Waves x={POS.p} y={GG - 220} t={t} />}
      <Jaya x={POS.j} y={GG} scale={0.5} flip t={tc} mood={lt > 14 ? 'smug' : 'shock'} mouth={mouthOf('jaya', t, pf)} autoBlink />
      {lt > 19.6 && <Medal x={POS.p + 10} y={GG - (lt > 23 ? 200 : 0) - 45} s={0.8} />}
      {lt > 19.6 && lt < 24 && <Confetti t={t} />}
    </Stadium>
  );
};

// ---------- PAYOFF: medal ceremony ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1000, cy: 600, z: 1.0}, {from: 0.8, cx: HX + 40, cy: 780, z: 2.6}, {from: 4.8, cx: PX - 200, cy: 780, z: 2.8}, {from: 7.4, cx: PX, cy: 740, z: 2.8}, {from: 9.8, cx: PX + 200, cy: 790, z: 2.8},
    {from: 12.4, cx: PX + 330, cy: 760, z: 2.8, push: 0.05}, {from: 16.4, cx: PX, cy: 640, z: 1.6}, {from: 19.6, cx: PX, cy: 720, z: 3.0, push: 0.05}, {from: 22.4, cx: PX - 200, cy: 780, z: 2.8}, {from: 26.0, cx: 1640, cy: 800, z: 2.8, push: 0.04}, {from: 30.4, cx: 1500, cy: 780, z: 2.6}, {from: 32.6, cx: 1000, cy: 600, z: 1.0}], lt);
  return (
    <Stadium t={t} cam={cam}>
      <Podium x={PX} y={GG} />
      <TurtelFront x={HX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" autoBlink />
      <Mic x={HX + 70} y={GG - 170} />
      <Zip x={PX - 220} y={GG - 70} scale={0.5} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 5, 7), 'thumbsUp')} autoBlink /><Medal x={PX - 200} y={GG - 135} s={0.8} />
      <Ellie x={PX - 40} y={GG - 120} scale={0.42} t={tc} talking={talking('ellie', t)} brow="happy" autoBlink /><Medal x={PX - 60} y={GG - 190} s={0.8} />
      {lt > 16.4 && <Snooze x={PX - 20} y={GG - 330} scale={0.4} t={tc} />}
      {lt > 16.4 && <Medal x={PX + 20} y={GG - 310} s={0.7} />}
      <Mango x={PX + 200} y={GG - 50} scale={0.5} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" autoBlink /><Medal x={PX + 205} y={GG - 105} s={0.8} />
      <Pip x={PX + 330} y={GG - 230 + Math.sin(t * 4) * 6} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink /><Medal x={PX + 335} y={GG - 245} s={0.7} />
      <Jaya x={1500} y={GG} scale={0.5} flip t={tc} mood="happy" mouth={mouthOf('jaya', t, pf)} autoBlink />
      <Coco x={1700} y={GG} scale={0.45} flip t={tc} mood="happy" mouth={mouthOf('coco', t, pf) * 0.6} autoBlink />
      {lt > 26 && <Medal x={1560} y={GG - 90} s={0.8} c="#C0C0C0" />}
      {lt > 26 && <Svg><text x={1640} y={GG - 220} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={C.brick} stroke="#FBF7EE" strokeWidth={4} paintOrder="stroke">BEST SPORT</text></Svg>}
      <Confetti t={t} />
    </Stadium>
  );
};

// ---------- BUTTON: Turtel finally finishes (night) ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: FIN - 200, cy: 740, z: 2.0}, {from: 4.4, cx: FIN, cy: 820, z: 2.6, push: 0.05}, {from: 6.6, cx: FIN + 60, cy: 840, z: 3.2, push: 0.06}, {from: 10.4, cx: FIN - 200, cy: 700, z: 1.4}], lt);
  const tx = lerp(FIN - 260, FIN + 120, lt / 6);
  return (
    <Floor t={t} cam={cam}>
      <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'rgba(14,22,50,0.55)'}} />
      <FinishBanner x={FIN} y={FG} />
      <Pip x={FIN} y={FG - 330} scale={0.42} t={t} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
      <Turtel x={tx} y={FG} scale={0.4} t={tc} walking={lt < 6} stepFrame={pf} mouth={mouthOf('turtel', t, pf)} autoBlink />
      {lt > 4.4 && <Medal x={tx + 60} y={FG - 150} s={0.9} c="#C0C0C0" />}
      {lt > 4.4 && lt < 6 && <Confetti t={t} x={FIN} n={14} />}
    </Floor>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Jungle Job Day 💼" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, sprint: Sprint, lifting: Lifting, gym: Gym, swim: Swim, low: Low, solution: Solution, payoff: Payoff, button: Button, end: EndScene};
const LABELS: Record<string, string> = {sprint: 'EVENT 1: SPRINT 🏃', lifting: 'EVENT 2: LIFTING 💪', gym: 'EVENT 3: VINE GYM 🤸', swim: 'EVENT 4: SWIMMING 🌊', solution: 'EVENT 5: CHEERING 📣'};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const OlympicsEpisode: React.FC = () => {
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
      {sc.id === 'cold' && lt > 0.4 && lt < 3.4 && <Tag text="THE JUNGLE OLYMPICS 🏅" lt={lt} t0={0.4} />}
      {LABELS[sc.id] && lt < 2.6 && <Tag text={LABELS[sc.id]} lt={lt} t0={0} size={60} />}
      {sc.id === 'button' && lt < 1.2 && <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><span style={{background: C.cream, padding: '14px 44px', fontFamily: F, fontWeight: 800, fontSize: 90, color: C.charcoal, transform: `scale(${pop(lt, 0, 0.3)}) rotate(-3deg)`}}>MEANWHILE… 9 HOURS LATER 🌙</span></AbsoluteFill>}
      {sc.id === 'button' && lt > 10.2 && <Tag text="Tag your Turtel friend 🐢" lt={lt} t0={10.2} size={60} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: Snooze asleep on the top step with the gold medal; everyone shocked.
export const OlympicsEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Stadium t={t} cam={{cx: PX, cy: 800, z: 2.0}}>
        <Podium x={PX} y={GG} />
        <Snooze x={PX - 20} y={GG - 140} scale={0.5} t={t} />
        <Medal x={PX + 30} y={GG - 120} s={1.2} />
        <Zip x={PX - 240} y={GG - 70} scale={0.5} t={t} shock={1} brow="up" mouth={1} />
        <Jaya x={PX + 300} y={GG - 50} scale={0.45} flip t={t} mood="shock" />
      </Stadium>
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 124, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>GOLD?!</span></div>
      <div style={{position: 'absolute', right: 60, top: 60}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 70, padding: '6px 30px', transform: 'rotate(2deg)'}}>JUNGLE OLYMPICS 🏅</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
