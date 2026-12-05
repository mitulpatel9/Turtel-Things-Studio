// Tue 15 Dec main episode (5:00, 1920x1080): "If Jungle Animals Were Superheroes". Pairs with the Short "The Speedy Rabbit Is TOO Fast".
// ORIGINAL heroes only (The Blur, Trunk Tank, Banana Boomerang, Echo, The Sleeper, Captain Shell). No movie names, logos or costumes on screen.
// Places: hero HQ garden, the forest floor, sunset lookout, the river, the waterfall edge.
// Fact (2 sources): parrots can copy sounds (Smithsonian's National Zoo; National Geographic).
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
import {Squash, hops, Trail} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, Zs, lerp, at} from '../sneak/SneakEpisode';
import {Floor, FG, GG, Garden, SnoozeTree, TRX, SN} from '../ants/AntEpisode';
import {Cape, setBoil as setPowerBoil} from '../power/PowerEpisode';
import tl from './tl.json';

const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setPowerBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ======================= PROPS =======================
// small paper cape behind a side-pose character (neck at x, y)
export const MiniCape: React.FC<{x: number; y: number; s?: number; c: string; t: number; flip?: boolean; wind?: number}> = ({x, y, s = 1, c, t, flip, wind = 0.3}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter={pf_()}>
    <path d={`M -10 0 Q -60 ${40 - wind * 40} ${-110 - wind * 60} ${110 - wind * 70 + Math.sin(t * 10) * 12 * wind} L ${-40 - wind * 40} ${130 - wind * 40} Q -10 60 20 0 Z`} fill={c} stroke={C.charcoal} strokeWidth={4} />
  </g></Svg>
);
const Banana: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}><path d="M -50 -10 Q 0 40 50 -10 Q 0 15 -50 -10 Z" fill="#F2C94C" stroke={C.charcoal} strokeWidth={3} /><path d="M 50 -10 l 8 -8" stroke="#6A4A30" strokeWidth={5} /></g></Svg>
);
const LiftTree: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <Svg><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}>
    <rect x={-22} y={-300} width={44} height={300} fill="#6A4A30" stroke={C.charcoal} strokeWidth={3} />
    {[[-90, -330, 100, '#3F7D5A'], [80, -340, 105, '#4E8A60'], [0, -420, 110, '#5B9A6A']].map(([a, b, r, c], i) => <circle key={i} cx={a as number} cy={b as number} r={r as number} fill={c as string} stroke={C.charcoal} strokeWidth={3} />)}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-20 + i * 14} 0 q ${-10 + i * 6} 30 ${-4 + i * 4} 50`} stroke="#6A4A30" strokeWidth={6} fill="none" />)}
  </g></Svg>
);
const Hole: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><ellipse cx={x} cy={y} rx={70} ry={16} fill="#5A3A22" stroke={C.charcoal} strokeWidth={3} /></Svg>;
const Banner: React.FC<{x: number; y: number; text: string}> = ({x, y, text}) => (
  <Svg><g filter={pf_()}><path d={`M ${x - 360} ${y} L ${x + 360} ${y} L ${x + 330} ${y + 90} L ${x - 330} ${y + 90} Z`} fill={C.mustard} stroke={C.charcoal} strokeWidth={4} />
    <path d={`M ${x - 360} ${y} L ${x - 360} ${y + 460} M ${x + 360} ${y} L ${x + 360} ${y + 460}`} stroke="#6A4A30" strokeWidth={12} />
    <text x={x} y={y + 64} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={54} fill={C.charcoal}>{text}</text></g></Svg>
);
const Confetti: React.FC<{t: number; t0: number; x: number}> = ({t, t0, x}) => (
  <Svg>{Array.from({length: 26}).map((_, i) => { const k = t - t0; if (k < 0) return null; const cx = x + ((i * 137) % 900) - 450 + Math.sin(k * 3 + i) * 30, cy = -60 + k * (180 + (i % 5) * 40); return <rect key={i} x={cx} y={cy} width={18} height={10} fill={[C.brick, C.mustard, '#5B9A6A', '#7FB0D6'][i % 4]} transform={`rotate(${k * 200 + i * 40} ${cx} ${cy})`} />; })}</Svg>
);
// hero colours
const BLUE = '#4F7FB8', PURPLE = '#7E5AA8', YELLOW = '#E2B23A';
// Zip as The Blur (cape + trail when fast)
export const Blur: React.FC<{x: number; y: number; s?: number; t: number; tc: number; flip?: boolean; running?: boolean; mouth?: number; brow?: any; shock?: number; trail?: number; ghost?: number; gesture?: any}> = ({x, y, s = 0.56, t, tc, flip, running, mouth = 0, brow = 'happy', shock = 0, trail = 0, ghost, gesture}) => (
  <>
    {trail !== 0 && <Trail at={[1, 2, 3]} opacity={0.3} render={(k) => <Zip x={x - trail * k * 90} y={y} scale={s} flip={flip} running t={tc} autoBlink />} />}
    <MiniCape x={x + (flip ? 40 : -40) * s / 0.56} y={y - 105 * s / 0.56} s={0.42 * s / 0.56} c={BLUE} t={t} flip={flip} wind={running ? 1 : 0.3} />
    <Zip x={x} y={y} scale={s} flip={flip} running={running} t={tc} mouth={mouth} brow={brow} shock={shock} ghost={ghost} gesture={gesture} autoBlink earLag={running ? -20 : 0} />
  </>
);

// ======================= SCENES =======================
const TX = 560, MX = 820, ZX = 1250, PX = 1420, EX = 1640;

const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1000, cy: 640, z: 1.3}, {from: 2.2, cx: MX, cy: 790, z: 3.0, push: 0.05}, {from: 5.4, cx: 1150, cy: 760, z: 2.8, push: 0.05}, {from: 8.4, cx: 1000, cy: 640, z: 1.2}], lt);
  const zx = lt < 0.4 ? -400 : lt < 1.4 ? lerp(-400, 2600, (lt - 0.4) / 1.0) : lt < 4.6 ? 2600 : lt < 5.2 ? lerp(-400, 1150, (lt - 4.6) / 0.6) : 1150;
  const spin = at(lt, 1.0, 2.2) ? (lt - 1.0) * 720 : 0;
  return (
    <Garden t={t} cam={cam} shake={at(lt, 0.8, 1.6) ? Math.sin(t * 90) * 6 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      {at(lt, 0.8, 3.6) && <Svg>{Array.from({length: 10}).map((_, i) => { const k = lt - 0.8; return <ellipse key={i} cx={400 + i * 160 + k * 300} cy={GG - 200 - Math.sin(k * 3 + i) * 120 + k * 60} rx={20} ry={10} fill={i % 2 ? '#4E8A60' : '#5B9A6A'} transform={`rotate(${k * 300 + i * 40} ${400 + i * 160 + k * 300} ${GG - 200})`} />; })}</Svg>}
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${MX}px ${GG - 150}px`, transform: `rotate(${spin}deg)`}}>
        <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" shock={lt > 1 && lt < 5 ? 1 : 0} autoBlink />
      </div>
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="up" shock={at(lt, 1, 4) ? 0.8 : 0} autoBlink />
      <Pip x={PX} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} brow="up" autoBlink />
      {zx > -300 && zx < 2500 && <Blur x={zx} y={GG} t={t} tc={tc} flip={lt > 4.6} running={lt < 5.2} trail={lt < 5.2 ? (lt > 4.6 ? -1 : 1) : 0} mouth={mouthOf('zip', t, pf)} brow="happy" />}
      {at(lt, 0.4, 1.4) && <Speed x={zx} y={GG - 100} dir={1} s={1.2} />}
      {at(lt, 5.2, 5.8) && <Puff x={1150} y={GG} k={(lt - 5.2) / 0.6} />}
    </Garden>
  );
};

