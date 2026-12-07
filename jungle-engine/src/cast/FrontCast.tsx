// Front-facing poses for the core cast (upgrade C4): ZipFront, MangoFront, PipFront, EllieFront, SnoozeFront, LeoFront.
// Built in the exact paper-cutout style of characters.tsx / props.tsx / props2.tsx / Leo.tsx with:
//   - real viseme lip-sync (`viseme`, plus optional `mouth` 0..1 override)
//   - full EyeActing (`look`, `lookY`, `blink`, `autoBlink`, `brow`)
//   - full GestureArms (`gesture`)
//   - (x, y) = ground point under feet
import React from 'react';
import {ArmRig, Gesture, GestureArms, gestureArms} from '../kit/gestures';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from '../kit/eyes';
import {C, useBoil} from '../paper';
import {Mouth, Viseme} from '../upgrade';

const Svg: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}} width={1} height={1}>
    {children}
  </svg>
);

const mouthViseme = (viseme?: Viseme, mouth?: number): Viseme => {
  if (viseme && viseme !== 'rest') return viseme;
  if (!mouth || mouth <= 0.08) return 'rest';
  if (mouth > 0.72) return 'open';
  if (mouth > 0.4) return 'mid';
  return 'fv';
};

// ======================= 1. ZIP FRONT =======================
export const ZipFront: React.FC<{
  x: number; y: number; scale?: number; t?: number; viseme?: Viseme; mouth?: number;
  shock?: number; earLag?: number; blink?: boolean; running?: boolean; tilt?: number;
} & EyeActing & {gesture?: Gesture}> = ({
  x, y, scale = 1, t = 0, viseme = 'rest', mouth, shock = 0, earLag = 0,
  blink, autoBlink, look, lookY, brow, running, tilt = 0, gesture,
}) => {
  const f = `url(#paper${useBoil()})`;
  const rig: ArmRig = {
    sh: [66, -108], sh2: [-66, -108], face: [0, -212], eye: [-26, -228], eye2: [26, -228],
    L: 92, w: 22, hand: 14, color: '#D8CEBF', handColor: '#F4EEE4', front: true,
  };
  const arms = gesture ? gestureArms(gesture, t, rig) : [];
  const rightBusy = arms.some((a) => a.from[0] > 0), leftBusy = arms.some((a) => a.from[0] < 0);
  const lk = lookXY({look, lookY}, 5, 4);
  const closed = blinkNow({blink, autoBlink}, t, 1);
  const hop = running ? Math.abs(Math.sin(t * 16)) * 20 : Math.sin(t * 2.8) * 3;
  const body = '#EDE6DA', inner = '#E8A4A0';
  const mv = shock > 0.4 ? 'open' : mouthViseme(viseme, mouth);

  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt})`}>
        <ellipse cx={0} cy={6} rx={98} ry={14} fill="rgba(40,25,10,0.22)" />
        <g transform={`translate(0 ${-hop})`}>
          {/* ears */}
          <g filter={f}>
            {[-28, 28].map((ex, i) => (
              <g key={i} transform={`translate(${ex} -266) rotate(${(i ? 8 : -8) + Math.sin(t * 3 + i) * 4 + earLag * 0.7})`}>
                <ellipse cx={0} cy={-64} rx={21} ry={68} fill={body} />
                <ellipse cx={0} cy={-64} rx={10} ry={48} fill={inner} />
              </g>
            ))}
          </g>
          {/* feet */}
          <g filter={f}>
            <ellipse cx={-38} cy={-12} rx={32} ry={14} fill={body} />
            <ellipse cx={38} cy={-12} rx={32} ry={14} fill={body} />
          </g>
          {/* torso */}
          <g filter={f}>
            <ellipse cx={0} cy={-86} rx={68} ry={74} fill={body} />
            <ellipse cx={0} cy={-78} rx={42} ry={52} fill="#F8F3EC" />
            {!leftBusy && <ellipse cx={-66} cy={-90} rx={16} ry={38} fill="#D8CEBF" transform="rotate(18 -66 -90)" />}
            {!rightBusy && <ellipse cx={66} cy={-90} rx={16} ry={38} fill="#D8CEBF" transform="rotate(-18 66 -90)" />}
          </g>
          {/* head */}
          <g filter={f}>
            <ellipse cx={0} cy={-212} rx={68} ry={58} fill={body} />
          </g>
          <ellipse cx={-36} cy={-194} rx={12} ry={6} fill="rgba(230,120,110,0.4)" />
          <ellipse cx={36} cy={-194} rx={12} ry={6} fill="rgba(230,120,110,0.4)" />
          {[-26, 26].map((ex, i) => closed ? <ClosedEye key={i} cx={ex} cy={-228} w={11} /> : shock > 0.05 ? (
            <g key={i}>
              <ellipse cx={ex} cy={-228} rx={16} ry={19} fill="#fff" stroke={C.charcoal} strokeWidth={2.5} />
              <circle cx={ex + lk.dx} cy={-228 + lk.dy} r={6} fill={C.charcoal} />
              <circle cx={ex + 2 + lk.dx} cy={-231 + lk.dy} r={2} fill="#fff" />
            </g>
          ) : (
            <g key={i}>
              <ellipse cx={ex + lk.dx} cy={-228 + lk.dy} rx={9} ry={11} fill={C.charcoal} />
              <circle cx={ex + 3 + lk.dx} cy={-232 + lk.dy} r={3} fill="#fff" />
            </g>
          ))}
          <BrowLine cx={-26} cy={shock > 0.05 ? -254 : -246} w={24} kind={brow} inner={1} />
          <BrowLine cx={26} cy={shock > 0.05 ? -254 : -246} w={24} kind={brow} inner={-1} />
          <ellipse cx={0} cy={-208} rx={9} ry={6} fill="#D9706B" />
          <Mouth v={mv} x={0} y={-186} scale={0.55} lineColor="#8a5a50" />
          <GestureArms kind={gesture} t={t} rig={rig} filter={f} />
        </g>
      </g>
    </Svg>
  );
};

// ======================= 2. MANGO FRONT =======================
export const MangoFront: React.FC<{
  x: number; y: number; scale?: number; t?: number; viseme?: Viseme; mouth?: number;
  laugh?: boolean; shock?: number; tailWag?: number; blink?: boolean; tilt?: number;
} & EyeActing & {gesture?: Gesture}> = ({
  x, y, scale = 1, t = 0, viseme = 'rest', mouth, laugh, shock = 0, tailWag = 0,
  blink, autoBlink, look, lookY, brow, tilt = 0, gesture,
}) => {
  const f = `url(#paper${useBoil()})`;
  const rig: ArmRig = {
    sh: [54, -96], sh2: [-54, -96], face: [0, -158], eye: [-18, -172], eye2: [18, -172],
    L: 78, w: 18, hand: 13, color: '#8B5A3C', handColor: '#E8C8A0', front: true,
  };
  const arms = gesture ? gestureArms(gesture, t, rig) : [];
  const rightBusy = arms.some((a) => a.from[0] > 0), leftBusy = arms.some((a) => a.from[0] < 0);
  const lk = lookXY({look, lookY}, 4, 3);
  const closed = blinkNow({blink, autoBlink}, t, 2);
  const bounce = laugh ? Math.abs(Math.sin(t * 12)) * 10 : Math.sin(t * 2) * 2;
  const fur = '#8B5A3C', face = '#E8C8A0';
  const mv = shock > 0.4 || laugh ? 'open' : mouthViseme(viseme, mouth);

  return (
    <Svg>
      <g transform={`translate(${x} ${y - bounce}) scale(${scale}) rotate(${tilt})`}>
        <ellipse cx={0} cy={6} rx={88} ry={13} fill="rgba(40,25,10,0.2)" />
        <g filter={f}>
          <path d={`M -56 -40 C -130 -40, -135 55, -80 65 C -55 68, -55 38, -76 40`} stroke={fur} strokeWidth={13} fill="none" strokeLinecap="round" transform={`rotate(${tailWag} -56 -40)`} />
          <ellipse cx={0} cy={-62} rx={62} ry={66} fill={fur} />
          <ellipse cx={0} cy={-54} rx={40} ry={46} fill={face} />
          <ellipse cx={-34} cy={-2} rx={24} ry={14} fill={fur} />
          <ellipse cx={34} cy={-2} rx={24} ry={14} fill={fur} />
          {!leftBusy && <ellipse cx={-58} cy={-78} rx={14} ry={34} fill={fur} transform="rotate(18 -58 -78)" />}
          {!rightBusy && <ellipse cx={58} cy={-78} rx={14} ry={34} fill={fur} transform="rotate(-18 58 -78)" />}
        </g>
        <g filter={f}>
          <circle cx={-56} cy={-166} r={22} fill={fur} /><circle cx={-56} cy={-166} r={14} fill={face} />
          <circle cx={56} cy={-166} r={22} fill={fur} /><circle cx={56} cy={-166} r={14} fill={face} />
          <circle cx={0} cy={-164} r={56} fill={fur} />
          <ellipse cx={0} cy={-152} rx={42} ry={38} fill={face} />
        </g>
        {[-18, 18].map((ex, i) => closed ? <ClosedEye key={i} cx={ex} cy={-170} w={9} /> : shock > 0.05 ? (
          <g key={i}>
            <circle cx={ex} cy={-172} r={14} fill="#fff" stroke={C.charcoal} strokeWidth={2.5} />
            <circle cx={ex + lk.dx} cy={-172 + lk.dy} r={5} fill={C.charcoal} />
          </g>
        ) : (
          <circle key={i} cx={ex + lk.dx} cy={-170 + lk.dy} r={7} fill={C.charcoal} />
        ))}
        <BrowLine cx={-18} cy={shock > 0.05 ? -194 : -186} w={20} kind={brow} inner={1} sw={4} />
        <BrowLine cx={18} cy={shock > 0.05 ? -194 : -186} w={20} kind={brow} inner={-1} sw={4} />
        <Mouth v={mv} x={0} y={-136} scale={0.55} lineColor="#5a3a2a" />
        <GestureArms kind={gesture} t={t} rig={rig} filter={f} />
      </g>
      {laugh && <text x={x + 68 * scale} y={y - bounce - 215 * scale} fontSize={40 * scale} fontWeight={800} fill={C.brick} fontFamily="sans-serif">HA!</text>}
    </Svg>
  );
};

