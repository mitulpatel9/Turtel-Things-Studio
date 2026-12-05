// Wed 9 Dec main episode (5:00, 1920x1080): "Pip Learns a New Word" (the word is "Actually"). Pairs with the Short "...and Won't Stop Saying It".
// Places: garden morning (book), breakfast table, Snooze's tree, the forest (tag + hide and seek), sunset garden, Pip's Fact Show stage + intro/end screen.
// Facts (2 sources each): rabbit teeth grow all their life (RSPCA, PDSA); sloths come down about once a week to poop (Smithsonian National Zoo, WCS);
// a turtle's shell is part of its skeleton and can't come off (National Geographic, Science News).
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip, Breakfast} from '../props2';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Rot, Puff, Speed, Bang, lerp, at, BushSuit} from '../sneak/SneakEpisode';
import {Floor, FG, GG, Garden, SN, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Bunting, Table, setBoil as setTwoBoil} from '../twoday/TwoDay';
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
export const Book: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 1}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
    <path d={`M 0 0 L ${-70 * open} -12 L ${-70 * open} -86 L 0 -74 Z`} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} />
    <path d="M 0 0 L 70 -12 L 70 -86 L 0 -74 Z" fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M 10 ${-62 + i * 13} l 50 -8`} stroke="#BDB3A0" strokeWidth={3} />)}
    <text x={-36} y={-40} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={15} fill={C.brick} transform="rotate(-8 -36 -40)">Actually</text>
    <path d="M 0 0 L 0 -74" stroke={C.charcoal} strokeWidth={3} />
  </g></Svg>
);
// a paper stamp that pops on screen when Pip says a TRUE fact
const TrueStamp: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => k <= 0 || k >= 1 ? null : (
  <div style={{position: 'absolute', left: x - 120, top: y - 40, width: 240, textAlign: 'center', transform: `scale(${0.6 + 0.4 * Math.min(1, k * 6)}) rotate(-8deg)`, opacity: k > 0.8 ? (1 - k) / 0.2 : 1}}>
    <span style={{display: 'inline-block', border: `5px solid #3F7D5A`, color: '#3F7D5A', background: 'rgba(251,247,238,0.9)', borderRadius: 12, padding: '4px 14px', fontFamily: F, fontWeight: 800, fontSize: 34}}>✔ TRUE FACT</span>
  </div>
);
const Stump: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 92}) => (
  <Svg><g filter={pf_()}><rect x={x - w / 2} y={y - 84} width={w} height={86} rx={8} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={x} cy={y - 84} rx={w / 2} ry={12} fill="#C49A6C" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
);
const Blanket: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g filter={pf_()}><path d={`M ${x - 300} ${y + 6} L ${x + 300} ${y + 6} L ${x + 260} ${y - 30} L ${x - 260} ${y - 30} Z`} fill={C.brick} stroke={C.charcoal} strokeWidth={3} />{[-200, -100, 0, 100, 200].map((o, i) => <path key={i} d={`M ${x + o} ${y + 6} L ${x + o * 0.87} ${y - 30}`} stroke="#FBF7EE" strokeWidth={6} opacity={0.7} />)}</g></Svg>
);
// fact show cards
const FactCard: React.FC<{x: number; y: number; kind: 'teeth' | 'shell' | 'three'; k: number}> = ({x, y, kind, k}) => k <= 0 ? null : (
  <Svg><g transform={`translate(${x} ${y - (1 - Math.min(1, k * 3)) * 60})`} filter={pf_()}>
    <rect x={-130} y={-170} width={260} height={170} rx={10} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={4} />
    {kind === 'teeth' && <><rect x={-40} y={-140} width={36} height={80} rx={8} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /><rect x={4} y={-140} width={36} height={80} rx={8} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} /><path d="M -60 -40 L 60 -40 M 50 -50 L 60 -40 L 50 -30" stroke={C.brick} strokeWidth={5} fill="none" /><text x={0} y={-12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill={C.charcoal}>keeps growing!</text></>}
    {kind === 'shell' && <><path d="M -80 -50 C -80 -150, 80 -150, 80 -50 Z" fill="#6E9E5A" stroke={C.charcoal} strokeWidth={3} />{[-50, -20, 10, 40].map((v, i) => <path key={i} d={`M ${v} -60 L ${v + 10} -120`} stroke="#FBF7EE" strokeWidth={5} />)}<path d="M -70 -62 L 70 -62" stroke="#FBF7EE" strokeWidth={6} /><text x={0} y={-14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill={C.charcoal}>shell = skeleton</text></>}
    {kind === 'three' && <><text x={0} y={-90} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={72} fill={C.brick}>3?</text><path d="M -90 -140 L 90 -30 M 90 -140 L -90 -30" stroke={C.brick} strokeWidth={10} /></>}
  </g></Svg>
);
const Stage: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <>
    <Svg><g filter={pf_()}>
      <rect x={x - 300} y={y - 70} width={600} height={70} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} />
      <rect x={x - 320} y={y - 86} width={640} height={22} rx={6} fill="#C49A6C" stroke={C.charcoal} strokeWidth={3} />
      {[-1, 1].map((d) => <path key={d} d={`M ${x + d * 330} ${y - 500} C ${x + d * 260} ${y - 300}, ${x + d * 300} ${y - 160}, ${x + d * 250} ${y - 90} L ${x + d * 360} ${y - 90} L ${x + d * 360} ${y - 500} Z`} fill="#3F7D5A" stroke={C.charcoal} strokeWidth={3} />)}
      <rect x={x - 380} y={y - 530} width={760} height={40} rx={8} fill={C.brick} stroke={C.charcoal} strokeWidth={3} />
      <text x={x} y={y - 500} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#FBF7EE">PIP'S FACT SHOW</text>
    </g></Svg>
    <Bunting x0={x - 360} x1={x + 360} y={y - 470} t={t} />
  </>
);

