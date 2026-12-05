// Sat 5 Dec main episode (5:00, 1920x1080): "Turtel Visits the Ant Farm". Pairs with the Short "Leafcutter Ants Are Actually Farmers".
// 12 scenes in 5 places (Mango's garden day/evening, forest-floor ant highway, the anthill, the underground fungus farm) + intro/end screen.
// Facts (2 sources each): leafcutter ants don't eat the leaves, they feed them to a fungus and eat the fungus (McGill OSS, Discover Wildlife);
// ants have farmed fungus for about 50 million years (ASM, Smithsonian); soldier (major) workers guard the nest (ASU Ask a Biologist, Wikipedia).
// Rules: no conditional hooks (module-level BOIL), <g> only inside <svg>, characters only via shared components.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Squash, jump, hops} from '../kit/motion';
import {Intro} from '../kit/Intro';
import {EndScreen} from '../kit/EndScreen';
import {Svg, Rot, Puff, Speed, Bang, lerp, at, setBoil as setSneakBoil, FallingLeaves} from '../sneak/SneakEpisode';
import tl from './tl.json';

const W = 1920, H = 1080;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
export const setBoil = (b: number) => { BOIL = b; setSneakBoil(b); };
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
type Cam = {cx: number; cy: number; z: number};
export type Pt = [number, number];
const Big: React.FC<{c: string}> = ({c}) => <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: c}} />;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ======================= ANTS =======================
const ANT = '#9A3F24', ANTD = '#6E2A18';
export const LEAVES = ['#6FAE5E', '#5E9E6E', '#8CC06A', '#7DB86A'];
type AntP = {x: number; y: number; s?: number; tc: number; flip?: boolean; leaf?: string | null; soldier?: boolean; queen?: boolean; seed?: number; still?: boolean; wave?: number; rot?: number; chew?: boolean; jaw?: number};
// side view, facing right, (x, y) = ground point under the ant. Use inside an <svg>.
export const AntG: React.FC<AntP> = ({x, y, s = 1, tc, flip, leaf, soldier, queen, seed = 0, still, wave = 0, rot = 0, chew, jaw = 0}) => {
  const p = still ? seed : tc * 16 + seed;
  const hr = soldier ? 13 : queen ? 10 : 8;
  const hx = 10 + hr, hy = -16 - hr * 0.2;
  const legs = (ph: number, col: string) => [0, 1, 2].map((k) => {
    const lx = -6 + k * 7, fx = lx + (k - 1) * 12 + Math.sin(ph + k * 2.1) * 7;
    const lift = Math.max(0, Math.cos(ph + k * 2.1)) * 4;
    return <path key={k} d={`M ${lx} -13 L ${(lx + fx) / 2} -24 L ${fx} ${-lift}`} stroke={col} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  });
  const an = Math.sin(tc * 6 + seed) * 4;
  const lw = Math.sin(tc * 5 + seed) * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx={-4} cy={1} rx={queen ? 56 : 26} ry={4} fill="rgba(40,25,10,0.2)" />
      {legs(p + Math.PI, ANTD)}
      <ellipse cx={queen ? -44 : -20} cy={queen ? -18 : -14} rx={queen ? 34 : 14} ry={queen ? 17 : 10} fill={ANT} stroke={C.charcoal} strokeWidth={2.4} />
      {queen && [0, 1, 2].map((i) => <path key={i} d={`M ${-62 + i * 14} -32 q 4 12 0 26`} stroke={ANTD} strokeWidth={2} fill="none" />)}
      <circle cx={-7} cy={-14} r={3} fill={ANTD} stroke={C.charcoal} strokeWidth={1.5} />
      <ellipse cx={2} cy={-15} rx={8} ry={5.5} fill={ANT} stroke={C.charcoal} strokeWidth={2.4} />
      {legs(p, C.charcoal)}
      <path d={`M ${hx + 2} ${hy - hr * 0.8} q 6 -14 ${16 + an} -12`} stroke={C.charcoal} strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d={`M ${hx - 2} ${hy - hr * 0.9} q 2 -16 ${10 - an} -16`} stroke={C.charcoal} strokeWidth={2} fill="none" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={hr} fill={ANT} stroke={C.charcoal} strokeWidth={2.4} />
      {(soldier || queen) && <>
        <path d={`M ${hx + hr * 0.7} ${hy + 3} q ${hr * 0.9} ${-4 - jaw * 6} ${hr * 1.2} ${2 + jaw * 2}`} stroke={C.charcoal} strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d={`M ${hx + hr * 0.7} ${hy + 6} q ${hr * 0.9} ${8 + jaw * 6} ${hr * 1.2} ${2 - jaw * 2}`} stroke={C.charcoal} strokeWidth={3} fill="none" strokeLinecap="round" />
      </>}
      <circle cx={hx + hr * 0.3} cy={hy - hr * 0.25} r={hr * 0.45} fill="#FBF7EE" />
      <circle cx={hx + hr * 0.42} cy={hy - hr * 0.22} r={hr * 0.24} fill={C.charcoal} />
      {soldier && <path d={`M ${hx - hr * 0.2} ${hy - hr * 0.75} l ${hr * 0.9} ${hr * 0.3}`} stroke={C.charcoal} strokeWidth={3} strokeLinecap="round" />}
      {queen && <path d={`M ${hx - 9} ${hy - hr - 2} l 0 -12 l 6 7 l 4 -10 l 4 10 l 6 -7 l 0 12 Z`} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} />}
      {wave > 0 && <path d={`M 6 -16 L 14 ${-34 - wave * 4} L ${22 + Math.sin(tc * 14) * 6} ${-48 - wave * 4}`} stroke={C.charcoal} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
      {chew && <circle cx={hx + hr + 3} cy={hy + 4} r={5 + Math.abs(Math.sin(tc * 12 + seed)) * 2} fill="#9BC48A" stroke={C.charcoal} strokeWidth={1.5} />}
      {leaf && <>
        <path d={`M ${hx + 4} ${hy + 3} L ${hx - 2} ${hy - 24}`} stroke="#3F7D5A" strokeWidth={2.4} />
        <g transform={`translate(${hx - 4} ${hy - 26}) rotate(${-14 + lw})`}>
          <path d="M -26 8 A 27 27 0 0 1 26 8 Z" fill={leaf} stroke={C.charcoal} strokeWidth={2.2} />
          <path d="M 0 8 L 0 -16 M 0 -2 L -10 -10 M 0 -2 L 10 -10" stroke="#3F7D5A" strokeWidth={1.6} fill="none" />
        </g>
      </>}
    </g>
  );
};
export const Ant: React.FC<AntP> = (p) => <Svg><g filter={pf_()}><AntG {...p} /></g></Svg>;