// ======================= 3. PIP FRONT =======================
export const PipFront: React.FC<{
  x: number; y: number; scale?: number; t?: number; viseme?: Viseme; mouth?: number;
  flap?: number; blink?: boolean; tilt?: number;
} & EyeActing & {gesture?: Gesture}> = ({
  x, y, scale = 1, t = 0, viseme = 'rest', mouth, flap = 0, blink, autoBlink, look, lookY, brow, tilt = 0, gesture,
}) => {
  const f = `url(#paper${useBoil()})`;
  const rig: ArmRig = {
    sh: [52, -96], sh2: [-52, -96], face: [0, -160], eye: [-22, -168], eye2: [22, -168],
    L: 78, w: 22, hand: 13, color: '#4A7FB0', handColor: C.mustard, front: true,
  };
  const arms = gesture ? gestureArms(gesture, t, rig) : [];
  const rightBusy = arms.some((a) => a.from[0] > 0), leftBusy = arms.some((a) => a.from[0] < 0);
  const lk = lookXY({look, lookY}, 4, 3);
  const closed = blinkNow({blink, autoBlink}, t, 3);
  const bob = Math.sin(t * 3) * 3;
  const wing = flap > 0 ? Math.sin(t * 22) * 30 * flap : 0;
  const openMap: Record<Viseme, number> = {rest: 0, mbp: 0, fv: 0.25, mid: 0.5, round: 0.55, wide: 0.65, open: 0.95};
  const open = mouth ?? openMap[viseme];

  return (
    <Svg>
      <g transform={`translate(${x} ${y + bob}) scale(${scale}) rotate(${tilt})`}>
        <ellipse cx={0} cy={6} rx={68} ry={12} fill="rgba(40,25,10,0.2)" />
        <g filter={f}>
          <path d="M -22 -28 L -34 18 L -14 20 L -6 -10 Z" fill="#4A7FB0" />
          <path d="M 22 -28 L 34 18 L 14 20 L 6 -10 Z" fill={C.mustard} />
          <ellipse cx={0} cy={-82} rx={54} ry={70} fill={C.brick} />
          <ellipse cx={0} cy={-74} rx={30} ry={44} fill="#DE765F" opacity={0.55} />
          {!leftBusy && <ellipse cx={-56} cy={-78} rx={16} ry={46} fill="#4A7FB0" transform={`rotate(${14 + wing} -56 -104)`} />}
          {!rightBusy && <ellipse cx={56} cy={-78} rx={16} ry={46} fill="#4A7FB0" transform={`rotate(${-14 - wing} 56 -104)`} />}
        </g>
        <g filter={f}>
          <circle cx={0} cy={-162} r={46} fill={C.brick} />
          <ellipse cx={-22} cy={-168} rx={17} ry={15} fill="#FBF7EE" />
          <ellipse cx={22} cy={-168} rx={17} ry={15} fill="#FBF7EE" />
        </g>
        {[-22, 22].map((ex, i) => closed ? <ClosedEye key={i} cx={ex} cy={-168} w={9} /> : (
          <g key={i}>
            <circle cx={ex + lk.dx} cy={-168 + lk.dy} r={7.5} fill={C.charcoal} />
            <circle cx={ex + 2 + lk.dx} cy={-171 + lk.dy} r={2.5} fill="#fff" />
          </g>
        ))}
        <BrowLine cx={-22} cy={-188} w={20} kind={brow} inner={1} />
        <BrowLine cx={22} cy={-188} w={20} kind={brow} inner={-1} />
        {/* diamond beak open */}
        <g filter={f}>
          <path d="M -18 -154 L 0 -170 L 18 -154 L 0 -132 Z" fill="#F3E9D2" />
          {open > 0.08 && <ellipse cx={0} cy={-136 + open * 7} rx={12} ry={3 + open * 11} fill="#2B2B2B" />}
        </g>
        <rect x={-18} y={-10} width={10} height={18} fill="#6b5a40" />
        <rect x={8} y={-10} width={10} height={18} fill="#6b5a40" />
        <GestureArms kind={gesture} t={t} rig={rig} filter={f} />
      </g>
    </Svg>
  );
};

