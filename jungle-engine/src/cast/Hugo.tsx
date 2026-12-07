// Hugo the hippo (new cast member, first episode: Sat 19 Dec "New Friend: Hugo the Hippo").
// Gentle giant; everyone thinks he is a rock (callback to the Lost Waterfall episode).
// Voice: en-US-BrianNeural, rate -12%, pitch -10Hz.
// Hugo      = side pose, facing right; (x, y) = ground point under feet. `walking`, `rock` (mossy boulder pose), `swim` (0..1), `moss`, `mood`, `mouth` (0..1), `gesture`, `EyeActing`.
// HugoFront = front pose for talking close-ups; lip-sync via `viseme` or `mouth`, `gesture`, `EyeActing`.
import React from 'react';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from '../kit/eyes';
import {ArmRig, Gesture, GestureArms} from '../kit/gestures';
import {C, useBoil} from '../paper';
import {Viseme} from '../upgrade';

export type HugoMood = 'happy' | 'shy' | 'shock' | 'sad' | 'smug' | 'angry';
const SKIN = '#8C8FA0', SKIN_D = '#707486', HEAD = '#9A9DAE', MUZZLE = '#B0B3C2', BELLY = '#B8BBC9';
const EAR_IN = '#D89AA8', MOSS = '#6F9A64', MOSS_L = '#7FB069', TOOTH = '#FBF7EE';
const moodBrow = (m: HugoMood) => (m === 'happy' ? 'happy' : m === 'shy' || m === 'sad' ? 'sad' : m === 'shock' ? 'up' : m === 'angry' ? 'angry' : undefined);

const SIDE_RIG: ArmRig = {
  sh: [72, -134], sh2: [110, -134], face: [168, -162], eye: [164, -182],
  L: 92, w: 30, hand: 17, color: SKIN, handColor: SKIN_D, dark: SKIN_D,
};
const FRONT_RIG: ArmRig = {
  sh: [118, -134], sh2: [-118, -134], face: [0, -245], eye: [-46, -284], eye2: [46, -284],
  L: 108, w: 30, hand: 17, color: SKIN, handColor: SKIN_D, front: true,
};

export type HugoProps = {
  x: number; y: number; scale?: number; flip?: boolean; t?: number;
  mood?: HugoMood; mouth?: number; walking?: boolean; rock?: boolean;
  swim?: number; moss?: boolean; inhale?: number; gesture?: Gesture;
} & EyeActing;

