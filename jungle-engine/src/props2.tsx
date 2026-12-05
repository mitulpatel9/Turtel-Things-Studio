import {ArmRig, Gesture, GestureArms} from './kit/gestures';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from './kit/eyes';
import React from 'react';
import {C, useBoil} from './paper';

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>{children}</svg>
);

// Pip: chatty parrot, perched, facing right (flip = left). beak opens with `mouth`.
export const Pip: React.FC<{x: number; y: number; scale?: number; flip?: boolean; mouth?: number; t?: number; flap?: number} & EyeActing & {gesture?: Gesture}> = ({x, y, scale = 1, flip, mouth = 0, t = 0, flap = 0, look, lookY, blink, autoBlink, brow, gesture}) => {
  const pRig: ArmRig = {sh: [-6, -112], sh2: [-24, -114], face: [44, -158], eye: [34, -166], L: 82, w: 24, hand: 14, color: '#4A7FB0', handColor: C.mustard, dark: '#3D6B96'};
  const pl = lookXY({look, lookY}, 5, 4);
  const pBlink = blinkNow({blink, autoBlink}, t, 3);
  const f = `url(#paper${useBoil()})`;
  const bob = Math.sin(t * 3) * 3 + (mouth > 0.1 ? Math.sin(t * 20) * 3 : 0);
  const wing = flap > 0 ? Math.sin(t * 22) * 35 * flap : 0;
  return (
    <Svg>
      <g transform={`translate(${x} ${y + bob}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
        <g filter={f}>
          <path d="M -30 -40 L -110 60 L -80 70 L -10 -10 Z" fill="#4A7FB0" />
          <path d="M -20 -30 L -90 70 L -70 74 L 0 -6 Z" fill={C.mustard} />
          <ellipse cx={0} cy={-80} rx={52} ry={72} fill={C.brick} />
        </g>
        <GestureArms kind={gesture} t={t} rig={pRig} part="back" filter={f} />
        {!gesture && <g filter={f} transform={`rotate(${-wing} -10 -100)`}>
          <path d="M -10 -110 C -70 -100, -80 -20, -40 10 C -20 -20, 0 -60, -10 -110 Z" fill="#4A7FB0" />
          <path d="M -30 -60 C -60 -40, -60 -10, -44 4 C -34 -14, -26 -36, -30 -60 Z" fill={C.mustard} />
        </g>}
        <g filter={f}>
          <circle cx={18} cy={-160} r={44} fill={C.brick} />
          <ellipse cx={30} cy={-166} rx={20} ry={18} fill="#FBF7EE" />
        </g>
        {pBlink ? <ClosedEye cx={31} cy={-166} w={11} /> : <><circle cx={34 + pl.dx} cy={-166 + pl.dy} r={8} fill={C.charcoal} />
        <circle cx={36 + pl.dx} cy={-169 + pl.dy} r={2.5} fill="#fff" /></>}
        <BrowLine cx={30} cy={-190} w={24} kind={brow} inner={1} />
        <GestureArms kind={gesture} t={t} rig={pRig} filter={f} />
        {/* beak: upper + lower (lower drops when talking) */}
        <g filter={f}>
          <path d="M 52 -168 C 86 -170, 92 -140, 74 -124 C 72 -138, 64 -146, 52 -146 Z" fill="#F3E9D2" />
          <path d={`M 52 -146 C 64 -${142 - mouth * 14}, 72 -${136 - mouth * 16}, 70 -${126 - mouth * 18} C 60 -${126 - mouth * 18}, 52 -136, 50 -140 Z`} fill="#2B2B2B" />
        </g>
        <rect x={-18} y={-10} width={10} height={20} fill="#6b5a40" />
        <rect x={6} y={-10} width={10} height={20} fill="#6b5a40" />
      </g>
    </Svg>
  );
};

export const Beetle: React.FC<{x: number; y: number; scale?: number; t?: number}> = ({x, y, scale = 1, t = 0}) => {
  const f = `url(#paper${useBoil()})`;
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale})`} filter={f}>
        {[-14, 0, 14].map((lx, i) => <line key={i} x1={lx} y1={0} x2={lx + Math.sin(t * 20 + i) * 4 - 6} y2={16} stroke="#222" strokeWidth={4} />)}
        <ellipse cx={0} cy={-6} rx={28} ry={20} fill="#2E5E45" />
        <line x1={0} y1={-26} x2={0} y2={14} stroke="#1E3A2E" strokeWidth={3} />
        <circle cx={28} cy={-6} r={11} fill="#1E2A22" />
        <line x1={34} y1={-14} x2={46} y2={-28} stroke="#222" strokeWidth={3} />
        <line x1={30} y1={-16} x2={36} y2={-32} stroke="#222" strokeWidth={3} />
      </g>
    </Svg>
  );
};

export const Rock: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => {
  const f = `url(#paperBig${useBoil()})`;
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale})`} filter={f}>
        <path d="M -230 0 C -240 -90, -150 -170, -20 -175 C 120 -180, 230 -110, 240 0 Z" fill="#A79F92" />
        <path d="M -150 -120 C -90 -160, 20 -165, 100 -140 C 20 -140, -80 -130, -150 -120 Z" fill="#C2BAAC" />
        <ellipse cx={120} cy={-40} rx={40} ry={14} fill="#8E8678" />
      </g>
    </Svg>
  );
};

// Leaf plate with `left` strawberries (0..6) and some leaves.
export const Breakfast: React.FC<{x: number; y: number; left: number; scale?: number}> = ({x, y, left, scale = 1}) => {
  const f = `url(#paper${useBoil()})`;
  const spots = [[-60, -24], [-20, -30], [20, -26], [58, -22], [-38, -8], [10, -10]];
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <g filter={f}>
          <path d="M -120 0 C -90 -40, 90 -40, 120 0 C 90 20, -90 20, -120 0 Z" fill="#5E9E6E" />
          <path d="M -110 0 L 110 0" stroke="#4E8A60" strokeWidth={4} />
          <ellipse cx={70} cy={-12} rx={34} ry={12} fill="#8DBF7A" transform="rotate(-20 70 -12)" />
          <ellipse cx={-80} cy={-10} rx={30} ry={11} fill="#8DBF7A" transform="rotate(15 -80 -10)" />
        </g>
        {spots.slice(0, Math.max(0, Math.round(left))).map(([sx, sy], i) => (
          <g key={i} transform={`translate(${sx} ${sy})`} filter={f}>
            <path d="M 0 18 C -20 4, -20 -14, 0 -12 C 20 -14, 20 4, 0 18 Z" fill="#D9473A" />
            <path d="M -9 -12 L 0 -20 L 9 -12 Z" fill="#4E8A60" />
            <circle cx={-5} cy={-2} r={1.6} fill="#F3E9D2" /><circle cx={5} cy={4} r={1.6} fill="#F3E9D2" />
          </g>
        ))}
      </g>
    </Svg>
  );
};