// ======================= 4. ELLIE FRONT =======================
export const EllieFront: React.FC<{
  x: number; y: number; scale?: number; t?: number; viseme?: Viseme; talking?: boolean;
  earFlap?: number; blink?: boolean; tilt?: number;
} & EyeActing & {gesture?: Gesture}> = ({
  x, y, scale = 1, t = 0, viseme = 'rest', talking, earFlap = 0, blink, autoBlink, look, lookY, brow, tilt = 0, gesture,
}) => {
  const f = `url(#paper${useBoil()})`;
  const rig: ArmRig = {
    sh: [118, -148], sh2: [-118, -148], face: [0, -250], eye: [-48, -270], eye2: [48, -270],
    L: 112, w: 36, hand: 22, color: '#A9A3B8', handColor: '#C2BCD0', front: true,
  };
  const lk = lookXY({look, lookY}, 5, 4);
  const closed = blinkNow({blink, autoBlink}, t, 4);
  const body = '#A9A3B8', dark = '#958EA6';
  const mv = viseme !== 'rest' ? viseme : talking ? 'mid' : 'rest';
  const tSway = talking ? Math.sin(t * 9) * 14 : Math.sin(t * 1.6) * 5;

  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt})`}>
        <ellipse cx={0} cy={6} rx={165} ry={20} fill="rgba(40,25,10,0.22)" />
        {/* big floppy ears */}
        <g filter={f}>
          <ellipse cx={-124 - earFlap * 18} cy={-250} rx={58} ry={88} fill={dark} transform={`rotate(${-14 - earFlap * 18} -124 -250)`} />
          <ellipse cx={-122 - earFlap * 18} cy={-246} rx={38} ry={62} fill="#D9A6B6" transform={`rotate(${-14 - earFlap * 18} -124 -250)`} />
          <ellipse cx={124 + earFlap * 18} cy={-250} rx={58} ry={88} fill={dark} transform={`rotate(${14 + earFlap * 18} 124 -250)`} />
          <ellipse cx={122 + earFlap * 18} cy={-246} rx={38} ry={62} fill="#D9A6B6" transform={`rotate(${14 + earFlap * 18} 124 -250)`} />
        </g>
        {/* body + stout legs */}
        <g filter={f}>
          <ellipse cx={0} cy={-150} rx={138} ry={110} fill={body} />
          <rect x={-96} y={-76} width={54} height={82} rx={20} fill={body} />
          <rect x={42} y={-76} width={54} height={82} rx={20} fill={body} />
        </g>
        {/* head */}
        <g filter={f}>
          <circle cx={0} cy={-255} r={96} fill={body} />
        </g>
        <ellipse cx={-60} cy={-232} rx={15} ry={8} fill="rgba(230,120,140,0.35)" />
        <ellipse cx={60} cy={-232} rx={15} ry={8} fill="rgba(230,120,140,0.35)" />
        {/* eyes + glasses */}
        {[-46, 46].map((ex, i) => (
          <g key={i}>
            {closed ? <ClosedEye cx={ex} cy={-272} w={10} /> : <circle cx={ex + lk.dx} cy={-272 + lk.dy} r={9} fill={C.charcoal} />}
            <circle cx={ex} cy={-272} r={22} stroke="#5a4a3a" strokeWidth={5} fill="rgba(255,255,255,0.14)" />
          </g>
        ))}
        <path d="M -24 -272 L 24 -272" stroke="#5a4a3a" strokeWidth={5} />
        <BrowLine cx={-46} cy={-300} w={30} kind={brow} inner={1} sw={4} />
        <BrowLine cx={46} cy={-300} w={30} kind={brow} inner={-1} sw={4} />
        <Mouth v={mv} x={0} y={-212} scale={0.75} lineColor="#6a5a7a" />
        {/* front trunk curled slightly to the side so mouth stays visible */}
        <g filter={f}>
          <path d={`M 0 -248 C 32 -232, ${46 + tSway} -176, ${26 + tSway} -128 C 18 -116, -2 -120, -2 -134`} stroke={dark} strokeWidth={30} fill="none" strokeLinecap="round" />
        </g>
        <GestureArms kind={gesture} t={t} rig={rig} filter={f} />
      </g>
    </Svg>
  );
};

// ======================= 5. SNOOZE FRONT =======================
export const SnoozeFront: React.FC<{
  x: number; y: number; scale?: number; t?: number; viseme?: Viseme; mouth?: number;
  awake?: number; blink?: boolean; tilt?: number;
} & EyeActing & {gesture?: Gesture}> = ({
  x, y, scale = 1, t = 0, viseme = 'rest', mouth, awake = 0, blink, autoBlink, look, lookY, brow, tilt = 0, gesture,
}) => {
  const f = `url(#paper${useBoil()})`;
  const rig: ArmRig = {
    sh: [62, -92], sh2: [-62, -92], face: [0, -166], eye: [-24, -172], eye2: [24, -172],
    L: 84, w: 22, hand: 14, color: '#7E6C56', handColor: '#9C8A72', front: true,
  };
  const arms = gesture ? gestureArms(gesture, t, rig) : [];
  const rightBusy = arms.some((a) => a.from[0] > 0), leftBusy = arms.some((a) => a.from[0] < 0);
  const lk = lookXY({look, lookY}, 3, 3);
  const closed = blinkNow({blink, autoBlink}, t, 7);
  const fur = '#9C8A72', dark = '#7E6C56', face = '#E8DCC4';
  const mv = mouthViseme(viseme, mouth);

  return (
    <Svg>
      <g transform={`translate(${x} ${y + Math.sin(t * 1.4) * 3}) scale(${scale}) rotate(${tilt})`}>
        <ellipse cx={0} cy={6} rx={104} ry={14} fill="rgba(40,25,10,0.22)" />
        <g filter={f}>
          <ellipse cx={0} cy={-66} rx={72} ry={66} fill={fur} />
          <ellipse cx={0} cy={-56} rx={44} ry={46} fill={face} opacity={0.55} />
          {!leftBusy && <ellipse cx={-66} cy={-60} rx={16} ry={40} fill={dark} transform="rotate(14 -66 -60)" />}
          {!rightBusy && <ellipse cx={66} cy={-60} rx={16} ry={40} fill={dark} transform="rotate(-14 66 -60)" />}
          <ellipse cx={-34} cy={-4} rx={24} ry={14} fill={dark} />
          <ellipse cx={34} cy={-4} rx={24} ry={14} fill={dark} />
        </g>
        <g filter={f}>
          <circle cx={0} cy={-164} r={58} fill={fur} />
          <ellipse cx={0} cy={-158} rx={44} ry={36} fill={face} />
          <ellipse cx={-22} cy={-168} rx={16} ry={14} fill="#5a4a3a" transform="rotate(-16 -22 -168)" />
          <ellipse cx={22} cy={-168} rx={16} ry={14} fill="#5a4a3a" transform="rotate(16 22 -168)" />
        </g>
        {[-22, 22].map((ex, i) => awake > 0.5 && !closed ? (
          <g key={i}>
            <circle cx={ex} cy={-168} r={9} fill="#FFF8EC" />
            <circle cx={ex + lk.dx} cy={-168 + lk.dy} r={4.5} fill="#1f1a14" />
          </g>
        ) : (
          <ClosedEye key={i} cx={ex} cy={-166} w={9} color="#1f1a14" />
        ))}
        <BrowLine cx={-22} cy={-186} w={18} kind={brow} inner={1} sw={3.5} />
        <BrowLine cx={22} cy={-186} w={18} kind={brow} inner={-1} sw={3.5} />
        <ellipse cx={0} cy={-152} rx={8} ry={5} fill="#3a2e24" />
        <Mouth v={mv} x={0} y={-136} scale={0.5} lineColor="#5a4a3a" />
        <GestureArms kind={gesture} t={t} rig={rig} filter={f} />
      </g>
    </Svg>
  );
};

