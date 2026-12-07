// Coco the crocodile (new cast member, first episode: Tue 8 Dec "The Storm Night").
// Looks scary, actually shy and sweet. Voice: en-US-EricNeural, rate -8%, pitch -6Hz.
// Coco      = side pose, facing right; (x, y) = ground point under the belly. Expressions via `mood`,
//             walk cycle via `walking` + `t`, mouth via `mouth` (0..1), swim pose via `swim` (body sinks, only eyes/snout show above water).
// CocoFront = front pose for talking close-ups; lip-sync via `viseme`.
import React from 'react';
import {ArmRig, Gesture, GestureArms} from '../kit/gestures';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from '../kit/eyes';
import {C, useBoil} from '../paper';
import {Viseme} from '../upgrade';

export type CocoMood = 'happy' | 'shy' | 'shock' | 'sad' | 'smug' | 'angry';
const SKIN = '#5E8F50', SKIN_D = '#4A7A40', BELLY = '#C9D9A0', TOOTH = '#FBF7EE';
const moodBrow = (m: CocoMood) => (m === 'happy' ? 'happy' : m === 'shy' || m === 'sad' ? 'sad' : m === 'shock' ? 'up' : m === 'angry' ? 'angry' : undefined);

const SIDE_RIG: ArmRig = {
  sh: [75, -72], sh2: [108, -72], face: [168, -110], eye: [170, -130],
  L: 78, w: 24, hand: 14, color: SKIN, handColor: SKIN_D, dark: SKIN_D,
};
const FRONT_RIG: ArmRig = {
  sh: [110, -130], sh2: [-110, -130], face: [0, -270], eye: [-56, -336], eye2: [56, -336],
  L: 96, w: 26, hand: 15, color: SKIN, handColor: SKIN_D, front: true,
};

export type CocoProps = {x: number; y: number; scale?: number; flip?: boolean; t?: number; mood?: CocoMood; mouth?: number; walking?: boolean; swim?: number; carry?: React.ReactNode; gesture?: Gesture} & EyeActing;