// ======================= SCENES =======================
const MX = 760, ZX = 960, TX = 1160, PX = 1360, EX = 1560;
// ---------- COLD ----------
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: SN.x - 160, cy: 600, z: 1.8}, {from: 0.6, cx: SN.x - 200, cy: 560, z: 2.6, push: 0.04}, {from: 3.4, cx: PX, cy: 780, z: 3.0, push: 0.06}, {from: 5.0, cx: ZX, cy: 790, z: 2.8},
    {from: 6.2, cx: PX, cy: 780, z: 2.6, push: 0.04}, {from: 9.8, cx: SN.x - 200, cy: 560, z: 2.6}, {from: 11.2, cx: 1200, cy: 620, z: 1.0}], lt);
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Svg><path d={`M ${SN.x - 220} -200 L ${SN.x - 220} ${SN.y + 20}`} stroke="#3F7D5A" strokeWidth={12} /></Svg>
      <Mango x={SN.x - 220} y={SN.y + 160} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 3.6 ? 'angry' : 'happy'} gesture={gest(lt < 3, 'thumbsUp')} autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="sad" gesture={gest(at(lt, 5.0, 6.6), 'facepalm')} autoBlink />
      <Stump x={PX} y={GG} />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 3.4 ? 'up' : undefined} gesture={gest(at(lt, 3.6, 5.0) || at(lt, 6.4, 8.6), 'point')} autoBlink />
      <TurtelFront x={TX + 80} y={GG} scale={0.6} t={tc} brow="worried" autoBlink />
      {at(lt, 3.6, 4.6) && <Bang x={PX} y={GG - 330} k={(lt - 3.6) / 1.0} text="ACTUALLY..." />}
    </Garden>
  );
};