const cumOf = (pts: Pt[]) => { const a = [0]; for (let i = 1; i < pts.length; i++) a.push(a[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return a; };
export const along = (pts: Pt[], d: number) => {
  const cum = cumOf(pts), L = cum[cum.length - 1];
  const dd = Math.max(0, Math.min(L, d));
  let i = 1; while (i < cum.length - 1 && cum[i] < dd) i++;
  const k = (dd - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
  const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
  return {x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k, dx: x1 - x0, dy: y1 - y0, L};
};
export const pathLen = (pts: Pt[]) => cumOf(pts)[pts.length - 1];
// A line of ants walking along pts. time = position clock (freeze it for a traffic jam), tc = leg clock.
export const AntTrail: React.FC<{pts: Pt[]; time: number; tc: number; n?: number; speed?: number; s?: number; mode?: 'loop' | 'stream'; gap?: number; t0?: number; still?: boolean; leafy?: number; seed?: number; soldier?: boolean}> = ({pts, time, tc, n = 20, speed = 60, s = 0.45, mode = 'loop', gap = 40, t0 = 0, still, leafy = 0.8, seed = 0, soldier}) => {
  const L = pathLen(pts);
  const items: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const d = mode === 'loop' ? ((((time - t0) * speed + (i * L) / n) % L) + L) % L : (time - t0) * speed - i * gap;
    if (d < 0 || d > L) continue;
    const q = along(pts, d);
    const left = q.dx < 0;
    const rot = (left ? Math.atan2(-q.dy, -q.dx) : Math.atan2(q.dy, q.dx)) * 180 / Math.PI;
    const hasLeaf = ((i * 37 + seed * 13) % 100) / 100 < leafy;
    items.push(<AntG key={i} x={q.x} y={q.y} s={s} tc={tc} flip={left} rot={rot} leaf={hasLeaf ? LEAVES[(i + seed) % 4] : null} seed={i * 1.7 + seed} still={still} soldier={soldier} />);
  }
  return <Svg><g filter={pf_()}>{items}</g></Svg>;
};

// ======================= PROPS =======================
const BL = Array.from({length: 24}).map((_, i) => { const a = Math.PI * (1.08 + 0.84 * ((i * 0.618) % 1)); const r = 50 + ((i * 53) % 80); return {x: Math.cos(a) * r * 1.35, y: -70 + Math.sin(a) * r * 1.05, rot: ((i * 47) % 180) - 90, c: LEAVES[i % 4]}; });
// Mango's salad bush. n = leaves left (0..24)
export const SaladBush: React.FC<{x: number; y: number; s?: number; n: number; t: number}> = ({x, y, s = 1, n, t}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <ellipse cx={0} cy={2} rx={130} ry={18} fill="#7A5236" stroke={C.charcoal} strokeWidth={3} />
      {[[-90, -120], [-40, -170], [10, -190], [60, -160], [100, -110]].map(([ex, ey], i) => <path key={i} d={`M ${i * 6 - 12} 0 Q ${ex * 0.3} ${ey * 0.6} ${ex} ${ey}`} stroke="#5E7F3E" strokeWidth={7} fill="none" strokeLinecap="round" />)}
      {BL.slice(0, Math.max(0, Math.round(n))).map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot + Math.sin(t * 1.5 + i) * 4})`}>
          <ellipse cx={0} cy={0} rx={34} ry={18} fill={l.c} stroke={C.charcoal} strokeWidth={2.5} />
          <path d="M -28 0 L 28 0" stroke="#3F7D5A" strokeWidth={2} />
        </g>
      ))}
    </g>
  </Svg>
);
// a leaf lying on the ground / held
export const LeafG: React.FC<{x: number; y: number; s?: number; rot?: number; c?: string}> = ({x, y, s = 1, rot = 0, c = LEAVES[0]}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -40 0 Q 0 -30 40 0 Q 0 30 -40 0 Z" fill={c} stroke={C.charcoal} strokeWidth={2.5} />
    <path d="M -36 0 L 44 0" stroke="#3F7D5A" strokeWidth={2.4} />
  </g>
);
// soft white fungus garden (spongy blobs)
export const Fungus: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-60, -30, 40], [-20, -50, 46], [30, -42, 44], [70, -24, 34], [0, -18, 40], [-90, -12, 26], [100, -10, 24]].map(([bx, by, r], i) => (
      <g key={i}>
        <circle cx={bx} cy={by + Math.sin(t * 1.2 + i) * 1.5} r={r} fill="#F1EDE2" stroke="#BDB3A0" strokeWidth={3} />
        <circle cx={bx - r * 0.3} cy={by - r * 0.3} r={r * 0.18} fill="#E2DBCB" /><circle cx={bx + r * 0.35} cy={by + r * 0.1} r={r * 0.12} fill="#E2DBCB" />
      </g>
    ))}
  </g>
);
export const MoldyBanana: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter={pf_()}>
      <path d="M -70 -10 Q 0 60 70 -20 Q 60 10 0 22 Q -50 18 -70 -10 Z" fill="#E8C95A" stroke={C.charcoal} strokeWidth={3} />
      {[[-40, 6], [-10, 14], [20, 10], [45, -2]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6 + (i % 2) * 3} fill="#7A5A2E" />)}
      {[[-30, 0], [0, 6], [30, 0], [-10, -2]].map(([a, b], i) => <circle key={i} cx={a} cy={b - 4} r={12} fill="#B9C9A6" opacity={0.85} />)}
      <rect x={-4} y={-38} width={9} height={34} rx={3} fill="#F3E9D2" stroke={C.charcoal} strokeWidth={2.5} />
      <path d="M -26 -36 Q 0 -66 26 -36 Z" fill={C.brick} stroke={C.charcoal} strokeWidth={3} />
      <circle cx={-10} cy={-44} r={4} fill="#FBF7EE" /><circle cx={8} cy={-48} r={3.5} fill="#FBF7EE" />
    </g>
  </Svg>
);
const Blanket: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <path d="M -175 6 C -185 -150, -110 -250, 0 -255 C 110 -250, 185 -150, 175 6 Z" fill={C.brick} stroke={C.charcoal} strokeWidth={3} />
      {[-110, -50, 10, 70, 130].map((v, i) => <path key={i} d={`M ${v} -230 Q ${v - 10} -100 ${v - 6} 4`} stroke="#FBF7EE" strokeWidth={8} fill="none" opacity={0.75} />)}
      {[-180, -120, -60].map((v, i) => <path key={i} d={`M -170 ${v + 120} Q 0 ${v + 90} 170 ${v + 120}`} stroke="#FBF7EE" strokeWidth={6} fill="none" opacity={0.55} />)}
    </g>
  </Svg>
);
const Stump: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g filter={pf_()}><rect x={x - 46} y={y - 84} width={92} height={86} rx={8} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={x} cy={y - 84} rx={46} ry={12} fill="#C49A6C" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={x} cy={y - 84} rx={22} ry={5} fill="none" stroke="#8A6040" strokeWidth={2} /></g></Svg>
);
const Tears: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <Svg>{[0, 1].map((i) => <path key={i} d={`M ${x + i * 30} ${y + ((t * 140 + i * 40) % 90)} c 6 10 6 16 0 20 c -6 -4 -6 -10 0 -20 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>;
const Beeps: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => <Svg>{[0, 1, 2, 3].map((i) => { const k = (t * 2 + i * 0.25) % 1; return <text key={i} x={x - 120 + i * 80} y={y - 20 - k * 30} fontSize={34} fontFamily={F} fontWeight={800} fill={C.brick} stroke="#FBF7EE" strokeWidth={4} paintOrder="stroke" opacity={1 - k}>!</text>; })}</Svg>;

// ======================= PLACE: MANGO'S GARDEN =======================
export const GG = 985, TRX = 1820;
export const SN = {x: TRX - 200, y: 556};
const BGT = [[-760, 0], [-320, 1], [150, 0], [620, 1], [2300, 0], [2760, 1], [3200, 0]];
export const DayBG: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'linear-gradient(180deg, #F7E3BE 0%, #F3E9D2 45%, #EADFC4 100%)'}} />
    <Svg>
      <g filter={pb_()}>
        <circle cx={1460} cy={170} r={88} fill="#F2B93B" />
        <path d="M -1500 760 C -900 560, -300 620, 300 700 C 900 560, 1500 600, 2100 690 C 2600 600, 3100 640, 3600 720 L 3600 1100 L -1500 1100 Z" fill="#A9C79A" />
        {BGT.map(([x, v], i) => <g key={i}><rect x={x - 16} y={560 + v * 30} width={32} height={360} fill="#7A5A40" /><circle cx={x} cy={540 + v * 30} r={120 - v * 15} fill={v ? '#5E9E6E' : '#4E8A60'} /><circle cx={x - 80} cy={600 + v * 30} r={80} fill="#5E9E6E" /><circle cx={x + 80} cy={610 + v * 30} r={70} fill="#4E8A60" /></g>)}
        <path d="M -1500 900 C -800 820, 0 860, 700 880 C 1400 840, 2200 860, 3600 900 L 3600 1100 L -1500 1100 Z" fill="#7FAF73" />
      </g>
    </Svg>
  </>
);
export const Ground: React.FC<{y: number; c?: string; top?: string}> = ({y, c = '#6E9E5A', top = '#7FB07A'}) => (
  <>
    <div style={{position: 'absolute', left: -2500, top: y - 10, width: 8000, height: 2400, background: c}} />
    <Svg><rect x={-2500} y={y - 10} width={8000} height={16} fill={top} />{Array.from({length: 46}).map((_, i) => { const gx = -1400 + i * 97; return <path key={i} d={`M ${gx} ${y + 40 + (i % 3) * 30} l 8 -26 l 6 22 l 8 -30 l 6 30`} stroke="#4E8A60" strokeWidth={4} fill="none" />; })}</Svg>
  </>
);
export const Garden: React.FC<{t: number; cam: Cam; shake?: number; eve?: number; vw?: number; vh?: number; children: React.ReactNode}> = ({cam, shake = 0, eve = 0, vw = W, vh = H, children}) => (
  <Camera W={vw} H={vh} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <Big c="#F3E9D2" />
    <DayBG />
    <Ground y={GG} />
    {children}
    {eve > 0 && <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'linear-gradient(180deg, rgba(200,85,61,0.32) 0%, rgba(232,134,47,0.22) 50%, rgba(60,40,90,0.3) 100%)', opacity: eve}} />}
  </Camera>
);
// Snooze's tree. dens = how leafy (1 = overgrown, dark shade on Snooze; ~0.45 = trimmed and sunny)
const CAN = Array.from({length: 40}).map((_, i) => { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 40); return {x: Math.cos(a) * r * 400, y: Math.sin(a) * r * 220, r: 92 - r * 26, c: i % 3 === 0 ? '#3F7D5A' : i % 3 === 1 ? '#4E8A60' : '#2F6A4A'}; });
export const SnoozeTree: React.FC<{x: number; t: number; tc: number; dens: number; awake?: number; mouth?: number; brow?: any; noSun?: boolean}> = ({x, t, tc, dens, awake = 0, mouth = 0, brow, noSun}) => {
  const shade = clamp01((dens - 0.55) / 0.45), sun = noSun ? 0 : clamp01((0.8 - dens) / 0.3);
  const cy = 300;
  return (
    <>
      <Svg>
        <g filter={pb_()}>
          <path d={`M ${x - 44} 990 L ${x - 36} 320 L ${x + 36} 320 L ${x + 48} 990 Z`} fill="#6A4A30" />
          <path d={`M ${x - 44} 990 q -40 4 -70 0 q 40 -20 70 -60 Z M ${x + 48} 990 q 40 4 70 0 q -40 -20 -70 -60 Z`} fill="#6A4A30" />
          <path d={`M ${x - 10} ${SN.y + 4} L ${x - 360} ${SN.y - 8} L ${x - 360} ${SN.y + 12} L ${x - 10} ${SN.y + 28} Z`} fill="#7A5638" />
        </g>
        {sun > 0 && <path d={`M ${x - 330} -300 L ${x - 60} -300 L ${x - 90} 900 L ${x - 330} 900 Z`} fill={`rgba(255,236,160,${0.32 * sun})`} />}
        <g filter={pb_()}>
          {CAN.slice(0, Math.max(4, Math.round(CAN.length * dens))).map((c, i) => <circle key={i} cx={x - 80 + c.x + Math.sin(t * 1.1 + i) * 2} cy={cy + c.y} r={c.r} fill={c.c} />)}
        </g>
        {dens > 0.8 && <g filter={pf_()}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${x - 360 + i * 60} ${cy + 150} q ${8 + Math.sin(t + i) * 6} 90 ${-4} ${150 + (i % 3) * 50}`} stroke="#3F7D5A" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>}
      </Svg>
      <Snooze x={SN.x} y={SN.y} scale={0.5} t={tc} mouth={mouth} awake={awake} brow={brow} />
      {shade > 0 && <Svg><defs><radialGradient id="snzShade"><stop offset="0%" stopColor="#12201A" stopOpacity={0.5 * shade} /><stop offset="55%" stopColor="#12201A" stopOpacity={0.35 * shade} /><stop offset="100%" stopColor="#12201A" stopOpacity={0} /></radialGradient></defs><ellipse cx={SN.x + 20} cy={SN.y + 40} rx={300} ry={240} fill="url(#snzShade)" /></Svg>}
    </>
  );
};

// ======================= PLACE: FOREST FLOOR (ANT HIGHWAY) =======================
export const FG = 960;
const HW: Pt[] = [[-700, 1002], [600, 1004], [1080, 992], [1170, 914], [1520, 914], [1610, 992], [2700, 1006]];
const HBUSH = 1820;
const HBush: React.FC<{front?: boolean; t: number; rustle?: number}> = ({front, t, rustle = 0}) => (
  <Svg><g filter={pb_()}>
    {(front ? [[-90, -40, 90], [0, -30, 100], [90, -40, 90], [-150, -10, 60], [150, -10, 60]] : [[-60, -140, 90], [50, -150, 100], [0, -190, 80]]).map(([a, b, r], i) => <circle key={i} cx={HBUSH + a + Math.sin(t * 30 + i) * rustle * 6} cy={FG + b} r={r} fill={i % 2 ? '#3F7D5A' : '#4E8A60'} />)}
  </g></Svg>
);
export const Floor: React.FC<{t: number; cam: Cam; shake?: number; vw?: number; vh?: number; children: React.ReactNode}> = ({t, cam, shake = 0, vw = W, vh = H, children}) => (
  <Camera W={vw} H={vh} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'linear-gradient(180deg, #A9C79A 0%, #CFE0B8 45%, #B8CFA0 100%)'}} />
    <Svg>
      <g filter={pb_()}>
        {[[-1200, 260, 0], [-420, 200, 1], [420, 150, 0], [1300, 120, 1], [2150, 240, 0], [2900, 200, 1]].map(([x, w, v], i) => <g key={i}><rect x={x - w / 2} y={-900} width={w} height={1860} fill={v ? '#6E5038' : '#7A5A40'} /><path d={`M ${x - w / 2} 960 q -60 0 -90 0 q 50 -30 90 -140 Z M ${x + w / 2} 960 q 60 0 90 0 q -50 -30 -90 -140 Z`} fill={v ? '#6E5038' : '#7A5A40'} /></g>)}
        {[-600, 0, 900, 1600, 2500].map((x, i) => <path key={i} d={`M ${x} 960 q -60 -160 -170 -200 M ${x} 960 q 10 -200 -20 -280 M ${x} 960 q 70 -160 180 -210`} stroke="#4E8A60" strokeWidth={22} fill="none" strokeLinecap="round" />)}
      </g>
    </Svg>
    <div style={{position: 'absolute', left: -2500, top: FG - 10, width: 8000, height: 2400, background: '#8A6A48'}} />
    <Svg>
      <rect x={-2500} y={FG - 10} width={8000} height={14} fill="#9C7A55" />
      {Array.from({length: 60}).map((_, i) => <ellipse key={i} cx={-1400 + ((i * 263) % 4400)} cy={FG + 70 + ((i * 47) % 200)} rx={26} ry={10} fill={['#C49A6C', '#A8855A', '#6E9E5A', '#B5835A'][i % 4]} transform={`rotate(${(i * 37) % 180} ${-1400 + ((i * 263) % 4400)} ${FG + 70 + ((i * 47) % 200)})`} />)}
      <g filter={pb_()}>
        <rect x={1110} y={898} width={480} height={84} rx={40} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} />
        <ellipse cx={1590} cy={940} rx={28} ry={42} fill="#C49A6C" stroke={C.charcoal} strokeWidth={3} />
        <ellipse cx={1590} cy={940} rx={12} ry={20} fill="none" stroke="#8A6040" strokeWidth={3} />
        {[[300, 0], [2200, 1]].map(([mx, v], i) => <g key={i}><rect x={mx - 8} y={FG - 70} width={16} height={72} fill="#F3E9D2" stroke={C.charcoal} strokeWidth={2.5} /><path d={`M ${mx - 50} ${FG - 64} Q ${mx} ${FG - 120 - v * 10} ${mx + 50} ${FG - 64} Z`} fill={v ? C.mustard : C.brick} stroke={C.charcoal} strokeWidth={3} /></g>)}
      </g>
    </Svg>
    <HBush t={t} />
    {children}
  </Camera>
);

// ======================= PLACE: THE ANTHILL =======================
const MG = 960, HOLE = {x: 1000, y: 626}, SIDE = {x: 720, y: 850};
const MT: Pt[] = [[2700, 1006], [1500, 992], [1400, 900], [1250, 762], [1100, 662], [1030, 632]];
const Mound: React.FC<{t: number; cam: Cam; shake?: number; crumble?: number; children: React.ReactNode; front?: React.ReactNode}> = ({cam, shake = 0, crumble = 0, children, front}) => (
  <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <Big c="#F3E9D2" />
    <DayBG />
    <Ground y={MG} c="#9C7A50" top="#B08A5C" />
    <Svg>
      <g filter={pb_()}>
        <path d="M 540 966 C 660 760, 820 600, 1000 596 C 1180 600, 1340 760, 1460 966 Z" fill="#B5835A" />
        <path d="M 640 966 C 740 800, 860 680, 1000 676 C 1140 680, 1260 800, 1360 966 Z" fill="#A8774E" />
        {Array.from({length: 26}).map((_, i) => <circle key={i} cx={640 + ((i * 131) % 720)} cy={700 + ((i * 59) % 240)} r={5 + (i % 3) * 3} fill="#8E6440" />)}
      </g>
      <ellipse cx={HOLE.x} cy={HOLE.y} rx={46} ry={20} fill="#3A2416" stroke={C.charcoal} strokeWidth={3} />
      <ellipse cx={SIDE.x} cy={SIDE.y} rx={30} ry={20} fill="#3A2416" stroke={C.charcoal} strokeWidth={3} />
      {crumble > 0 && crumble < 1 && [0, 1, 2, 3].map((i) => <circle key={i} cx={1180 + i * 22} cy={700 + crumble * (220 + i * 30)} r={12 - i * 2} fill="#A8774E" stroke={C.charcoal} strokeWidth={2} />)}
    </Svg>
    {children}
    {front}
  </Camera>
);

// ======================= PLACE: UNDERGROUND FARM (cutaway) =======================
export const FLY = 772;
export const ZIN: Pt[] = [[1000, 150], [998, 300], [962, 450], [900, 640], [860, FLY]];
export const ZOUT: Pt[] = [[900, FLY], [1220, FLY], [1420, 640], [1600, 470], [1712, 300], [1720, 110]];
const LEAFIN: Pt[] = [[1000, 120], [998, 300], [962, 450], [1010, 600], [1180, FLY]];
export const UG: React.FC<{t: number; tc: number; cam: Cam; shake?: number; vw?: number; vh?: number; busy?: boolean; children?: React.ReactNode}> = ({t, tc, cam, shake = 0, vw = W, vh = H, busy = true, children}) => (
  <Camera W={vw} H={vh} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
    <Big c="#7E5433" />
    <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 2150, background: 'linear-gradient(180deg, #F7E3BE 0%, #F3E9D2 90%)'}} />
    <Svg>
      <g filter={pb_()}>
        <path d="M -2500 300 C -1200 270, 0 330, 960 300 C 1900 270, 3000 320, 4500 300 L 4500 3000 L -2500 3000 Z" fill="#8A5E3C" />
        <path d="M -2500 1000 C -1200 960, 0 1030, 960 990 C 1900 960, 3000 1010, 4500 990 L 4500 3000 L -2500 3000 Z" fill="#6E4A2E" />
        <path d="M 780 152 C 880 64, 1120 64, 1220 152 Z" fill="#B5835A" />
      </g>
      <rect x={-2500} y={140} width={8000} height={28} fill="#6E9E5A" />
      {Array.from({length: 40}).map((_, i) => <circle key={i} cx={-900 + ((i * 271) % 3700)} cy={220 + ((i * 113) % 1100)} r={6 + (i % 4) * 4} fill="#5E3E26" opacity={0.7} />)}
      <g filter={pb_()}>
        <path d="M 1000 110 C 1000 260, 940 330, 962 450 C 980 560, 960 600, 960 640" stroke="#3E2718" strokeWidth={84} fill="none" strokeLinecap="round" />
        <path d="M 1380 640 C 1560 520, 1700 380, 1720 110" stroke="#3E2718" strokeWidth={84} fill="none" strokeLinecap="round" />
        <path d="M 640 720 C 520 760, 440 800, 380 850" stroke="#3E2718" strokeWidth={84} fill="none" strokeLinecap="round" />
        <ellipse cx={980} cy={610} rx={480} ry={196} fill="#3E2718" />
        <ellipse cx={320} cy={880} rx={240} ry={116} fill="#3E2718" />
      </g>
      <ellipse cx={980} cy={FLY + 14} rx={430} ry={22} fill="#4E3322" />
      <ellipse cx={320} cy={960} rx={200} ry={16} fill="#4E3322" />
      <ellipse cx={1000} cy={152} rx={46} ry={14} fill="#2A1A10" />
      <ellipse cx={1720} cy={150} rx={44} ry={14} fill="#2A1A10" />
      <g filter={pf_()}>
        <Fungus x={760} y={FLY + 4} s={1.15} t={t} />
        <Fungus x={980} y={FLY + 6} s={0.8} t={t + 1} />
        <Fungus x={420} y={962} s={0.55} t={t + 2} />
      </g>
    </Svg>
    {busy && <>
      <AntTrail pts={LEAFIN} time={tc} tc={tc} n={9} speed={50} leafy={1} s={0.5} />
      <AntTrail pts={[[1420, FLY], [1260, FLY]]} time={tc} tc={tc} n={3} speed={20} leafy={1} s={0.5} seed={3} />
      <Svg><g filter={pf_()}>
        {[1180, 1250, 1320].map((x, i) => <AntG key={i} x={x} y={FLY} s={0.5} tc={tc} flip={i === 1} chew seed={i * 3} still />)}
        {[620, 690, 860].map((x, i) => <AntG key={'e' + i} x={x} y={FLY} s={0.5} tc={tc} flip={i === 2} chew seed={i * 5 + 1} still />)}
        <AntG x={300} y={962} s={1.2} tc={tc} queen still seed={2} />
        {[150, 470, 520].map((x, i) => <AntG key={'q' + i} x={x} y={962} s={0.45} tc={tc} flip={i > 0} seed={i * 2} still />)}
      </g></Svg>
    </>}
    {children}
  </Camera>
);

// ======================= SCENES =======================
const MX = 760, ZX = 960, TX = 1160, PX = 1480, EX = 1560;
const GT: Pt[] = [[540, 1004], [900, 1014], [1500, 1018], [2700, 1010]];
const gest = (on: boolean, g: any) => (on ? g : undefined);

// ---------- COLD OPEN ----------
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 790, cy: 860, z: 2.2, push: 0.04}, {from: 3.2, cx: 860, cy: 800, z: 2.0}, {from: 5.6, cx: 900, cy: 900, z: 2.8, push: 0.05},
    {from: 8.4, cx: 560, cy: 860, z: 2.4}, {from: 9.5, cx: 740, cy: 800, z: 3.0, push: 0.08}, {from: 11.0, cx: 1000, cy: 640, z: 1.05},
  ], lt);
  const ax = lt < 3.2 ? lerp(560, 840, lt / 3.2) : 840;
  const zj = jump(lt, {t0: 3.4, dur: 0.5, from: [ZX, GG], to: [820, GG - 60], h: 120});
  const zb = jump(lt, {t0: 5.6, dur: 0.5, from: [820, GG - 60], to: [ZX, GG], h: 80});
  const zip = lt < 3.4 ? {x: ZX, y: GG, squash: 0, air: false} : lt < 5.6 ? zj : zb;
  const pj = jump(lt, {t0: 5.2, dur: 0.6, from: [1300, 600], to: [1010, GG], h: -60});
  const ll = iv(lt, [8.6, 9.6], [0, 1]);
  return (
    <Garden t={t} cam={cam} shake={at(lt, 9.6, 10.2) ? Math.sin(t * 90) * 10 : at(lt, 3.9, 4.2) ? Math.sin(t * 90) * 6 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={1} />
      <SaladBush x={520} y={GG} n={lt < 8.6 ? 1 : 0} t={t} />
      <Mango x={MX} y={GG} scale={0.6} flip={lt > 8.4} t={tc} mouth={mouthOf('mango', t, pf)} lookY={lt < 3.2 ? 0.9 : 0} look={lt < 3.2 ? 0.5 : 0} shock={at(lt, 9.4, 12) ? 1 : 0} brow={lt > 9.4 ? 'sad' : 'up'} autoBlink />
      <Squash x={zip.x} y={zip.y} amount={zip.squash}><Zip x={zip.x} y={zip.y} scale={0.55} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={at(lt, 3.2, 6) ? 1 : 0} brow={lt > 6 ? 'worried' : undefined} lookY={lt > 6 && lt < 8.4 ? 0.8 : 0} earLag={zip.air ? 30 : 0} autoBlink /></Squash>
      <Squash x={pj.x} y={pj.y} amount={pj.squash}><Pip x={pj.x} y={pj.y} scale={0.42} flip t={t} flap={pj.air ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow={lt > 6 ? 'up' : undefined} gesture={gest(at(lt, 6.2, 7.6), 'point')} autoBlink /></Squash>
      <Ant x={ax} y={GG + 18} s={0.55} tc={tc} leaf={LEAVES[0]} still={lt > 3.2} wave={at(lt, 6.4, 8.4) ? 1 : 0} />
      {ll > 0 && ll < 1 && <Ant x={lerp(500, 600, ll)} y={lerp(GG - 170, GG + 12, ll)} s={0.55} tc={tc} leaf={LEAVES[2]} rot={lerp(60, 0, ll)} />}
      {at(lt, 3.9, 4.4) && <Puff x={820} y={GG} k={(lt - 3.9) / 0.5} />}
      {at(lt, 9.6, 11) && <Tears x={MX - 60} y={GG - 120} t={t} />}
    </Garden>
  );
};

// ---------- SETUP ----------
const Setup: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1100, cy: 640, z: 1.0}, {from: 0.6, cx: TX, cy: 790, z: 2.6, push: 0.04}, {from: 3.4, cx: MX - 80, cy: 800, z: 2.4}, {from: 5.9, cx: 520, cy: 860, z: 2.8},
    {from: 7.4, cx: ZX, cy: 810, z: 2.8}, {from: 9.6, cx: PX, cy: 760, z: 3.0}, {from: 11.4, cx: 1300, cy: 990, z: 3.6}, {from: 12.8, cx: MX, cy: 790, z: 3.0, push: 0.06},
    {from: 16.1, cx: 1000, cy: 760, z: 1.7}, {from: 18.6, cx: EX, cy: 770, z: 2.3}, {from: 22.7, cx: SN.x + 20, cy: 600, z: 2.6, push: 0.04}, {from: 25.0, cx: 1100, cy: 640, z: 1.0},
  ], lt);
  const steps = [18.9, 19.5, 20.1];
  const ex = lt < 18.6 ? 2300 : lt < 20.3 ? lerp(2300, EX, (lt - 18.6) / 1.7) : EX;
  const ebob = steps.reduce((a, s) => (lt > s - 0.3 && lt < s ? a - 18 * Math.sin(((lt - (s - 0.3)) / 0.3) * Math.PI) : a), 0);
  const zh = hops(lt, {speed: 2.6, h: 24});
  return (
    <Garden t={t} cam={cam} shake={steps.some((s) => at(lt, s, s + 0.2)) ? Math.sin(t * 90) * 4 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={1} mouth={mouthOf('snooze', t, pf)} />
      <SaladBush x={520} y={GG} n={0} t={t} />
      <Stump x={PX} y={GG} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={at(lt, 12.6, 16) ? 'angry' : 'sad'} shock={at(lt, 12.8, 13.6) ? 1 : 0} gesture={gest(at(lt, 3.6, 5.6), 'point') ?? gest(at(lt, 13, 15.4), 'point')} look={at(lt, 3.6, 5.6) ? -1 : 0} autoBlink />
      {lt < 12.6 && <Tears x={MX + 50} y={GG - 130} t={t} />}
      <Squash x={ZX} y={GG} amount={at(lt, 7.4, 8.8) ? zh.squash : 0}>
        <Zip x={ZX} y={GG + (at(lt, 7.4, 8.8) ? zh.y : 0)} scale={0.58} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={at(lt, 7.4, 9) ? 'angry' : undefined} shock={at(lt, 7.4, 8.8) ? 1 : 0} gesture={gest(at(lt, 7.6, 8.8), 'point')} autoBlink />
      </Squash>
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt < 3 ? 'worried' : 'happy'} gesture={gest(at(lt, 16.4, 18.2), 'point')} look={lt > 3 && lt < 7 ? -0.8 : 0} autoBlink />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} gesture={gest(at(lt, 9.8, 11.4), 'point')} autoBlink />
      <Squash x={ex} y={GG} amount={steps.reduce((a, s) => (at(lt, s, s + 0.3) ? 0.3 * (1 - (lt - s) / 0.3) : a), 0)}>
        <Ellie x={ex} y={GG + ebob} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" earFlap={at(lt, 19, 21) ? 1 : 0} autoBlink />
      </Squash>
      <AntTrail pts={GT} time={tc} tc={tc} n={26} speed={70} leafy={0.9} s={0.45} />
      {steps.map((s) => at(lt, s, s + 0.4) && <Puff key={s} x={ex - 60} y={GG} k={(lt - s) / 0.4} />)}
      {lt > 22.4 && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={SN.x + 70 + k * 80} y={SN.y - 40 - k * 120} fontSize={36 + k * 24} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
    </Garden>
  );
};

// ---------- ATTEMPT 1: THE ANT HIGHWAY ----------
const Highway: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1000, cy: 760, z: 1.0}, {from: 0.8, cx: 300, cy: 800, z: 2.6, push: 0.04}, {from: 3.8, cx: 470, cy: 720, z: 3.0}, {from: 5.2, cx: 1340, cy: 920, z: 3.8},
    {from: 6.2, cx: 700, cy: 800, z: 2.8, push: 0.05}, {from: 7.0, cx: 820, cy: 780, z: 1.6, dx: 420}, {from: 9.6, cx: 1300, cy: 860, z: 2.4}, {from: 11.4, cx: 1340, cy: 860, z: 3.2},
    {from: 13.8, cx: 470, cy: 790, z: 2.3}, {from: 14.8, cx: 900, cy: 860, z: 2.6}, {from: 16.8, cx: 930, cy: 900, z: 3.6, push: 0.05}, {from: 18.4, cx: 1350, cy: 720, z: 1.25},
    {from: 20.4, cx: 470, cy: 720, z: 3.0}, {from: 22.4, cx: 1000, cy: 760, z: 1.0}, {from: 24.0, cx: 960, cy: 980, z: 4.4, push: 0.04}, {from: 26.6, cx: HBUSH, cy: 830, z: 2.6, push: 0.05}, {from: 28.6, cx: 1000, cy: 760, z: 1.0},
  ], lt);
  // ants freeze during the traffic jam
  const time = lt < 11 ? tc : lt < 14.2 ? t - lt + 11 : tc - 3.2;
  // Zip dash
  const zx = lt < 6.9 ? 700 : lt < 9.6 ? lerp(700, 1130, (lt - 6.9) / 2.7) : 1350;
  const zhop = at(lt, 6.9, 9.6) ? -Math.abs(Math.sin((lt - 6.9) * Math.PI * 2)) * 40 : 0;
  const trip = jump(lt, {t0: 9.6, dur: 0.45, from: [1130, FG], to: [1350, 914], h: 140, antic: 0.01});
  const jamHop = at(lt, 11.4, 14.4) ? -Math.abs(Math.sin((lt - 11.4) * Math.PI * 1.6)) * 26 : 0;
  const zipP = lt < 9.6 ? {x: zx, y: FG + zhop, squash: 0, air: at(lt, 6.9, 9.6)} : lt < 10.05 ? trip : {x: 1350 + (at(lt, 11.4, 14.4) ? Math.sin((lt - 11.4) * 5) * 30 : 0), y: 914 + jamHop, squash: at(lt, 10.05, 10.4) ? 0.35 : 0, air: false};
  // Mango tug of war
  const mh = hops(lt, {speed: 3, h: 24});
  const mFly = jump(lt, {t0: 18.4, dur: 0.6, from: [880, FG], to: [HBUSH, FG + 30], h: 300, antic: 0.01});
  const mango = lt < 14.8 ? {x: 520, y: FG} : lt < 15.4 ? {x: lerp(520, 880, (lt - 14.8) / 0.6), y: FG + mh.y} : lt < 18.4 ? {x: 880 + (lt > 16 ? Math.sin(lt * 16) * 10 + (lt - 16) * 12 : 0), y: FG} : lt < 19 ? mFly : {x: HBUSH, y: lt < 26.6 ? FG + 70 : FG + lerp(70, -90, (lt - 26.6) / 0.3)};
  const holding = at(lt, 15.4, 18.4);
  return (
    <Floor t={t} cam={cam} shake={at(lt, 10, 10.4) || at(lt, 19, 19.4) ? Math.sin(t * 90) * 10 : 0}>
      <TurtelFront x={300} y={FG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 18.4 ? 'worried' : 'happy'} gesture={gest(at(lt, 1.0, 3.2), 'point')} shock={at(lt, 18.6, 19.6) ? 0.7 : 0} look={0.6} autoBlink />
      <Pip x={470} y={700 + Math.sin(t * 3) * 10} scale={0.44} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={at(lt, 20.4, 23.8) ? 'worried' : undefined} gesture={gest(at(lt, 4, 5.2), 'point') ?? gest(at(lt, 20.6, 22), 'point')} autoBlink />
      {lt < 26.6 && <Mango x={mango.x} y={mango.y} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={holding ? 'angry' : lt > 18.4 ? 'worried' : 'up'} shock={at(lt, 18.4, 19.2) ? 1 : 0} gesture={gest(holding, 'point')} autoBlink />}
      {lt >= 26.6 && <Mango x={mango.x} y={mango.y} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="sad" autoBlink />}
      <HBush front t={t} rustle={at(lt, 19, 19.8) || at(lt, 26.6, 27.1) ? 1 : 0} />
      {lt >= 26.6 && <Svg><g filter={pf_()}><LeafG x={HBUSH - 30} y={FG - 140} s={0.7} rot={-30} c={LEAVES[1]} /><LeafG x={HBUSH + 30} y={FG - 150} s={0.6} rot={40} c={LEAVES[2]} /></g></Svg>}
      <Squash x={zipP.x} y={zipP.y} amount={zipP.squash}><Zip x={zipP.x} y={zipP.y} scale={0.55} t={tc} running={zipP.air} mouth={mouthOf('zip', t, pf)} brow={lt > 11 && lt < 15 ? 'worried' : 'happy'} shock={at(lt, 9.6, 11) ? 1 : 0} lookY={at(lt, 11.4, 14.4) ? 0.9 : 0} earLag={zipP.air ? 30 : 0} autoBlink /></Squash>
      {at(lt, 6.9, 9.6) && <Speed x={zx - 40} y={FG - 60} dir={1} s={0.7} />}
      {at(lt, 10.05, 11.4) && <Stars x={1350} y={914 - 170} t={t} r={40} />}
      <AntTrail pts={HW} time={time} tc={tc} n={44} speed={60} leafy={0.85} s={0.45} still={at(lt, 11, 14.2)} />
      {at(lt, 11.2, 14.2) && <Beeps x={1350} y={890} t={t} />}
      {at(lt, 15.0, 24.2) && <Ant x={lt < 18.4 ? 960 + (lt > 16 ? (lt - 16) * 12 : 0) : 990} y={1006} s={0.55} tc={tc} leaf={lt > 18.4 ? LEAVES[3] : null} still={at(lt, 15.4, 16)} />}
      {at(lt, 24.0, 26.6) && <Ant x={990} y={1006} s={0.55} tc={tc} leaf={LEAVES[3]} wave={1} still />}
      {holding && <Svg><g filter={pf_()}><LeafG x={950 + (lt > 16 ? (lt - 16) * 12 : 0)} y={935} s={0.8} rot={55} c={LEAVES[3]} /></g></Svg>}
      {at(lt, 19, 19.8) && <Puff x={HBUSH} y={FG - 60} k={(lt - 19) / 0.8} color="#7FB07A" />}
    </Floor>
  );
};

// ---------- ATTEMPT 2: THE ANTHILL ----------
const MoundScene: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1000, cy: 600, z: 0.95}, {from: 0.8, cx: 1500, cy: 790, z: 2.6, push: 0.04}, {from: 3.4, cx: 1300, cy: 790, z: 2.6, push: 0.04}, {from: 4.4, cx: 1150, cy: 740, z: 1.6},
    {from: 6.3, cx: 1000, cy: 660, z: 3.0}, {from: 7.2, cx: 1000, cy: 640, z: 2.0}, {from: 8.6, cx: 1360, cy: 800, z: 2.8}, {from: 11.6, cx: 1680, cy: 760, z: 2.8},
    {from: 13.6, cx: 1000, cy: 610, z: 3.4, push: 0.05}, {from: 14.8, cx: 1300, cy: 790, z: 3.0}, {from: 16.6, cx: 1420, cy: 760, z: 1.8}, {from: 18.8, cx: 430, cy: 740, z: 1.6, dx: 120},
    {from: 21.8, cx: 660, cy: 830, z: 2.8}, {from: 23.0, cx: 820, cy: 600, z: 1.0}, {from: 24.4, cx: 560, cy: 760, z: 3.0, push: 0.05}, {from: 25.6, cx: 470, cy: 800, z: 1.8},
    {from: 27.2, cx: 600, cy: 680, z: 1.2}, {from: 28.6, cx: 220, cy: 880, z: 2.6},
  ], lt);
  // Mango walks to knock, then flees behind Turtel
  const mx = lt < 3.6 ? 1250 : lt < 4.3 ? lerp(1250, 1300, (lt - 3.6) / 0.7) : lt < 16.8 ? 1300 : lt < 17.4 ? lerp(1300, 1580, (lt - 16.8) / 0.6) : 1580;
  const knock = [4.4, 5.0, 5.6].some((s) => at(lt, s - 0.12, s + 0.1));
  const sold = iv(lt, [7.0, 7.6], [40, 0]);
  // Ellie walk
  const esteps = [19.4, 20.0, 20.6, 21.2];
  const ex0 = lt < 19.0 ? -200 : lt < 21.5 ? lerp(-200, 534, (lt - 19.0) / 2.5) : 534;
  const pulling = at(lt, 25.0, 27.2);
  const pop = lt >= 27.2;
  const eBack = jump(lt, {t0: 27.2, dur: 0.5, from: [534, MG], to: [400, MG], h: 50, antic: 0.01});
  const ex = pop ? eBack.x : ex0 + (pulling ? Math.sin(lt * 14) * 6 - (lt - 25) * 3 : 0);
  // Zip + Mango leap over to the left and pull
  const zj = jump(lt, {t0: 23.0, dur: 0.8, from: [1360, MG], to: [330, MG], h: 520});
  const mj = jump(lt, {t0: 23.4, dur: 0.8, from: [1580, MG], to: [240, MG], h: 560});
  const zT = jump(lt, {t0: 27.2, dur: 0.5, from: [330, MG], to: [170, MG], h: 70, antic: 0.01});
  const mT = jump(lt, {t0: 27.25, dur: 0.5, from: [240, MG], to: [60, MG], h: 70, antic: 0.01});
  const zp = lt < 23 ? {x: 1360, y: MG, squash: 0, air: false} : lt < 27.2 ? zj : zT;
  const mp = lt < 23.4 ? {x: mx, y: MG, squash: 0, air: false} : lt < 27.25 ? mj : mT;
  const lean = pulling ? -12 : 0;
  const trunkIn = at(lt, 21.8, 27.2);
  return (
    <Mound t={t} cam={cam} crumble={iv(lt, [6.3, 7.3], [0, 1])} shake={at(lt, 7.0, 7.6) || at(lt, 27.2, 27.7) ? Math.sin(t * 90) * 10 : knock ? Math.sin(t * 90) * 3 : 0}
      front={<>
        {trunkIn && <Svg><g filter={pf_()}><ellipse cx={SIDE.x + 6} cy={SIDE.y} rx={34} ry={24} fill="none" stroke="#A8774E" strokeWidth={14} /></g></Svg>}
        {at(lt, 27.2, 28) && <Puff x={SIDE.x} y={SIDE.y + 40} k={(lt - 27.2) / 0.8} color="#B5835A" />}
        {at(lt, 27.2, 28.2) && <Bang x={SIDE.x - 60} y={600} k={(lt - 27.2) / 1.0} text="POP!" />}
      </>}>
      <AntTrail pts={MT} time={tc} tc={tc} n={30} speed={55} leafy={0.9} s={0.45} />
      {lt > 6.3 && <AntTrail pts={[[1000, 632], [1150, 690], [1300, 820], [1460, 990], [1600, 1004]]} time={lt} tc={tc} n={16} speed={160} mode="stream" gap={34} t0={6.3} leafy={0} s={0.45} />}
      {lt > 7.0 && <Svg><g filter={pf_()}>{[[930, 0], [1000, 1], [1070, 0]].map(([x, f], i) => <AntG key={i} x={x} y={HOLE.y + (i === 1 ? -14 : 0) + sold} s={1.25} tc={tc} soldier flip={!!f} jaw={Math.abs(Math.sin(t * 8 + i))} still seed={i} />)}</g></Svg>}
      <TurtelFront x={1500} y={MG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 7 ? 'worried' : 'happy'} shock={at(lt, 7.2, 8.4) ? 0.7 : 0} look={lt > 18.8 ? -1 : -0.6} autoBlink />
      <Squash x={mp.x} y={mp.y} amount={mp.squash}>
        <Rot x={mp.x} y={mp.y} deg={lt > 27.7 ? -70 : pulling ? lean : 0}>
          <Mango x={mp.x} y={mp.y} scale={0.6} flip={lt < 16.8} t={tc} mouth={mouthOf('mango', t, pf)} brow={at(lt, 3.4, 6.4) ? 'angry' : lt > 7 ? 'worried' : 'up'} shock={at(lt, 7.2, 8.6) || at(lt, 16.4, 17.6) ? 1 : 0} gesture={gest(knock || at(lt, 3.4, 4.2), 'point')} autoBlink />
        </Rot>
      </Squash>
      {at(lt, 14.8, 16.6) && <Sweat x={1330} y={MG - 150} t={t} />}
      <Squash x={zp.x} y={zp.y} amount={zp.squash}>
        <Rot x={zp.x} y={zp.y} deg={lt > 27.7 ? -80 : pulling ? lean : 0}>
          <Zip x={zp.x} y={zp.y} scale={0.55} flip={lt < 23} t={tc} mouth={mouthOf('zip', t, pf)} shock={at(lt, 7.2, 11) ? 1 : 0} brow={lt > 7 ? 'worried' : undefined} earLag={zp.air ? 30 : 0} autoBlink />
        </Rot>
      </Squash>
      {lt > 27.7 && <Stars x={zp.x + 40} y={MG - 80} t={t} r={40} />}
      <Pip x={1680} y={MG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 7 ? 'worried' : undefined} gesture={gest(at(lt, 11.8, 13.4), 'point')} autoBlink />
      <Stump x={1680} y={MG} />
      <Squash x={ex} y={MG} amount={esteps.reduce((a, s) => (at(lt, s, s + 0.3) ? 0.3 * (1 - (lt - s) / 0.3) : a), 0) + (pop ? eBack.squash : 0)}>
        <Rot x={ex} y={MG} deg={pulling ? Math.sin(lt * 14) * 2 : at(lt, 23, 25) ? Math.sin(lt * 9) * 3 : 0}>
          <Ellie x={ex} y={MG} scale={0.5} t={tc} talking={talking('ellie', t)} brow={lt > 22.4 ? 'worried' : 'happy'} gesture={gest(trunkIn, 'point')} autoBlink />
        </Rot>
      </Squash>
      {at(lt, 23, 27) && <Sweat x={ex + 120} y={MG - 220} t={t} />}
    </Mound>
  );
};

// ---------- ATTEMPT 3: ZIP SNEAKS IN ----------
const ZPATH_OUT: Pt[] = [[1340, 960], [1300, 850], [1250, 762], [1100, 662], [1030, 632]];
const BigLeaf: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => <Svg><g filter={pf_()}><LeafG x={x} y={y} s={1.6 * s} rot={-8 + Math.sin(t * 4) * 4} c={LEAVES[2]} /></g></Svg>;
const Inside: React.FC<P> = ({t, lt, tc, pf}) => {
  const under = lt >= 12 && lt < 32.2;
  const cam = shotAt(under ? [
    {from: 12, cx: 990, cy: 380, z: 1.6, dx: 0}, {from: 14.4, cx: 960, cy: 560, z: 0.95}, {from: 16.4, cx: 860, cy: 690, z: 2.8, push: 0.04}, {from: 18.6, cx: 1250, cy: 740, z: 3.2},
    {from: 20.6, cx: 330, cy: 900, z: 3.0}, {from: 22.4, cx: 800, cy: 700, z: 2.6}, {from: 24.6, cx: 830, cy: 690, z: 3.0, push: 0.04}, {from: 26.4, cx: 800, cy: 700, z: 3.4, push: 0.05},
    {from: 28.2, cx: 880, cy: 700, z: 1.8}, {from: 29.8, cx: 1300, cy: 500, z: 1.1},
  ] : [
    {from: 0, cx: 1400, cy: 790, z: 2.4, push: 0.04}, {from: 3.8, cx: 1760, cy: 790, z: 2.8}, {from: 5.2, cx: 1380, cy: 780, z: 1.6}, {from: 6.8, cx: 1400, cy: 870, z: 2.6},
    {from: 8.4, cx: 1280, cy: 760, z: 2.2, dx: -200}, {from: 10.4, cx: 1700, cy: 770, z: 2.0}, {from: 11.4, cx: 1000, cy: 640, z: 3.0}, {from: 32.2, cx: 1380, cy: 700, z: 1.2},
  ], lt);
  if (under) {
    const inK = iv(lt, [12, 14], [0, 1]);
    const outK = iv(lt, [29.8, 32.2], [0, 1]);
    const carried = lt < 14 || lt >= 29.6;
    const q = lt < 14 ? along(ZIN, inK * pathLen(ZIN)) : lt >= 29.8 ? along(ZOUT, outK * pathLen(ZOUT)) : {x: lt > 22.4 && lt < 28.2 ? lerp(860, 840, (lt - 22.4) / 0.6) : 860, y: FLY};
    const s = 0.4;
    const conv = iv(lt, [28.2, 29.6], [0, 1]);
    return (
      <UG t={t} tc={tc} cam={cam} shake={at(lt, 29.6, 30) ? Math.sin(t * 90) * 6 : 0}>
        {carried ? <>
          <Rot x={q.x} y={q.y - 20} deg={-80}><Zip x={q.x} y={q.y - 20} scale={s} t={tc} mouth={mouthOf('zip', t, pf)} shock={1} brow="worried" autoBlink /></Rot>
          <Svg><g filter={pf_()}>{[-40, -12, 16, 44].map((o, i) => <AntG key={i} x={q.x + o * 0.8} y={q.y + 6} s={0.45} tc={tc} seed={i} flip={lt < 14} />)}</g></Svg>
        </> : <>
          <Zip x={q.x} y={q.y} scale={s} flip={at(lt, 22.4, 28.2)} t={tc} mouth={lt > 26.4 && lt < 27.4 ? Math.abs(Math.sin(t * 12)) : mouthOf('zip', t, pf)} brow={lt < 22 ? 'happy' : at(lt, 26.4, 28.4) ? 'happy' : 'up'} shock={at(lt, 14.2, 16) || lt > 28.2 ? 1 : 0} look={lt < 18 ? 0.6 : 0} gesture={gest(at(lt, 15, 17) || at(lt, 18.8, 20.4), 'point')} autoBlink />
          {lt > 28.2 && <Svg><g filter={pf_()}>{[-1, 1].flatMap((d) => [0, 1, 2].map((i) => <AntG key={d + '' + i} x={860 + d * lerp(300 + i * 60, 50 + i * 26, conv)} y={FLY} s={0.48} tc={tc} flip={d > 0} seed={i * 3 + d} soldier={i === 0} />))}</g></Svg>}
          {lt > 28.2 && <Sweat x={q.x + 30} y={FLY - 110} t={t} s={0.8} />}
        </>}
      </UG>
    );
  }
  // outside: Zip joins the line with a leaf, gets carried in; later he is thrown back out
  const ztime = lt < 5.0 ? 0 : (lt - 5.0) / 6.6;
  const zq = along(ZPATH_OUT, ztime * pathLen(ZPATH_OUT));
  const lifted = lt > 6.8;
  const zs = 0.55 * (1 - iv(lt, [11.4, 11.8], [0, 1]));
  const thrown = jump(lt, {t0: 32.3, dur: 0.6, from: [HOLE.x, HOLE.y], to: [1760, MG - 110], h: 320});
  const out = lt >= 32.2;
  return (
    <Mound t={t} cam={cam} shake={at(lt, 6.8, 7.1) || at(lt, 32.9, 33.3) ? Math.sin(t * 90) * 8 : 0}>
      <AntTrail pts={MT} time={tc} tc={tc} n={30} speed={55} leafy={0.9} s={0.45} />
      <TurtelFront x={1600} y={MG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 6.8 ? 'worried' : 'up'} shock={at(lt, 6.8, 8) ? 0.7 : 0} look={-0.8} autoBlink />
      <Squash x={1760} y={MG} amount={at(lt, 32.9, 33.3) ? 0.4 : 0}>
        <Mango x={1760} y={MG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt < 8 ? 'up' : 'worried'} shock={at(lt, 6.8, 9) || at(lt, 32.9, 34) ? 1 : 0} look={lt < 6 ? 0 : -0.6} autoBlink />
      </Squash>
      <Pip x={1930} y={MG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 6.8 ? 'worried' : undefined} autoBlink />
      <Stump x={1930} y={MG} />
      <Ellie x={380} y={MG} scale={0.5} t={tc} brow="worried" look={1} autoBlink />
      {!out && lt < 11.8 && <>
        <Rot x={lt < 5 ? 1340 : zq.x} y={(lt < 5 ? 960 : zq.y) - 10} deg={lifted ? -78 : 0}>
          <Zip x={lt < 5 ? 1340 : zq.x} y={(lt < 5 ? 960 : zq.y) - (lifted ? 30 : 0)} scale={zs} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lifted ? 'worried' : 'happy'} shock={lifted ? 1 : 0} gesture={gest(at(lt, 0.6, 2.4), 'thumbsUp')} autoBlink />
          {!lifted && <BigLeaf x={lt < 5 ? 1340 : zq.x} y={(lt < 5 ? 960 : zq.y) - 190} t={t} />}
        </Rot>
        {lifted && <Svg><g filter={pf_()}>{[-30, 0, 30].map((o, i) => <AntG key={i} x={zq.x + o} y={zq.y + 6} s={0.45} tc={tc} flip seed={i} />)}</g></Svg>}
      </>}
      {out && <Squash x={thrown.x} y={thrown.y} amount={thrown.squash}><Zip x={thrown.x} y={thrown.y} scale={0.5} t={tc} mouth={mouthOf('zip', t, pf)} shock={1} earLag={thrown.air ? 30 : 0} brow="worried" /></Squash>}
      {out && lt > 32.9 && <Stars x={1760} y={MG - 260} t={t} r={40} />}
    </Mound>
  );
};

// ---------- FARMERS (the big fact) ----------
const Farmers: React.FC<P> = ({t, lt, tc, pf}) => {
  const ugShots = [[4.8, 6.8], [8.2, 12.8], [19.6, 21.8]];
  const under = ugShots.some(([a, b]) => at(lt, a, b));
  const cam = shotAt([
    {from: 0, cx: 1450, cy: 790, z: 2.6, push: 0.05}, {from: 1.8, cx: 1600, cy: 700, z: 1.4}, {from: 3.0, cx: 1800, cy: 760, z: 2.8}, {from: 4.8, cx: 1250, cy: 720, z: 3.2},
    {from: 6.8, cx: 1260, cy: 790, z: 2.6}, {from: 8.2, cx: 1240, cy: 750, z: 3.0}, {from: 9.8, cx: 800, cy: 720, z: 2.6, push: 0.04}, {from: 12.8, cx: 1620, cy: 790, z: 2.8, push: 0.06},
    {from: 16.0, cx: 1600, cy: 700, z: 1.4}, {from: 17.4, cx: 1800, cy: 760, z: 3.0}, {from: 19.6, cx: 960, cy: 560, z: 0.95}, {from: 21.8, cx: 1930, cy: 770, z: 2.4},
    {from: 23.6, cx: 1540, cy: 790, z: 2.2}, {from: 25.0, cx: 1620, cy: 790, z: 2.8, push: 0.05}, {from: 28.2, cx: 1600, cy: 680, z: 1.3},
  ], lt);
  if (under) {
    return (
      <UG t={t} tc={tc} cam={cam}>
        {at(lt, 9.8, 12.8) && <Svg><g filter={pf_()}>{[700, 840].map((x, i) => <AntG key={i} x={x} y={FLY} s={0.5} tc={tc} flip={i === 1} chew seed={i} still />)}</g></Svg>}
      </UG>
    );
  }
  return (
    <Mound t={t} cam={cam}>
      <AntTrail pts={MT} time={tc} tc={tc} n={30} speed={55} leafy={0.9} s={0.45} />
      <TurtelFront x={1260} y={MG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 7, 9), 'point')} autoBlink />
      <Squash x={1450} y={MG} amount={at(lt, 0.4, 0.8) ? 0.3 : 0}>
        <Zip x={1450} y={MG} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" shock={at(lt, 0.4, 2.8) ? 1 : 0} gesture={gest(at(lt, 0.6, 2.6), 'thumbsUp')} autoBlink />
      </Squash>
      {lt < 3 && <Svg><g filter={pf_()}>{[0, 1, 2].map((i) => <circle key={i} cx={1440 + i * 22} cy={MG - 70 + i * 6} r={7} fill="#F1EDE2" stroke="#BDB3A0" strokeWidth={2} />)}</g></Svg>}
      <Mango x={1620} y={MG} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 24.8 ? 'angry' : at(lt, 12.8, 16) ? 'up' : 'happy'} shock={at(lt, 17.4, 19.6) ? 1 : 0} gesture={gest(at(lt, 25.2, 27.6), 'point')} autoBlink />
      <Pip x={1800} y={MG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 3.2, 4.8) || at(lt, 17.6, 19.6), 'point')} autoBlink />
      <Stump x={1800} y={MG} />
      <Ellie x={1990} y={MG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="happy" earFlap={at(lt, 21.8, 23.6) ? 1 : 0} autoBlink />
    </Mound>
  );
};

// ---------- GUARD (Mango's defence) ----------
const ELX = 900, BUSHX = 440, GMX = 620;
const CLIMB: Pt[] = [[1700, 1012], [1150, 1012], [1060, 960], [1030, 860], [990, 806], [930, 808], [860, 814], [800, 840], [760, 900], [740, 1004], [500, 1010]];
const Guard: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1000, cy: 640, z: 1.0}, {from: 1.6, cx: GMX, cy: 790, z: 2.6, push: 0.04}, {from: 4.6, cx: BUSHX, cy: 860, z: 2.4}, {from: 5.8, cx: 1100, cy: 720, z: 1.4},
    {from: 8.0, cx: 960, cy: 760, z: 2.6}, {from: 9.6, cx: 1100, cy: 640, z: 1.0}, {from: 11.0, cx: 1660, cy: 800, z: 2.8}, {from: 12.4, cx: 1400, cy: 990, z: 3.4},
    {from: 13.6, cx: 930, cy: 830, z: 2.4}, {from: 15.0, cx: 990, cy: 780, z: 3.2, push: 0.05}, {from: 17.4, cx: GMX, cy: 790, z: 2.8}, {from: 18.8, cx: 900, cy: 760, z: 1.6},
    {from: 21.0, cx: GMX, cy: 790, z: 2.8, push: 0.05}, {from: 22.4, cx: 640, cy: 760, z: 1.6}, {from: 24.6, cx: 600, cy: 960, z: 3.2}, {from: 26.0, cx: 900, cy: 760, z: 1.5, dx: 700},
    {from: 28.4, cx: 1560, cy: 800, z: 2.2, dx: 300}, {from: 30.6, cx: 1200, cy: 640, z: 1.0}, {from: 32.4, cx: PX, cy: 760, z: 3.0}, {from: 34.2, cx: 1050, cy: 880, z: 2.2},
  ], lt);
  // Ellie walks over to be the wall, then falls over
  const steps = [6.4, 7.0, 7.6];
  const ex = lt < 6.0 ? EX : lt < 8.0 ? lerp(EX, ELX, (lt - 6.0) / 2.0) : ELX;
  const fall = iv(lt, [19.4, 19.9], [0, 86]);
  const fell = lt > 19.4;
  // blanket bundle
  const bd = iv(lt, [22.4, 23.0], [-500, 0]);
  const bx = lt < 25 ? BUSHX : BUSHX + (lt - 25) * 240;
  const bundle = lt > 22.4;
  const mj = jump(lt, {t0: 23.3, dur: 0.6, from: [GMX, GG], to: [BUSHX, GG - 200], h: 120});
  const mango = lt < 23.3 ? {x: GMX, y: GG, squash: 0, air: false} : lt < 23.9 ? mj : {x: bx, y: GG - 200 + Math.sin(lt * 14) * 4, squash: 0, air: false};
  const trailPts: Pt[] = fell ? [[1700, 1012], [500, 1010]] : CLIMB;
  return (
    <Garden t={t} cam={cam} shake={at(lt, 19.9, 20.4) ? Math.sin(t * 90) * 14 : steps.some((s) => at(lt, s, s + 0.2)) ? Math.sin(t * 90) * 4 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={1} />
      <Stump x={PX} y={GG} />
      {!bundle && <SaladBush x={BUSHX} y={GG} n={24} t={t} />}
      <TurtelFront x={1310} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 19 ? 'worried' : 'up'} shock={at(lt, 19.9, 21) || at(lt, 25, 27) ? 0.7 : 0} look={-0.8} autoBlink />
      <Zip x={1660} y={GG} scale={0.58} flip t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 11 ? 'worried' : undefined} shock={at(lt, 11, 12.4) || at(lt, 25, 30) ? 1 : 0} gesture={gest(at(lt, 11, 12.6), 'point')} autoBlink />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 30 ? 'sad' : undefined} autoBlink />
      <Squash x={ex} y={GG} amount={steps.reduce((a, s) => (at(lt, s, s + 0.3) ? 0.3 * (1 - (lt - s) / 0.3) : a), 0)}>
        <Rot x={ex + 60} y={GG} deg={fell ? fall : at(lt, 13.6, 19.4) ? Math.sin(lt * 10) * 3 : 0}>
          <Ellie x={ex} y={GG} scale={0.55} flip={lt < 8.0} t={tc} talking={talking('ellie', t)} brow={at(lt, 13.6, 19.2) ? 'happy' : fell ? 'worried' : 'up'} blink={at(lt, 14.2, 18.6) ? true : undefined} autoBlink />
        </Rot>
      </Squash>
      {bundle && <>
        <SaladBush x={bx} y={GG + bd} n={24} t={t} />
        <Blanket x={bx} y={GG + bd} />
        {lt > 24 && <Svg><g filter={pf_()}>{[-150, -100, -50, 0, 50, 100, 150].map((o, i) => <AntG key={i} x={bx + o} y={GG + 16} s={0.45} tc={tc} seed={i} />)}</g></Svg>}
      </>}
      <Squash x={mango.x} y={mango.y} amount={mango.squash}>
        <Mango x={mango.x} y={mango.y} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt < 10 ? 'happy' : at(lt, 17, 24) ? 'worried' : lt > 24 ? 'angry' : 'up'} shock={at(lt, 19.9, 21) || at(lt, 25, 32) ? 1 : 0} gesture={gest(at(lt, 5.8, 7.2), 'point') ?? gest(at(lt, 21.4, 22.6), 'point')} autoBlink />
      </Squash>
      {lt > 10.8 && <AntTrail pts={trailPts} time={lt} tc={tc} n={60} speed={160} mode="stream" gap={34} t0={10.8} leafy={0} s={0.45} />}
      {steps.map((s) => at(lt, s, s + 0.4) && <Puff key={s} x={ex + 60} y={GG} k={(lt - s) / 0.4} />)}
      {at(lt, 19.9, 20.6) && <Puff x={ELX + 200} y={GG} k={(lt - 19.9) / 0.7} r={40} />}
      {at(lt, 19.9, 20.8) && <Bang x={ELX + 200} y={GG - 300} k={(lt - 19.9) / 0.9} />}
      {at(lt, 14.4, 19) && <Svg>{[0, 1].map((i) => <text key={i} x={ELX + 120 + i * 50} y={GG - 280 - ((lt * 60 + i * 30) % 60)} fontSize={44} fontFamily={F} fontWeight={800} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke">ha</text>)}</Svg>}
      {lt > 25 && <Speed x={bx - 200} y={GG - 120} dir={1} s={0.8} />}
    </Garden>
  );
};

// ---------- LOW POINT (evening) ----------
const Low: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 960, cy: 600, z: 1.0}, {from: 1.4, cx: 620, cy: 790, z: 2.8, push: 0.05}, {from: 5.0, cx: 830, cy: 750, z: 2.6}, {from: 8.4, cx: 620, cy: 790, z: 3.0, push: 0.04},
    {from: 11.0, cx: 1150, cy: 790, z: 2.6}, {from: 12.8, cx: 1700, cy: 500, z: 1.3, push: 0.04}, {from: 15.0, cx: SN.x + 20, cy: 600, z: 2.6}, {from: 16.6, cx: 1300, cy: 800, z: 2.8}, {from: 19.6, cx: 1200, cy: 560, z: 1.0},
  ], lt);
  return (
    <Garden t={t} cam={cam} eve={1}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={1} />
      <Stump x={PX} y={GG} />
      <SaladBush x={440} y={GG} n={0} t={t} />
      <Mango x={620} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow="sad" look={lt > 12.8 ? 1 : -0.6} lookY={lt < 12 ? 0.6 : 0} autoBlink />
      {lt < 11.4 && <Tears x={670} y={GG - 130} t={t} />}
      <Ellie x={840} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow="sad" gesture={gest(at(lt, 5.2, 7.4), 'wave')} autoBlink />
      <TurtelFront x={1150} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt < 11 ? 'sad' : 'up'} look={lt > 11 ? 1 : -0.6} gesture={gest(at(lt, 12.8, 14.4), 'point')} autoBlink />
      <Zip x={1300} y={GG} scale={0.58} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 16 ? 'up' : 'sad'} look={lt > 12 ? 1 : 0} gesture={gest(at(lt, 16.8, 18.6), 'point')} autoBlink />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} brow="sad" autoBlink />
    </Garden>
  );
};

// ---------- THE DEAL (clever solution) ----------
const UPTREE: Pt[] = [[2150, 1010], [1960, 1012], [1880, 992], [1846, 800], [1840, 560], [1800, 420]];
const DOWNTREE: Pt[] = [[1780, 430], [1822, 560], [1826, 800], [1858, 992], [1960, 1020], [2700, 1020]];
const Deal: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: TX, cy: 790, z: 2.6, push: 0.04}, {from: 3.0, cx: 1700, cy: 520, z: 1.3}, {from: 4.6, cx: PX, cy: 760, z: 3.0}, {from: 5.8, cx: 2300, cy: 880, z: 1.6, dx: -300},
    {from: 9.6, cx: 620, cy: 790, z: 2.8}, {from: 12.0, cx: TX, cy: 790, z: 2.6}, {from: 14.6, cx: 2000, cy: 990, z: 3.4}, {from: 15.4, cx: 1830, cy: 700, z: 2.2},
    {from: 17.2, cx: SN.x + 20, cy: 600, z: 2.8, push: 0.03}, {from: 21.2, cx: 1700, cy: 480, z: 1.2}, {from: 23.6, cx: SN.x + 20, cy: 600, z: 3.0, push: 0.05}, {from: 27.4, cx: 620, cy: 790, z: 2.8}, {from: 28.8, cx: 1150, cy: 600, z: 1.0},
  ], lt);
  const dens = lerp(1, 0.45, (lt - 17.6) / 6.0);
  const awake = iv(lt, [16.8, 17.4], [0, 0.7]) + iv(lt, [23.4, 24], [0, 0.3]);
  // Zip runs off right, then lays a leaf trail back toward the tree
  const zx = lt < 4.8 ? 1300 : lt < 5.8 ? lerp(1300, 2700, (lt - 4.8) / 1.0) : lt < 9.4 ? lerp(2560, 1990, (lt - 6.0) / 3.4) : 1990;
  const zhop = at(lt, 6.0, 9.4) ? -Math.abs(Math.sin((lt - 6.0) * Math.PI * 1.7)) * 34 : 0;
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={dens} awake={awake} mouth={mouthOf('snooze', t, pf)} brow={lt > 23.4 ? 'happy' : lt > 17 ? 'up' : undefined} />
      <Stump x={PX} y={GG} />
      <SaladBush x={440} y={GG} n={0} t={t} />
      <Svg><g filter={pf_()}>{Array.from({length: 8}).map((_, k) => lt > 6.0 + k * 0.42 && <LeafG key={k} x={2520 - k * 76} y={1030 + (k % 2) * 8} s={0.55} rot={(k * 33) % 60 - 30} c={LEAVES[k % 4]} />)}</g></Svg>
      <Mango x={620} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 27 ? 'happy' : 'up'} shock={at(lt, 27.2, 28.4) ? 0.6 : 0} gesture={gest(at(lt, 27.4, 29), 'thumbsUp')} look={lt > 13 ? 1 : 0} autoBlink />
      <Ellie x={860} y={GG} scale={0.5} t={tc} brow="happy" look={1} autoBlink />
      <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 0.8, 3.0), 'point')} look={lt > 13 ? 1 : 0} autoBlink />
      <Pip x={PX} y={GG - 84} scale={0.44} flip={lt < 4} t={t} flap={at(lt, 4.6, 5.6) ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <Zip x={zx} y={GG + zhop} scale={0.58} flip={lt > 5.8} t={tc} running={at(lt, 4.8, 9.4)} mouth={mouthOf('zip', t, pf)} brow="happy" earLag={zhop < -10 ? 30 : 0} autoBlink />
      {at(lt, 4.8, 5.8) && <Speed x={zx - 60} y={GG - 60} dir={1} s={0.7} />}
      {lt > 13.2 && <AntTrail pts={UPTREE} time={lt} tc={tc} n={50} speed={120} mode="stream" gap={40} t0={13.2} leafy={0} s={0.45} />}
      {lt > 19.0 && <AntTrail pts={DOWNTREE} time={lt} tc={tc} n={40} speed={90} mode="stream" gap={44} t0={19.0} leafy={1} s={0.45} seed={2} />}
      {[17.6, 18.8, 20.0, 21.2, 22.4].map((s) => <FallingLeaves key={s} x={1700 + ((s * 97) % 200) - 100} y={420} t={lt} t0={s} n={6} />)}
    </Garden>
  );
};

// ---------- PAYOFF ----------
const Payoff: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 1100, cy: 620, z: 1.0}, {from: 0.8, cx: 700, cy: 790, z: 2.8, push: 0.05}, {from: 3.6, cx: 480, cy: 860, z: 2.6}, {from: 4.4, cx: 920, cy: 800, z: 2.8},
    {from: 6.0, cx: SN.x + 20, cy: 600, z: 2.6}, {from: 7.8, cx: 1100, cy: 790, z: 2.6, push: 0.04}, {from: 10.2, cx: 2050, cy: 990, z: 3.6}, {from: 11.6, cx: PX, cy: 760, z: 3.0}, {from: 13.2, cx: 1100, cy: 620, z: 1.0},
  ], lt);
  const chew = at(lt, 2.4, 4.4) ? Math.abs(Math.sin(t * 12)) : 0;
  return (
    <Garden t={t} cam={cam}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} awake={0.9} brow="happy" mouth={0.15} />
      <Stump x={PX} y={GG} />
      <SaladBush x={480} y={GG} n={24} t={t} />
      <Mango x={700} y={GG} scale={0.6} t={tc} mouth={Math.max(chew, mouthOf('mango', t, pf))} brow="happy" autoBlink />
      {lt < 4.6 && <Svg><g filter={pf_()}><LeafG x={760} y={GG - 92} s={0.5} rot={-20} c={LEAVES[0]} /></g></Svg>}
      <Zip x={920} y={GG} scale={0.58} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 4.4, 6), 'point')} look={1} autoBlink />
      <TurtelFront x={1100} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" gesture={gest(at(lt, 8, 9.8), 'thumbsUp')} autoBlink />
      <Ellie x={1310} y={GG} scale={0.5} t={tc} brow="happy" earFlap={at(lt, 13, 15) ? 1 : 0} autoBlink />
      <Pip x={PX} y={GG - 84} scale={0.44} flip t={t} flap={at(lt, 11.6, 12.6) ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
      <AntTrail pts={DOWNTREE} time={tc} tc={tc} n={30} speed={70} leafy={1} s={0.45} seed={1} />
    </Garden>
  );
};

// ---------- BUTTON ----------
const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const cam = shotAt([
    {from: 0, cx: 800, cy: 770, z: 2.6, push: 0.04}, {from: 2.4, cx: 830, cy: 860, z: 4.0}, {from: 3.8, cx: 1030, cy: 750, z: 2.6}, {from: 6.0, cx: 790, cy: 770, z: 3.0, push: 0.05},
    {from: 7.4, cx: 900, cy: 770, z: 1.8}, {from: 9.4, cx: 960, cy: 980, z: 3.2}, {from: 10.6, cx: 780, cy: 770, z: 3.0}, {from: 12.0, cx: 1100, cy: 600, z: 1.0},
  ], lt);
  const gone = lt > 10.2;
  const bx = gone ? 830 + (lt - 10.2) * 320 : 830;
  const by = gone ? GG - 28 : GG - 96;
  return (
    <Garden t={t} cam={cam} shake={at(lt, 10.8, 11.4) ? Math.sin(t * 90) * 8 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} awake={0.6} />
      <Stump x={PX} y={GG} />
      <SaladBush x={480} y={GG} n={24} t={t} />
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 10.4 ? 'angry' : lt > 6 ? 'happy' : 'up'} shock={at(lt, 10.4, 12) ? 1 : 0} gesture={gest(lt < 3.4, 'thumbsUp')} autoBlink />
      <MoldyBanana x={bx} y={by} s={0.7} rot={gone ? 0 : -10} />
      {gone && <Svg><g filter={pf_()}>{[-40, -10, 20, 50].map((o, i) => <AntG key={i} x={bx + o} y={GG + 14} s={0.45} tc={tc} seed={i} />)}</g></Svg>}
      {at(lt, 9.2, 10.2) && <AntTrail pts={[[1500, 1012], [860, 1012]]} time={lt} tc={tc} n={4} speed={640} mode="stream" gap={30} t0={9.2} leafy={0} s={0.45} />}
      <Ellie x={1030} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 3.8 && lt < 10 ? 'up' : 'happy'} look={lt > 3 && lt < 7 ? -0.4 : 0} autoBlink />
      <Zip x={1250} y={GG} scale={0.58} flip t={tc} brow="happy" shock={at(lt, 10.4, 11.4) ? 1 : 0} autoBlink />
      <TurtelFront x={1400} y={GG} scale={0.62} t={tc} brow="happy" autoBlink />
    </Garden>
  );
};

const IntroScene: React.FC<P> = ({lt}) => <Intro t={lt} />;
const EndScene: React.FC<P> = ({lt}) => <EndScreen t={lt} next="Two Versions of the Same Day 🐢🐰" />;
const SCENES: Record<string, React.FC<P>> = {cold: Cold, intro: IntroScene, setup: Setup, highway: Highway, mound: MoundScene, inside: Inside, farmers: Farmers, guard: Guard, low: Low, deal: Deal, payoff: Payoff, button: Button, end: EndScene};

const Tag: React.FC<{text: string; lt: number; t0: number; size?: number; rot?: number}> = ({text, lt, t0, size = 68, rot = -2}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: 60, textAlign: 'center', transform: `scale(${pop(lt, t0, 0.4)}) rotate(${rot}deg)`}}>
    <span style={{background: C.mustard, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: size, color: C.charcoal}}>{text}</span>
  </div>
);

export const AntEpisode: React.FC = () => {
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
  const later = sc.id === 'guard' && lt < 1.6;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {sc.id === 'cold' && lt > 0.2 && lt < 3.2 && <Tag text="WHO STOLE THE SALAD? 🐜" lt={lt} t0={0.2} />}
      {later && (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', background: `rgba(30,42,58,${0.5 * iv(lt, [0, 0.2], [0, 1])})`}}>
          <span style={{background: C.cream, padding: '14px 44px', fontFamily: F, fontWeight: 800, fontSize: 96, color: C.charcoal, transform: `scale(${pop(lt, 0, 0.35)}) rotate(-3deg)`}}>1 WEEK LATER 🌱</span>
        </AbsoluteFill>
      )}
      {sc.id === 'button' && lt > 12.0 && <Tag text="Tag a friend who'd steal your salad 😂" lt={lt} t0={12.0} size={60} />}
      {sc.id !== 'end' && sc.id !== 'intro' && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};

// Thumbnail: Mango shocked at his bare bush, a giant ant walking off with the last leaf. Text top-left, faces clear.
export const AntEpisodeThumb: React.FC = () => {
  setBoil(0);
  const t = 4;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 770, cy: 880, z: 3.0}}>
        <SaladBush x={520} y={GG} n={0} t={t} />
        <Mango x={MX} y={GG} scale={0.6} flip t={t} shock={1} brow="sad" mouth={1} />
        <Tears x={MX - 70} y={GG - 120} t={t} />
        <Ant x={900} y={GG + 18} s={1.3} tc={t} leaf={LEAVES[0]} still seed={1} />
        <Ant x={640} y={GG + 20} s={0.9} tc={t} leaf={LEAVES[2]} still seed={3} />
      </Garden>
      <div style={{position: 'absolute', left: 50, top: 46}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 130, padding: '6px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>SALAD THIEF!</span>
      </div>
      <div style={{position: 'absolute', right: 60, bottom: 60}}>
        <span style={{display: 'inline-block', background: C.mustard, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: 84, padding: '6px 34px', transform: 'rotate(2deg)'}}>IT WAS ANTS 🐜</span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
