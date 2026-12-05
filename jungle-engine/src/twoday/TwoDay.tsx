// Sun 6 Dec main episode (5:00, 1920x1080): "Two Versions of the Same Day: Turtel vs Zip". Pairs with the Short "Slow Morning vs Fast Morning".
// Split screen (trend: "two versions of the same thing"): left half = Turtel (slow), right half = Zip (fast); full screen when they meet.
// Places: Turtel's room, Zip's room, breakfast garden, forest path, the river, Party Hill (day + night) + intro/end screen.
// Fact (2 sources): turtles have no teeth, only a keratin beak (PBS Nature "Turtle anatomy"; EBSCO Research Starters "Turtles and tortoises").
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango, Sunflower} from '../props';
import {Pip, Breakfast} from '../props2';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Puff, Speed, Bang, lerp, at, Cake} from '../sneak/SneakEpisode';
import {DayBG, Floor, FG, GG, Garden, Ground, SN, SnoozeTree, TRX, setBoil as setAntBoil} from '../ants/AntEpisode';
import tl from './tl.json';

const W = 1920, H = 1080, HW = 960;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setAntBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
type Cam = {cx: number; cy: number; z: number};
const Big: React.FC<{c: string}> = ({c}) => <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: c}} />;
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ======================= SPLIT SCREEN =======================
export const Half: React.FC<{side: 0 | 1; vertical?: boolean; children: React.ReactNode}> = ({side, vertical, children}) => (
  <div style={vertical ? {position: 'absolute', left: 0, top: side * 960, width: 1080, height: 960, overflow: 'hidden'} : {position: 'absolute', left: side * HW, top: 0, width: HW, height: H, overflow: 'hidden'}}>{children}</div>
);
// torn paper strip between the halves
export const Divider: React.FC<{vertical?: boolean; off?: number}> = ({vertical, off = 0}) => {
  const pts = Array.from({length: 41}).map((_, i) => [i / 40, (i % 2 ? 1 : 0) * 6 + ((i * 7) % 5)]);
  const L = vertical ? 1080 : 1080;
  const d = 'M 0 0 ' + pts.map(([k, j]) => `L ${j} ${k * L}`).join(' ') + ` L ${26 + (pts[40][1])} ${L} ` + [...pts].reverse().map(([k, j]) => `L ${26 + j} ${k * L}`).join(' ') + ' Z';
  return (
    <svg style={vertical ? {position: 'absolute', left: 0, top: 947 - off, overflow: 'visible', transform: 'rotate(-90deg) translate(-26px, 0)', transformOrigin: '0 0'} : {position: 'absolute', left: HW - 15, top: -off, overflow: 'visible'}} width={32} height={L}>
      <g filter={pf_()} transform={vertical ? 'translate(0 0)' : undefined}>
        <path d={d} fill="#2B2B2B" opacity={0.25} transform="translate(4 0)" />
        <path d={d} fill={C.cream} />
      </g>
    </svg>
  );
};
const SideTag: React.FC<{side: 0 | 1; who: string; clock: string; k?: number}> = ({side, who, clock, k = 1}) => (
  <div style={{position: 'absolute', top: 24, left: side ? HW + 24 : 24, transform: `scale(${k})`, transformOrigin: side ? 'left top' : 'left top'}}>
    <span style={{display: 'inline-block', background: side ? C.mustard : '#9BC48A', padding: '6px 18px', fontFamily: F, fontWeight: 800, fontSize: 40, color: C.charcoal, transform: `rotate(${side ? 2 : -2}deg)`}}>{who} <span style={{opacity: 0.75}}>⏰ {clock}</span></span>
  </div>
);

