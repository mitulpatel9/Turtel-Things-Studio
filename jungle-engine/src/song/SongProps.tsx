// Shared paper-cutout concert props, best-works callbacks, and 120 BPM dance choreography helpers
// for Turtel Things Studio Official Song (Main + Short).
import React from 'react';
import {C} from '../paper';

let BOIL = 0;
export const setSongBoil = (b: number) => {
  BOIL = b;
};
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;

export const Svg: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}} width={1} height={1}>
    {children}
  </svg>
);

// 120 BPM dance groove math (beat = tc * 2). Returns foot-safe offsets + Squash amount.
export type DanceStyle = 'bounce' | 'sway' | 'hyper' | 'slow' | 'jump';
export function danceGroove(
  beat: number,
  phase = 0,
  style: DanceStyle = 'bounce',
): {dx: number; dy: number; squash: number; tilt: number} {
  const b = beat + phase;
  const f = b - Math.floor(b); // 0..1 within beat
  if (style === 'slow') {
    const sb = b * 0.25;
    return {
      dx: Math.sin(sb * Math.PI) * 8,
      dy: -Math.abs(Math.sin(sb * Math.PI)) * 6,
      squash: Math.sin(sb * 2 * Math.PI) * 0.04,
      tilt: Math.sin(sb * Math.PI) * 4,
    };
  }
  if (style === 'hyper') {
    const hop = Math.abs(Math.sin(b * Math.PI * 2));
    return {
      dx: Math.sin(b * Math.PI) * 28,
      dy: -hop * 52,
      squash: f < 0.16 || (f > 0.5 && f < 0.66) ? 0.16 : -hop * 0.12,
      tilt: Math.cos(b * Math.PI) * 7,
    };
  }
  if (style === 'jump') {
    const arc = Math.sin(Math.min(1, f / 0.85) * Math.PI);
    return {
      dx: Math.sin(b * 0.5 * Math.PI) * 20,
      dy: -arc * 68,
      squash: f > 0.84 ? 0.2 : f < 0.15 ? 0.14 : -arc * 0.12,
      tilt: Math.sin(b * Math.PI) * 5,
    };
  }
  if (style === 'sway') {
    return {
      dx: Math.sin(b * Math.PI * 0.5) * 32,
      dy: -Math.abs(Math.sin(b * Math.PI)) * 20,
      squash: f < 0.2 ? 0.12 : -0.05 * Math.sin(f * Math.PI),
      tilt: Math.sin(b * Math.PI * 0.5) * 6,
    };
  }
  // 'bounce' default
  const lift = Math.abs(Math.sin(b * Math.PI));
  return {
    dx: Math.sin(b * 0.5 * Math.PI) * 14,
    dy: -lift * 28,
    squash: f < 0.2 ? 0.14 : f > 0.85 ? 0.08 : -lift * 0.08,
    tilt: Math.sin(b * 0.5 * Math.PI) * 3.5,
  };
}

// Pulsing paper stage banners, spotlights, and party bunting (placed high above heads)
export const StageLights: React.FC<{cx?: number; y?: number; beat: number; s?: number; span?: number}> = ({
  cx = 960,
  y = 140,
  beat,
  s = 1,
  span = 1800,
}) => {
  const pulse = 0.5 + 0.5 * Math.sin(beat * Math.PI);
  const cols = [C.brick, C.mustard, '#63B8E8', C.leaf, '#E58FA0'];
  const beams = [-0.36, -0.18, 0, 0.18, 0.36];
  return (
    <Svg>
      <g transform={`translate(${cx} ${y}) scale(${s})`}>
        {beams.map((frac, i) => {
          const bx = frac * span;
          const sw = Math.sin(beat * Math.PI * 0.5 + i * 1.3) * 18;
          const c = cols[i % cols.length];
          return (
            <g key={i}>
              <polygon
                points={`${bx},0 ${bx - 130 + sw},760 ${bx + 130 + sw},760`}
                fill={c}
                opacity={0.09 + 0.09 * ((i + Math.floor(beat)) % 2 ? pulse : 1 - pulse)}
              />
              <rect x={bx - 22} y={-20} width={44} height={28} rx={6} fill={C.charcoal} filter={pf_()} />
              <circle cx={bx} cy={12} r={14} fill={c} opacity={0.85} />
            </g>
          );
        })}
        {/* Festive triangular bunting flags */}
        <path d={`M ${-span * 0.52} -10 Q 0 55 ${span * 0.52} -10`} stroke={C.charcoal} strokeWidth={4} fill="none" />
        {Array.from({length: 13}).map((_, i) => {
          const k = i / 12;
          const fx = -span * 0.48 + k * span * 0.96;
          const fy = Math.sin(k * Math.PI) * 28 - 4;
          const col = cols[i % cols.length];
          return (
            <polygon
              key={i}
              points={`${fx - 22},${fy} ${fx + 22},${fy} ${fx},${fy + 46}`}
              fill={col}
              stroke={C.charcoal}
              strokeWidth={2}
            />
          );
        })}
      </g>
    </Svg>
  );
};