// ---------- SETUP: the book ----------
const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1160, cy: 640, z: 1.1}, {from: 0.8, cx: TX + 60, cy: 790, z: 2.6, push: 0.04}, {from: 4.4, cx: TX + 120, cy: 820, z: 3.4}, {from: 8.4, cx: PX, cy: 780, z: 3.0, push: 0.07},
    {from: 12.4, cx: TX + 80, cy: 790, z: 2.6}, {from: 15.0, cx: PX, cy: 780, z: 2.8, push: 0.05}, {from: 19.0, cx: EX, cy: 760, z: 2.6}, {from: 21.0, cx: ZX, cy: 790, z: 2.8, push: 0.05}, {from: 25.0, cx: PX, cy: 770, z: 3.4, push: 0.08}, {from: 28.2, cx: 1160, cy: 640, z: 1.1}], lt);
  const hop = at(lt, 8.4, 11.4) ? -Math.abs(Math.sin((lt - 8.4) * 6)) * 30 : 0;
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 12 ? 'worried' : 'happy'} autoBlink />
      <Book x={TX + 90} y={GG - 90} s={0.9} />
      <Zip x={ZX} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 20 ? 'worried' : 'happy'} shock={at(lt, 25, 27) ? 1 : 0} autoBlink />
      <Mango x={MX} y={GG} scale={0.6} t={tc} brow="happy" autoBlink />
      <Stump x={PX} y={GG} />
      <Squash x={PX} y={GG - 84} amount={hop ? 0.1 : 0}><Pip x={PX} y={GG - 84 + hop} scale={0.44} flip t={t} flap={hop < -5 ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow={lt > 25 ? 'angry' : 'happy'} look={lt < 8 ? -0.5 : 0} autoBlink /></Squash>
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 18 ? 'worried' : 'happy'} gesture={gest(at(lt, 19, 21), 'facepalm')} autoBlink />
    </Garden>
  );
};

// ---------- BREAKFAST: facts at the table ----------
const Breakfast2: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: ZX, cy: 790, z: 2.6, push: 0.03}, {from: 4.4, cx: PX - 80, cy: 760, z: 2.8, push: 0.05}, {from: 8.4, cx: ZX, cy: 790, z: 3.2, push: 0.07}, {from: 11.4, cx: 1060, cy: 700, z: 1.6},
    {from: 15.0, cx: ZX, cy: 790, z: 2.8}, {from: 18.8, cx: 1400, cy: 790, z: 2.6}, {from: 22.0, cx: 1170, cy: 760, z: 2.8, push: 0.04}, {from: 26.6, cx: 1400, cy: 790, z: 3.0, push: 0.05}, {from: 30.8, cx: 1170, cy: 760, z: 3.0}, {from: 33.4, cx: 1060, cy: 640, z: 1.1}], lt);
  const left = Math.max(0, Math.round(lerp(5, 1, (lt - 0.8) / 1.6)));
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Table x={1060} y={GG} w={340} />
      <Breakfast x={1000} y={GG - 136} left={left} scale={0.6} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} brow="happy" autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} t={tc} mouth={lt < 2.4 ? Math.abs(Math.sin(t * 14)) : mouthOf('zip', t, pf)} brow={at(lt, 8.4, 14) ? 'up' : 'happy'} shock={at(lt, 8.2, 10.6) ? 1 : 0} gesture={gest(at(lt, 15.2, 17.4), 'shrug')} autoBlink />
      <TurtelFront x={1400} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={at(lt, 22, 30) ? 'up' : 'happy'} gesture={gest(at(lt, 19, 21), 'thumbsUp')} autoBlink />
      <Pip x={1170} y={GG - 136} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 4.4, 7.0) || at(lt, 22.2, 25), 'point')} autoBlink />
      <Ellie x={1640} y={GG} scale={0.5} flip t={tc} brow="happy" autoBlink />
      <TrueStamp x={1170} y={GG - 380} k={(lt - 5.2) / 2.8} />
      <TrueStamp x={1400} y={GG - 380} k={(lt - 23.2) / 2.8} />
    </Garden>
  );
};