// ======================= PROPS =======================
export const AlarmClock: React.FC<{x: number; y: number; s?: number; ring?: boolean; t: number}> = ({x, y, s = 1, ring, t}) => {
  const sh = ring ? Math.sin(t * 60) * 6 : 0;
  return (
    <Svg>
      <g transform={`translate(${x + sh} ${y}) rotate(${ring ? Math.sin(t * 50) * 8 : 0}) scale(${s})`} filter={pf_()}>
        <path d="M -30 0 l -10 14 M 30 0 l 10 14" stroke={C.charcoal} strokeWidth={6} strokeLinecap="round" />
        <circle cx={-28} cy={-52} r={16} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} />
        <circle cx={28} cy={-52} r={16} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} />
        <circle cx={0} cy={-24} r={38} fill={C.brick} stroke={C.charcoal} strokeWidth={3} />
        <circle cx={0} cy={-24} r={28} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} />
        <path d="M 0 -24 L 0 -44 M 0 -24 L 14 -24" stroke={C.charcoal} strokeWidth={3.5} strokeLinecap="round" />
      </g>
      {ring && [0, 1].map((i) => <path key={i} d={`M ${x + (i ? 60 : -60) * s} ${y - 70 * s} q ${(i ? 16 : -16) * s} ${-14 * s} ${(i ? 6 : -6) * s} ${-34 * s}`} stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />)}
    </Svg>
  );
};
export const Present: React.FC<{x: number; y: number; s?: number; messy?: boolean; open?: number}> = ({x, y, s = 1, messy, open = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <rect x={-60} y={-100} width={120} height={100} rx={6} fill={messy ? '#7DB86A' : C.brick} stroke={C.charcoal} strokeWidth={3} transform={messy ? 'rotate(-4)' : undefined} />
      <rect x={-10} y={-100} width={20} height={100} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} />
      {messy && <path d="M -60 -60 L 50 -96 M -40 -2 L 60 -70" stroke="#FBF7EE" strokeWidth={4} />}
      {messy && <path d="M 56 -20 l 26 -10 l -4 18 Z" fill="#7DB86A" stroke={C.charcoal} strokeWidth={2} />}
      <g transform={`translate(0 ${-100 - open * 90}) rotate(${open * -30})`}>
        <rect x={-68} y={-24} width={136} height={26} rx={5} fill={messy ? '#6FAE5E' : C.brick} stroke={C.charcoal} strokeWidth={3} />
        <path d="M 0 -24 C -30 -60, -50 -20, 0 -24 C 30 -60, 50 -20, 0 -24 Z" fill={C.mustard} stroke={C.charcoal} strokeWidth={3} />
      </g>
    </g>
  </Svg>
);
// Turtel's gift: one flower in a painted pot
export const FlowerPot: React.FC<{x: number; y: number; s?: number; t: number; paint?: number}> = ({x, y, s = 1, t, paint = 1}) => (
  <>
    <Sunflower x={x} y={y - 70 * s} height={90 * s} t={t} scale={0.5 * s} />
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
        <path d="M -46 -80 L 46 -80 L 34 0 L -34 0 Z" fill="#C8763D" stroke={C.charcoal} strokeWidth={3} />
        <rect x={-52} y={-92} width={104} height={18} rx={4} fill="#D88A4E" stroke={C.charcoal} strokeWidth={3} />
        {paint > 0.3 && <circle cx={-14} cy={-40} r={9} fill={C.mustard} />}
        {paint > 0.6 && <circle cx={14} cy={-34} r={8} fill="#FBF7EE" />}
        {paint > 0.9 && <path d="M -26 -14 q 26 12 52 0" stroke="#FBF7EE" strokeWidth={4} fill="none" />}
      </g>
    </Svg>
  </>
);
const Berry: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}><path d="M 0 0 C -22 -10, -20 -34, 0 -34 C 20 -34, 22 -10, 0 0 Z" fill={C.brick} stroke={C.charcoal} strokeWidth={2.5} /><path d="M -10 -34 l 10 -8 l 10 8" stroke="#4E8A60" strokeWidth={5} fill="none" /><circle cx={-6} cy={-20} r={2} fill={C.mustard} /><circle cx={6} cy={-14} r={2} fill={C.mustard} /></g></Svg>
);
const Carrots: React.FC<{x: number; y: number; t: number; t0: number; n?: number}> = ({x, y, t, t0, n = 6}) => (
  <Svg><g filter={pf_()}>{Array.from({length: n}).map((_, i) => { const k = t - t0 - i * 0.3; if (k < 0 || k > 0.7) return null; const px = x + Math.sin(i * 2) * 40 + k * 140 * (i % 2 ? 1 : -1), py = y - 120 * Math.sin((k / 0.7) * Math.PI); return <path key={i} d={`M ${px} ${py} l 26 -8 l -22 18 Z`} fill="#E8862F" stroke={C.charcoal} strokeWidth={2} transform={`rotate(${k * 500} ${px} ${py})`} />; })}</g></Svg>
);
export const Table: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 260}) => (
  <Svg><g filter={pf_()}><rect x={x - 16} y={y - 120} width={32} height={120} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /><rect x={x - w / 2} y={y - 136} width={w} height={22} rx={6} fill="#B07B48" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
);
const Toothbrush: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg><g transform={`translate(${x + Math.sin(t * 30) * 8} ${y}) rotate(-20)`} filter={pf_()}><rect x={-60} y={-5} width={80} height={10} rx={5} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} /><rect x={14} y={-16} width={20} height={12} rx={3} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} /></g></Svg>
);
export const Bunting: React.FC<{x0: number; x1: number; y: number; t: number}> = ({x0, x1, y, t}) => (
  <Svg>
    <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + 70} ${x1} ${y}`} stroke="#2a2a2a" strokeWidth={3} fill="none" />
    <g filter={pf_()}>{Array.from({length: 12}).map((_, i) => { const k = (i + 0.5) / 12, x = x0 + (x1 - x0) * k, yy = y + 4 * 70 * k * (1 - k) / 2 * 2; return <path key={i} d={`M ${x - 22} ${yy} L ${x + 22} ${yy} L ${x} ${yy + 46} Z`} fill={[C.brick, C.mustard, '#9BC48A', '#9CC3D5'][i % 4]} stroke={C.charcoal} strokeWidth={2} transform={`rotate(${Math.sin(t * 2 + i) * 5} ${x} ${yy})`} />; })}</g>
  </Svg>
);
const ClockPost: React.FC<{x: number; y: number; time: string}> = ({x, y, time}) => (
  <Svg><g filter={pf_()}><rect x={x - 10} y={y - 260} width={20} height={260} fill="#6A4A30" /><circle cx={x} cy={y - 300} r={66} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={5} />
    {time === '12' ? <path d={`M ${x} ${y - 300} L ${x} ${y - 350} M ${x} ${y - 300} L ${x + 2} ${y - 340}`} stroke={C.charcoal} strokeWidth={6} strokeLinecap="round" /> : <path d={`M ${x} ${y - 300} L ${x - 8} ${y - 350} M ${x} ${y - 300} L ${x - 24} ${y - 328}`} stroke={C.charcoal} strokeWidth={6} strokeLinecap="round" />}
    <text x={x} y={y - 400} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.charcoal}>{time === '12' ? '12:00' : '11:50'}</text></g></Svg>
);
export const PartyHat: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = C.brick}) => (
  <Svg><g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}><path d="M -28 0 L 0 -70 L 28 0 Z" fill={c} stroke={C.charcoal} strokeWidth={3} /><circle cx={0} cy={-72} r={9} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} /><circle cx={-8} cy={-24} r={4} fill="#FBF7EE" /><circle cx={8} cy={-44} r={3} fill="#FBF7EE" /></g></Svg>
);

// ======================= PLACE: BEDROOMS =======================
export const FLOOR = 960;
export const Room: React.FC<{v: 't' | 'z'; cam: Cam; vw?: number; vh?: number; shake?: number; t: number; clock?: boolean; ring?: boolean; children?: React.ReactNode; front?: React.ReactNode}> = ({v, cam, vw = HW, vh = H, shake = 0, t, clock = true, ring, children, front}) => {
  const wall = v === 't' ? '#CFE3C0' : '#F2C9A0', wall2 = v === 't' ? '#BDD7AC' : '#E8B78A';
  return (
    <Camera W={vw} H={vh} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
      <Big c={wall} />
      <Svg>
        {Array.from({length: 14}).map((_, i) => <rect key={i} x={-600 + i * 160} y={-800} width={60} height={1760} fill={wall2} opacity={0.6} />)}
        <g filter={pb_()}>
          {v === 't' ? <>
            <circle cx={640} cy={420} r={110} fill="#BFE0EE" stroke="#8A6040" strokeWidth={14} />
            <circle cx={600} cy={460} r={40} fill="#7FB07A" /><circle cx={680} cy={470} r={34} fill="#6E9E5A" />
            <rect x={960} y={560} width={120} height={160} rx={8} fill="#FBF7EE" stroke="#8A6040" strokeWidth={8} /><circle cx={1020} cy={640} r={34} fill="#9BC48A" />
          </> : <>
            <rect x={540} y={300} width={220} height={200} fill="#BFE0EE" stroke="#8A6040" strokeWidth={14} /><path d="M 650 300 L 650 500 M 540 400 L 760 400" stroke="#8A6040" strokeWidth={8} />
            <rect x={-60} y={360} width={150} height={200} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={3} transform="rotate(-4 15 460)" /><path d="M 0 500 l 40 -100 l 10 20 l 10 -24 Z" fill="#E8862F" stroke={C.charcoal} strokeWidth={3} />
            <rect x={940} y={560} width={150} height={110} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} transform="rotate(5 1015 615)" />
          </>}
        </g>
        <rect x={-2500} y={FLOOR} width={8000} height={1400} fill={v === 't' ? '#B08A5C' : '#A87A50'} />
        <rect x={-2500} y={FLOOR} width={8000} height={14} fill="#8A6040" />
        <g filter={pb_()}>
          <ellipse cx={560} cy={FLOOR + 50} rx={300} ry={36} fill={v === 't' ? '#9BC48A' : '#C8553D'} opacity={0.8} />
          {/* bed */}
          <rect x={140} y={760} width={30} height={200} fill="#6A4A30" />
          <rect x={150} y={820} width={500} height={90} rx={14} fill="#8A6040" />
          <rect x={160} y={780} width={480} height={50} rx={20} fill="#FBF7EE" />
          <ellipse cx={230} cy={780} rx={70} ry={32} fill="#FBF7EE" stroke="#D8CCB4" strokeWidth={3} />
          {/* nightstand */}
          <rect x={720} y={840} width={140} height={120} rx={8} fill="#8A6040" />
          <rect x={712} y={830} width={156} height={18} rx={5} fill="#A87A50" />
        </g>
      </Svg>
      {clock && <AlarmClock x={790} y={830} s={0.9} t={t} ring={ring} />}
      {children}
      {front}
    </Camera>
  );
};
// blanket over whoever is in bed (draw as `front`)
export const Blanket: React.FC<{v: 't' | 'z'; off?: number; t?: number}> = ({v, off = 0}) => (
  <Svg><g filter={pf_()} transform={`translate(0 ${off})`}><path d="M 250 800 C 300 760, 620 770, 650 800 L 660 900 L 240 900 Z" fill={v === 't' ? '#6E9E5A' : C.mustard} stroke={C.charcoal} strokeWidth={3} /><path d="M 260 830 L 640 830" stroke="#FBF7EE" strokeWidth={6} opacity={0.6} /></g></Svg>
);

// ======================= PLACE: THE RIVER =======================
export const RW = 950, STONES = [760, 920, 1080, 1240];
export const RiverPlace: React.FC<{t: number; cam: Cam; shake?: number; vw?: number; vh?: number; children: React.ReactNode; front?: React.ReactNode}> = ({t, cam, shake = 0, vw = W, vh = H, children, front}) => (
  <Camera W={vw} H={vh} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <Big c="#F3E9D2" />
    <DayBG />
    <Ground y={GG} />
    <Svg>
      <rect x={620} y={RW - 40} width={1000} height={2000} fill="#4A7FA8" />
      <path d={`M 620 ${RW - 40} C 640 ${RW + 40}, 600 ${RW + 200}, 560 1400 L -2000 1400 L -2000 ${RW - 40} Z`} fill="#6E9E5A" />
      <path d={`M 1620 ${RW - 40} C 1600 ${RW + 40}, 1640 ${RW + 200}, 1680 1400 L 4000 1400 L 4000 ${RW - 40} Z`} fill="#6E9E5A" />
      {Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${660 + ((i * 97 + t * 60) % 900)} ${RW + 10 + (i % 4) * 30} q 20 -8 40 0`} stroke="#9CC3D5" strokeWidth={4} fill="none" />)}
      <g filter={pf_()}>{STONES.map((x, i) => <ellipse key={i} cx={x} cy={RW - 6} rx={54} ry={20} fill="#9E9A8E" stroke={C.charcoal} strokeWidth={3} />)}</g>
    </Svg>
    {children}
    {front}
  </Camera>
);
export const WaterFront: React.FC<{x0: number; x1: number; t: number}> = ({x0, x1, t}) => (
  <Svg><path d={`M ${x0} ${RW + 30} ${Array.from({length: 9}).map((_, i) => `Q ${x0 + (x1 - x0) * (i + 0.5) / 9} ${RW + 18 + Math.sin(t * 4 + i) * 6} ${x0 + (x1 - x0) * (i + 1) / 9} ${RW + 30}`).join(' ')} L ${x1} 1400 L ${x0} 1400 Z`} fill="#4A7FA8" opacity={0.92} /></Svg>
);

