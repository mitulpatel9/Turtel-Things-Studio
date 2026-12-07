// Animation upgrade pack: virtual camera, word-based lip-sync (visemes), front-facing Turtel.
import {ArmRig, Gesture, GestureArms, gestureArms} from './kit/gestures';
import {BrowLine, EyeActing, blinkNow, lookXY} from './kit/eyes';
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {noise2D} from '@remotion/noise';
import {C, useBoil} from './paper';

// Handheld camera drift helper (upgrade P5) using deterministic @remotion/noise.
export const handheld = (t: number, amt = 1) => ({
  dx: noise2D('cam-x', t * 0.45, 0) * 9 * amt,
  dy: noise2D('cam-y', 0, t * 0.45) * 6 * amt,
  rot: noise2D('cam-r', t * 0.35, 1) * 0.45 * amt,
});

// ---------- virtual camera ----------
// Renders a 1920x1080 "world" and frames it into the output (W x H) around (cx, cy) at zoom z.
export const Camera: React.FC<{W: number; H: number; cx: number; cy: number; z: number; shake?: number; rot?: number; children: React.ReactNode}> = ({W, H, cx, cy, z, shake = 0, rot = 0, children}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${W / 2 - cx * z + shake}px, ${H / 2 - cy * z + shake * 0.6}px) scale(${z})`}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${cx}px ${cy}px`, transform: `rotate(${rot}deg)`}}>{children}</div>
    </div>
  </AbsoluteFill>
);
// Shot list helper: returns the active shot (hard cuts) with optional slow push-in inside the shot.
export type Shot = {from: number; cx: number; cy: number; z: number; push?: number; dx?: number};
export const shotAt = (shots: Shot[], t: number) => {
  let s = shots[0];
  for (const x of shots) if (t >= x.from) s = x;
  const i = shots.indexOf(s), end = shots[i + 1]?.from ?? s.from + 3;
  const k = Math.min(1, Math.max(0, (t - s.from) / (end - s.from)));
  return {cx: s.cx + (s.dx ?? 0) * k, cy: s.cy, z: s.z * (1 + (s.push ?? 0) * k), since: t - s.from};
};

// ---------- lip-sync ----------
export type Viseme = 'rest' | 'mbp' | 'mid' | 'open' | 'wide' | 'round' | 'fv';
export type MouthShape = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'X';
const RHUBARB_MAP: Record<MouthShape, Viseme> = {
  X: 'rest',
  A: 'mbp',
  B: 'mid',
  C: 'wide',
  D: 'open',
  E: 'mid',
  F: 'round',
  G: 'fv',
  H: 'open',
};
export const rhubarbToViseme = (s: MouthShape): Viseme => RHUBARB_MAP[s] || 'rest';
export const mouthShapeAt = (mouths: any[], who: string, t: number): Viseme => {
  const m = mouths.find((x) => x.who === who && t >= x.s && t <= x.e);
  return m ? rhubarbToViseme(m.v as MouthShape) : 'rest';
};
// Picks a mouth shape from Rhubarb cues if provided, or falls back to TTS word timings.
export const visemeAt = (words: any[], who: string, t: number, mouths?: any[]): Viseme => {
  if (mouths?.length) return mouthShapeAt(mouths, who, t);
  const w = words.find((x) => x.who === who && t >= x.s - 0.02 && t <= x.e + 0.02);
  if (!w) return 'rest';
  const letters = w.w.toLowerCase().replace(/[^a-z]/g, '') || 'a';
  const p = Math.min(0.999, Math.max(0, (t - w.s) / Math.max(0.05, w.e - w.s)));
  const ch = letters[Math.floor(p * letters.length)];
  if ('mbp'.includes(ch)) return 'mbp';
  if ('fv'.includes(ch)) return 'fv';
  if ('ouw'.includes(ch)) return 'round';
  if ('ae'.includes(ch)) return 'open';
  if ('iy'.includes(ch)) return 'wide';
  return 'mid';
};
export const Mouth: React.FC<{v: Viseme; smug?: boolean; x: number; y: number; scale?: number; lineColor?: string}> = ({v, smug, x, y, scale = 1, lineColor = '#3d6b3d'}) => {
  const dark = '#5a2a22', tongue = '#e07a6a';
  const inner = v === 'rest'
    ? (smug
        ? <path d={`M -34 4 Q -4 14 30 -10`} stroke={lineColor} strokeWidth={7} fill="none" strokeLinecap="round" />
        : <path d={`M -30 0 Q 0 22 30 0`} stroke={lineColor} strokeWidth={7} fill="none" strokeLinecap="round" />)
    : v === 'mbp'
      ? <path d={`M -26 4 L 26 4`} stroke={lineColor} strokeWidth={8} strokeLinecap="round" />
      : v === 'fv'
        ? <g><ellipse cx={0} cy={6} rx={22} ry={8} fill={dark} /><rect x={-14} y={-2} width={28} height={7} rx={3} fill="#fff" /></g>
        : v === 'round'
          ? <g><ellipse cx={0} cy={8} rx={14} ry={18} fill={dark} /><ellipse cx={0} cy={16} rx={8} ry={6} fill={tongue} /></g>
          : v === 'wide'
            ? <g><ellipse cx={0} cy={6} rx={32} ry={11} fill={dark} /><rect x={-24} y={-4} width={48} height={7} rx={3} fill="#fff" /></g>
            : v === 'open'
              ? <g><ellipse cx={0} cy={10} rx={26} ry={24} fill={dark} /><ellipse cx={0} cy={22} rx={15} ry={9} fill={tongue} /></g>
              : <g><ellipse cx={0} cy={6} rx={22} ry={13} fill={dark} /><ellipse cx={0} cy={12} rx={12} ry={5} fill={tongue} /></g>;
  return scale === 1 ? <g transform={`translate(${x} ${y})`}>{inner}</g> : <g transform={`translate(${x} ${y}) scale(${scale})`}>{inner}</g>;
};

