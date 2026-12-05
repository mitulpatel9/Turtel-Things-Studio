import {ArmRig, Gesture, GestureArms, ellieTrunk} from './kit/gestures';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from './kit/eyes';
import React from 'react';
import {C, useBoil} from './paper';

const Svg: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}} width={1} height={1}>{children}</svg>
);

// Bamboo stalk: (x, y) = ground point. height in px above ground. bend in degrees.
export const Bamboo: React.FC<{x: number; y: number; height: number; bend?: number; scale?: number; t?: number; thick?: number}> = ({x, y, height, bend = 0, scale = 1, t = 0, thick = 26}) => {
  const f = `url(#paper${useBoil()})`;
  if (height <= 1) return null;
  const segH = 70;
  const n = Math.max(1, Math.ceil(height / segH));
  const segs = [];
  for (let i = 0; i < n; i++) {
    const y0 = -i * segH, h = Math.min(segH, height - i * segH);
    if (h <= 0) break;
    segs.push(
      <g key={i}>
        <rect x={-thick / 2} y={y0 - h} width={thick} height={h + 2} rx={thick / 3} fill={i % 2 ? '#7FB069' : '#8DBF7A'} />
        {h >= segH - 1 && <rect x={-thick / 2 - 3} y={y0 - h - 3} width={thick + 6} height={7} rx={3} fill="#5E8E4E" />}
        {i > 0 && i % 1 === 0 && h > 30 && (
          <g transform={`translate(0 ${y0 - h + 4})`}>
            <path d={`M 0 0 C 30 -20, 70 -18, 100 -4 C 70 4, 30 6, 0 0 Z`} fill="#5E9E6E" transform={`rotate(${(i % 2 ? -20 : 200) + Math.sin(t * 2 + i) * 6})`} />
          </g>
        )}
      </g>,
    );
  }
  // little top leaves
  const top = -height;
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${bend})`} filter={f}>
        {segs}
        <path d={`M 0 ${top} C 18 ${top - 30}, 40 ${top - 40}, 64 ${top - 36} C 40 ${top - 20}, 20 ${top - 10}, 0 ${top} Z`} fill="#5E9E6E" transform={`rotate(${Math.sin(t * 2.5) * 8} 0 ${top})`} />
        <path d={`M 0 ${top} C -18 ${top - 34}, -36 ${top - 46}, -58 ${top - 44} C -36 ${top - 26}, -18 ${top - 12}, 0 ${top} Z`} fill="#6FA272" transform={`rotate(${Math.sin(t * 2.2 + 1) * 8} 0 ${top})`} />
      </g>
    </Svg>
  );
};

// Root system drawn progressively (progress 0..1) below a ground point.
export const Roots: React.FC<{x: number; y: number; progress: number; scale?: number}> = ({x, y, progress, scale = 1}) => {
  const f = `url(#paper${useBoil()})`;
  const paths = [
    'M 0 0 C -20 60, -10 140, -30 220', 'M 0 0 C 30 70, 20 150, 50 240', 'M 0 10 C -80 40, -180 60, -300 120', 'M 0 10 C 90 40, 200 50, 320 110',
    'M -150 55 C -200 120, -260 160, -330 230', 'M 160 45 C 220 110, 280 150, 360 210', 'M -30 120 C -90 170, -150 230, -200 300', 'M 30 130 C 100 180, 150 240, 210 310',
    'M 0 20 C -60 120, -60 250, -120 340', 'M 0 20 C 70 120, 80 240, 140 350', 'M -260 100 C -330 120, -400 150, -470 200', 'M 270 95 C 340 120, 420 140, 480 190',
  ];
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale})`} filter={f}>
        {paths.map((d, i) => {
          const p = Math.max(0, Math.min(1, progress * 1.6 - i * 0.05));
          return <path key={i} d={d} stroke={i < 4 ? '#E8D3A8' : '#D9C090'} strokeWidth={i < 4 ? 12 : 7} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />;
        })}
      </g>
    </Svg>
  );
};

export const Sunflower: React.FC<{x: number; y: number; height: number; fall?: number; t?: number; scale?: number}> = ({x, y, height, fall = 0, t = 0, scale = 1}) => {
  const f = `url(#paper${useBoil()})`;
  if (height <= 2) return null;
  const sway = Math.sin(t * 1.8) * 2;
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${fall * 84 + sway})`} filter={f}>
        <rect x={-7} y={-height} width={14} height={height} rx={6} fill="#6A9D5A" />
        {height > 120 && <ellipse cx={-34} cy={-height * 0.45} rx={36} ry={14} fill="#5E9E6E" transform={`rotate(-25 -34 ${-height * 0.45})`} />}
        {height > 200 && <ellipse cx={34} cy={-height * 0.65} rx={36} ry={14} fill="#5E9E6E" transform={`rotate(25 34 ${-height * 0.65})`} />}
        <g transform={`translate(0 ${-height}) scale(${Math.min(1, height / 260)})`}>
          {Array.from({length: 14}).map((_, i) => (
            <ellipse key={i} cx={0} cy={-48} rx={14} ry={30} fill={C.mustard} transform={`rotate(${i * (360 / 14)})`} />
          ))}
          <circle r={34} fill="#7A4E2D" />
          <circle r={22} fill="#5E3A20" />
        </g>
      </g>
    </Svg>
  );
};

export const WateringCan: React.FC<{x: number; y: number; tilt?: number; pouring?: boolean; t?: number; scale?: number}> = ({x, y, tilt = 0, pouring, t = 0, scale = 1}) => {
  const f = `url(#paper${useBoil()})`;
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt})`}>
        <g filter={f}>
          <path d="M -50 -40 L 40 -40 L 46 30 L -56 30 Z" fill="#9CC3D5" />
          <path d="M 40 -10 L 110 -50 L 118 -40 L 46 6 Z" fill="#9CC3D5" />
          <ellipse cx={114} cy={-46} rx={10} ry={14} fill="#7FAFC4" transform="rotate(-30 114 -46)" />
          <path d="M -50 -30 C -90 -30, -90 20, -52 20" stroke="#7FAFC4" strokeWidth={10} fill="none" />
          <rect x={-58} y={-48} width={106} height={12} rx={5} fill="#7FAFC4" />
        </g>
        {pouring && [0, 1, 2, 3, 4].map((i) => {
          const k = ((t * 1.6 + i / 5) % 1);
          return <ellipse key={i} cx={124 + k * 30 + (i % 2) * 8} cy={-40 + k * 150} rx={5} ry={9} fill="#7FC4E8" opacity={1 - k * 0.6} />;
        })}
      </g>
    </Svg>
  );
};

// Ellie: wise grandma elephant, side view facing right (flip = facing left).
export const Ellie: React.FC<{x: number; y: number; scale?: number; flip?: boolean; talking?: boolean; t?: number} & EyeActing & {gesture?: Gesture; earFlap?: number}> = ({x, y, scale = 1, flip, talking, t = 0, look, lookY, blink, autoBlink, brow, gesture, earFlap}) => {
  const eTrunk = gesture ? ellieTrunk(gesture, t) : null;
  const el = lookXY({look, lookY}, 6, 5);
  const eBlink = blinkNow({blink, autoBlink}, t, 4);
  const f = `url(#paper${useBoil()})`;
  const trunk = talking ? Math.sin(t * 9) * 8 : Math.sin(t * 1.5) * 4;
  const body = '#A9A3B8', dark = '#958EA6';
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
        <ellipse cx={0} cy={6} rx={190} ry={18} fill="rgba(40,25,10,0.22)" />
        <g filter={f}>
          <rect x={-150} y={-120} width={56} height={124} rx={20} fill={dark} />
          <rect x={40} y={-120} width={56} height={124} rx={20} fill={dark} />
          <path d="M -190 -170 Q -215 -120 -200 -100" stroke={dark} strokeWidth={8} fill="none" />
        </g>
        <g filter={f}>
          <ellipse cx={-30} cy={-190} rx={180} ry={120} fill={body} />
          <rect x={-120} y={-120} width={56} height={124} rx={20} fill={body} />
          <rect x={70} y={-120} width={56} height={124} rx={20} fill={body} />
        </g>
        <g filter={f}>
          <circle cx={150} cy={-250} r={92} fill={body} />
          {eTrunk ? <><path d={eTrunk.d} stroke={gesture === 'facepalm' || gesture === 'coverEyes' ? dark : body} strokeWidth={34} fill="none" strokeLinecap="round" /><ellipse cx={eTrunk.tip[0]} cy={eTrunk.tip[1]} rx={15} ry={15} fill={dark} /></> : <path d={`M 225 -230 C 270 -170, 260 -100, ${290 + trunk} ${-60 + Math.abs(trunk)} L ${262 + trunk} ${-52 + Math.abs(trunk)} C 232 -110, 236 -160, 200 -200 Z`} fill={body} />}
        </g>
        <g filter={f} transform={earFlap ? `rotate(${-earFlap * 28} 104 -250)` : undefined}>
          <path d="M 100 -310 C 20 -330, 0 -200, 70 -170 C 110 -160, 130 -230, 100 -310 Z" fill={dark} />
          <path d="M 96 -290 C 40 -300, 30 -210, 76 -190 C 100 -184, 112 -240, 96 -290 Z" fill="#D9A6B6" />
        </g>
        {eBlink ? <ClosedEye cx={186} cy={-268} w={10} /> : <circle cx={186 + el.dx} cy={-268 + el.dy} r={9} fill={C.charcoal} />}
        <circle cx={186} cy={-268} r={22} stroke="#5a4a3a" strokeWidth={5} fill="rgba(255,255,255,0.15)" />
        <path d="M 160 -268 L 164 -268" stroke="#5a4a3a" strokeWidth={5} />
        {brow ? <BrowLine cx={186} cy={-296} w={30} kind={brow} inner={1} sw={4} /> : <path d="M 172 -294 Q 186 -300 200 -294" stroke={C.charcoal} strokeWidth={4} fill="none" />}
        <path d={`M 222 -214 Q 232 -206 ${talking ? 240 : 236} ${talking ? -212 : -214}`} stroke="#6a5a7a" strokeWidth={4} fill="none" />
        <ellipse cx={208} cy={-232} rx={12} ry={7} fill="rgba(230,120,140,0.35)" />
      </g>
    </Svg>
  );
};