// ======================= SCENES =======================
const TB = {x: 400, y: 840}; // in-bed point
// ---------- COLD OPEN (split) ----------
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const camL = shotAt([{from: 0, cx: 500, cy: 700, z: 1.5}, {from: 4.8, cx: 430, cy: 740, z: 2.6, push: 0.05}], lt);
  const camR = shotAt([{from: 0, cx: 500, cy: 700, z: 1.5}, {from: 1.0, cx: 600, cy: 720, z: 1.3}, {from: 2.2, cx: 600, cy: 760, z: 2.4, push: 0.05}, {from: 5.0, cx: 560, cy: 720, z: 1.5}, {from: 7.6, cx: 600, cy: 760, z: 2.8, push: 0.06}], lt);
  const zj = jump(lt, {t0: 1.0, dur: 0.4, from: [TB.x, TB.y - 40], to: [900, FLOOR], h: 160});
  const zp = lt < 1.0 ? {x: TB.x, y: TB.y - 40, squash: 0, air: false} : lt < 1.4 ? zj : lt < 2.0 ? {x: 2000, y: FLOOR, squash: 0, air: false} : {x: 600, y: FLOOR + (lt > 2.6 ? hops(lt, {speed: 3, h: 30}).y : 0), squash: 0, air: false};
  return (
    <>
      <Half side={0}>
        <Room v="t" t={t} cam={camL} ring={lt < 2.4} front={<Blanket v="t" />}>
          <TurtelFront x={TB.x} y={TB.y} scale={0.55} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={lt < 4.8 || lt > 7.4 ? true : undefined} wink={at(lt, 4.8, 7.4) ? 1 : 0} brow="sad" />
          {lt > 7.6 && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={TB.x + 60 + k * 60} y={TB.y - 220 - k * 100} fontSize={38 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
        </Room>
      </Half>
      <Half side={1}>
        <Room v="z" t={t} cam={camR} ring={lt < 1.0} front={lt < 1.0 ? <Blanket v="z" /> : undefined}>
          {lt >= 1.0 && <Blanket v="z" off={-30} />}
          <Squash x={zp.x} y={zp.y} amount={zp.squash}><Zip x={zp.x} y={zp.y} scale={0.55} flip={lt > 7.4} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" shock={at(lt, 0.4, 1.0) ? 1 : 0} gesture={gest(at(lt, 2.2, 4.2), 'thumbsUp')} running={zp.air} earLag={zp.air ? 30 : 0} autoBlink /></Squash>
          {at(lt, 1.0, 1.8) && <Speed x={1000} y={FLOOR - 80} dir={1} s={0.8} />}
          {at(lt, 1.95, 2.4) && <Puff x={600} y={FLOOR} k={(lt - 1.95) / 0.45} />}
        </Room>
      </Half>
    </>
  );
};

// ---------- SETUP: Pip in both rooms ----------
const PIPW = {x: 640, y: 540};
const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const camL = shotAt([{from: 0, cx: 520, cy: 640, z: 1.3}, {from: 0.6, cx: 600, cy: 560, z: 2.6, push: 0.04}, {from: 8.6, cx: 420, cy: 760, z: 2.0}, {from: 12.0, cx: 360, cy: 760, z: 2.6, push: 0.05}, {from: 16.2, cx: 620, cy: 560, z: 3.0, push: 0.06}, {from: 19.6, cx: 520, cy: 640, z: 1.3}], lt);
  const camR = shotAt([{from: 0, cx: 520, cy: 640, z: 1.3}, {from: 0.6, cx: 600, cy: 560, z: 2.6, push: 0.04}, {from: 8.6, cx: 560, cy: 760, z: 2.6, push: 0.05}, {from: 12.0, cx: 560, cy: 700, z: 1.5}, {from: 16.2, cx: 620, cy: 560, z: 3.0, push: 0.06}, {from: 19.6, cx: 520, cy: 640, z: 1.3}], lt);
  const pj = jump(lt, {t0: 0, dur: 0.7, from: [1100, 200], to: [PIPW.x, PIPW.y], h: -60});
  const pip = (side: number) => <Squash x={pj.x} y={pj.y} amount={pj.squash}><Pip x={pj.x} y={pj.y} scale={0.44} flip t={t} flap={pj.air ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow={lt > 16 ? 'worried' : 'happy'} look={lt > 16.2 ? (Math.sin(lt * 3) > 0 ? 1 : -1) * (side ? -1 : 1) : 0} gesture={gest(at(lt, 0.8, 3.6), 'wave') ?? gest(at(lt, 16.4, 18), 'point')} autoBlink /></Squash>;
  const zh = hops(lt, {speed: 3, h: 30});
  return (
    <>
      <Half side={0}>
        <Room v="t" t={t} cam={camL}>
          <TurtelFront x={340} y={FLOOR} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 12 ? 'up' : 'happy'} gesture={gest(at(lt, 12.2, 14), 'point')} look={0.8} autoBlink />
          {pip(0)}
        </Room>
      </Half>
      <Half side={1}>
        <Room v="z" t={t} cam={camR}>
          <Blanket v="z" off={-30} />
          <Squash x={460} y={FLOOR} amount={zh.squash}><Zip x={460} y={FLOOR + zh.y} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 8.8, 10.8), 'thumbsUp')} earLag={zh.y < -10 ? 25 : 0} autoBlink /></Squash>
          {pip(1)}
        </Room>
      </Half>
    </>
  );
};