// ---------- front-facing Turtel ----------
// (x, y) = ground point between the feet. glassesDown: 0 = sunglasses on eyes, 1 = lowered to the nose tip.
export const TurtelFront: React.FC<{x: number; y: number; scale?: number; t?: number; viseme?: Viseme; glasses?: boolean; glassesDown?: number; wink?: number; smug?: boolean; shock?: number; walking?: boolean; blink?: boolean; tilt?: number} & EyeActing & {gesture?: Gesture}> = ({x, y, scale = 1, t = 0, viseme = 'rest', glasses, glassesDown = 0, wink = 0, smug, shock = 0, walking, blink, tilt = 0, look, lookY, autoBlink, brow, gesture}) => {
  const tRig: ArmRig = {sh: [138, -178], sh2: [-138, -178], face: [0, -322], eye: [-42, -345], eye2: [42, -345], L: 150, w: 62, hand: 34, color: C.skin, front: true};
  const tArms = gesture ? gestureArms(gesture, t, tRig) : [];
  const rightBusy = tArms.some((a) => a.from[0] > 0), leftBusy = tArms.some((a) => a.from[0] < 0);
  const fl = lookXY({look, lookY}, 9, 8);
  const f = `url(#paper${useBoil()})`;
  const step = walking ? Math.sin(t * 5.5) : 0;
  const bob = walking ? Math.abs(Math.sin(t * 5.5)) * 10 : Math.sin(t * 2.2) * 3;
  const sway = step * 2.5;
  const eyesOpen = !blinkNow({blink, autoBlink}, t, 0);
  const eyeR = 1 + shock * 0.3;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt + sway})`}>
        <ellipse cx={0} cy={6} rx={190} ry={22} fill="rgba(40,25,10,0.22)" />
        {/* feet */}
        <g filter={f}>
          <ellipse cx={-80} cy={-14 - Math.max(0, step) * 18} rx={52} ry={26} fill={C.skin} />
          <ellipse cx={80} cy={-14 - Math.max(0, -step) * 18} rx={52} ry={26} fill={C.skin} />
        </g>
        <g transform={`translate(0 ${-bob})`}>
          {/* shell behind */}
          <g filter={f}><ellipse cx={0} cy={-170} rx={175} ry={150} fill={C.shell} /></g>
          <g filter={f}>
            <path d="M -150 -230 L -110 -280 L -60 -250 L -80 -190 Z" fill={C.plate} />
            <path d="M 150 -230 L 110 -280 L 60 -250 L 80 -190 Z" fill={C.plate} />
            <path d="M -168 -150 L -140 -190 L -112 -150 L -140 -110 Z" fill={C.plate} />
            <path d="M 168 -150 L 140 -190 L 112 -150 L 140 -110 Z" fill={C.plate} />
          </g>
          <g filter={f}><ellipse cx={0} cy={-120} rx={180} ry={46} fill={C.rim} /></g>
          {/* arms */}
          <g filter={f}>
            {!leftBusy && <ellipse cx={-150} cy={-120 + step * 10} rx={34} ry={62} fill={C.skin} transform={`rotate(${20 + step * 12} -150 -120)`} />}
            {!rightBusy && <ellipse cx={150} cy={-120 - step * 10} rx={34} ry={62} fill={C.skin} transform={`rotate(${-20 - step * 12} 150 -120)`} />}
          </g>
          {/* belly plate (plastron) */}
          <g filter={f}>
            <ellipse cx={0} cy={-130} rx={110} ry={112} fill="#E9D7A0" />
            <path d="M -96 -150 L 96 -150 M -100 -100 L 100 -100 M 0 -236 L 0 -22" stroke="#CDB57A" strokeWidth={6} />
          </g>
          {/* neck + head */}
          <g filter={f}>
            <rect x={-56} y={-262} width={112} height={70} rx={30} fill={C.skin} />
            <ellipse cx={0} cy={-330} rx={112} ry={98} fill={C.skin} />
          </g>
          <ellipse cx={-62} cy={-292} rx={20} ry={11} fill="rgba(230,120,110,0.45)" />
          <ellipse cx={62} cy={-292} rx={20} ry={11} fill="rgba(230,120,110,0.45)" />
          {/* eyes */}
          {[-42, 42].map((ex, i) => {
            const winked = i === 1 && wink > 0.5;
            return eyesOpen && !winked ? (
              <g key={ex}>
                <ellipse cx={ex} cy={-345} rx={24 * eyeR} ry={29 * eyeR} fill="#FFF8EC" />
                <circle cx={ex + 4 + fl.dx} cy={-342 + fl.dy} r={12} fill={C.charcoal} />
                <circle cx={ex + 8 + fl.dx} cy={-348 + fl.dy} r={4} fill="#fff" />
                {smug && <path d={`M ${ex - 26} -360 L ${ex + 26} -352`} stroke={C.skin} strokeWidth={16} />}
              </g>
            ) : (
              <path key={ex} d={`M ${ex - 22} -342 Q ${ex} -330 ${ex + 22} -342`} stroke={C.charcoal} strokeWidth={7} fill="none" strokeLinecap="round" />
            );
          })}
          {/* brows */}
          <BrowLine cx={-42} cy={-392} w={50} kind={brow} inner={1} sw={7} /><BrowLine cx={42} cy={-392} w={50} kind={brow} inner={-1} sw={7} />
          {smug && <path d="M 22 -392 Q 44 -404 66 -394" stroke={C.charcoal} strokeWidth={7} fill="none" strokeLinecap="round" />}
          {shock > 0.05 && <><path d={`M -66 ${-392 - shock * 12} Q -42 ${-406 - shock * 12} -18 ${-392 - shock * 12}`} stroke={C.charcoal} strokeWidth={7} fill="none" strokeLinecap="round" /><path d={`M 18 ${-392 - shock * 12} Q 42 ${-406 - shock * 12} 66 ${-392 - shock * 12}`} stroke={C.charcoal} strokeWidth={7} fill="none" strokeLinecap="round" /></>}
          <Mouth v={viseme} smug={smug} x={0} y={-282} />
          <GestureArms kind={gesture} t={t} rig={tRig} filter={f} />
          {/* sunglasses */}
          {glasses && (
            <g filter={f} transform={`translate(0 ${glassesDown * 46}) rotate(${glassesDown * -4})`}>
              <rect x={-104} y={-372} width={92} height={48} rx={16} fill={C.charcoal} />
              <rect x={12} y={-372} width={92} height={48} rx={16} fill={C.charcoal} />
              <rect x={-14} y={-360} width={28} height={9} fill={C.charcoal} />
              <rect x={-90} y={-364} width={26} height={8} rx={4} fill="rgba(255,255,255,0.5)" />
              <rect x={26} y={-364} width={26} height={8} rx={4} fill="rgba(255,255,255,0.5)" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
};

// Small cartoon effects
export const Stars: React.FC<{x: number; y: number; t: number; r?: number}> = ({x, y, t, r = 60}) => (
  <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
    {[0, 1, 2].map((i) => <text key={i} x={x + Math.cos(t * 5 + i * 2.1) * r} y={y + Math.sin(t * 5 + i * 2.1) * r * 0.35} fontSize={44} textAnchor="middle" fill={C.mustard} stroke={C.charcoal} strokeWidth={3} paintOrder="stroke">★</text>)}
  </svg>
);
export const Sweat: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
    <path transform={`translate(${x} ${y + ((t * 60) % 30)}) scale(${s})`} d="M 0 -20 C 14 0, 14 14, 0 18 C -14 14, -14 0, 0 -20 Z" fill="#9CC3D5" stroke={C.charcoal} strokeWidth={3} />
  </svg>
);
