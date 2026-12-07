// Jaya the jaguar (new cast member, first episode: Thu 10 Dec "New Friend: Jaya the Jaguar").
// Cool, sporty, loves water. Voice: en-US-AriaNeural, rate +4%, pitch -2Hz.
// Jaya      = side pose, facing right; (x, y) = ground point. `walking` + `t` = walk cycle, `swim` 0..1 = body sinks (draw water in front), `mood`, `mouth` 0..1.
// JayaFront = front pose for talking close-ups; lip-sync via `viseme`.
import React from 'react';
import {ArmRig, Gesture, GestureArms} from '../kit/gestures';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from '../kit/eyes';
import {C, useBoil} from '../paper';
import {Viseme} from '../upgrade';

export type JayaMood = 'happy' | 'cool' | 'shock' | 'sad' | 'smug' | 'angry';
const FUR = '#E2A64B', FUR_D = '#C98B34', BELLY = '#F7E7C8', SPOT = '#5A3A22';
const moodBrow = (m: JayaMood) => (m === 'happy' ? 'happy' : m === 'sad' ? 'sad' : m === 'shock' ? 'up' : m === 'angry' ? 'angry' : undefined);
const ROS: [number, number, number][] = [[-120, -150, 13], [-80, -170, 11], [-40, -150, 12], [0, -172, 11], [40, -152, 12], [-140, -118, 10], [-96, -126, 10], [-52, -122, 11], [-8, -128, 10], [36, -120, 11], [80, -150, 10]];
const Rosette: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g><circle cx={x} cy={y} r={r} fill="none" stroke={SPOT} strokeWidth={4} strokeDasharray={`${r * 1.3} ${r * 0.5}`} /><circle cx={x} cy={y} r={r * 0.35} fill={SPOT} /></g>
);

const SIDE_RIG: ArmRig = {
  sh: [84, -120], sh2: [106, -120], face: [152, -192], eye: [176, -212],
  L: 86, w: 28, hand: 16, color: FUR, handColor: BELLY, dark: FUR_D,
};
const FRONT_RIG: ArmRig = {
  sh: [90, -140], sh2: [-90, -140], face: [0, -280], eye: [-34, -300], eye2: [34, -300],
  L: 92, w: 28, hand: 16, color: FUR, handColor: BELLY, front: true,
};

export type JayaProps = {x: number; y: number; scale?: number; flip?: boolean; t?: number; mood?: JayaMood; mouth?: number; walking?: boolean; swim?: number; dive?: number; gesture?: Gesture} & EyeActing;