// ---------- MORNING ROUTINES ----------
const Morning: React.FC<P> = ({t, lt, tc, pf}) => {
  const camL = shotAt([{from: 0, cx: 480, cy: 700, z: 1.4}, {from: 0.8, cx: 420, cy: 760, z: 2.2, push: 0.04}, {from: 6.0, cx: 480, cy: 700, z: 1.4}, {from: 10.8, cx: 420, cy: 740, z: 2.8, push: 0.04}, {from: 15.0, cx: 440, cy: 720, z: 2.0}, {from: 19.2, cx: 420, cy: 730, z: 3.2, push: 0.06}, {from: 23.2, cx: 480, cy: 700, z: 1.4}, {from: 30.2, cx: 420, cy: 760, z: 2.2, push: 0.03}], lt);
  const camR = shotAt([{from: 0, cx: 560, cy: 700, z: 1.4}, {from: 3.4, cx: 300, cy: 780, z: 2.6}, {from: 4.2, cx: 820, cy: 780, z: 2.6}, {from: 5.0, cx: 520, cy: 780, z: 2.6}, {from: 7.2, cx: 560, cy: 760, z: 2.4, push: 0.05}, {from: 10.8, cx: 560, cy: 700, z: 1.4},
    {from: 15.4, cx: 430, cy: 800, z: 2.0}, {from: 19.0, cx: 560, cy: 700, z: 1.4}, {from: 22.6, cx: 560, cy: 800, z: 2.6, push: 0.04}, {from: 26.4, cx: 600, cy: 780, z: 2.4}, {from: 29.0, cx: 560, cy: 700, z: 1.4}], lt);
  // Turtel: stretch, brush, realise, nap
  const stretch = at(lt, 1.0, 4.0) ? -0.35 * Math.sin(((lt - 1.0) / 3.0) * Math.PI) : 0;
  const napping = lt > 31.6;
  // Zip: teleporting routine, bed-making, boredom, exit
  const zx = lt < 3.4 ? 560 : lt < 4.2 ? 300 : lt < 5.0 ? 820 : lt < 15.0 ? 520 : lt < 22.4 ? 380 + (Math.floor((lt - 15) / 0.4) % 2) * 260 : lt < 28.4 ? 560 : lerp(560, 1400, (lt - 28.4) / 0.6);
  const bored = at(lt, 22.4, 28.2);
  const bedOn = lt < 15 || Math.floor((lt - 15) / 0.4) % 2 === 0;
  return (
    <>
      <Half side={0}>
        <Room v="t" t={t} cam={camL} front={napping ? <Blanket v="t" /> : undefined}>
          {!napping ? <>
            <Squash x={420} y={FLOOR} amount={stretch}><TurtelFront x={420} y={FLOOR} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={at(lt, 19.4, 23) ? 'up' : 'happy'} shock={at(lt, 19.4, 21.6) ? 0.8 : 0} gesture={gest(at(lt, 1.0, 4.0), 'wave')} blink={at(lt, 1.6, 3.6) ? true : undefined} autoBlink /></Squash>
            {at(lt, 11.0, 19.4) && <Toothbrush x={420 + 50} y={FLOOR - 128} t={t} />}
          </> : <TurtelFront x={TB.x} y={TB.y} scale={0.55} t={tc} viseme={visemeAt(words, 'turtel', t)} blink brow="happy" />}
          {at(lt, 19.4, 20.4) && <Bang x={420} y={FLOOR - 330} k={(lt - 19.4) / 1.0} text="!" />}
        </Room>
      </Half>
      <Half side={1}>
        <Room v="z" t={t} cam={camR}>
          {bedOn && <Blanket v="z" off={-30} />}
          <Zip x={zx} y={FLOOR - (bored ? 0 : 0)} scale={0.55} flip={lt > 22.4 && lt < 28.4} t={tc} mouth={mouthOf('zip', t, pf)} brow={bored ? 'sad' : 'happy'} running={at(lt, 2.6, 5.2) || lt > 28.4} gesture={gest(at(lt, 3.6, 5.2), 'thumbsUp') ?? gest(at(lt, 7.4, 9.4), 'shrug')} earLag={lt > 28.4 ? 30 : 0} autoBlink />
          {at(lt, 3.3, 3.6) && <Puff x={300} y={FLOOR} k={(lt - 3.3) / 0.3} />}{at(lt, 4.1, 4.4) && <Puff x={820} y={FLOOR} k={(lt - 4.1) / 0.3} />}
          {at(lt, 15, 22.4) && <Speed x={zx} y={FLOOR - 80} dir={(Math.floor((lt - 15) / 0.4) % 2) ? 1 : -1} s={0.6} />}
          {lt > 28.4 && lt < 29.4 && <Speed x={zx - 40} y={FLOOR - 80} dir={1} s={0.8} />}
        </Room>
      </Half>
    </>
  );
};

// ---------- BREAKFAST ----------
const Breakfast2: React.FC<P> = ({t, lt, tc, pf}) => {
  const camL = shotAt([{from: 0, cx: 1440, cy: 740, z: 1.5}, {from: 7.4, cx: 1360, cy: 790, z: 2.6, push: 0.04}, {from: 13.6, cx: 1440, cy: 740, z: 1.5}, {from: 18.4, cx: SN.x + 20, cy: 600, z: 2.4, push: 0.04}, {from: 23.4, cx: 1360, cy: 790, z: 2.6}], lt);
  const camR = shotAt([{from: 0, cx: 700, cy: 780, z: 2.2}, {from: 0.8, cx: 600, cy: 800, z: 3.0, push: 0.05}, {from: 3.6, cx: 830, cy: 790, z: 2.8, push: 0.05}, {from: 6.0, cx: 700, cy: 760, z: 1.6}, {from: 11.4, cx: 600, cy: 800, z: 2.6},
    {from: 12.4, cx: 900, cy: 760, z: 1.4}, {from: 14.2, cx: 830, cy: 790, z: 2.8, push: 0.04}, {from: 18.0, cx: 830, cy: 760, z: 1.6}, {from: 23.0, cx: 830, cy: 790, z: 2.8}], lt);
  const left = Math.max(0, Math.round(lerp(5, 0, (lt - 0.8) / 2.0)));
  const zx = lt < 12.4 ? 600 : lerp(600, 1800, (lt - 12.4) / 0.8);
  const bite = (a: number) => at(lt, a, a + 0.6) ? Math.abs(Math.sin(t * 10)) * 0.6 : 0;
  return (
    <>
      <Half side={0}>
        <Garden t={t} cam={camL} vw={HW}>
          <SnoozeTree x={TRX} t={t} tc={tc} dens={0.6} mouth={mouthOf('snooze', t, pf)} awake={at(lt, 18.4, 22.4) ? 0.5 : 0} />
          <Table x={1250} y={GG} w={220} />
          {lt < 9.2 && <Berry x={1250} y={GG - 136} s={1.1} />}
          <TurtelFront x={1380} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" blink={at(lt, 9.2, 11.8) ? true : undefined} gesture={gest(at(lt, 23.6, 25.4), 'point')} autoBlink />
          {at(lt, 9.2, 11.8) && <Svg><circle cx={1380} cy={GG - 150} r={8 + bite(9.2) * 10} fill={C.brick} opacity={0.0} /></Svg>}
        </Garden>
      </Half>
      <Half side={1}>
        <Garden t={t} cam={camR} vw={HW}>
          <Table x={700} y={GG} w={300} />
          <Breakfast x={720} y={GG - 136} left={left} scale={0.7} />
          <Mango x={850} y={GG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 3 ? 'angry' : 'happy'} shock={at(lt, 3.0, 5.6) ? 1 : 0} gesture={gest(at(lt, 14.6, 17), 'point')} autoBlink />
          <Zip x={zx} y={GG} scale={0.55} flip={lt > 11 && lt < 12.4 ? true : false} t={tc} mouth={lt < 3 ? Math.abs(Math.sin(t * 16)) : mouthOf('zip', t, pf)} brow="happy" running={lt > 12.4} gesture={gest(at(lt, 11.6, 12.4), 'wave')} autoBlink />
          <Carrots x={640} y={GG - 140} t={lt} t0={0.8} n={6} />
          {lt > 12.4 && lt < 13.4 && <Speed x={zx - 40} y={GG - 80} dir={1} s={0.8} />}
          {lt > 18 && <Sweat x={880} y={GG - 170} t={t} />}
        </Garden>
      </Half>
    </>
  );
};