// ---------- HEROES 1: The Blur + Trunk Tank (hero HQ) ----------
const Heroes1: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1000, cy: 600, z: 1.2}, {from: 2.6, cx: TX, cy: 760, z: 3.0, push: 0.05}, {from: 4.4, cx: 1000, cy: 700, z: 1.8}, {from: 8.6, cx: ZX, cy: 790, z: 3.0, push: 0.05},
    {from: 11.6, cx: PX, cy: 720, z: 3.0}, {from: 14.0, cx: TX, cy: 760, z: 2.8}, {from: 16.0, cx: EX, cy: 700, z: 2.2}, {from: 18.6, cx: EX, cy: 620, z: 1.6}, {from: 23.4, cx: EX - 100, cy: 640, z: 2.4, push: 0.04}, {from: 25.6, cx: MX + 100, cy: 790, z: 3.0, push: 0.05}, {from: 28.0, cx: 1100, cy: 620, z: 1.2}], lt);
  // Blur: blinks between spots
  const spots = [ZX, 900, 1500, ZX];
  const zi = at(lt, 6.0, 8.0) ? Math.floor((lt - 6.0) * 4) % 4 : 0;
  const zx = spots[zi];
  const lift = iv(lt, [18.6, 20.0], [0, 1]) * (lt > 27.6 ? 0 : 1);
  return (
    <Garden t={t} cam={cam}>
      <Banner x={1000} y={GG - 540} text="JUNGLE HEROES?" />
      {lift > 0 && <Hole x={EX + 260} y={GG + 6} />}
      {lift < 1 && <LiftTree x={EX + 260} y={GG} s={0.7} />}
      <Squash x={EX} y={GG} amount={at(lt, 18.6, 19.4) ? 0.15 : 0}>
        
        <Ellie x={EX} y={GG} scale={0.55} flip t={tc} talking={talking('ellie', t)} brow={lt > 25 ? 'worried' : 'happy'} earFlap={at(lt, 16, 18) ? 1 : 0} autoBlink />
      </Squash>
      {lift >= 1 && <LiftTree x={EX - 40} y={GG - 330} s={0.7} rot={-8 + Math.sin(t * 3) * 3} />}
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" smug={lt < 4} gesture={gest(at(lt, 4.4, 6) || at(lt, 16, 17.6), 'point')} autoBlink />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 20 ? 'worried' : 'happy'} shock={at(lt, 20, 25) ? 1 : 0} autoBlink />
      {at(lt, 20, 25) && <Sweat x={MX + 60} y={GG - 280} t={t} />}
      <Blur x={zx} y={GG} t={t} tc={tc} flip running={at(lt, 6, 8)} trail={at(lt, 6, 8) ? 1 : 0} ghost={at(lt, 8.6, 15) ? 0.35 : 1} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 8.6, 10), 'thumbsUp')} />
      {at(lt, 8.6, 15) && <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${ZX - 200} ${GG - 160 + i * 50} l -140 0`} stroke={C.cream} strokeWidth={8} strokeLinecap="round" />)}</Svg>}
      <Pip x={PX} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />
    </Garden>
  );
};

// ---------- HEROES 2: Banana Boomerang + Echo (forest floor) ----------
const Heroes2: React.FC<P> = ({t, lt, tc, pf}) => {
  const MX2 = 700;
  const cam = shotAt([{from: 0, cx: 500, cy: 760, z: 2.8, push: 0.04}, {from: 3.0, cx: MX2, cy: 790, z: 3.0}, {from: 8.4, cx: 1100, cy: 600, z: 1.2}, {from: 11.4, cx: MX2, cy: 790, z: 3.2, push: 0.06},
    {from: 14.4, cx: 500, cy: 760, z: 2.6}, {from: 16.0, cx: 400, cy: 760, z: 3.0, push: 0.04}, {from: 19.6, cx: 1300, cy: 640, z: 2.8, push: 0.04}, {from: 23.4, cx: 1000, cy: 620, z: 1.3}, {from: 26.4, cx: 1650, cy: 780, z: 3.0, push: 0.05}, {from: 28.6, cx: 1000, cy: 640, z: 1.2}], lt);
  const k = iv(lt, [8.4, 11.4], [0, 1]);
  const bx = MX2 + 60 + Math.sin(k * Math.PI) * 1100, by = FG - 220 - Math.sin(k * Math.PI) * 300;
  const roar = at(lt, 23.4, 25.4);
  return (
    <Floor t={t} cam={cam} shake={roar ? Math.sin(t * 80) * 8 : 0}>
      
      <Mango x={MX2} y={FG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 11.4 && lt < 16 ? 'sad' : 'happy'} gesture={gest(at(lt, 5.4, 8.6), 'point')} shock={roar ? 1 : 0} autoBlink />
      {at(lt, 5.4, 8.4) && <Banana x={MX2 + 60} y={FG - 220} s={1} rot={-20} />}
      {at(lt, 8.4, 11.4) && <Banana x={bx} y={by} s={1} rot={k * 1440} />}
      {at(lt, 8.4, 11.4) && <Speed x={bx} y={by + 60} dir={k < 0.5 ? 1 : -1} s={0.5} />}
      {at(lt, 11.4, 12.0) && <Bang x={MX2} y={FG - 380} k={(lt - 11.4) / 0.6} text="BONK!" />}
      {lt > 11.4 && lt < 16 && <Stars x={MX2} y={FG - 320} t={t} />}
      {lt > 11.4 && <Banana x={MX2 + 90} y={FG - 10} s={0.9} rot={10} />}
      <Cape x={400} y={FG} s={0.99} t={t} />
      <TurtelFront x={400} y={FG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 0.8, 2.4) || at(lt, 16, 17.4), 'point')} shock={roar ? 0.8 : 0} autoBlink />
      <Pip x={1300} y={FG - 260 + Math.sin(t * 4) * 8} scale={0.46} flip t={t} flap={1} mouth={roar ? 1 : mouthOf('pip', t, pf)} brow={roar ? 'angry' : 'happy'} autoBlink />
      {roar && <Bang x={1300} y={FG - 520} k={(lt - 23.4) / 2.0} text="ROAAAR!" />}
      <Blur x={1650} y={FG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow="up" shock={roar ? 1 : 0} />
      {roar && <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${1400 + i * 30} ${FG - 300 + i * 20} q 60 -20 120 0`} stroke={C.charcoal} strokeWidth={4} fill="none" opacity={0.6} />)}</Svg>}
    </Floor>
  );
};