export const Hugo: React.FC<HugoProps> = ({
  x, y, scale = 1, flip, t = 0, mood = 'happy', mouth = 0, walking,
  rock = false, swim = 0, moss = false, inhale = 0, gesture,
  look, lookY, blink, autoBlink, brow,
}) => {
  const f = `url(#paper${useBoil()})`;
  const lk = lookXY({look, lookY}, 4, 3);
  const closed = blinkNow({blink, autoBlink}, t, 8);
  const step = walking && !rock ? t * 5.2 : 0;
  const leg = (ph: number) => (walking && !rock ? Math.sin(step + ph) * 14 : 0);
  const lift = (ph: number) => (walking && !rock ? Math.max(0, Math.cos(step + ph)) * 9 : 0);
  const bob = walking && !rock ? Math.abs(Math.sin(step)) * 5 : 0;
  const tail = Math.sin(t * 2.6) * 10;
  const jaw = Math.min(1, mouth + (mood === 'shock' ? 0.35 : 0)) * 28;
  const eyeR = mood === 'shock' ? 20 : 16, pupR = mood === 'shock' ? 4.5 : 7;
  const b = brow ?? moodBrow(mood);
  const sink = swim * 105;

  if (rock) {
    // Tucked-in river boulder disguise (matches Lost Waterfall Hippo cameo!)
    const sc = 1 + inhale * 0.08;
    const eyOpen = !closed && (mood === 'shock' || !blink);
    return (
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <g transform={`translate(${x} ${y + sink}) scale(${(flip ? -1 : 1) * scale * sc} ${scale * (1 + inhale * 0.12)})`}>
          {swim < 0.5 && <ellipse cx={10} cy={8} rx={245} ry={20} fill="rgba(40,25,10,0.22)" />}
          <g filter={f}>
            <ellipse cx={-10} cy={-95} rx={210} ry={102} fill={SKIN} />
            <ellipse cx={-68} cy={-135} rx={82} ry={30} fill={MOSS} opacity={0.9} />
            <ellipse cx={52} cy={-152} rx={58} ry={22} fill={MOSS_L} opacity={0.9} />
            <ellipse cx={-138} cy={-86} rx={36} ry={16} fill={MOSS_L} opacity={0.75} />
            <ellipse cx={154} cy={-78} rx={96} ry={74} fill={HEAD} />
            <circle cx={112} cy={-144} r={20} fill={SKIN} />
            <circle cx={182} cy={-140} r={19} fill={SKIN} />
            <circle cx={112} cy={-144} r={10} fill={EAR_IN} opacity={0.65} />
            <circle cx={182} cy={-140} r={9} fill={EAR_IN} opacity={0.65} />
          </g>
          {eyOpen ? (
            <g>
              <circle cx={146} cy={-106} r={eyeR} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2.5} />
              <circle cx={149 + lk.dx} cy={-106 + lk.dy} r={pupR} fill={C.charcoal} />
              {mood === 'smug' && <path d={`M ${146 - eyeR} -106 A ${eyeR} ${eyeR} 0 0 1 ${146 + eyeR} -106 Z`} fill={HEAD} stroke={C.charcoal} strokeWidth={2} />}
            </g>
          ) : (
            <ClosedEye cx={146} cy={-104} w={13} />
          )}
          <BrowLine cx={146} cy={-130} w={28} kind={b as any} inner={1} />
          <ellipse cx={206} cy={-74} rx={7 + inhale * 5} ry={9 + inhale * 5} fill="#505363" />
          <ellipse cx={232} cy={-68} rx={7 + inhale * 5} ry={9 + inhale * 5} fill="#505363" />
          {jaw > 2 && (
            <g>
              <path d={`M 142 -42 Q 190 ${-30 + jaw} 236 -46 Z`} fill="#94404A" stroke={C.charcoal} strokeWidth={2.5} />
              <rect x={170} y={-44 + jaw * 0.4} width={14} height={10} rx={3} fill={TOOTH} stroke="#BDB3A0" strokeWidth={1.5} />
              <rect x={200} y={-46 + jaw * 0.4} width={14} height={10} rx={3} fill={TOOTH} stroke="#BDB3A0" strokeWidth={1.5} />
            </g>
          )}
        </g>
      </svg>
    );
  }

  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y + sink}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
        {swim < 0.5 && <ellipse cx={0} cy={8} rx={195} ry={18} fill="rgba(40,25,10,0.22)" />}
        <GestureArms kind={gesture} t={t} rig={SIDE_RIG} part="back" filter={f} />
        {/* far legs */}
        <g filter={f}>
          <rect x={-110 + leg(Math.PI)} y={-76 - lift(Math.PI)} width={44} height={78} rx={18} fill={SKIN_D} />
          <rect x={38 + leg(0)} y={-76 - lift(0)} width={44} height={78} rx={18} fill={SKIN_D} />
        </g>
        {/* tail */}
        <g filter={f}>
          <path d={`M -165 -132 Q -205 ${-124 + tail * 0.4} -218 ${-92 + tail}`} stroke={SKIN_D} strokeWidth={13} fill="none" strokeLinecap="round" />
          <ellipse cx={-218} cy={-88 + tail} rx={10} ry={14} fill={SKIN_D} transform={`rotate(20 -218 ${-88 + tail})`} />
        </g>
        {/* chunky hippo body */}
        <g filter={f} transform={`translate(0 ${-bob})`}>
          <ellipse cx={-22} cy={-124} rx={154} ry={92} fill={SKIN} />
          <ellipse cx={-12} cy={-74} rx={124} ry={40} fill={BELLY} opacity={0.85} />
          {moss && (
            <>
              <ellipse cx={-74} cy={-198} rx={62} ry={22} fill={MOSS} opacity={0.9} />
              <ellipse cx={10} cy={-204} rx={44} ry={16} fill={MOSS_L} opacity={0.9} />
            </>
          )}
        </g>
        {/* near legs */}
        <g filter={f}>
          <rect x={-136 + leg(0)} y={-72 - lift(0)} width={48} height={76} rx={20} fill={SKIN} />
          <rect x={14 + leg(Math.PI)} y={-72 - lift(Math.PI)} width={48} height={76} rx={20} fill={SKIN} />
          {[-130, 20].map((lx, i) => (
            <g key={i} transform={`translate(${lx + leg(i ? Math.PI : 0)} ${-lift(i ? Math.PI : 0)})`}>
              <circle cx={6} cy={0} r={8} fill={BELLY} />
              <circle cx={21} cy={2} r={8} fill={BELLY} />
              <circle cx={36} cy={0} r={8} fill={BELLY} />
            </g>
          ))}
        </g>
        {/* head + ears + big hippo snout */}
        <g transform={`translate(0 ${-bob})`}>
          {/* far ear */}
          <g filter={f}>
            <ellipse cx={166} cy={-222} rx={19} ry={26} fill={SKIN_D} transform="rotate(14 166 -222)" />
            <ellipse cx={166} cy={-222} rx={10} ry={15} fill={EAR_IN} transform="rotate(14 166 -222)" />
          </g>
          {/* lower jaw (hinged when talking) */}
          <g filter={f} transform={`rotate(${jaw * 0.7} 135 -112)`}>
            <ellipse cx={196} cy={-106} rx={64} ry={34} fill={SKIN_D} />
            {jaw > 3 && <ellipse cx={202} cy={-114} rx={52} ry={22} fill="#94404A" />}
            {jaw > 3 && (
              <>
                <rect x={182} y={-128} width={14} height={14} rx={4} fill={TOOTH} stroke="#BDB3A0" strokeWidth={1.5} />
                <rect x={222} y={-128} width={14} height={14} rx={4} fill={TOOTH} stroke="#BDB3A0" strokeWidth={1.5} />
              </>
            )}
          </g>
          {/* head dome + upper snout */}
          <g filter={f}>
            <circle cx={128} cy={-166} r={74} fill={HEAD} />
            <ellipse cx={202} cy={-142} rx={74} ry={52} fill={MUZZLE} />
            {/* near ear */}
            <ellipse cx={102} cy={-228} rx={21} ry={28} fill={HEAD} transform="rotate(-16 102 -228)" />
            <ellipse cx={102} cy={-228} rx={11} ry={16} fill={EAR_IN} transform="rotate(-16 102 -228)" />
          </g>
          {/* nostrils */}
          <ellipse cx={224} cy={-164} rx={7 + inhale * 4} ry={9 + inhale * 4} fill="#505363" />
          <ellipse cx={252} cy={-158} rx={7 + inhale * 4} ry={9 + inhale * 4} fill="#505363" />
          {/* closed mouth line */}
          {jaw <= 3 && (mood === 'happy' || mood === 'smug' || mood === 'shy') && (
            <path d="M 164 -116 Q 198 -100 232 -116" stroke={C.charcoal} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          )}
          {jaw <= 3 && mood === 'sad' && (
            <path d="M 168 -104 Q 198 -120 230 -106" stroke={C.charcoal} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          )}
          {jaw <= 3 && mood === 'angry' && (
            <path d="M 166 -112 L 228 -114" stroke={C.charcoal} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          )}
          {/* cheek blush */}
          {(mood === 'shy' || mood === 'happy') && <ellipse cx={148} cy={-140} rx={20} ry={10} fill="rgba(230,110,120,0.45)" />}
          {/* eye */}
          {closed ? (
            <ClosedEye cx={162} cy={-184} w={13} />
          ) : (
            <g>
              <circle cx={162} cy={-184} r={eyeR} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} />
              <circle cx={165 + lk.dx} cy={-184 + lk.dy + (mood === 'shy' ? 4 : 0)} r={pupR} fill={C.charcoal} />
              <circle cx={167 + lk.dx} cy={-187 + lk.dy + (mood === 'shy' ? 4 : 0)} r={2.5} fill="#fff" />
              {mood === 'smug' && <path d={`M ${162 - eyeR} -184 A ${eyeR} ${eyeR} 0 0 1 ${162 + eyeR} -184 Z`} fill={HEAD} stroke={C.charcoal} strokeWidth={2} />}
            </g>
          )}
          <BrowLine cx={162} cy={-212} w={30} kind={b as any} inner={1} />
        </g>
        <GestureArms kind={gesture} t={t} rig={SIDE_RIG} part="front" filter={f} />
      </g>
    </svg>
  );
};