// ---------- THE GIFT ----------
const Gift: React.FC<P> = ({t, lt, tc, pf}) => {
  const camL = shotAt([{from: 0, cx: 520, cy: 720, z: 1.4}, {from: 0.8, cx: 430, cy: 760, z: 2.4, push: 0.04}, {from: 6.0, cx: 560, cy: 860, z: 3.0}, {from: 10.0, cx: 520, cy: 720, z: 1.4}, {from: 14.2, cx: 520, cy: 800, z: 2.6, push: 0.05}, {from: 19.0, cx: 520, cy: 720, z: 1.4}, {from: 26.4, cx: 440, cy: 760, z: 2.4}], lt);
  const camR = shotAt([{from: 0, cx: 560, cy: 720, z: 1.4}, {from: 4.4, cx: 420, cy: 790, z: 2.6, push: 0.05}, {from: 7.4, cx: 640, cy: 560, z: 2.6}, {from: 10.2, cx: 460, cy: 780, z: 2.8, push: 0.05}, {from: 13.6, cx: 560, cy: 720, z: 1.4}, {from: 18.6, cx: 460, cy: 780, z: 2.4},
    {from: 20.2, cx: 560, cy: 720, z: 1.4}, {from: 22.4, cx: 600, cy: 780, z: 2.8, push: 0.05}, {from: 25.0, cx: 300, cy: 840, z: 2.6, push: 0.03}], lt);
  const paint = lerp(0, 1, (lt - 6) / 8);
  const zx = lt < 18.8 ? 460 : lt < 19.6 ? lerp(460, 1400, (lt - 18.8) / 0.8) : lt < 22.2 ? 1400 : lt < 22.6 ? lerp(1400, 600, (lt - 22.2) / 0.4) : lt < 24.6 ? 600 : lerp(600, 1400, (lt - 24.6) / 0.6);
  const twalk = lt > 26.8;
  const tx = twalk ? lerp(430, 900, (lt - 26.8) / 3.2) : 430;
  return (
    <>
      <Half side={0}>
        <Room v="t" t={t} cam={camL}>
          <Table x={600} y={FLOOR} w={260} />
          {!twalk && <FlowerPot x={600} y={FLOOR - 136} s={0.7} t={t} paint={paint} />}
          {!twalk ? <TurtelFront x={tx} y={FLOOR} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" look={lt > 5 && lt < 14 ? 0.8 : 0} lookY={lt > 5 && lt < 14 ? 0.6 : 0} gesture={gest(at(lt, 14.4, 16.4), 'thumbsUp')} autoBlink />
            : <><Turtel x={tx} y={FLOOR} scale={0.36} t={tc} walking stepFrame={pf} mouth={mouthOf('turtel', t, pf)} autoBlink /><FlowerPot x={tx + 70} y={FLOOR - 110} s={0.45} t={t} /></>}
          {at(lt, 6, 14) && <Svg><path d={`M ${560 + Math.sin(t * 8) * 20} ${FLOOR - 210} l 30 -60`} stroke="#8A6040" strokeWidth={6} strokeLinecap="round" /></Svg>}
        </Room>
      </Half>
      <Half side={1}>
        <Room v="z" t={t} cam={camR} clock={lt < 4.6}>
          <Blanket v="z" off={-30} />
          {lt > 4.6 && <Present x={330} y={790} s={0.55} messy />}
          {at(lt, 4.4, 5.0) && <Puff x={330} y={760} k={(lt - 4.4) / 0.6} color="#9BC48A" />}
          <Zip x={zx} y={FLOOR} scale={0.55} flip={at(lt, 22.2, 24.6)} t={tc} mouth={mouthOf('zip', t, pf)} brow={at(lt, 10, 12) ? 'up' : 'happy'} running={at(lt, 18.8, 19.6) || at(lt, 22.2, 22.6) || lt > 24.6} gesture={gest(at(lt, 10.2, 12), 'shrug') ?? gest(at(lt, 4.6, 6), 'thumbsUp')} earLag={zx > 500 && zx < 1400 ? 30 : 0} autoBlink />
          {lt > 7.0 && lt < 13.6 && <Pip x={PIPW.x} y={PIPW.y} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow="up" autoBlink />}
          {at(lt, 4.2, 4.8) && <Speed x={420} y={FLOOR - 120} dir={-1} s={0.6} />}
        </Room>
      </Half>
    </>
  );
};

