// Paper-cutout weather overlays (upgrade C6): rain, wind leaves, fireflies, falling snow, sparkles.
// Safe for both 1920x1080 and 1080x1920 compositions.
import React from 'react';
import {C} from '../paper';

export const Rain: React.FC<{t: number; w?: number; h?: number; count?: number; wind?: number; opacity?: number}> = ({
  t,
  w = 1920,
  h = 1080,
  count = 48,
  wind = -140,
  opacity = 0.65,
}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity}}>
    {Array.from({length: count}).map((_, i) => {
      const spd = 1250 + (i % 5) * 180;
      const rx = ((i * 197 + t * wind) % (w + 200) + (w + 200)) % (w + 200) - 100;
      const ry = ((i * 131 + t * spd) % (h + 160)) - 80;
      const len = 34 + (i % 4) * 12;
      return (
        <line
          key={i}
          x1={rx}
          y1={ry}
          x2={rx + (wind * len) / spd}
          y2={ry + len}
          stroke="#CFE5F5"
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

export const Snow: React.FC<{t: number; w?: number; h?: number; count?: number; wind?: number; opacity?: number}> = ({
  t,
  w = 1920,
  h = 1080,
  count = 54,
  wind = 45,
  opacity = 0.9,
}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity}}>
    {Array.from({length: count}).map((_, i) => {
      const spd = 95 + (i % 6) * 26;
      const sway = Math.sin(t * (1.8 + (i % 3) * 0.4) + i) * 28;
      const sx = ((i * 239 + t * wind + sway) % (w + 120) + (w + 120)) % (w + 120) - 60;
      const sy = ((i * 173 + t * spd) % (h + 100)) - 50;
      const r = 4 + (i % 4) * 2.5;
      return <circle key={i} cx={sx} cy={sy} r={r} fill="#FBF7EE" opacity={0.75 + (i % 3) * 0.08} />;
    })}
  </svg>
);

export const WindLeaves: React.FC<{t: number; w?: number; h?: number; count?: number; strength?: number}> = ({
  t,
  w = 1920,
  h = 1080,
  count = 16,
  strength = 1,
}) => {
  const cols = [C.leaf, '#7FB069', C.mustard, '#D97B48'];
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: count}).map((_, i) => {
        const vx = (280 + (i % 4) * 90) * strength;
        const x = ((i * 283 + t * vx) % (w + 220)) - 110;
        const y = ((i * 157 + t * 75 + Math.sin(t * 3.2 + i) * 55) % (h + 120)) - 60;
        const rot = t * (120 + (i % 3) * 50) + i * 45;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d="M -18 0 Q 0 -14 20 0 Q 0 14 -18 0 Z" fill={cols[i % cols.length]} stroke={C.charcoal} strokeWidth={1.6} />
          </g>
        );
      })}
    </svg>
  );
};

export const Fireflies: React.FC<{t: number; w?: number; h?: number; count?: number}> = ({
  t,
  w = 1920,
  h = 1080,
  count = 20,
}) => (
  <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    {Array.from({length: count}).map((_, i) => {
      const x = ((i * 313) % (w - 160)) + 80 + Math.sin(t * (0.9 + (i % 3) * 0.3) + i) * 48;
      const y = ((i * 193) % (h - 240)) + 100 + Math.cos(t * (1.1 + (i % 4) * 0.25) + i * 1.7) * 36;
      const glow = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 3.4 + i * 1.9), 2);
      return (
        <g key={i} opacity={glow}>
          <circle cx={x} cy={y} r={18} fill="rgba(255,235,130,0.28)" />
          <circle cx={x} cy={y} r={4.5} fill="#FFF7B8" />
        </g>
      );
    })}
  </svg>
);

export const Weather: React.FC<{
  kind?: 'none' | 'rain' | 'snow' | 'wind' | 'fireflies';
  t: number;
  w?: number;
  h?: number;
  intensity?: number;
}> = ({kind = 'none', t, w = 1920, h = 1080, intensity = 1}) => {
  if (kind === 'none' || intensity <= 0) return null;
  if (kind === 'rain') return <Rain t={t} w={w} h={h} opacity={0.65 * intensity} />;
  if (kind === 'snow') return <Snow t={t} w={w} h={h} opacity={0.9 * intensity} />;
  if (kind === 'wind') return <WindLeaves t={t} w={w} h={h} strength={intensity} />;
  return <Fireflies t={t} w={w} h={h} />;
};