export const Coco: React.FC<CocoProps> = ({x, y, scale = 1, flip, t = 0, mood = 'happy', mouth = 0, walking, swim = 0, carry, gesture, look, lookY, blink, autoBlink, brow}) => {
  const f = `url(#paper${useBoil()})`;
  const lk = lookXY({look, lookY}, 4, 3);
  const closed = blinkNow({blink, autoBlink}, t, 6);
  const step = walking ? t * 7 : 0;
  const leg = (ph: number) => (walking ? Math.sin(step + ph) * 14 : 0);
  const lift = (ph: number) => (walking ? Math.max(0, Math.cos(step + ph)) * 8 : 0);
  const sway = Math.sin(t * 2.2) * 8 + (walking ? Math.sin(step) * 10 : 0);
  const jaw = Math.min(1, mouth + (mood === 'shock' ? 0.35 : 0)) * 24;
  const eyeR = mood === 'shock' ? 19 : 15, pupR = mood === 'shock' ? 5 : 7;
  const b = brow ?? moodBrow(mood);
  const sink = swim * 120;
  const ridge = Array.from({length: 9}).map((_, i) => -170 + i * 34);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y + sink}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
        {swim < 0.5 && <ellipse cx={-10} cy={6} rx={260} ry={18} fill="rgba(40,25,10,0.22)" />}
        {/* far legs */}
        <g filter={f}>
          <rect x={-120 + leg(Math.PI)} y={-60 - lift(Math.PI)} width={34} height={62} rx={14} fill={SKIN_D} />
          <rect x={70 + leg(0)} y={-60 - lift(0)} width={34} height={62} rx={14} fill={SKIN_D} />
        </g>
        {/* tail */}
        <g filter={f}>
          <path d={`M -150 -100 C -230 -96, -300 ${-60 + sway * 0.5}, -380 ${-24 + sway} L -386 ${-12 + sway} C -300 ${-30 + sway * 0.5}, -230 -30, -150 -34 Z`} fill={SKIN} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-190 - i * 44} ${-92 + i * 14 + sway * i * 0.12} l 14 -20 l 14 20 Z`} fill={SKIN_D} />)}
        </g>
        {/* body */}
        <g filter={f}>
          <ellipse cx={-10} cy={-70} rx={175} ry={60} fill={SKIN} />
          <ellipse cx={0} cy={-40} rx={150} ry={26} fill={BELLY} />
          {[-90, -50, -10, 30, 70].map((bx, i) => <path key={i} d={`M ${bx} -54 l 0 28`} stroke="#A9BC80" strokeWidth={3} />)}
          {ridge.map((rx, i) => <path key={i} d={`M ${rx} -124 q 8 -16 16 0`} fill={SKIN_D} />)}
          {[-110, -60, -10, 40, 90].map((sx, i) => <ellipse key={i} cx={sx} cy={-96} rx={14} ry={9} fill={SKIN_D} opacity={0.55} />)}
        </g>
        {carry}
        {/* head: upper jaw / snout */}
        <g filter={f}>
          <path d="M 120 -120 C 170 -134, 260 -120, 330 -96 C 344 -90, 344 -72, 330 -68 L 150 -62 C 130 -62, 112 -80, 120 -120 Z" fill={SKIN} />
          <circle cx={316} cy={-96} r={6} fill={SKIN_D} /><circle cx={300} cy={-100} r={5} fill={SKIN_D} />
          {/* teeth on the upper jaw (always a few showing: looks scary, isn't) */}
          {[180, 210, 240, 270, 300].map((tx, i) => <path key={i} d={`M ${tx} -66 l 7 ${12 + (i % 2) * 3} l 7 -12 Z`} fill={TOOTH} stroke="#BDB3A0" strokeWidth={1.5} />)}
        </g>
        {/* lower jaw, hinged at the back of the mouth */}
        <g filter={f} transform={`rotate(${jaw} 150 -62)`}>
          <path d="M 140 -64 L 320 -66 C 330 -64, 330 -50, 318 -46 L 160 -36 C 140 -36, 132 -52, 140 -64 Z" fill={SKIN_D} />
          {jaw > 4 && <path d="M 160 -62 L 314 -62 L 300 -52 L 170 -48 Z" fill="#A84A3A" />}
          {[200, 240, 280].map((tx, i) => <path key={i} d={`M ${tx} -64 l 6 -10 l 6 10 Z`} fill={TOOTH} />)}
        </g>
        {/* smile line / sad line */}
        {jaw <= 4 && (mood === 'happy' || mood === 'smug' || mood === 'shy') && <path d="M 150 -66 Q 172 -54 196 -64" stroke={C.charcoal} strokeWidth={3} fill="none" strokeLinecap="round" />}
        {jaw <= 4 && mood === 'sad' && <path d="M 150 -58 Q 172 -70 196 -60" stroke={C.charcoal} strokeWidth={3} fill="none" strokeLinecap="round" />}
        {/* cheek blush */}
        {(mood === 'shy' || mood === 'happy') && <ellipse cx={196} cy={-84} rx={20} ry={9} fill="rgba(230,110,110,0.45)" />}
        {/* eye bump */}
        <g filter={f}><circle cx={168} cy={-128} r={30} fill={SKIN} /></g>
        {closed ? <ClosedEye cx={170} cy={-130} w={13} /> : <>
          <circle cx={170} cy={-130} r={eyeR} fill="#F3E9A0" stroke={C.charcoal} strokeWidth={2} />
          <ellipse cx={173 + lk.dx} cy={-130 + lk.dy + (mood === 'shy' ? 4 : 0)} rx={pupR * 0.6} ry={pupR * 1.3} fill={C.charcoal} />
          {mood === 'smug' && <path d={`M ${170 - eyeR} -130 A ${eyeR} ${eyeR} 0 0 1 ${170 + eyeR} -130 Z`} fill={SKIN} stroke={C.charcoal} strokeWidth={2} />}
        </>}
        <BrowLine cx={170} cy={-158} w={30} kind={b as any} inner={1} />
        {/* near legs */}
        <g filter={f}>
          <rect x={-150 + leg(0)} y={-50 - lift(0)} width={38} height={54} rx={15} fill={SKIN} />
          <rect x={40 + leg(Math.PI)} y={-50 - lift(Math.PI)} width={38} height={54} rx={15} fill={SKIN} />
          {[-150, 40].map((lx, i) => <path key={i} d={`M ${lx + leg(i ? Math.PI : 0) - 4} ${4 - lift(i ? Math.PI : 0)} l 12 -8 l 12 8 l 12 -8 l 12 8`} stroke={SKIN_D} strokeWidth={4} fill="none" />)}
        </g>
        <GestureArms kind={gesture} t={t} rig={SIDE_RIG} filter={f} />
      </g>
    </svg>
  );
};

// Front pose (talking close-ups). (x, y) = ground point.
const VIS: Record<Viseme, number> = {rest: 0, mbp: 0, mid: 0.45, open: 0.9, wide: 0.6, round: 0.55, fv: 0.25};
export const CocoFront: React.FC<{x: number; y: number; scale?: number; t?: number; mood?: CocoMood; viseme?: Viseme; mouth?: number; gesture?: Gesture} & EyeActing> = ({x, y, scale = 1, t = 0, mood = 'happy', viseme = 'rest', mouth, gesture, look, lookY, blink, autoBlink, brow}) => {
  const f = `url(#paper${useBoil()})`;
  const lk = lookXY({look, lookY}, 5, 4);
  const closed = blinkNow({blink, autoBlink}, t, 6);
  const open = Math.min(1, (mouth ?? VIS[viseme]) + (mood === 'shock' ? 0.4 : 0));
  const b = brow ?? moodBrow(mood);
  const breathe = Math.sin(t * 2) * 3;
  const eyeR = mood === 'shock' ? 22 : 18;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx={0} cy={6} rx={150} ry={16} fill="rgba(40,25,10,0.22)" />
        <g filter={f}>
          <path d="M -150 -20 C -170 -60, -60 -70, 0 -60 C 60 -70, 170 -60, 150 -20 Z" fill={SKIN_D} />
          <ellipse cx={0} cy={-120} rx={120} ry={100 + breathe} fill={SKIN} />
          <ellipse cx={0} cy={-100} rx={78} ry={76 + breathe} fill={BELLY} />
          {[-40, 0, 40].map((v, i) => <path key={i} d={`M -60 ${-130 + i * 32} Q 0 ${-120 + i * 32} 60 ${-130 + i * 32}`} stroke="#A9BC80" strokeWidth={3} fill="none" />)}
          <rect x={-100} y={-60} width={44} height={62} rx={18} fill={SKIN} /><rect x={56} y={-60} width={44} height={62} rx={18} fill={SKIN} />
          <ellipse cx={-120} cy={-150} rx={22} ry={44} fill={SKIN} transform="rotate(20 -120 -150)" /><ellipse cx={120} cy={-150} rx={22} ry={44} fill={SKIN} transform="rotate(-20 120 -150)" />
          {/* head: wide flat snout seen from the front */}
          <ellipse cx={0} cy={-270} rx={130} ry={70} fill={SKIN} />
          <ellipse cx={0} cy={-232 + open * 18} rx={112} ry={22 + open * 26} fill={SKIN_D} />
        </g>
        {/* mouth */}
        <path d={`M -100 -240 Q 0 ${-226 + open * 50} 100 -240`} stroke={C.charcoal} strokeWidth={4} fill={open > 0.1 ? '#A84A3A' : 'none'} />
        {[-80, -48, -16, 16, 48, 80].map((tx, i) => <path key={i} d={`M ${tx - 8} -240 l 8 ${12 + (i % 2) * 3} l 8 -12 Z`} fill={TOOTH} stroke="#BDB3A0" strokeWidth={1.5} />)}
        {mood === 'happy' && open < 0.1 && <path d="M -110 -246 Q -116 -232 -104 -226 M 110 -246 Q 116 -232 104 -226" stroke={C.charcoal} strokeWidth={3} fill="none" />}
        <circle cx={-14} cy={-300} r={5} fill={SKIN_D} /><circle cx={14} cy={-300} r={5} fill={SKIN_D} />
        {(mood === 'shy' || mood === 'happy') && <><ellipse cx={-92} cy={-268} rx={18} ry={9} fill="rgba(230,110,110,0.45)" /><ellipse cx={92} cy={-268} rx={18} ry={9} fill="rgba(230,110,110,0.45)" /></>}
        {/* eye bumps */}
        <g filter={f}><circle cx={-56} cy={-334} r={34} fill={SKIN} /><circle cx={56} cy={-334} r={34} fill={SKIN} /></g>
        {[-56, 56].map((ex, i) => closed ? <ClosedEye key={i} cx={ex} cy={-336} w={15} /> : (
          <g key={i}>
            <circle cx={ex} cy={-336} r={eyeR} fill="#F3E9A0" stroke={C.charcoal} strokeWidth={2} />
            <ellipse cx={ex + lk.dx} cy={-336 + lk.dy + (mood === 'shy' ? 5 : 0)} rx={5} ry={10} fill={C.charcoal} />
            {mood === 'smug' && <path d={`M ${ex - eyeR} -336 A ${eyeR} ${eyeR} 0 0 1 ${ex + eyeR} -336 Z`} fill={SKIN} stroke={C.charcoal} strokeWidth={2} />}
          </g>
        ))}
        <BrowLine cx={-56} cy={-372} w={34} kind={b as any} inner={1} />
        <BrowLine cx={56} cy={-372} w={34} kind={b as any} inner={-1} />
        <GestureArms kind={gesture} t={t} rig={FRONT_RIG} filter={f} />
      </g>
    </svg>
  );
};