// ---------- THE JOURNEY ----------
const MUSH = 2200;
const Journey: React.FC<P> = ({t, lt, tc, pf}) => {
  const tx = 150 + lt * 20;
  const zL = shotAt([{from: 0, cx: 60, cy: 790, z: 2.0}, {from: 4.2, cx: 0, cy: 800, z: 2.6, push: 0.03}, {from: 9.0, cx: 200, cy: 760, z: 1.3}, {from: 12.4, cx: 0, cy: 800, z: 2.6}, {from: 15.6, cx: 200, cy: 760, z: 1.3}, {from: 19.2, cx: 0, cy: 800, z: 2.8, push: 0.04}, {from: 24.0, cx: 100, cy: 760, z: 1.6}, {from: 27.0, cx: 0, cy: 800, z: 2.6, push: 0.04}, {from: 33.0, cx: 140, cy: 760, z: 1.5}], lt);
  const camL = {...zL, cx: tx + zL.cx};
  const camR = shotAt([{from: 0, cx: MUSH, cy: 760, z: 1.2}, {from: 4.4, cx: MUSH, cy: 820, z: 2.0}, {from: 8.6, cx: MUSH, cy: 760, z: 1.2}, {from: 12.0, cx: MUSH, cy: 800, z: 1.6}, {from: 19.0, cx: MUSH, cy: 760, z: 1.2}, {from: 23.0, cx: MUSH, cy: 820, z: 2.2, push: 0.05}, {from: 27.0, cx: MUSH, cy: 760, z: 1.2}, {from: 31.4, cx: MUSH, cy: 860, z: 2.8, push: 0.05}], lt);
  // Zip runs circles around the mushroom (and twice through Turtel's half)
  const w = 2.4;
  const circling = lt < 31.4 && !at(lt, 8.8, 10.0) && !at(lt, 15.4, 16.6);
  const zxR = circling ? MUSH + Math.cos(lt * w) * 420 : MUSH - 120;
  const zyR = FG + (circling ? Math.sin(lt * w) * 40 : 0);
  const zdir = -Math.sin(lt * w) > 0;
  const passL = at(lt, 9.0, 9.8) ? lerp(tx - 700, tx + 900, (lt - 9.0) / 0.8) : at(lt, 15.6, 16.4) ? lerp(tx - 700, tx + 900, (lt - 15.6) / 0.8) : null;
  return (
    <>
      <Half side={0}>
        <Floor t={t} cam={camL} vw={HW}>
          <Svg><g filter={pf_()}><rect x={596} y={FG - 200} width={16} height={200} fill="#6A4A30" /><path d="M 560 760 L 760 760 L 790 790 L 760 820 L 560 820 Z" fill="#E8DCC4" stroke={C.charcoal} strokeWidth={3} /><text x={660} y={802} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill={C.charcoal}>PARTY HILL</text></g></Svg>
          <Turtel x={tx} y={FG} scale={0.36} t={tc} walking stepFrame={pf} mouth={mouthOf('turtel', t, pf)} surprised={passL != null ? 0.6 : 0} autoBlink />
          <FlowerPot x={tx + 70} y={FG - 110} s={0.45} t={t} />
          {passL != null && <><Zip x={passL} y={FG} scale={0.55} t={tc} running mouth={mouthOf('zip', t, pf)} brow="happy" earLag={30} /><Speed x={passL - 40} y={FG - 80} dir={1} s={0.8} /></>}
        </Floor>
      </Half>
      <Half side={1}>
        <Floor t={t} cam={camR} vw={HW}>
          {!at(lt, 8.8, 10.0) && !at(lt, 15.4, 16.6) && <Zip x={zxR} y={zyR} scale={0.55} flip={circling ? !zdir : false} t={tc} running={circling} mouth={mouthOf('zip', t, pf)} brow={lt > 31.4 ? 'worried' : 'happy'} lookY={lt > 31.6 ? 0.6 : 0} look={lt > 31.6 ? 1 : 0} earLag={circling ? 30 : 0} autoBlink />}
          {circling && <Speed x={zxR} y={zyR - 80} dir={zdir ? 1 : -1} s={0.6} />}
          {lt > 31.4 && <Svg><text x={MUSH - 60} y={FG - 300} fontFamily={F} fontWeight={800} fontSize={70} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} paintOrder="stroke">?</text></Svg>}
        </Floor>
      </Half>
    </>
  );
};

// ---------- THE RIVER (full screen) ----------
const River: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 700, cy: 760, z: 1.6}, {from: 1.0, cx: 520, cy: 800, z: 2.8, push: 0.04}, {from: 4.4, cx: 900, cy: 700, z: 1.2}, {from: 8.4, cx: 1240, cy: 880, z: 2.4}, {from: 9.8, cx: 1240, cy: 900, z: 3.0, push: 0.05},
    {from: 12.4, cx: 380, cy: 800, z: 2.4}, {from: 13.6, cx: 850, cy: 760, z: 1.3}, {from: 17.8, cx: 1420, cy: 880, z: 2.4, dx: 120}, {from: 21.0, cx: 1680, cy: 800, z: 2.4}, {from: 24.6, cx: 1100, cy: 660, z: 1.0}], lt);
  const hopsAt = [6.0, 6.8, 7.6];
  const zj = (i: number) => jump(lt, {t0: hopsAt[i], dur: 0.6, from: [i === 0 ? 520 : STONES[i - 1], i === 0 ? GG : RW - 14], to: [STONES[i], RW - 14], h: 90});
  let zip: {x: number; y: number; squash: number; air: boolean} = {x: 520, y: GG, squash: 0, air: false};
  if (lt >= 6.0 && lt < 8.4) zip = lt < 6.8 ? zj(0) : lt < 7.6 ? zj(1) : zj(2);
  // turtel swims
  const tIn = lt > 13.6;
  const tx = lt < 12.0 ? lerp(-100, 380, lt / 12.0) : lt < 13.6 ? 380 : lt < 15.0 ? lerp(380, 1240, (lt - 13.6) / 1.4) : lt < 20.0 ? lerp(1240, 1560, (lt - 15.0) / 5.0) : lt < 22.0 ? lerp(1560, 1760, (lt - 20) / 2) : 1760;
  const ty = tIn && lt < 20.4 ? RW + 40 : GG;
  if (lt >= 8.4 && lt < 15.0) zip = {x: 1240, y: RW + 70 + Math.sin(lt * 6) * 8, squash: 0, air: false};
  if (lt >= 15.0 && lt < 20.4) zip = {x: tx, y: RW - 30, squash: 0, air: false};
  if (lt >= 20.4) { const j = jump(lt, {t0: 20.4, dur: 0.5, from: [tx, RW - 30], to: [1660, GG], h: 80}); zip = lt < 20.9 ? j : {x: 1660, y: GG, squash: 0, air: false}; }
  return (
    <RiverPlace t={t} cam={cam} shake={at(lt, 8.4, 8.8) ? Math.sin(t * 90) * 8 : 0} front={<>
      <WaterFront x0={620} x1={1620} t={t} />
      {at(lt, 8.4, 9.2) && <Puff x={1240} y={RW} k={(lt - 8.4) / 0.8} color="#9CC3D5" r={40} />}
      {at(lt, 8.4, 9.4) && <Bang x={1240} y={RW - 260} k={(lt - 8.4) / 1.0} text="SPLASH!" />}
    </>}>
      {tIn && lt < 20.4 ? <Turtel x={tx} y={ty} scale={0.36} t={tc} walking={false} mouth={mouthOf('turtel', t, pf)} brow="happy" autoBlink />
        : <Turtel x={tx} y={GG} scale={0.36} t={tc} walking={lt < 12 || at(lt, 20.4, 22)} stepFrame={pf} mouth={mouthOf('turtel', t, pf)} autoBlink />}
      <Squash x={zip.x} y={zip.y} amount={zip.squash}><Zip x={zip.x} y={zip.y} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow={at(lt, 1, 4) || at(lt, 8.4, 15) ? 'worried' : 'happy'} shock={at(lt, 0.8, 3.4) || at(lt, 8.4, 13) || at(lt, 17.8, 19) ? 1 : 0} gesture={gest(at(lt, 4.6, 6), 'thumbsUp')} earLag={zip.air ? 30 : 0} autoBlink /></Squash>
      {at(lt, 9.8, 13.4) && <Sweat x={1290} y={RW - 80} t={t} />}
    </RiverPlace>
  );
};