export const Jaya: React.FC<JayaProps> = ({x, y, scale = 1, flip, t = 0, mood = 'cool', mouth = 0, walking, swim = 0, dive = 0, gesture, look, lookY, blink, autoBlink, brow}) => {
  const f = `url(#paper${useBoil()})`;
  const lk = lookXY({look, lookY}, 4, 3);
  const closed = blinkNow({blink, autoBlink}, t, 7);
  const step = walking ? t * 8 : 0;
  const leg = (ph: number) => (walking ? Math.sin(step + ph) * 18 : 0);
  const lift = (ph: number) => (walking ? Math.max(0, Math.cos(step + ph)) * 10 : 0);
  const tail = Math.sin(t * 2.4) * 14;
  const jaw = Math.min(1, mouth + (mood === 'shock' ? 0.4 : 0));
  const b = brow ?? moodBrow(mood);
  const sink = swim * 150;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y + sink}) scale(${(flip ? -1 : 1) * scale} ${scale}) rotate(${dive * 40} 0 -120)`}>
        {swim < 0.5 && <ellipse cx={0} cy={6} rx={190} ry={16} fill="rgba(40,25,10,0.22)" />}
        <g filter={f}>
          {/* tail with rings */}
          <path d={`M -160 -150 C -230 -150, -260 ${-120 + tail}, -250 ${-60 + tail}`} stroke={FUR} strokeWidth={20} fill="none" strokeLinecap="round" />
          {[0, 1, 2].map((i) => <circle key={i} cx={-200 - i * 22} cy={-142 + i * 22 + tail * (i * 0.3)} r={7} fill={SPOT} />)}
          {/* far legs */}
          <rect x={-150 + leg(Math.PI)} y={-110 - lift(Math.PI)} width={36} height={112} rx={16} fill={FUR_D} />
          <rect x={70 + leg(0)} y={-110 - lift(0)} width={36} height={112} rx={16} fill={FUR_D} />
          {/* body */}
          <ellipse cx={-30} cy={-140} rx={160} ry={66} fill={FUR} />
          <ellipse cx={-20} cy={-100} rx={120} ry={26} fill={BELLY} />
        </g>
        {ROS.map(([rx, ry, r], i) => <Rosette key={i} x={rx} y={ry} r={r} />)}
        <g filter={f}>
          {/* near legs */}
          <rect x={-120 + leg(0)} y={-104 - lift(0)} width={40} height={108} rx={17} fill={FUR} />
          <rect x={100 + leg(Math.PI)} y={-104 - lift(Math.PI)} width={40} height={108} rx={17} fill={FUR} />
          <ellipse cx={-100 + leg(0)} cy={2 - lift(0)} rx={26} ry={10} fill={FUR_D} /><ellipse cx={120 + leg(Math.PI)} cy={2 - lift(Math.PI)} rx={26} ry={10} fill={FUR_D} />
          {/* head */}
          <circle cx={150} cy={-200} r={64} fill={FUR} />
          <path d="M 108 -252 L 112 -290 L 140 -262 Z" fill={FUR} /><path d="M 170 -262 L 196 -290 L 198 -250 Z" fill={FUR} />
          <path d="M 114 -258 L 117 -280 L 134 -262 Z" fill="#D88A6A" /><path d="M 176 -262 L 192 -280 L 193 -256 Z" fill="#D88A6A" />
          {/* muzzle + jaw */}
          <ellipse cx={196} cy={-180} rx={34} ry={24} fill={BELLY} />
          <path d={`M 172 -164 Q 196 ${-156 + jaw * 22} 222 -166`} fill={jaw > 0.1 ? '#8A3A2E' : 'none'} stroke={C.charcoal} strokeWidth={3} />
          {jaw > 0.3 && <path d="M 186 -163 l 4 8 l 4 -8 M 204 -164 l 4 8 l 4 -8" fill={BELLY} stroke={C.charcoal} strokeWidth={1.5} />}
        </g>
        {[[120, -220, 8], [96, -196, 7], [130, -170, 6]].map(([sx, sy, r], i) => <circle key={i} cx={sx} cy={sy} r={r} fill={SPOT} opacity={0.8} />)}
        <path d="M 208 -196 l 14 0 l -7 9 Z" fill="#7A3A2E" />
        {(mood === 'cool' || mood === 'smug') && jaw <= 0.1 && <path d="M 182 -166 Q 200 -158 216 -168" stroke={C.charcoal} strokeWidth={3} fill="none" />}
        {mood === 'sad' && jaw <= 0.1 && <path d="M 182 -160 Q 200 -170 216 -160" stroke={C.charcoal} strokeWidth={3} fill="none" />}
        {[0, 1, 2].map((i) => <path key={i} d={`M 214 ${-184 + i * 7} l 40 ${-6 + i * 6}`} stroke={C.charcoal} strokeWidth={1.5} opacity={0.6} />)}
        {mood === 'happy' && <ellipse cx={168} cy={-184} rx={14} ry={7} fill="rgba(230,110,90,0.4)" />}
        {/* eye */}
        {closed ? <ClosedEye cx={176} cy={-212} w={11} /> : <>
          <ellipse cx={176} cy={-212} rx={mood === 'shock' ? 15 : 12} ry={mood === 'shock' ? 15 : 11} fill="#E9D46A" stroke={C.charcoal} strokeWidth={2} />
          <ellipse cx={178 + lk.dx} cy={-212 + lk.dy} rx={mood === 'shock' ? 3 : 4} ry={9} fill={C.charcoal} />
          {(mood === 'cool' || mood === 'smug') && <path d="M 163 -212 A 13 13 0 0 1 189 -212 Z" fill={FUR} stroke={C.charcoal} strokeWidth={2} />}
        </>}
        <BrowLine cx={176} cy={-232} w={26} kind={b as any} inner={1} />
        <GestureArms kind={gesture} t={t} rig={SIDE_RIG} filter={f} />
      </g>
    </svg>
  );
};

const VIS: Record<Viseme, number> = {rest: 0, mbp: 0, mid: 0.45, open: 0.9, wide: 0.6, round: 0.55, fv: 0.25};
export const JayaFront: React.FC<{x: number; y: number; scale?: number; t?: number; mood?: JayaMood; viseme?: Viseme; mouth?: number; gesture?: Gesture} & EyeActing> = ({x, y, scale = 1, t = 0, mood = 'cool', viseme = 'rest', mouth, gesture, look, lookY, blink, autoBlink, brow}) => {
  const f = `url(#paper${useBoil()})`;
  const lk = lookXY({look, lookY}, 5, 4);
  const closed = blinkNow({blink, autoBlink}, t, 7);
  const open = Math.min(1, (mouth ?? VIS[viseme]) + (mood === 'shock' ? 0.4 : 0));
  const b = brow ?? moodBrow(mood);
  const breathe = Math.sin(t * 2) * 3;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx={0} cy={6} rx={130} ry={14} fill="rgba(40,25,10,0.22)" />
        <g filter={f}>
          <ellipse cx={0} cy={-120} rx={100} ry={110 + breathe} fill={FUR} />
          <ellipse cx={0} cy={-100} rx={60} ry={80 + breathe} fill={BELLY} />
          <rect x={-80} y={-70} width={44} height={74} rx={18} fill={FUR} /><rect x={36} y={-70} width={44} height={74} rx={18} fill={FUR} />
          <path d="M -60 -330 L -76 -386 L -26 -350 Z" fill={FUR} /><path d="M 60 -330 L 76 -386 L 26 -350 Z" fill={FUR} />
          <circle cx={0} cy={-290} r={88} fill={FUR} />
          <ellipse cx={0} cy={-250} rx={52} ry={36} fill={BELLY} />
        </g>
        {[[-60, -150, 12], [50, -170, 11], [-30, -60, 10], [70, -90, 10], [-80, -100, 10]].map(([rx, ry, r], i) => <Rosette key={i} x={rx} y={ry} r={r} />)}
        {[[-50, -340, 8], [44, -344, 8], [-74, -296, 7], [72, -292, 7]].map(([sx, sy, r], i) => <circle key={i} cx={sx} cy={sy} r={r} fill={SPOT} opacity={0.8} />)}
        <path d="M -14 -270 l 28 0 l -14 14 Z" fill="#7A3A2E" />
        <path d={`M -30 -244 Q 0 ${-238 + open * 34} 30 -244`} fill={open > 0.1 ? '#8A3A2E' : 'none'} stroke={C.charcoal} strokeWidth={3.5} />
        {(mood === 'cool' || mood === 'happy' || mood === 'smug') && open < 0.1 && <path d="M -30 -246 Q 0 -232 30 -246" stroke={C.charcoal} strokeWidth={3.5} fill="none" />}
        {[-1, 1].flatMap((d) => [0, 1, 2].map((i) => <path key={d + '' + i} d={`M ${d * 40} ${-256 + i * 8} l ${d * 50} ${-6 + i * 6}`} stroke={C.charcoal} strokeWidth={1.5} opacity={0.6} />))}
        {mood === 'happy' && <><ellipse cx={-60} cy={-262} rx={14} ry={7} fill="rgba(230,110,90,0.4)" /><ellipse cx={60} cy={-262} rx={14} ry={7} fill="rgba(230,110,90,0.4)" /></>}
        {[-34, 34].map((ex, i) => closed ? <ClosedEye key={i} cx={ex} cy={-300} w={13} /> : (
          <g key={i}>
            <ellipse cx={ex} cy={-300} rx={mood === 'shock' ? 18 : 15} ry={mood === 'shock' ? 18 : 13} fill="#E9D46A" stroke={C.charcoal} strokeWidth={2} />
            <ellipse cx={ex + lk.dx} cy={-300 + lk.dy} rx={4} ry={10} fill={C.charcoal} />
            {(mood === 'cool' || mood === 'smug') && <path d={`M ${ex - 16} -300 A 16 16 0 0 1 ${ex + 16} -300 Z`} fill={FUR} stroke={C.charcoal} strokeWidth={2} />}
          </g>
        ))}
        <BrowLine cx={-34} cy={-326} w={30} kind={b as any} inner={1} />
        <BrowLine cx={34} cy={-326} w={30} kind={b as any} inner={-1} />
        <GestureArms kind={gesture} t={t} rig={FRONT_RIG} filter={f} />
      </g>
    </svg>
  );
};