// Floor equalizer lights sitting just under the stage floor line (never covers faces)
export const EqualizerFloor: React.FC<{cx?: number; y?: number; beat: number; width?: number; bars?: number}> = ({
  cx = 960,
  y = 995,
  beat,
  width = 1400,
  bars = 24,
}) => {
  const cols = [C.mustard, C.brick, '#63B8E8', '#78C868', '#E58FA0'];
  const step = width / bars;
  return (
    <Svg>
      <g transform={`translate(${cx - width / 2} ${y})`} opacity={0.88}>
        {Array.from({length: bars}).map((_, i) => {
          const lvl = 0.25 + 0.75 * Math.abs(Math.sin(beat * Math.PI * 1.5 + i * 0.65));
          const h = 14 + lvl * 36;
          return (
            <rect
              key={i}
              x={i * step + 4}
              y={-h}
              width={Math.max(8, step - 10)}
              height={h}
              rx={5}
              fill={cols[i % cols.length]}
              stroke={C.charcoal}
              strokeWidth={2}
            />
          );
        })}
      </g>
    </Svg>
  );
};

// Pulsing paper-cutout boombox speaker prop grounded on the stage
export const Boombox: React.FC<{x: number; y: number; beat: number; s?: number}> = ({x, y, beat, s = 1}) => {
  const bump = 1 + 0.14 * Math.pow(Math.max(0, Math.cos(beat * Math.PI)), 4);
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx={0} cy={4} rx={88} ry={14} fill="rgba(40,25,10,0.22)" />
        <g transform={`scale(${bump} ${2 - bump})`} filter={pb_()}>
          <rect x={-40} y={-114} width={80} height={22} rx={8} fill="none" stroke={C.charcoal} strokeWidth={10} />
          <rect x={-84} y={-92} width={168} height={92} rx={14} fill={C.brick} stroke={C.charcoal} strokeWidth={3} />
          <rect x={-26} y={-74} width={52} height={32} rx={6} fill={C.cream} stroke={C.charcoal} strokeWidth={2.5} />
          <rect x={-16} y={-64} width={32} height={12} rx={3} fill={C.charcoal} />
          <circle cx={-52} cy={-46} r={24} fill={C.charcoal} />
          <circle cx={-52} cy={-46} r={12 * bump} fill={C.mustard} />
          <circle cx={52} cy={-46} r={24} fill={C.charcoal} />
          <circle cx={52} cy={-46} r={12 * bump} fill={C.mustard} />
        </g>
      </g>
    </Svg>
  );
};

// Drifting musical notes above performers
export const MusicNotes: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => {
  const notes = [
    {ox: -45, spd: 55, ph: 0, col: C.mustard},
    {ox: 20, spd: 65, ph: 1.1, col: C.brick},
    {ox: 65, spd: 48, ph: 2.3, col: '#63B8E8'},
  ];
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {notes.map((n, i) => {
          const cycle = (t * 0.8 + n.ph) % 2.4;
          const ny = -cycle * n.spd;
          const nx = n.ox + Math.sin(t * 4 + i) * 14;
          const op = cycle < 0.3 ? cycle / 0.3 : cycle > 1.8 ? (2.4 - cycle) / 0.6 : 1;
          return (
            <g key={i} transform={`translate(${nx} ${ny}) rotate(${Math.sin(t * 5 + i) * 14})`} opacity={op} filter={pf_()}>
              <ellipse cx={-8} cy={0} rx={11} ry={8} fill={n.col} stroke={C.charcoal} strokeWidth={2.5} />
              <path d="M 2 0 L 2 -34 L 22 -28 L 22 -18 L 6 -23 L 6 0" fill={n.col} stroke={C.charcoal} strokeWidth={2.5} strokeLinejoin="round" />
            </g>
          );
        })}
      </g>
    </Svg>
  );
};

