// Colour mood & rim lighting helpers (upgrades P2 & P3).
// Fast single-div multiply/screen overlays + CSS vignette—no expensive runtime SVG blurs.
import React from 'react';
import {AbsoluteFill} from 'remotion';

export type Mood =
  | 'morning'
  | 'noon'
  | 'sunset'
  | 'night'
  | 'rain'
  | 'cave'
  | 'winter'
  | 'party'
  | 'drama';

const PRESETS: Record<Mood, {mul: string; mulOp: number; scr?: string; scrOp?: number; vig?: string}> = {
  morning: {mul: 'linear-gradient(180deg,#FFE8BA 0%,#FFF5E0 100%)', mulOp: 0.16, scr: 'radial-gradient(circle at 22% 18%,rgba(255,220,130,0.28),transparent 62%)', scrOp: 0.7},
  noon: {mul: '#FFFCEB', mulOp: 0.06},
  sunset: {mul: 'linear-gradient(180deg,#D9683F 0%,#F09E56 58%,#3E3063 100%)', mulOp: 0.34, scr: 'radial-gradient(circle at 75% 22%,rgba(255,190,105,0.34),transparent 58%)', scrOp: 0.8},
  night: {mul: 'linear-gradient(180deg,#121A3C 0%,#1E2B58 65%,#293A6E 100%)', mulOp: 0.56, scr: 'radial-gradient(circle at 80% 16%,rgba(210,225,255,0.22),transparent 48%)', scrOp: 0.7},
  rain: {mul: 'linear-gradient(180deg,#6E7F91 0%,#8B99A8 100%)', mulOp: 0.32, vig: 'rgba(20,30,45,0.32)'},
  cave: {mul: 'linear-gradient(180deg,#243832 0%,#355248 100%)', mulOp: 0.44, vig: 'rgba(10,18,14,0.48)'},
  winter: {mul: 'linear-gradient(180deg,#CFE6FA 0%,#EBF5FF 100%)', mulOp: 0.24, scr: 'radial-gradient(circle at 50% 10%,rgba(255,255,255,0.25),transparent 65%)', scrOp: 0.75},
  party: {mul: 'linear-gradient(125deg,#FF9B71 0%,#FFE07D 50%,#90B8F8 100%)', mulOp: 0.18, scr: 'radial-gradient(circle at 50% 25%,rgba(255,240,170,0.25),transparent 60%)', scrOp: 0.65},
  drama: {mul: '#3C2A3E', mulOp: 0.24, vig: 'rgba(15,8,20,0.46)'},
};

export const Grade: React.FC<{mood?: Mood; intensity?: number}> = ({mood = 'noon', intensity = 1}) => {
  if (intensity <= 0) return null;
  const p = PRESETS[mood];
  return (
    <>
      <AbsoluteFill style={{background: p.mul, mixBlendMode: 'multiply', opacity: p.mulOp * intensity, pointerEvents: 'none'}} />
      {p.scr && (
        <AbsoluteFill style={{background: p.scr, mixBlendMode: 'screen', opacity: (p.scrOp ?? 0.5) * intensity, pointerEvents: 'none'}} />
      )}
      {p.vig && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 45%, ${p.vig} 100%)`,
            opacity: intensity,
            pointerEvents: 'none',
          }}
        />
      )}
    </>
  );
};

// Warm/cool directional rim glow around focal spots (campfire, moon, sunbeams) without filters.
export const RimGlow: React.FC<{x: number; y: number; r?: number; color?: string; opacity?: number}> = ({
  x,
  y,
  r = 380,
  color = 'rgba(255,220,130,0.35)',
  opacity = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: '50%',
      background: `radial-gradient(circle, ${color} 0%, rgba(255,255,255,0) 70%)`,
      mixBlendMode: 'screen',
      opacity,
      pointerEvents: 'none',
    }}
  />
);