export const Fish: React.FC<{x: number; y: number; scale?: number; color?: string; flip?: boolean; t?: number}> = ({x, y, scale = 1, color = C.mustard, flip, t = 0}) => {
  const f = `url(#paper${useBoil()})`;
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * scale} ${scale})`} filter={f}>
        <path d={`M -40 0 L -70 ${-22 + Math.sin(t * 12) * 6} L -70 ${22 + Math.sin(t * 12) * 6} Z`} fill={color} />
        <ellipse cx={0} cy={0} rx={46} ry={24} fill={color} />
        <circle cx={26} cy={-6} r={5} fill={C.charcoal} />
      </g>
    </Svg>
  );
};

export const Seaweed: React.FC<{x: number; y: number; h: number; t?: number; c?: string}> = ({x, y, h, t = 0, c = '#3F7D5A'}) => {
  const f = `url(#paper${useBoil()})`;
  const s = Math.sin(t * 1.5 + x) * 20;
  return (
    <Svg>
      <path filter={f} d={`M ${x - 10} ${y} C ${x - 20 + s} ${y - h * 0.4}, ${x + s} ${y - h * 0.7}, ${x + s * 1.4} ${y - h} C ${x + 14 + s} ${y - h * 0.7}, ${x + 6 + s * 0.5} ${y - h * 0.4}, ${x + 10} ${y} Z`} fill={c} />
    </Svg>
  );
};