// Mango: cheeky monkey sitting, facing right (flip = facing left).
export const Mango: React.FC<{x: number; y: number; scale?: number; flip?: boolean; mouth?: number; laugh?: boolean; t?: number; shock?: number} & EyeActing & {gesture?: Gesture; tailWag?: number}> = ({x, y, scale = 1, flip, mouth = 0, laugh, t = 0, shock = 0, look, lookY, blink, autoBlink, brow, gesture, tailWag}) => {
  const mRig: ArmRig = {sh: [48, -96], sh2: [-42, -96], face: [16, -148], eye: [0, -166], eye2: [30, -166], L: 72, w: 18, hand: 13, color: '#8B5A3C', handColor: '#E8C8A0', front: true};
  const ml = lookXY({look, lookY}, shock > 0.05 ? 6 : 2.5, shock > 0.05 ? 5 : 2.5);
  const mBlink = blinkNow({blink, autoBlink}, t, 2);
  const f = `url(#paper${useBoil()})`;
  const bounce = laugh ? Math.abs(Math.sin(t * 12)) * 10 : Math.sin(t * 2) * 2;
  const fur = '#8B5A3C', face = '#E8C8A0';
  return (
    <Svg>
      <g transform={`translate(${x} ${y - bounce}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
        <g filter={f}>
          {tailWag ? <path d={`M -60 -40 C -140 -40, -150 60, -90 70 C -60 74, -60 40, -84 42`} stroke={fur} strokeWidth={14} fill="none" strokeLinecap="round" transform={`rotate(${tailWag} -60 -40)`} /> : <path d={`M -60 -40 C -140 -40, -150 60, -90 70 C -60 74, -60 40, -84 42`} stroke={fur} strokeWidth={14} fill="none" strokeLinecap="round" />}
          <ellipse cx={0} cy={-60} rx={62} ry={70} fill={fur} />
          <ellipse cx={10} cy={-46} rx={36} ry={44} fill={face} />
          <ellipse cx={-30} cy={0} rx={26} ry={16} fill={fur} />
          <ellipse cx={40} cy={0} rx={26} ry={16} fill={fur} />
        </g>
        <g filter={f}>
          <circle cx={6} cy={-160} r={56} fill={fur} />
          <circle cx={-46} cy={-166} r={20} fill={face} />
          <circle cx={58} cy={-166} r={20} fill={face} />
          <ellipse cx={14} cy={-150} rx={40} ry={36} fill={face} />
        </g>
        {mBlink ? <><ClosedEye cx={0} cy={-166} w={shock > 0.05 ? 12 : 8} /><ClosedEye cx={30} cy={-166} w={shock > 0.05 ? 12 : 8} /></> : shock > 0.05 ? <><circle cx={0} cy={-168} r={14} fill="#fff" stroke={C.charcoal} strokeWidth={3} /><circle cx={30} cy={-168} r={14} fill="#fff" stroke={C.charcoal} strokeWidth={3} /><circle cx={2 + ml.dx} cy={-168 + ml.dy} r={5} fill={C.charcoal} /><circle cx={32 + ml.dx} cy={-168 + ml.dy} r={5} fill={C.charcoal} /></> : <><circle cx={0 + ml.dx} cy={-166 + ml.dy} r={7} fill={C.charcoal} /><circle cx={30 + ml.dx} cy={-166 + ml.dy} r={7} fill={C.charcoal} /></>}
        <BrowLine cx={-2} cy={shock > 0.05 ? -192 : -182} w={18} kind={brow} inner={1} sw={4} /><BrowLine cx={32} cy={shock > 0.05 ? -192 : -182} w={18} kind={brow} inner={-1} sw={4} />
        <GestureArms kind={gesture} t={t} rig={mRig} filter={f} />
        {shock > 0.05 && mouth < 0.08 ? <ellipse cx={16} cy={-130} rx={12} ry={16} fill="#5a2a22" /> : mouth > 0.08 ? <ellipse cx={16} cy={-134} rx={14} ry={4 + mouth * 9} fill="#5a2a22" /> : <path d="M 2 -138 Q 16 -128 30 -138" stroke="#5a3a2a" strokeWidth={4} fill="none" strokeLinecap="round" />}
      </g>
      {/* outside the flipped group so the text never reads mirrored ("!AH") */}
      {laugh && <text x={x + (flip ? -70 : 70) * scale} y={y - bounce - 220 * scale} textAnchor={flip ? 'end' : 'start'} fontSize={42 * scale} fontWeight={800} fill={C.brick} fontFamily="sans-serif">HA!</text>}
    </Svg>
  );
};