// ---------- LOW: the present is at home ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1760, cy: 780, z: 2.0}, {from: 1.2, cx: 1690, cy: 790, z: 2.8, push: 0.05}, {from: 4.6, cx: 1100, cy: 650, z: 1.0}, {from: 7.0, cx: 1690, cy: 790, z: 2.8}, {from: 9.0, cx: 1690, cy: 790, z: 3.2, push: 0.05},
    {from: 13.4, cx: 1840, cy: 790, z: 2.6}, {from: 15.6, cx: 1760, cy: 780, z: 2.0}, {from: 17.8, cx: 1690, cy: 790, z: 3.0, push: 0.04}, {from: 20.0, cx: 1780, cy: 760, z: 1.8}], lt);
  return (
    <RiverPlace t={t} cam={cam} front={<WaterFront x0={620} x1={1620} t={t} />}>
      <Zip x={1680} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt < 1.6 ? 'up' : 'sad'} shock={at(lt, 0.8, 3.0) ? 1 : 0} look={at(lt, 4.6, 8) ? -1 : 0} gesture={gest(at(lt, 1.2, 3.0), 'shrug') ?? gest(at(lt, 5, 7), 'point')} autoBlink />
      <TurtelFront x={1860} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="worried" look={-0.8} autoBlink />
      <FlowerPot x={1950} y={GG} s={0.5} t={t} />
      {at(lt, 9.0, 13) && <Svg>{[0, 1].map((i) => <path key={i} d={`M ${1660 + i * 30} ${GG - 120 + ((t * 140 + i * 40) % 80)} c 6 10 6 16 0 20 c -6 -4 -6 -10 0 -20 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
    </RiverPlace>
  );
};

// ---------- SOLUTION: Zip's speed finally helps ----------
const MONT = [7.4, 8.0, 8.6, 9.2, 9.8];
const Solution: React.FC<P> = ({t, lt, tc, pf}) => {
  if (lt < 6.0) {
    const cam = shotAt([{from: 0, cx: 1840, cy: 790, z: 2.6, push: 0.04}, {from: 4.4, cx: 1690, cy: 790, z: 3.0, push: 0.06}], lt);
    return (
      <RiverPlace t={t} cam={cam} front={<WaterFront x0={620} x1={1620} t={t} />}>
        <Zip x={1680} y={GG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 4.4 ? 'happy' : 'sad'} shock={at(lt, 4.4, 5.6) ? 1 : 0} gesture={gest(at(lt, 4.6, 6), 'thumbsUp')} autoBlink />
        <TurtelFront x={1860} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 0.8, 3), 'point')} look={-0.8} autoBlink />
        <FlowerPot x={1950} y={GG} s={0.5} t={t} />
        {at(lt, 4.4, 5.4) && <Bang x={1680} y={GG - 330} k={(lt - 4.4) / 1.0} text="!" />}
      </RiverPlace>
    );
  }
  // split: left = Turtel walking up Party Hill, right = Zip's super-fast round trip
  const tx = lerp(300, 760, (lt - 6) / 16);
  const camL = shotAt([{from: 6, cx: 0, cy: 760, z: 1.6}, {from: 12.0, cx: 0, cy: 800, z: 2.6, push: 0.04}, {from: 16.0, cx: 0, cy: 760, z: 1.4}, {from: 21.4, cx: 0, cy: 800, z: 2.8, push: 0.05}], lt);
  const cL = {...camL, cx: tx + 60};
  const seg = MONT.findIndex((s, i) => lt >= s && (i === MONT.length - 1 || lt < MONT[i + 1]));
  const runX = (a: number, b: number, s: number, d: number) => lerp(a, b, (lt - s) / d);
  let right: React.ReactNode;
  if (lt < 7.4) {
    right = <RiverPlace t={t} cam={{cx: 1500, cy: 760, z: 1.3}} front={<WaterFront x0={620} x1={1620} t={t} />}><Zip x={runX(1680, 2600, 6.0, 0.6)} y={GG} scale={0.55} t={tc} running mouth={mouthOf('zip', t, pf)} brow="happy" earLag={30} /><Speed x={runX(1680, 2600, 6.0, 0.6) - 40} y={GG - 80} dir={1} s={0.8} /></RiverPlace>;
  } else if (seg === 0) {
    right = <Room v="z" t={t} cam={{cx: 400, cy: 760, z: 1.8}} clock={false}><Blanket v="z" off={-30} /><Zip x={runX(800, 300, 7.4, 0.6)} y={FLOOR} scale={0.55} flip t={tc} running mouth={mouthOf('zip', t, pf)} brow="happy" earLag={30} />{lt < 7.7 && <Present x={330} y={790} s={0.55} messy />}{lt >= 7.7 && <Present x={runX(800, 300, 7.4, 0.6) - 40} y={FLOOR - 110} s={0.4} messy />}</Room>;
  } else if (seg === 1 || seg === 3) {
    const x = runX(-300, 1200, MONT[seg], 0.6);
    right = <Floor t={t} cam={{cx: 500, cy: 800, z: 1.6}} vw={HW}><Zip x={x} y={FG} scale={0.55} t={tc} running mouth={mouthOf('zip', t, pf)} brow="happy" earLag={30} /><Present x={x + 40} y={FG - 110} s={0.4} messy /><Speed x={x - 40} y={FG - 80} dir={1} s={0.8} /></Floor>;
  } else if (seg === 2) {
    const x = runX(1000, 1700, 8.6, 0.6);
    right = <Floor t={t} cam={{cx: 1350, cy: 820, z: 1.8}} vw={HW}><Zip x={x} y={914} scale={0.55} t={tc} running mouth={mouthOf('zip', t, pf)} brow="happy" earLag={30} /><Present x={x + 40} y={914 - 110} s={0.4} messy /><Speed x={x - 40} y={914 - 80} dir={1} s={0.8} /></Floor>;
  } else {
    // up Party Hill, then "Almost there!"
    const camR = shotAt([{from: 9.8, cx: 0, cy: 760, z: 1.4}, {from: 17.4, cx: 0, cy: 800, z: 2.8, push: 0.05}, {from: 21.4, cx: 0, cy: 780, z: 2.0}], lt);
    const zx = lt < 17.4 ? lerp(-200, 1100, (lt - 9.8) / 7.6) : 1100 + Math.sin(lt * 20) * 6;
    right = <Garden t={t} cam={{...camR, cx: zx + 40}} vw={HW}><Bunting x0={1300} x1={2100} y={420} t={t} /><Zip x={zx} y={GG} scale={0.55} t={tc} running={lt < 17.4} mouth={mouthOf('zip', t, pf)} brow="happy" earLag={lt < 17.4 ? 30 : 0} autoBlink /><Present x={zx + 50} y={GG - 110} s={0.4} messy />{lt < 17.4 && <Speed x={zx - 40} y={GG - 80} dir={1} s={0.8} />}{lt > 17.4 && <Sweat x={zx + 40} y={GG - 180} t={t} />}</Garden>;
  }
  return (
    <>
      <Half side={0}>
        <Garden t={t} cam={cL} vw={HW}>
          <Bunting x0={1300} x1={2100} y={420} t={t} />
          <Turtel x={tx} y={GG} scale={0.36} t={tc} walking stepFrame={pf} mouth={mouthOf('turtel', t, pf)} autoBlink />
          <FlowerPot x={tx + 70} y={GG - 110} s={0.45} t={t} />
        </Garden>
      </Half>
      <Half side={1}>{right}</Half>
    </>
  );
};

// ---------- PAYOFF: Party Hill at noon ----------
const PT = 740, PZ = 1240, PE = 990, PM = 1640, PP = 1460;
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const split = lt < 1.6;
  const tear = iv(lt, [1.6, 2.2], [0, 1200]);
  const arriveT = lerp(400, PT, lt / 1.6), arriveZ = lerp(1800, PZ, lt / 1.2);
  const tx = lt < 1.6 ? arriveT : PT, zx = lt < 1.2 ? arriveZ : PZ;
  const cam = shotAt([{from: 1.6, cx: 1000, cy: 640, z: 1.0}, {from: 2.6, cx: 1010, cy: 740, z: 2.4, push: 0.04}, {from: 6.0, cx: PP, cy: 760, z: 2.8}, {from: 8.8, cx: PT, cy: 790, z: 2.6, push: 0.04}, {from: 11.2, cx: PZ, cy: 790, z: 2.6, push: 0.04},
    {from: 13.6, cx: 1000, cy: 640, z: 1.0}, {from: 15.0, cx: 1060, cy: 780, z: 2.4}, {from: 18.4, cx: 1240, cy: 860, z: 3.0}, {from: 20.4, cx: 1060, cy: 760, z: 2.6, push: 0.04}, {from: 22.8, cx: PZ, cy: 790, z: 2.8, push: 0.05}, {from: 25.4, cx: 1000, cy: 640, z: 1.0}], lt);
  const given = lt > 14.8;
  const open = iv(lt, [18.4, 18.8], [0, 1]);
  const ring = lt > 18.6;
  const world = (c: Cam, vw: number) => (
    <Garden t={t} cam={c} vw={vw}>
      <SnoozeTree x={TRX + 300} t={t} tc={tc} dens={0.45} />
      <Bunting x0={300} x1={1700} y={380} t={t} />
      <ClockPost x={520} y={GG} time="12" />
      <Table x={PP + 40} y={GG} w={260} />
      <Cake x={PP + 40} y={GG - 136} s={0.8} />
      <Ellie x={PE} y={GG} scale={0.55} flip={lt > 14 && lt < 18} t={tc} talking={talking('ellie', t)} brow="happy" earFlap={at(lt, 1.6, 3) || at(lt, 15, 16) ? 1 : 0} gesture={gest(at(lt, 15.2, 17), 'wave')} autoBlink />
      <PartyHat x={PE + (lt > 14 && lt < 18 ? -1 : 1) * 150 * 0.55} y={GG - 330 * 0.55} s={0.9} />
      <Mango x={PM} y={GG} scale={0.6} flip t={tc} brow="happy" autoBlink />
      <PartyHat x={PM - 10} y={GG - 128} s={0.6} c="#9CC3D5" />
      <Pip x={PP + 40} y={GG - 200} scale={0.42} flip t={t} flap={at(lt, 6, 7.2) ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow={lt < 8 ? 'up' : 'happy'} autoBlink />
      <TurtelFront x={tx} y={GG} scale={0.6} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" smug={at(lt, 8.8, 10.6)} gesture={gest(at(lt, 14.6, 15.6), 'point')} autoBlink />
      <FlowerPot x={given ? PE + 140 : tx + 80} y={GG} s={0.5} t={t} />
      <Zip x={zx} y={GG} scale={0.55} flip t={tc} running={lt < 1.2} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 22.8, 24.6), 'thumbsUp')} autoBlink />
      <Present x={PZ - 110} y={GG} s={0.5} messy open={open} />
      {ring && <AlarmClock x={PZ - 110} y={GG - 70 - Math.abs(Math.sin(lt * 4)) * 30} s={0.8} t={t} ring />}
    </Garden>
  );
  return split ? (
    <>
      <Half side={0}>{world({cx: tx + 60, cy: 790, z: 2.2}, HW)}</Half>
      <Half side={1}>{world({cx: zx - 60, cy: 790, z: 2.2}, HW)}</Half>
    </>
  ) : (
    <>
      {world(cam, W)}
      {tear > 0 && tear < 1200 && <Divider off={tear} />}
    </>
  );
};

// ---------- BUTTON: Snooze arrives (a day late) ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([{from: 0, cx: 1000, cy: 640, z: 1.0}, {from: 1.0, cx: 1120, cy: 560, z: 2.6, push: 0.04}, {from: 4.6, cx: PP + 40, cy: 780, z: 2.8}, {from: 8.0, cx: 1120, cy: 560, z: 3.0, push: 0.06}, {from: 12.0, cx: 1000, cy: 640, z: 1.0}], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'rgba(20,28,50,0.45)'}} />
      <Bunting x0={300} x1={1700} y={380} t={t} />
      <ClockPost x={1120} y={GG} time="12" />
      <Table x={PP + 40} y={GG} w={260} />
      <Pip x={PP + 40} y={GG - 136} scale={0.42} flip t={t} mouth={mouthOf('pip', t, pf)} brow="up" blink={lt < 4 ? true : undefined} autoBlink />
      <Snooze x={1060} y={430} scale={0.5} t={tc} mouth={mouthOf('snooze', t, pf)} awake={0.6} />
      <PartyHat x={1130} y={410} s={0.6} c={C.mustard} />
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Saturday: Turtel Visits the Ant Farm 🐜" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, morning: Morning, breakfast: Breakfast2, gift: Gift, journey: Journey, river: River, low: Low, solution: Solution, payoff: Payoff, button: Button, end: EndScene};
const SPLIT: Record<string, [string, string]> = {cold: ['7:00', '7:00'], setup: ['7:05', '7:05'], morning: ['7:15', '7:02'], breakfast: ['8:00', '7:30'], gift: ['9:00', '8:10'], journey: ['10:30', '9:05'], solution: ['11:52', '11:52']};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number}> = ({text, lt, t0, size = 68}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(-2deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const TwoDay: React.FC = () => {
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
  const split = SPLIT[sc.id] && !(sc.id === 'solution' && lt < 6) ? SPLIT[sc.id] : sc.id === 'payoff' && lt < 1.6 ? ['12:00', '12:00'] : null;
  const hook = sc.id === 'cold' && lt > 0.2 && lt < 3.2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {split && <Divider />}
      {split && !hook && <><SideTag side={0} who="🐢 TURTEL" clock={split[0]} /><SideTag side={1} who="🐰 ZIP" clock={split[1]} /></>}
      {hook && <Tag text="SAME DAY. TWO SPEEDS. 🐢🐰" lt={lt} t0={0.2} />}
      {sc.id === 'low' && lt > 13.0 && lt < 17.6 && <div style={{position: 'absolute', right: 40, top: 40, transform: `scale(${pop(lt, 13.0, 0.35)}) rotate(3deg)`}}><span style={{background: C.cream, padding: '8px 24px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.brick}}>⏰ 11:50</span></div>}
      {sc.id === 'button' && lt > 10.0 && <Tag text="Are you a Turtel or a Zip? 🐢🐰" lt={lt} t0={10.0} size={62} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: split screen, Turtel calm in bed vs Zip mid-air with speed lines. Big words on each side.
export const TwoDayThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Half side={0}>
        <Room v="t" t={t} cam={{cx: 420, cy: 720, z: 2.4}} front={<Blanket v="t" />}>
          <TurtelFront x={TB.x} y={TB.y} scale={0.55} t={t} blink brow="happy" smug />
        </Room>
      </Half>
      <Half side={1}>
        <Room v="z" t={t} cam={{cx: 560, cy: 720, z: 2.4}} ring>
          <Zip x={560} y={FLOOR - 90} scale={0.55} t={t} running shock={1} brow="happy" mouth={1} earLag={30} />
          <Speed x={520} y={FLOOR - 170} dir={1} s={1} />
        </Room>
      </Half>
      <Divider />
      <div style={{position: 'absolute', left: 40, top: 50}}><span style={{display: 'inline-block', background: '#9BC48A', color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 110, padding: '4px 30px', transform: 'rotate(-3deg)'}}>SLOW</span></div>
      <div style={{position: 'absolute', right: 40, top: 50}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 110, padding: '4px 30px', transform: 'rotate(3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>FAST!!</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