// Front pose for talking close-ups. (x, y) = ground point.
const VIS: Record<Viseme, number> = {rest: 0, mbp: 0, mid: 0.45, open: 0.9, wide: 0.6, round: 0.55, fv: 0.25};
export const HugoFront: React.FC<{
  x: number; y: number; scale?: number; t?: number;
  mood?: HugoMood; viseme?: Viseme; mouth?: number; moss?: boolean; gesture?: Gesture;
} & EyeActing> = ({
  x, y, scale = 1, t = 0, mood = 'happy', viseme = 'rest', mouth, moss = false, gesture,
  look, lookY, blink, autoBlink, brow,
}) => {
  const f = `url(#paper${useBoil()})`;
  const lk = lookXY({look, lookY}, 5, 4);
  const closed = blinkNow({blink, autoBlink}, t, 8);
  const open = Math.min(1, (mouth ?? VIS[viseme]) + (mood === 'shock' ? 0.35 : 0));
  const b = brow ?? moodBrow(mood);
  const breathe = Math.sin(t * 2) * 3;
  const eyeR = mood === 'shock' ? 21 : 17;

  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx={0} cy={8} rx={155} ry={18} fill="rgba(40,25,10,0.22)" />
        {/* chubby body + front legs */}
        <g filter={f}>
          <ellipse cx={0} cy={-120} rx={138} ry={112 + breathe} fill={SKIN} />
          <ellipse cx={0} cy={-105} rx={88} ry={82 + breathe} fill={BELLY} />
          <rect x={-108} y={-72} width={52} height={74} rx={22} fill={SKIN} />
          <rect x={56} y={-72} width={52} height={74} rx={22} fill={SKIN} />
          {[-96, -82, -68, 68, 82, 96].map((tx, i) => <circle key={i} cx={tx} cy={-2} r={7} fill={BELLY} />)}
        </g>
        {/* ears */}
        <g filter={f}>
          <ellipse cx={-82} cy={-330} rx={24} ry={30} fill={HEAD} transform="rotate(-24 -82 -330)" />
          <ellipse cx={-82} cy={-330} rx={13} ry={17} fill={EAR_IN} transform="rotate(-24 -82 -330)" />
          <ellipse cx={82} cy={-330} rx={24} ry={30} fill={HEAD} transform="rotate(24 82 -330)" />
          <ellipse cx={82} cy={-330} rx={13} ry={17} fill={EAR_IN} transform="rotate(24 82 -330)" />
          {/* head + moss tuft */}
          <ellipse cx={0} cy={-272} rx={104} ry={84} fill={HEAD} />
          {moss && <ellipse cx={-12} cy={-346} rx={48} ry={16} fill={MOSS_L} opacity={0.9} />}
          {/* lower jaw */}
          <ellipse cx={0} cy={-196 + open * 16} rx={94} ry={38 + open * 20} fill={SKIN_D} />
          {/* big rounded hippo snout */}
          <ellipse cx={0} cy={-224} rx={112} ry={58} fill={MUZZLE} />
        </g>
        {/* nostrils */}
        <ellipse cx={-42} cy={-236} rx={10} ry={12} fill="#505363" />
        <ellipse cx={42} cy={-236} rx={10} ry={12} fill="#505363" />
        {/* mouth + teeth */}
        {open > 0.08 ? (
          <g>
            <path d={`M -72 -196 Q 0 ${-184 + open * 52} 72 -196 Q 0 ${-208} -72 -196 Z`} fill="#94404A" stroke={C.charcoal} strokeWidth={3.5} />
            <rect x={-48} y={-196 + open * 8} width={16} height={15} rx={4} fill={TOOTH} stroke="#BDB3A0" strokeWidth={1.5} />
            <rect x={32} y={-196 + open * 8} width={16} height={15} rx={4} fill={TOOTH} stroke="#BDB3A0" strokeWidth={1.5} />
          </g>
        ) : mood === 'sad' ? (
          <path d="M -52 -184 Q 0 -204 52 -184" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : mood === 'angry' ? (
          <path d="M -52 -192 L 52 -192" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : (
          <path d="M -58 -196 Q 0 -174 58 -196" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
        )}
        {/* blush */}
        {(mood === 'shy' || mood === 'happy') && (
          <>
            <ellipse cx={-76} cy={-250} rx={20} ry={10} fill="rgba(230,110,120,0.45)" />
            <ellipse cx={76} cy={-250} rx={20} ry={10} fill="rgba(230,110,120,0.45)" />
          </>
        )}
        {/* eyes */}
        {[-46, 46].map((ex, i) => closed ? <ClosedEye key={i} cx={ex} cy={-284} w={14} /> : (
          <g key={i}>
            <circle cx={ex} cy={-284} r={eyeR} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2} />
            <circle cx={ex + lk.dx} cy={-284 + lk.dy + (mood === 'shy' ? 4 : 0)} r={mood === 'shock' ? 5 : 8} fill={C.charcoal} />
            <circle cx={ex + lk.dx + 2.5} cy={-287 + lk.dy + (mood === 'shy' ? 4 : 0)} r={2.5} fill="#fff" />
            {mood === 'smug' && <path d={`M ${ex - eyeR} -284 A ${eyeR} ${eyeR} 0 0 1 ${ex + eyeR} -284 Z`} fill={HEAD} stroke={C.charcoal} strokeWidth={2} />}
          </g>
        ))}
        <BrowLine cx={-46} cy={-314} w={30} kind={b as any} inner={1} />
        <BrowLine cx={46} cy={-314} w={30} kind={b as any} inner={-1} />
        <GestureArms kind={gesture} t={t} rig={FRONT_RIG} part="front" filter={f} />
      </g>
    </svg>
  );
};
