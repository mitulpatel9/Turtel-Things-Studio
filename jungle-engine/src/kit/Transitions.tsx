// Paper-cutout scene transitions (upgrades C5 & P4): paper-tear wipe, page flip, iris wipe, fade/flash.
// Uses pure SVG/CSS transforms for fast CPU rendering without WebGL.
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {C} from '../paper';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = Easing.bezier(0.22, 1, 0.36, 1);

// PaperTearWipe: renders an outgoing scene/snapshot cover or torn cream paper band sweeping across the screen.
// progress: 0 -> 1 (0 = hidden off-screen, 0.5 = covers screen, 1 = exits opposite side).
export const PaperTearWipe: React.FC<{
  progress: number;
  dir?: 'left' | 'right';
  color?: string;
  accent?: string;
}> = ({progress, dir = 'left', color = C.cream, accent = C.mustard}) => {
  const k = clamp01(progress);
  if (k <= 0 || k >= 1) return null;
  const x = dir === 'left' ? interpolate(k, [0, 1], [115, -115], {easing: ease}) : interpolate(k, [0, 1], [-115, 115], {easing: ease});
  const pts = Array.from({length: 25}).map((_, i) => [((i * 17) % 11) - 5, (i / 24) * 1080]);
  const leftEdge = pts.map(([ox, py]) => `L ${ox} ${py}`).join(' ');
  const rightEdge = [...pts].reverse().map(([ox, py]) => `L ${2040 + ox} ${py}`).join(' ');
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${x}%)`}}>
        <svg viewBox="0 0 2040 1080" preserveAspectRatio="none" style={{width: '108%', height: '100%', marginLeft: '-4%'}}>
          <path d={`M 0 0 ${leftEdge} L 2040 1080 ${rightEdge} Z`} fill={accent} transform="translate(18 0)" opacity={0.85} />
          <path d={`M 0 0 ${leftEdge} L 2040 1080 ${rightEdge} Z`} fill={color} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// PaperIris: closes or opens a torn paper circle over the frame (classic cartoon scene closer / focus beat).
// open: 1 = fully visible, 0 = closed black/cream frame.
export const PaperIris: React.FC<{open: number; cx?: number; cy?: number; fill?: string}> = ({
  open,
  cx = 960,
  cy = 540,
  fill = C.ink,
}) => {
  const r = clamp01(open) * 1250;
  if (r >= 1245) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="none" style={{width: '100%', height: '100%'}}>
        <defs>
          <mask id="paper-iris-mask">
            <rect width="1920" height="1080" fill="#fff" />
            <circle cx={cx} cy={cy} r={Math.max(0, r)} fill="#000" />
          </mask>
        </defs>
        <rect width="1920" height="1080" fill={fill} mask="url(#paper-iris-mask)" />
      </svg>
    </AbsoluteFill>
  );
};

// PageFlip: simulates turning a thick paper page across the scene (k: 0..1).
export const PageFlip: React.FC<{k: number; color?: string}> = ({k, color = C.cream}) => {
  const p = clamp01(k);
  if (p <= 0 || p >= 1) return null;
  const foldX = interpolate(p, [0, 1], [100, -100], {easing: ease});
  const curlW = Math.sin(p * Math.PI) * 18;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${foldX}%`,
          width: `${Math.max(2, curlW)}%`,
          background: `linear-gradient(90deg, rgba(40,25,10,0.28) 0%, ${color} 45%, #E7D9BC 85%, rgba(40,25,10,0.34) 100%)`,
          boxShadow: '-14px 0 28px rgba(30,20,10,0.28)',
        }}
      />
    </AbsoluteFill>
  );
};