// ---------- HEROES 3: The Sleeper + team name (sunset lookout) ----------
const Heroes3: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: SN.x, cy: 540, z: 2.4, push: 0.04}, {from: 5.0, cx: PX, cy: 720, z: 3.0}, {from: 7.8, cx: SN.x - 100, cy: 560, z: 3.0, push: 0.06}, {from: 10.6, cx: 1100, cy: 620, z: 1.2},
    {from: 13.6, cx: TX, cy: 760, z: 2.8, push: 0.05}, {from: 17.6, cx: ZX, cy: 790, z: 3.0}, {from: 20.6, cx: PX, cy: 720, z: 3.0, push: 0.05}, {from: 23.2, cx: TX, cy: 760, z: 3.2, push: 0.06}, {from: 26.0, cx: EX - 200, cy: 700, z: 2.4}, {from: 28.2, cx: 1100, cy: 620, z: 1.2}], lt);
  return (
    <Garden t={t} cam={cam} eve={0.6}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun />
      <Zs x={SN.x + 120} y={SN.y - 60} t={t} s={0.8} />
      {at(lt, 2.4, 6) && <Svg><text x={SN.x} y={SN.y - 200} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={50} fill={C.cream} stroke={C.charcoal} strokeWidth={3} paintOrder="stroke">THE SLEEPER</text></Svg>}
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={at(lt, 23, 26) ? 'up' : 'happy'} smug={at(lt, 13.6, 17)} gesture={gest(at(lt, 0.8, 3) , 'point')} autoBlink />
      {at(lt, 13.6, 16) && <Svg>{[0, 1, 2].map((i) => <text key={i} x={TX - 160 + i * 150} y={GG - 380 - (i % 2) * 30} fontSize={44} fill={C.mustard} stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke">✦</text>)}</Svg>}
      
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 13.6, 15.4), 'point')} autoBlink />
      <Blur x={ZX} y={GG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 17.6, 19.4), 'point')} />
      <Pip x={PX} y={GG - 220 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 25.6 ? 'worried' : 'happy'} autoBlink />
      
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" autoBlink />
    </Garden>
  );
};