// Celebratory falling confetti overlay for drops and finale
export const ConfettiPop: React.FC<{t: number; w?: number; h?: number; count?: number}> = ({
  t,
  w = 1920,
  h = 1080,
  count = 36,
}) => {
  const cols = [C.mustard, C.brick, '#63B8E8', C.leaf, '#E58FA0', C.cream];
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: count}).map((_, i) => {
        const x = ((i * 211 + Math.sin(t * 2.1 + i) * 55) % (w + 80)) - 40;
        const y = ((i * 149 + t * (190 + (i % 4) * 55)) % (h + 120)) - 60;
        const rot = t * (140 + (i % 5) * 40) + i * 35;
        return (
          <rect
            key={i}
            x={-9}
            y={-5}
            width={18}
            height={10}
            rx={2}
            fill={cols[i % cols.length]}
            transform={`translate(${x} ${y}) rotate(${rot})`}
          />
        );
      })}
    </svg>
  );
};

// Best-works throwback props (grounded on stage/sky)
export const ShortcutSign: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <rect x={-10} y={-210} width={20} height={210} rx={5} fill="#8C5B32" stroke={C.charcoal} strokeWidth={3} />
      <g transform="rotate(-5 0 -175)">
        <path d="M -95 -205 L 70 -205 L 105 -175 L 70 -145 L -95 -145 Z" fill={C.mustard} stroke={C.charcoal} strokeWidth={3} />
        <text x={-4} y={-166} textAnchor="middle" fill={C.charcoal} fontWeight={800} fontSize={26}>
          SHORTCUT?!
        </text>
      </g>
    </g>
  </Svg>
);

export const GoldMedal: React.FC<{x: number; y: number; s?: number; t?: number}> = ({x, y, s = 1, t = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 3) * 4})`} filter={pf_()}>
      <path d="M -18 -54 L -4 0 L 4 0 L 18 -54 Z" fill={C.brick} stroke={C.charcoal} strokeWidth={2.5} />
      <circle cx={0} cy={14} r={26} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} />
      <circle cx={0} cy={14} r={17} fill="#F9DC6D" />
      <text x={0} y={22} textAnchor="middle" fill={C.charcoal} fontWeight={800} fontSize={22}>
        1
      </text>
    </g>
  </Svg>
);

export const FeastMango: React.FC<{x: number; y: number; s?: number; t?: number}> = ({x, y, s = 1, t = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <rect x={-48} y={-24} width={96} height={24} rx={8} fill="#8C5B32" stroke={C.charcoal} strokeWidth={3} />
      <g transform={`translate(0 ${-48 + Math.sin(t * 4) * 5})`}>
        <ellipse cx={0} cy={0} rx={36} ry={28} fill={C.mustard} stroke={C.charcoal} strokeWidth={3} />
        <ellipse cx={-10} cy={-8} rx={12} ry={6} fill="#FFF2A8" opacity={0.75} />
        <path d="M 6 -26 Q 22 -44 36 -30 Q 18 -18 6 -26 Z" fill={C.leaf} stroke={C.charcoal} strokeWidth={2.5} />
      </g>
    </g>
  </Svg>
);

export const PhoneFollowers: React.FC<{x: number; y: number; count: number; s?: number; t?: number}> = ({
  x,
  y,
  count,
  s = 1,
  t = 0,
}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 5) * 4})`} filter={pf_()}>
      <rect x={-52} y={-150} width={104} height={150} rx={16} fill={C.charcoal} />
      <rect x={-42} y={-136} width={84} height={116} rx={10} fill={C.cream} />
      <circle cx={0} cy={-94} r={22} fill={C.brick} />
      <text x={0} y={-85} textAnchor="middle" fill={C.cream} fontWeight={800} fontSize={26}>
        {count}
      </text>
      <text x={0} y={-42} textAnchor="middle" fill={C.charcoal} fontWeight={800} fontSize={14}>
        FOLLOWERS
      </text>
    </g>
  </Svg>
);

export const EggNest: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <ellipse cx={-22} cy={-38} rx={16} ry={22} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2.5} />
      <ellipse cx={18} cy={-40} rx={16} ry={22} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={2.5} />
      <ellipse cx={0} cy={-18} rx={68} ry={22} fill="#9C6B3B" stroke={C.charcoal} strokeWidth={3} />
      <ellipse cx={0} cy={-26} rx={52} ry={12} fill="#7B4E24" />
    </g>
  </Svg>
);

export const TinyTwig: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <rect x={-7} y={-220} width={14} height={220} rx={6} fill="#7B4E24" stroke={C.charcoal} strokeWidth={2.5} />
      <ellipse cx={22} cy={-165} rx={24} ry={11} fill={C.leaf} stroke={C.charcoal} strokeWidth={2.5} transform="rotate(-18 22 -165)" />
    </g>
  </Svg>
);