// ---------- SNOOZE COMES DOWN ----------
const SnoozeDown: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1300, cy: 640, z: 1.2}, {from: 0.8, cx: EX - 80, cy: 760, z: 2.6, push: 0.04}, {from: 4.2, cx: MX, cy: 790, z: 2.8}, {from: 7.0, cx: PX, cy: 770, z: 2.8, push: 0.05},
    {from: 11.0, cx: TRX - 60, cy: 820, z: 2.6}, {from: 13.0, cx: TRX - 60, cy: 820, z: 3.4, push: 0.06}, {from: 16.2, cx: 1200, cy: 640, z: 1.1}, {from: 19.6, cx: ZX, cy: 790, z: 2.8, push: 0.05}, {from: 22.4, cx: TRX - 60, cy: 720, z: 2.4, dx: -60}], lt);
  // Snooze climbs down the trunk, then back up
  const sy = lt < 11 ? lerp(SN.y, GG - 120, lt / 11) : lt < 22.4 ? GG - 120 : lerp(GG - 120, SN.y, (lt - 22.4) / 7.6);
  const laugh = at(lt, 16.2, 22.4);
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX + 4000} t={t} tc={tc} dens={0.45} />
      <Svg><g filter={pf_()}><path d={`M ${TRX - 44} 990 L ${TRX - 36} 320 L ${TRX + 36} 320 L ${TRX + 48} 990 Z`} fill="#6A4A30" />{[[-80, 300, 150], [60, 260, 160], [-40, 200, 140]].map(([a, b, r], i) => <circle key={i} cx={TRX + a} cy={b} r={r} fill={i % 2 ? '#3F7D5A' : '#4E8A60'} />)}</g></Svg>
      <Rot x={TRX - 50} y={sy} deg={-90}><Snooze x={TRX - 50} y={sy} scale={0.5} t={tc} mouth={mouthOf('snooze', t, pf)} awake={0.6} brow={lt > 12 ? 'angry' : undefined} /></Rot>
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" laugh={laugh} autoBlink />
      <Zip x={ZX} y={GG + (laugh ? -Math.abs(Math.sin(lt * 10)) * 10 : 0)} scale={0.56} t={tc} mouth={laugh ? Math.abs(Math.sin(t * 12)) : mouthOf('zip', t, pf)} brow="happy" autoBlink />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} brow={lt > 12 ? 'worried' : 'happy'} smug={laugh} autoBlink />
      <Stump x={PX} y={GG} />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 7.2, 10), 'point')} autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" gesture={gest(at(lt, 0.8, 3), 'point')} autoBlink />
      <TrueStamp x={PX} y={GG - 360} k={(lt - 8.6) / 2.8} />
      {at(lt, 13, 16) && <Bang x={TRX - 60} y={GG - 420} k={(lt - 13) / 3} text="PRIVACY!" />}
    </Garden>
  );
};

// ---------- TAG + HIDE AND SEEK (forest) ----------
const Tag: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 800, cy: 760, z: 1.4}, {from: 0.8, cx: 700, cy: 790, z: 2.6, push: 0.04}, {from: 4.4, cx: 960, cy: 760, z: 2.8, push: 0.04}, {from: 9.2, cx: 760, cy: 790, z: 2.8},
    {from: 11.4, cx: 960, cy: 760, z: 3.0, push: 0.05}, {from: 15.2, cx: 900, cy: 720, z: 1.2}, {from: 18.6, cx: 960, cy: 760, z: 2.6}, {from: 20.6, cx: 1500, cy: 800, z: 1.8}, {from: 22.6, cx: 1560, cy: 760, z: 2.6, push: 0.05}, {from: 24.6, cx: 960, cy: 760, z: 3.0, push: 0.06}, {from: 28.2, cx: 1560, cy: 760, z: 2.8, push: 0.05}], lt);
  const hide = lt > 16.0;
  const zj = jump(lt, {t0: 8.6, dur: 0.6, from: [600, FG], to: [880, FG], h: 80});
  return (
    <Floor t={t} cam={cam}>
      {!hide ? <>
        <Squash x={lt < 8.6 ? 600 : zj.x} y={FG} amount={zj.squash}><Zip x={lt < 8.6 ? 600 : zj.x} y={lt < 8.6 ? FG + hops(lt, {speed: 2.6, h: 24}).y : zj.y} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 11 ? 'angry' : 'happy'} gesture={gest(at(lt, 0.8, 2.6), 'point')} autoBlink /></Squash>
        <Mango x={420} y={FG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" autoBlink />
        <Ellie x={1260} y={FG} scale={0.5} flip t={tc} brow="happy" autoBlink />
      </> : <>
        {/* bad hiding spots */}
        <Mango x={1300 - 150} y={FG} scale={0.6} t={tc} brow="worried" autoBlink />
        <Svg><g filter={pf_()}><rect x={1110} y={898} width={480} height={84} rx={40} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
        <Svg><g><path d="M 1400 900 l -10 -80 l 20 0 Z M 1430 900 l 0 -86 l 18 4 Z" fill="#E8DCC4" stroke={C.charcoal} strokeWidth={2} /></g></Svg>
        <Ellie x={1560} y={FG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 24 ? 'sad' : 'happy'} autoBlink />
        <BushSuit x={1560} y={FG} s={0.5} n={lt > 24.6 ? 9 : 14} t={t} />
      </>}
      <Pip x={960} y={FG - 220 + Math.sin(t * 4) * 8} scale={0.44} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" gesture={gest(at(lt, 4.6, 7) || at(lt, 18.8, 21) || at(lt, 24.6, 26.6), 'point')} lookY={0.4} autoBlink />
      {at(lt, 11.4, 13.6) && <Svg><path d={`M ${940} ${FG - 120} q 20 -20 40 0 q -20 20 -40 0`} fill={C.brick} stroke={C.charcoal} strokeWidth={2} transform={`rotate(${lt * 90} 960 ${FG - 120})`} /></Svg>}
      {at(lt, 16.0, 17.0) && <Puff x={1400} y={FG} k={(lt - 16) / 1.0} color="#9BC48A" />}
    </Floor>
  );
};