// ======================= 6. LEO FRONT =======================
export const LeoFront: React.FC<{
  x: number; y: number; scale?: number; t?: number; viseme?: Viseme; mouth?: number;
  shock?: number; glasses?: boolean; blink?: boolean; tilt?: number;
} & EyeActing & {gesture?: Gesture}> = ({
  x, y, scale = 1, t = 0, viseme = 'rest', mouth, shock = 0, glasses = false,
  blink, autoBlink, look, lookY, brow, tilt = 0, gesture,
}) => {
  const f = `url(#paper${useBoil()})`;
  const rig: ArmRig = {
    sh: [76, -118], sh2: [-76, -118], face: [0, -210], eye: [-30, -228], eye2: [30, -228],
    L: 102, w: 30, hand: 20, color: '#C9913A', handColor: '#EBC06C', front: true,
  };
  const arms = gesture ? gestureArms(gesture, t, rig) : [];
  const rightBusy = arms.some((a) => a.from[0] > 0), leftBusy = arms.some((a) => a.from[0] < 0);
  const lk = lookXY({look, lookY}, 5, 4);
  const closed = blinkNow({blink, autoBlink}, t, 5);
  const fur = '#E2B258', furD = '#C89438', mane = C.mustard, belly = '#F7E7C8';
  const mv = shock > 0.4 ? 'open' : mouthViseme(viseme, mouth);

  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt})`}>
        <ellipse cx={0} cy={8} rx={120} ry={16} fill="rgba(40,25,10,0.22)" />
        <g filter={f}>
          <ellipse cx={0} cy={-86} rx={78} ry={84} fill={fur} />
          <ellipse cx={0} cy={-78} rx={48} ry={58} fill={belly} />
          <rect x={-64} y={-48} width={40} height={54} rx={16} fill={furD} />
          <rect x={24} y={-48} width={40} height={54} rx={16} fill={furD} />
          {!leftBusy && <ellipse cx={-74} cy={-96} rx={18} ry={44} fill={furD} transform="rotate(16 -74 -96)" />}
          {!rightBusy && <ellipse cx={74} cy={-96} rx={18} ry={44} fill={furD} transform="rotate(-16 74 -96)" />}
        </g>
        {/* 12-spike mane */}
        <g filter={f} transform={`rotate(${Math.sin(t * 3) * 2.5} 0 -220)`}>
          {Array.from({length: 12}).map((_, i) => (
            <ellipse key={i} cx={0} cy={-292} rx={24} ry={42} fill={i % 2 ? mane : '#CD9332'} transform={`rotate(${i * 30} 0 -220)`} />
          ))}
          <circle cx={0} cy={-220} r={76} fill={mane} />
        </g>
        <g filter={f}>
          <circle cx={-48} cy={-278} r={18} fill={fur} /><circle cx={-48} cy={-278} r={9} fill="#E8A4A0" />
          <circle cx={48} cy={-278} r={18} fill={fur} /><circle cx={48} cy={-278} r={9} fill="#E8A4A0" />
          <circle cx={0} cy={-218} r={62} fill={fur} />
          <ellipse cx={0} cy={-194} rx={36} ry={26} fill={belly} />
        </g>
        {glasses ? (
          <g>
            <rect x={-56} y={-248} width={48} height={26} rx={8} fill={C.charcoal} />
            <rect x={8} y={-248} width={48} height={26} rx={8} fill={C.charcoal} />
            <rect x={-10} y={-240} width={20} height={6} fill={C.charcoal} />
          </g>
        ) : (
          [-26, 26].map((ex, i) => closed ? <ClosedEye key={i} cx={ex} cy={-232} w={11} /> : (
            <g key={i}>
              <ellipse cx={ex} cy={-232} rx={shock > 0.05 ? 16 : 12} ry={shock > 0.05 ? 17 : 13} fill="#FFF8EC" />
              <circle cx={ex + lk.dx} cy={-232 + lk.dy} r={shock > 0.05 ? 4.5 : 7} fill={C.charcoal} />
              <circle cx={ex + 2 + lk.dx} cy={-235 + lk.dy} r={2.5} fill="#fff" />
            </g>
          ))
        )}
        <BrowLine cx={-26} cy={shock > 0.05 ? -258 : -250} w={26} kind={brow} inner={1} sw={4.5} />
        <BrowLine cx={26} cy={shock > 0.05 ? -258 : -250} w={26} kind={brow} inner={-1} sw={4.5} />
        <path d="M -12 -208 L 12 -208 L 0 -196 Z" fill="#8A4B38" />
        <Mouth v={mv} x={0} y={-180} scale={0.62} lineColor="#6E442A" />
        <GestureArms kind={gesture} t={t} rig={rig} filter={f} />
      </g>
    </Svg>
  );
};