// ---------- RIVER (alarm, try1, try2, try3, save) ----------
const WT = GG - 230, WB = GG - 40, FALLX = 2350;
const River: React.FC<{t: number; children: React.ReactNode; front?: React.ReactNode}> = ({t, children, front}) => (
  <>
    <Svg><g>
      <rect x={-1500} y={WT} width={FALLX + 1500} height={WB - WT} fill="#4A7FA8" />
      <path d={`M -1500 ${WT} L ${FALLX} ${WT}`} stroke="#9CC3D5" strokeWidth={6} />
      {Array.from({length: 22}).map((_, i) => <path key={i} d={`M ${-1400 + ((i * 197 + t * 160) % (FALLX + 1300))} ${WT + 30 + (i % 5) * 32} q 25 -8 50 0`} stroke="#9CC3D5" strokeWidth={4} fill="none" />)}
      <rect x={FALLX} y={WT} width={600} height={WB - WT + 400} fill="#9CC3D5" opacity={0.9} />
      {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${FALLX + 20 + i * 60} ${WT} L ${FALLX + 20 + i * 60} ${WB + 300}`} stroke="#FBF7EE" strokeWidth={6} strokeDasharray={`40 ${30 + i * 4}`} strokeDashoffset={-t * 300} />)}
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={FALLX + 60 + i * 110} cy={WB + 20 + Math.sin(t * 3 + i) * 10} r={60} fill="#FBF7EE" opacity={0.7} />)}
      <path d={`M -1500 ${WB} L ${FALLX} ${WB}`} stroke="#6E9E5A" strokeWidth={30} />
    </g></Svg>
    {children}
    <Svg><path d={`M -1500 ${WB - 26} ${Array.from({length: 30}).map((_, i) => `Q ${-1500 + (FALLX + 1500) * (i + 0.5) / 30} ${WB - 40 + Math.sin(t * 4 + i) * 5} ${-1500 + (FALLX + 1500) * (i + 1) / 30} ${WB - 26}`).join(' ')} L ${FALLX} ${WB + 4} L -1500 ${WB + 4} Z`} fill="#4A7FA8" opacity={0.95} /></Svg>
    {front}
  </>
);
const LOGY = GG - 110;
const LogSnooze: React.FC<{x: number; t: number; tc: number; pf: number; bob?: number}> = ({x, t, tc, pf}) => (
  <>
    <Svg><g filter={pf_()} transform={`rotate(${Math.sin(t * 2) * 2} ${x} ${LOGY})`}><rect x={x - 200} y={LOGY - 20} width={400} height={60} rx={30} fill="#8A6040" stroke={C.charcoal} strokeWidth={4} /><ellipse cx={x + 190} cy={LOGY + 10} rx={18} ry={28} fill="#C9A06A" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
    <Snooze x={x} y={LOGY - 14 + Math.sin(t * 2) * 4} scale={0.42} t={tc} mouth={mouthOf('snooze', t, pf)} />
    <Zs x={x + 60} y={LOGY - 110} t={t} s={0.7} />
  </>
);
// log x from the start of the alarm scene (s seconds); after 'save' it is pushed to the bank
const logAt = (s: number) => lerp(-200, 2120, Math.min(1, s / 112) ** 1.15);
const sceneStart = (id: string) => (tl.scenes.find((s) => s.id === id) as any).start as number;

const Alarm: React.FC<P> = ({t, lt, tc, pf}) => {
  const lx = logAt(t - sceneStart('alarm'));
  const cam = shotAt([{from: 0, cx: 1300, cy: 720, z: 3.0, push: 0.05}, {from: 2.4, cx: 900, cy: 560, z: 1.1}, {from: 5.0, cx: lx + 60, cy: 820, z: 2.6, dx: 40}, {from: 9.4, cx: MX, cy: 790, z: 3.0, push: 0.05},
    {from: 11.4, cx: FALLX, cy: 760, z: 1.8, push: 0.05}, {from: 13.6, cx: 900, cy: 600, z: 1.1}, {from: 15.6, cx: TX + 100, cy: 760, z: 3.0, push: 0.07}, {from: 18.0, cx: 1000, cy: 600, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <River t={t}><LogSnooze x={lx} t={t} tc={tc} pf={pf} /></River>
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 15 ? 'angry' : 'worried'} smug={lt > 15.6} gesture={gest(at(lt, 15.6, 17.4), 'point')} autoBlink />
      
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="worried" shock={at(lt, 9.4, 12) ? 1 : 0} gesture={gest(at(lt, 9.4, 11.4), 'point')} autoBlink />
      <Blur x={ZX - 160} y={GG} t={t} tc={tc} flip brow="worried" />
      <Pip x={1300} y={GG - 300 + Math.sin(t * 6) * 10} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" gesture={gest(lt < 3, 'point')} autoBlink />
      
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="worried" autoBlink />
    </Garden>
  );
};

const Try1: React.FC<P> = ({t, lt, tc, pf}) => {
  const lx = logAt(t - sceneStart('alarm'));
  // Blur: runs right past the log and off, then back left past it again
  const zx = lt < 2.4 ? 1100 : lt < 4.6 ? lerp(1100, 3400, (lt - 2.4) / 2.2) : lt < 13.4 ? 3400 : lt < 14.4 ? lerp(2000, 2240, (lt - 13.4)) : lt < 17.8 ? 2240 : lt < 19.6 ? lerp(2240, -800, (lt - 17.8) / 1.8) : lt < 25 ? -800 : lerp(-800, 1000, Math.min(1, (lt - 25) / 0.8));
  const run = (lt > 2.4 && lt < 4.6) || (lt > 17.8 && lt < 19.6) || (lt > 25 && lt < 25.8);
  const cam = shotAt([{from: 0, cx: 1100, cy: 790, z: 3.0, push: 0.05}, {from: 2.4, cx: 1300, cy: 620, z: 1.2}, {from: 4.6, cx: lx, cy: 800, z: 2.6}, {from: 7.2, cx: 900, cy: 700, z: 2.6, push: 0.04},
    {from: 9.4, cx: 1800, cy: 640, z: 1.3}, {from: 11.6, cx: 2160, cy: 780, z: 2.8, push: 0.05}, {from: 14.4, cx: 2240, cy: 790, z: 3.2, push: 0.05}, {from: 17.8, cx: 1300, cy: 620, z: 1.1}, {from: 21.8, cx: 800, cy: 790, z: 3.0, push: 0.05},
    {from: 24.0, cx: lx, cy: 800, z: 2.4}, {from: 26.2, cx: 1000, cy: 790, z: 3.2, push: 0.06}, {from: 28.4, cx: 1100, cy: 600, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <River t={t}><LogSnooze x={lx} t={t} tc={tc} pf={pf} /></River>
      <Svg><g filter={pf_()}>{[[2240, 120], [2360, 100], [2120, 90]].map(([x, r], i) => <circle key={i} cx={x} cy={GG - 60} r={r} fill={i % 2 ? '#3F7D5A' : '#4E8A60'} stroke={C.charcoal} strokeWidth={3} />)}</g></Svg>
      {lt > 14.4 && lt < 17.8 && <><Stars x={2240} y={GG - 300} t={t} /><Blur x={2240} y={GG + 10} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow="worried" /></>}
      <Cape x={TX - 120} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX - 120} y={GG} scale={0.62} t={tc} brow="worried" autoBlink />
      
      <Mango x={800} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="angry" gesture={gest(at(lt, 21.8, 23.6), 'facepalm')} autoBlink />
      <Pip x={900} y={GG - 300 + Math.sin(t * 6) * 10} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" autoBlink />
      {(lt < 14.4 || lt > 17.8) && zx > -700 && zx < 3300 && <Blur x={zx} y={GG} t={t} tc={tc} flip={lt > 17.8 && lt < 25} running={run} trail={run ? (lt > 17.8 && lt < 25 ? -1 : 1) : 0} mouth={mouthOf('zip', t, pf)} brow={lt > 25 ? 'sad' : 'happy'} />}
      {run && zx > -700 && zx < 3300 && <Speed x={zx} y={GG - 100} dir={lt > 17.8 && lt < 25 ? -1 : 1} s={1.2} />}
    </Garden>
  );
};

const Try2: React.FC<P> = ({t, lt, tc, pf}) => {
  const lx = logAt(t - sceneStart('alarm'));
  const VX = 1300;
  const sw = iv(lt, [17.6, 22.0], [0, 1]);
  const ang = -60 + Math.sin(sw * Math.PI * 0.75) * 110;
  const fall = lt > 23.6 ? iv(lt, [23.6, 25.0], [0, 1]) : 0;
  const mxS = VX + Math.sin(ang * Math.PI / 180) * 520, myS = GG - 700 + Math.cos(ang * Math.PI / 180) * 520;
  const mx = lt < 17.6 ? 900 : lt < 23.6 ? mxS : lerp(mxS, mxS + 120, fall), my = lt < 17.6 ? GG : lt < 23.6 ? myS : lerp(myS, GG - 90, fall);
  const spray = at(lt, 2.4, 6.6);
  const cam = shotAt([{from: 0, cx: 1500, cy: 720, z: 2.6, push: 0.04}, {from: 2.4, cx: 1700, cy: 640, z: 1.5}, {from: 7.6, cx: 900, cy: 790, z: 3.0, push: 0.05}, {from: 9.4, cx: lx, cy: 800, z: 2.6, dx: 60},
    {from: 11.4, cx: 1500, cy: 720, z: 3.0, push: 0.05}, {from: 15.6, cx: 900, cy: 780, z: 3.0}, {from: 17.6, cx: VX, cy: 560, z: 1.4}, {from: 22.0, cx: mxS, cy: myS + 120, z: 2.8, push: 0.05}, {from: 24.6, cx: mxS + 100, cy: 760, z: 2.4},
    {from: 26.6, cx: 900, cy: 720, z: 3.0, push: 0.05}, {from: 28.6, cx: mxS + 120, cy: 820, z: 3.0, push: 0.06}, {from: 30.4, cx: 1200, cy: 600, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <River t={t} front={lt > 24.6 ? <Svg><path d={`M ${mxS + 30} ${GG - 60} q 60 -30 120 0`} stroke="#9CC3D5" strokeWidth={6} fill="none" /></Svg> : null}>
        <LogSnooze x={lx} t={t} tc={tc} pf={pf} />
        {lt > 23.6 && <><Mango x={mx} y={my} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="sad" shock={fall < 1 ? 1 : 0} autoBlink /></>}
      </River>
      {spray && <Svg>{[0, 1, 2, 3, 4].map((i) => { const k = ((lt - 2.4) * 2 + i / 5) % 1; return <circle key={i} cx={lerp(1560, lx + 120, k)} cy={GG - 260 - Math.sin(k * Math.PI) * 160 + k * 120} r={22 - k * 8} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />; })}</Svg>}
      {spray && <Speed x={lx + 260} y={LOGY} dir={1} s={0.8} />}
      <Svg><path d={`M ${VX} ${GG - 800} L ${VX} ${GG - 700}`} stroke="#6A4A30" strokeWidth={30} /><path d={`M ${VX - 200} ${GG - 700} L ${VX + 200} ${GG - 700}`} stroke="#6A4A30" strokeWidth={34} strokeLinecap="round" /></Svg>
      {lt > 17.6 && lt < 23.6 && <Svg><path d={`M ${VX} ${GG - 700} L ${mx} ${my - 190}`} stroke="#3F7D5A" strokeWidth={10} /></Svg>}
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} brow="worried" shock={at(lt, 24, 27) ? 0.6 : 0} autoBlink />
      {lt < 17.6 && <><Mango x={mx} y={my} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 7 ? 'angry' : 'up'} gesture={gest(at(lt, 7.6, 9.4), 'point')} autoBlink /></>}
      {lt > 17.6 && lt < 23.6 && <><Mango x={mx} y={my} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 21.6 ? 'worried' : 'happy'} shock={lt > 21.6 ? 1 : 0} autoBlink /></>}
      <Pip x={TX + 200} y={GG - 300 + Math.sin(t * 6) * 10} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="worried" autoBlink />
      
      <Ellie x={1600} y={GG} scale={0.55} flip t={tc} talking={talking('ellie', t)} brow={lt > 11 ? 'worried' : 'happy'} gesture={gest(at(lt, 11.4, 13.6), 'facepalm')} autoBlink />
      <Blur x={1950} y={GG} t={t} tc={tc} flip brow="worried" />
    </Garden>
  );
};

const Try3: React.FC<P> = ({t, lt, tc, pf}) => {
  const lx = logAt(t - sceneStart('alarm'));
  const beep = at(lt, 4.4, 6.8);
  const cam = shotAt([{from: 0, cx: 1400, cy: 640, z: 2.4}, {from: 4.4, cx: lx, cy: 700, z: 2.4, push: 0.04}, {from: 7.0, cx: lx + 40, cy: 860, z: 3.6, push: 0.06}, {from: 10.4, cx: 1200, cy: 790, z: 3.0},
    {from: 12.4, cx: lx + 200, cy: 760, z: 1.6}, {from: 15.4, cx: 1500, cy: 720, z: 2.8, push: 0.05}, {from: 18.0, cx: FALLX - 100, cy: 760, z: 2.0, push: 0.06}, {from: 20.6, cx: 1000, cy: 760, z: 3.4, push: 0.08}, {from: 23.6, cx: 1400, cy: 600, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam} shake={beep ? Math.sin(t * 70) * 4 : 0}>
      <River t={t}><LogSnooze x={lx} t={t} tc={tc} pf={pf} /></River>
      {lt > 9 && lt < 14 && <Zs x={lx + 60} y={LOGY - 180} t={t} s={1.4} />}
      <Pip x={lt < 3 ? lerp(1100, lx, lt / 3) : lx} y={LOGY - 200 + Math.sin(t * 7) * 12} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={lt > 9 ? 'sad' : 'angry'} autoBlink />
      {beep && <Bang x={lx + 260} y={LOGY - 420} k={(lt - 4.4) / 2.4} text="BEEP BEEP!" />}
      <Cape x={1000} y={GG} s={0.99} t={t} />
      <TurtelFront x={1000} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 20 ? 'angry' : 'worried'} smug={lt > 20.6} autoBlink />
      <Blur x={1250} y={GG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow="worried" />
      
      <Ellie x={1500} y={GG} scale={0.55} flip t={tc} talking={talking('ellie', t)} brow="worried" autoBlink />
      {at(lt, 15.4, 20) && <Sweat x={1450} y={GG - 330} t={t} />}
    </Garden>
  );
};

const Save: React.FC<P> = ({t, lt, tc, pf}) => {
  const lx0 = logAt(sceneStart('save') - sceneStart('alarm'));
  // Turtel: slides into the water (3.6), swims fast to the log (to 12), pushes it to the bank (16-23.4)
  const swimX = lt < 3.6 ? 1000 : lt < 12 ? lerp(1000, lx0 + 200, (lt - 3.6) / 8.4) : lt < 16 ? lx0 + 200 : 0;
  const lx = lt < 16 ? lx0 + (lt < 12 ? lt * 3 : 36) : lerp(lx0 + 36, 1300, iv(lt, [16, 23.4], [0, 1]));
  const swimX2 = lt < 16 ? swimX : lx + 230;
  const inWater = lt > 3.6 && lt < 24.6;
  const ty = inWater ? GG - 60 : GG;
  const cam = shotAt([{from: 0, cx: 1250, cy: 790, z: 3.0, push: 0.05}, {from: 3.0, cx: 1000, cy: 700, z: 2.4}, {from: 5.0, cx: 1100, cy: 720, z: 3.0}, {from: 8.0, cx: 1500, cy: 640, z: 1.3},
    {from: 10.6, cx: 800, cy: 790, z: 3.0, push: 0.05}, {from: 12.6, cx: lx0 + 100, cy: 760, z: 2.6, push: 0.04}, {from: 16.6, cx: 1800, cy: 720, z: 2.4, push: 0.04}, {from: 19.6, cx: 1600, cy: 640, z: 1.4},
    {from: 23.4, cx: 1350, cy: 760, z: 2.6}, {from: 24.0, cx: 1250, cy: 790, z: 3.0, push: 0.05}, {from: 27.2, cx: 1500, cy: 820, z: 3.6, push: 0.08}, {from: 31.6, cx: 1200, cy: 620, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <River t={t}>
        <LogSnooze x={lx} t={t} tc={tc} pf={pf} />
        {inWater && <><Cape x={swimX2} y={ty} s={0.99} t={t} /><TurtelFront x={swimX2} y={ty} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="angry" smug={lt > 16} autoBlink /></>}
        {inWater && lt > 4 && lt < 12 && <Speed x={swimX2} y={ty - 160} dir={1} s={1} />}
      </River>
      {at(lt, 3.6, 4.6) && <Puff x={1000} y={GG - 60} k={(lt - 3.6) / 1.0} color="#9CC3D5" r={60} />}
      {!inWater && <><Cape x={lt < 3.6 ? 1000 : 1500} y={GG} s={0.99} t={t} /><TurtelFront x={lt < 3.6 ? 1000 : 1500} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" smug={lt > 26} autoBlink /></>}
      <Blur x={700} y={GG} t={t} tc={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 10 ? 'happy' : 'up'} shock={at(lt, 10.6, 14) ? 1 : 0} />
      
      <Mango x={500} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" shock={at(lt, 10.6, 14) ? 1 : 0} gesture={gest(at(lt, 10.6, 12.6), 'point')} autoBlink />
      <Pip x={900} y={GG - 300 + Math.sin(t * 6) * 10} scale={0.42} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      
      <Ellie x={300} y={GG} scale={0.5} t={tc} talking={talking('ellie', t)} brow="happy" earFlap={lt > 24 ? Math.abs(Math.sin(t * 6)) : 0} autoBlink />
    </Garden>
  );
};

// ---------- PAYOFF: The Jungle Squad ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: ZX, cy: 790, z: 3.0, push: 0.05}, {from: 3.0, cx: 1000, cy: 600, z: 1.2}, {from: 5.6, cx: EX, cy: 720, z: 2.6}, {from: 9.0, cx: PX, cy: 700, z: 3.0, push: 0.05},
    {from: 11.4, cx: 1000, cy: 600, z: 1.1}, {from: 14.6, cx: TX, cy: 760, z: 3.4, push: 0.07}, {from: 18.0, cx: 1000, cy: 620, z: 1.2}], lt);
  const cheer = lt > 9;
  const zh = hops(lt, {speed: 3.6, h: 50}), mh = hops(lt + 0.3, {speed: 3.2, h: 40});
  return (
    <Garden t={t} cam={cam}>
      <Banner x={1000} y={GG - 540} text="THE JUNGLE SQUAD!" />
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" smug={lt > 14} autoBlink />
      <Squash x={MX} y={GG} amount={cheer ? mh.squash : 0}><Mango x={MX} y={GG + (cheer ? mh.y : 0)} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" autoBlink /></Squash>
      <Squash x={ZX} y={GG} amount={cheer ? zh.squash : 0}><Blur x={ZX} y={GG + (cheer ? zh.y : 0)} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(lt < 4, 'thumbsUp')} /></Squash>
      <Pip x={PX} y={GG - 240 + Math.sin(t * 6) * 16} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      
      <Ellie x={EX} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" earFlap={cheer ? Math.abs(Math.sin(t * 6)) : 0} autoBlink />
      {cheer && <Confetti t={lt} t0={9} x={1000} />}
    </Garden>
  );
};

// ---------- BUTTON: Snooze wakes up ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: SN.x, cy: 560, z: 3.0, push: 0.05}, {from: 6.6, cx: 1100, cy: 640, z: 1.3}, {from: 8.8, cx: ZX, cy: 790, z: 3.0, push: 0.06}, {from: 10.4, cx: MX, cy: 790, z: 3.0, push: 0.05}, {from: 12.2, cx: 1100, cy: 620, z: 1.1}], lt);
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} mouth={mouthOf('snooze', t, pf)} awake={lt < 7 ? 0.6 : 0} />
      <Cape x={TX} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} brow="happy" smug={lt > 9} autoBlink />
      
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" autoBlink />
      <Blur x={ZX} y={GG} t={t} tc={tc} flip mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 8.8, 10.4), 'thumbsUp')} />
      <Pip x={PX} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} brow="happy" autoBlink />
      <Svg><rect x={EX - 140} y={GG - 40} width={220} height={40} rx={20} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} filter={pf_()} /></Svg>
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Superhero Training Day 🦸" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, heroes1: Heroes1, heroes2: Heroes2, heroes3: Heroes3, alarm: Alarm, try1: Try1, try2: Try2, try3: Try3, save: Save, payoff: Payoff, button: Button, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number; bg?: string; fg?: string}> = ({text, lt, t0, size = 68, bg = C.mustard, fg = C.charcoal}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: bg, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: fg}}>{text}</span>
  </div>
);

export const HeroesEpisode: React.FC = () => {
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
      {sc.id === 'cold' && lt > 0.3 && lt < 3.0 && <Tag text="What was THAT?! 💨" lt={lt} t0={0.3} size={64} />}
      {sc.id === 'heroes1' && lt > 4.4 && lt < 8.4 && <Tag text="THE BLUR ⚡" lt={lt} t0={4.4} bg={BLUE} fg="#FBF7EE" />}
      {sc.id === 'heroes1' && lt > 16 && lt < 19.6 && <Tag text="TRUNK TANK 💪" lt={lt} t0={16} bg={PURPLE} fg="#FBF7EE" />}
      {sc.id === 'heroes2' && lt > 0.8 && lt < 4.6 && <Tag text="BANANA BOOMERANG 🍌" lt={lt} t0={0.8} />}
      {sc.id === 'heroes2' && lt > 16 && lt < 19.4 && <Tag text="ECHO 🦜" lt={lt} t0={16} bg={C.brick} fg="#FBF7EE" />}
      {sc.id === 'alarm' && lt < 2.6 && <Tag text="🚨 EMERGENCY! 🚨" lt={lt} t0={0} bg={C.brick} fg="#FBF7EE" />}
      {sc.id === 'button' && lt > 12.2 && <Tag text="Tag your superhero squad 🦸" lt={lt} t0={12.2} size={54} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

export const HeroesEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 1000, cy: 760, z: 1.9}}>
        <Cape x={700} y={GG} s={0.99} t={0.3} />
        <TurtelFront x={700} y={GG} scale={0.62} t={t} brow="up" smug />
        
        <Mango x={960} y={GG} scale={0.6} t={t} brow="happy" mouth={1} />
        <Blur x={1220} y={GG} t={0.3} tc={t} flip running trail={-1} brow="happy" mouth={1} />
        
        <Ellie x={1460} y={GG} scale={0.5} flip t={t} brow="happy" />
        <Pip x={1200} y={GG - 360} scale={0.42} flip t={t} flap={1} brow="happy" mouth={1} />
      </Garden>
      <div style={{position: 'absolute', left: 50, top: 46}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 110, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>JUNGLE HEROES!</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