// ---------- EVERYONE SAYS IT ----------
const Spread: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: MX, cy: 790, z: 2.8, push: 0.04}, {from: 3.8, cx: ZX, cy: 790, z: 2.8}, {from: 6.4, cx: EX, cy: 760, z: 2.6}, {from: 9.8, cx: TX, cy: 790, z: 2.8, push: 0.04},
    {from: 12.8, cx: PX, cy: 770, z: 3.0, push: 0.07}, {from: 16.4, cx: MX, cy: 790, z: 2.8}, {from: 20.0, cx: ZX, cy: 790, z: 3.0, push: 0.06}, {from: 22.4, cx: 1160, cy: 640, z: 1.1}, {from: 24.6, cx: PX, cy: 760, z: 3.2, push: 0.07}, {from: 28.8, cx: TX, cy: 790, z: 2.8, push: 0.05}, {from: 32.0, cx: 1160, cy: 640, z: 1.1}], lt);
  const zh = at(lt, 20.0, 23.0) ? hops(lt, {speed: 3.6, h: 34}) : {y: 0, squash: 0};
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Blanket x={1160} y={GG} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 16.6, 18.6), 'shrug')} autoBlink />
      <Squash x={ZX} y={GG} amount={zh.squash}><Zip x={ZX} y={GG + zh.y} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" earLag={zh.y < -10 ? 30 : 0} autoBlink /></Squash>
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 28 ? 'up' : 'happy'} smug={at(lt, 9.8, 12)} autoBlink />
      <Stump x={PX} y={GG} />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 12.6 ? 'angry' : 'up'} gesture={gest(at(lt, 24.6, 27), 'coverEyes')} autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
      {at(lt, 24.6, 27) && <Sweat x={PX + 40} y={GG - 260} t={t} />}
    </Garden>
  );
};

// ---------- LOW (sunset) ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: PX, cy: 760, z: 3.0, push: 0.04}, {from: 5.2, cx: PX, cy: 740, z: 3.4, push: 0.05}, {from: 8.4, cx: EX, cy: 760, z: 2.6}, {from: 11.2, cx: ZX, cy: 790, z: 2.8}, {from: 14.4, cx: PX, cy: 750, z: 3.2, push: 0.05}, {from: 19.6, cx: MX, cy: 790, z: 2.8}, {from: 22.6, cx: 1160, cy: 620, z: 1.0}], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 19.8, 21.6), 'thumbsUp')} autoBlink />
      <Zip x={ZX} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="up" autoBlink />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} brow="sad" autoBlink />
      <Stump x={PX} y={GG} />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow="sad" lookY={0.6} autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="sad" autoBlink />
      {lt < 18 && <Svg>{[0, 1].map((i) => <path key={i} d={`M ${PX + 20 + i * 18} ${GG - 230 + ((t * 120 + i * 40) % 70)} c 5 8 5 13 0 16 c -5 -3 -5 -8 0 -16 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
    </Garden>
  );
};

// ---------- SOLUTION: the show idea ----------
const Solution: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: TX, cy: 790, z: 2.6, push: 0.04}, {from: 5.6, cx: TX + 100, cy: 780, z: 2.2}, {from: 10.0, cx: PX, cy: 770, z: 3.0, push: 0.05}, {from: 12.6, cx: ZX, cy: 790, z: 2.8, push: 0.06},
    {from: 15.6, cx: EX, cy: 760, z: 2.6}, {from: 18.4, cx: MX, cy: 790, z: 2.8}, {from: 21.6, cx: PX, cy: 770, z: 3.0}, {from: 24.8, cx: PX, cy: 760, z: 3.4, push: 0.06}, {from: 29.0, cx: TX, cy: 790, z: 2.6, push: 0.04}, {from: 31.6, cx: 1160, cy: 620, z: 1.0}], lt);
  const zh = at(lt, 12.6, 15.0) ? hops(lt, {speed: 3.4, h: 40}) : {y: 0, squash: 0};
  return (
    <Garden t={t} cam={cam} eve={0.6}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" autoBlink />
      <Squash x={ZX} y={GG} amount={zh.squash}><Zip x={ZX} y={GG + zh.y} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 12.6, 15), 'wave')} earLag={zh.y < -10 ? 30 : 0} autoBlink /></Squash>
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 6, 8.4), 'point')} smug={at(lt, 29, 31)} autoBlink />
      <Stump x={PX} y={GG} />
      <Pip x={PX} y={GG - 84 - (at(lt, 21.4, 22.4) ? 30 : 0)} scale={0.44} flip t={t} flap={at(lt, 21.4, 22.4) ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow={at(lt, 24.6, 27) ? 'worried' : 'happy'} gesture={gest(at(lt, 24.8, 27), 'facepalm')} autoBlink />
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
      {at(lt, 10.4, 12.4) && <Svg>{[0, 1, 2].map((i) => <text key={i} x={PX - 40 + i * 40} y={GG - 270 - i * 16} fontSize={40} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">✦</text>)}</Svg>}
    </Garden>
  );
};

// ---------- PAYOFF: Pip's Fact Show ----------
const SX = 1100;
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: SX, cy: 640, z: 1.0}, {from: 1.0, cx: SX, cy: 720, z: 2.4, push: 0.04}, {from: 4.8, cx: SX + 180, cy: 760, z: 2.6}, {from: 9.6, cx: 640, cy: 900, z: 2.6, push: 0.05},
    {from: 13.0, cx: SX + 180, cy: 760, z: 2.6}, {from: 18.6, cx: 900, cy: 900, z: 2.6, push: 0.05}, {from: 21.2, cx: SN.x + 40, cy: 600, z: 2.6, push: 0.04}, {from: 27.4, cx: SX, cy: 720, z: 2.6, push: 0.04}, {from: 31.0, cx: 1400, cy: 900, z: 2.4}, {from: 32.8, cx: SX + 100, cy: 640, z: 1.0}], lt);
  const card = lt < 4.8 ? null : lt < 13 ? 'teeth' : lt < 21.2 ? 'shell' : 'three';
  const cheer = at(lt, 31, 34) ? -Math.abs(Math.sin(lt * 8)) * 20 : 0;
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} mouth={mouthOf('snooze', t, pf)} awake={at(lt, 21, 27) ? 0.6 : 0} brow={at(lt, 21, 27) ? 'angry' : undefined} />
      <Stage x={SX} y={GG - 120} t={t} />
      {card && <FactCard x={SX + 180} y={GG - 220} kind={card as any} k={(lt - (card === 'teeth' ? 4.8 : card === 'shell' ? 13 : 21.2)) / 1} />}
      <Pip x={SX - 120} y={GG - 206} scale={0.5} t={t} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 1.0, 3.6), 'wave') ?? gest(at(lt, 5, 8) || at(lt, 13.2, 16.4), 'point')} autoBlink />
      {/* audience in front of the stage */}
      <Zip x={560} y={GG + 90 + cheer} scale={0.5} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 9.6, 12), 'thumbsUp')} autoBlink />
      <TurtelFront x={880} y={GG + 90 + cheer} scale={0.5} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" autoBlink />
      <Mango x={1240} y={GG + 90 + cheer} scale={0.52} flip t={tc} brow="happy" autoBlink />
      <Ellie x={1480} y={GG + 90} scale={0.45} flip t={tc} talking={talking('ellie', t)} brow="happy" earFlap={cheer < -5 ? 1 : 0} autoBlink />
      {(at(lt, 5.4, 8.6) || at(lt, 13.6, 16.8)) && <TrueStamp x={SX + 180} y={GG - 460} k={((lt - (lt < 9 ? 5.4 : 13.6)) / 3.2)} />}
    </Garden>
  );
};

// ---------- BUTTON: Technically ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: PX - 100, cy: 780, z: 2.6, push: 0.03}, {from: 4.2, cx: TX + 80, cy: 820, z: 3.4, push: 0.06}, {from: 6.0, cx: 1060, cy: 660, z: 1.3}, {from: 9.4, cx: PX, cy: 770, z: 3.4, push: 0.08}, {from: 11.6, cx: 1160, cy: 620, z: 1.0}], lt);
  const flee = lt > 7.6;
  return (
    <Garden t={t} cam={cam} shake={at(lt, 6.0, 6.6) ? Math.sin(t * 90) * 8 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" autoBlink />
      <Book x={TX + 90} y={GG - 90} s={0.9} />
      <Zip x={flee ? lerp(ZX, -400, (lt - 7.6) / 1.0) : ZX} y={GG} scale={0.56} flip={flee} t={tc} running={flee} mouth={mouthOf('zip', t, pf)} brow="worried" shock={lt > 6 ? 1 : 0} autoBlink />
      <Mango x={flee ? lerp(MX, -500, (lt - 7.8) / 1.2) : MX} y={GG} scale={0.6} flip={flee} t={tc} mouth={mouthOf('mango', t, pf)} brow="worried" shock={lt > 6 ? 1 : 0} autoBlink />
      <Stump x={PX} y={GG} />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 9 ? 'angry' : 'happy'} autoBlink />
      {flee && lt < 9.4 && <Speed x={ZX - 300} y={GG - 80} dir={-1} s={0.8} />}
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="New Friend: Jaya the Jaguar 🐆" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, breakfast: Breakfast2, snooze: SnoozeDown, tag: Tag, spread: Spread, low: Low, solution: Solution, payoff: Payoff, button: Button, end: EndScene};

const Tag2: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const WordEpisode: React.FC = () => {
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
      {sc.id === 'cold' && lt > 5.0 && lt < 8.0 && <Tag2 text="PIP LEARNED A NEW WORD 🦜" lt={lt} t0={5.0} />}
      {sc.id === 'setup' && lt < 1.6 && <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: `rgba(30,42,58,${0.4 * iv(lt, [0, 0.15], [0, 1])})`}}><span style={{background: C.cream, padding: '14px 44px', fontFamily: F, fontWeight: 800, fontSize: 88, color: C.charcoal, transform: `scale(${pop(lt, 0, 0.3)}) rotate(-3deg)`}}>THIS MORNING 📖</span></AbsoluteFill>}
      {sc.id === 'button' && lt > 11.6 && <Tag2 text="Tag your ACTUALLY friend 😂" lt={lt} t0={11.6} size={60} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: Pip pointing smugly, everyone groaning behind. Word big at the top.
export const WordEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 1160, cy: 820, z: 2.4}}>
        <Zip x={ZX} y={GG} scale={0.56} t={t} brow="sad" gesture="facepalm" />
        <Stump x={PX} y={GG} />
        <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} brow="up" gesture="point" mouth={0.8} />
        <Ellie x={EX} y={GG} scale={0.5} flip t={t} brow="worried" gesture="facepalm" />
      </Garden>
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 140, padding: '6px 44px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>"ACTUALLY..."</span></div>
      <div style={{position: 'absolute', right: 60, bottom: 60}}><span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 76, padding: '6px 30px', transform: 'rotate(2deg)'}}>MAKE IT STOP 😩</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
