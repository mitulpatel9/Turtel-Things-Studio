// "Neon action" game-world style for the TURTEL CITY special.
// Trick: the characters use filter ids #paper0..2 / #paperBig0..2. In game scenes we render NeonDefs
// (same ids) instead of PaperDefs, so every existing character instantly gets a thick comic outline.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {F, iv, pop} from '../ui';

export const N = {
  night: '#1B1033', purple: '#2A1650', violet: '#4B2A8A', magenta: '#FF4FA3', cyan: '#33D6FF',
  orange: '#FF8A3D', yellow: '#FFD23F', lime: '#7CFF4F', line: '#140A24', white: '#FFF6F0', red: '#FF3B4E',
};

export const NeonDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <filter id={`paper${i}`} x="-25%" y="-25%" width="150%" height="150%">
            <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="d" />
            <feFlood floodColor={N.line} />
            <feComposite in2="d" operator="in" result="o" />
            <feOffset in="o" dx={5} dy={7} result="sh" />
            <feColorMatrix in="sh" type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.04  0 0 0 0 0.14  0 0 0 0.45 0" result="shadow" />
            <feMerge><feMergeNode in="shadow" /><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id={`paperBig${i}`} x="-10%" y="-20%" width="120%" height="140%">
            <feMorphology in="SourceAlpha" operator="dilate" radius={5} result="d" />
            <feFlood floodColor={N.line} />
            <feComposite in2="d" operator="in" result="o" />
            <feMerge><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </React.Fragment>
      ))}
      <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={8} result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
  </svg>
);

// comic-book finish for the game world: halftone dots + purple vignette + slight scanlines
export const NeonFinish: React.FC<{frame: number}> = ({frame}) => (
  <>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(20,10,36,0.18) 1.6px, transparent 1.8px)', backgroundSize: '9px 9px', mixBlendMode: 'multiply', opacity: 0.55, pointerEvents: 'none'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(27,16,51,0.55) 100%)', pointerEvents: 'none'}} />
    <AbsoluteFill style={{opacity: 0.06, mixBlendMode: 'overlay', overflow: 'hidden', pointerEvents: 'none'}}>
      <Img src={staticFile('grain.png')} style={{position: 'absolute', left: -((frame * 137) % 200), top: -((frame * 71) % 160), width: 2200, height: 1300}} />
    </AbsoluteFill>
  </>
);

// Neon city backdrop from baked layers. Layers are 3840 wide and tile horizontally.
export const NeonCity: React.FC<{camX: number; tint?: string}> = ({camX, tint}) => {
  const L = (name: string, depth: number, top = 0) => {
    const w = 3840, off = ((camX * depth) % w + w) % w - w;
    return (
      <AbsoluteFill style={{overflow: 'hidden'}}>
        {[0, 1, 2].map((k) => <Img key={k} src={staticFile(`gta/${name}.png`)} style={{position: 'absolute', left: off + k * w, top, width: w, height: 1080}} />)}
      </AbsoluteFill>
    );
  };
  return (
    <AbsoluteFill>
      <Img src={staticFile('gta/sky.png')} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}} />
      {L('far', 0.15)}
      {L('mid', 0.4)}
      {L('near', 1)}
      {tint && <AbsoluteFill style={{background: tint, mixBlendMode: 'multiply'}} />}
    </AbsoluteFill>
  );
};

// ---------- HUD ----------
export const HUD: React.FC<{t: number; t0: number; health?: number; armor?: number; money?: number; wanted?: number; mapRot?: number; route?: boolean}> = ({t, t0, health = 1, armor = 0.6, money = 250, wanted = 0, mapRot = 0, route}) => {
  const a = (k: number) => pop(t, t0 + k * 0.4, 0.35);
  const low = health < 0.3;
  return (
    <>
      <div style={{position: 'absolute', right: 60, top: 50, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, transform: `scale(${a(0)})`, transformOrigin: 'right top'}}>
        <div style={{fontFamily: F, fontWeight: 800, fontSize: 54, color: N.lime, textShadow: `3px 3px 0 ${N.line}, -3px 3px 0 ${N.line}, 3px -3px 0 ${N.line}, -3px -3px 0 ${N.line}`}}>${Math.round(money).toLocaleString('en-US')}</div>
        <div style={{display: 'flex', gap: 6}}>
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} width={38} height={38} viewBox="-20 -20 40 40">
              <g fill={i < wanted ? N.yellow : 'rgba(255,255,255,0.25)'} stroke={N.line} strokeWidth={2.5}>
                <ellipse cx={0} cy={6} rx={10} ry={8} /><circle cx={-11} cy={-6} r={5} /><circle cx={-4} cy={-13} r={5} /><circle cx={5} cy={-13} r={5} /><circle cx={12} cy={-6} r={5} />
              </g>
            </svg>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 60, bottom: 60, transform: `scale(${a(1)})`, transformOrigin: 'left bottom'}}>
        <svg width={260} height={300} style={{overflow: 'visible'}}>
          <defs><clipPath id="mapClip"><circle cx={130} cy={130} r={118} /></clipPath></defs>
          <circle cx={130} cy={130} r={124} fill={N.line} />
          <g clipPath="url(#mapClip)">
            <rect x={0} y={0} width={260} height={260} fill="#3E2E6B" />
            <g transform={`rotate(${mapRot} 130 130)`}>
              {[-200, -100, 0, 100, 200, 300].map((k) => <rect key={k} x={k + 40} y={-200} width={22} height={700} fill="#5B4A8F" />)}
              {[-200, -80, 40, 160, 280].map((k) => <rect key={k} x={-200} y={k} width={700} height={22} fill="#5B4A8F" />)}
              <rect x={150} y={20} width={70} height={60} fill="#2F6B5A" />
              {route && <path d="M 130 130 L 130 50 L 220 50 L 220 -60" stroke={N.magenta} strokeWidth={9} fill="none" strokeLinejoin="round" />}
              {route && <circle cx={220} cy={-40} r={10} fill={N.yellow} />}
            </g>
            <path d="M 130 116 L 142 144 L 130 136 L 118 144 Z" fill={N.white} stroke={N.line} strokeWidth={2} />
          </g>
          <rect x={6} y={262} width={248} height={14} rx={4} fill={N.line} />
          <rect x={9} y={265} width={242 * health} height={8} rx={3} fill={low ? (Math.floor(t * 6) % 2 ? N.red : '#8a1f2a') : '#5CE65C'} />
          <rect x={6} y={280} width={248} height={14} rx={4} fill={N.line} />
          <rect x={9} y={283} width={242 * armor} height={8} rx={3} fill={N.cyan} />
        </svg>
      </div>
    </>
  );
};

// Big mission text (our own styling: slanted, chunky, neon gradient)
export const Banner: React.FC<{t: number; t0: number; t1: number; title: string; sub?: string; color?: string}> = ({t, t0, t1, title, sub, color = N.yellow}) => {
  if (t < t0 || t > t1) return null;
  const inn = iv(t, [t0, t0 + 0.35], [0, 1]), out = iv(t, [t1 - 0.4, t1], [1, 0]);
  return (
    <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: out}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: '38%', height: 220, background: 'linear-gradient(90deg, rgba(27,16,51,0) 0%, rgba(27,16,51,0.82) 20%, rgba(27,16,51,0.82) 80%, rgba(27,16,51,0) 100%)', transform: `scaleX(${inn})`}} />
      <div style={{position: 'relative', fontFamily: F, fontWeight: 800, fontSize: 120, color, letterSpacing: 2, transform: `skewX(-8deg) scale(${0.7 + 0.3 * pop(t, t0, 0.5)})`, textShadow: `5px 5px 0 ${N.line}, -5px 5px 0 ${N.line}, 5px -5px 0 ${N.line}, -5px -5px 0 ${N.line}, 0 0 40px ${color}`}}>{title}</div>
      {sub && <div style={{position: 'relative', marginTop: 6, fontFamily: F, fontWeight: 700, fontSize: 46, color: N.white, opacity: iv(t, [t0 + 0.4, t0 + 0.8], [0, 1]), textShadow: `3px 3px 0 ${N.line}`}}>{sub}</div>}
    </AbsoluteFill>
  );
};

// Cartoon explosion: spiky cloud + smoke + BOOM text. (x,y) centre.
export const Boom: React.FC<{x: number; y: number; t: number; t0: number; size?: number; word?: string}> = ({x, y, t, t0, size = 1, word = 'BOOM!'}) => {
  const k = t - t0;
  if (k < 0 || k > 1.6) return null;
  const s = iv(k, [0, 0.18, 1.6], [0.2, 1, 1.25]) * size;
  const fade = iv(k, [0.9, 1.6], [1, 0]);
  const spikes = (r1: number, r2: number, n: number, rot: number) => Array.from({length: n * 2}).map((_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 + rot, r = i % 2 ? r2 : r1;
    return `${Math.cos(a) * r},${Math.sin(a) * r}`;
  }).join(' ');
  return (
    <svg style={{position: 'absolute', overflow: 'visible', opacity: fade}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#paper0)">
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.3) * 90 * (1 + k)} cy={Math.sin(i * 1.3) * 60 * (1 + k) - k * 80} r={60 + i * 6} fill="#5a4a6a" opacity={0.5} />)}
        <polygon points={spikes(200, 120, 11, k)} fill={N.orange} />
        <polygon points={spikes(140, 80, 9, -k)} fill={N.yellow} />
        <circle r={60} fill={N.white} opacity={iv(k, [0, 0.3], [1, 0])} />
      </g>
      <text x={x} y={y + 24} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={110 * size} fill={N.red} stroke={N.line} strokeWidth={10} paintOrder="stroke" transform={`rotate(-8 ${x} ${y})`} opacity={iv(k, [0.05, 0.15], [0, 1])}>{word}</text>
    </svg>
  );
};

// Goo shot from (x0,y0) to (x1,y1) between t0 and t0+0.5, then a splat.
export const Goo: React.FC<{t: number; t0: number; x0: number; y0: number; x1: number; y1: number}> = ({t, t0, x0, y0, x1, y1}) => {
  const k = (t - t0) / 0.45;
  if (k < 0 || k > 3) return null;
  if (k <= 1) {
    const x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 60;
    return (
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
        <g filter="url(#paper0)"><ellipse cx={x} cy={y} rx={30} ry={20} fill={N.lime} /></g>
        {[1, 2, 3].map((i) => <circle key={i} cx={x - (x1 - x0) * 0.04 * i} cy={y} r={10 - i * 2} fill={N.lime} opacity={0.6 - i * 0.15} />)}
      </svg>
    );
  }
  const s = iv(k, [1, 1.3], [0.4, 1]);
  return (
    <svg style={{position: 'absolute', overflow: 'visible', opacity: iv(k, [2.4, 3], [1, 0])}} width={1} height={1}>
      <g transform={`translate(${x1} ${y1}) scale(${s})`} filter="url(#paper0)">
        <path d="M -70 0 C -80 -50, -30 -70, 0 -50 C 30 -80, 90 -50, 70 0 C 90 30, 30 60, 0 40 C -30 60, -90 40, -70 0 Z" fill={N.lime} />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.25) * 100} cy={Math.sin(i * 1.25) * 70} r={12} fill={N.lime} />)}
      </g>
    </svg>
  );
};

// Speed lines across the frame (for chases / leaps)
export const SpeedLines: React.FC<{t: number; amount: number; dir?: 1 | -1}> = ({t, amount, dir = 1}) => amount <= 0 ? null : (
  <svg width={1920} height={1080} style={{position: 'absolute', opacity: amount}}>
    {Array.from({length: 26}).map((_, i) => {
      const y = (i * 41) % 1080, len = 200 + (i * 97) % 400, x = ((-(t * 3200 + i * 300) * dir) % 2400 + 2400) % 2400 - 300;
      return <rect key={i} x={x} y={y} width={len} height={i % 3 ? 3 : 6} fill="rgba(255,246,240,0.55)" />;
    })}
  </svg>
);

// Glitch overlay: colour bars, offset slices, noise blocks. amount 0..1
export const Glitch: React.FC<{t: number; amount: number}> = ({t, amount}) => {
  if (amount <= 0) return null;
  const f = Math.floor(t * 24);
  const r = (k: number) => ((Math.sin(f * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: Math.round(4 + amount * 10)}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: 0, right: 0, top: r(i) * 1080, height: 6 + r(i + 9) * 60 * amount, background: [N.magenta, N.cyan, N.lime, N.white][i % 4], opacity: 0.35 * amount, transform: `translateX(${(r(i + 3) - 0.5) * 300 * amount}px)`, mixBlendMode: 'screen'}} />
      ))}
      {Array.from({length: Math.round(amount * 8)}).map((_, i) => (
        <div key={`b${i}`} style={{position: 'absolute', left: r(i + 20) * 1800, top: r(i + 30) * 1000, width: 40 + r(i + 40) * 200, height: 20 + r(i + 50) * 80, background: i % 2 ? N.line : N.magenta, opacity: 0.6 * amount}} />
      ))}
    </AbsoluteFill>
  );
};

// Character name tag used in the game world
export const NameTag: React.FC<{x: number; y: number; s: number; name: string; stat?: string; color?: string}> = ({x, y, s, name, stat, color = N.cyan}) => s <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${s}) skewX(-8deg)`, background: N.line, border: `4px solid ${color}`, padding: '6px 18px', fontFamily: F, fontWeight: 800, color: N.white, fontSize: 34, whiteSpace: 'nowrap', boxShadow: `0 0 24px ${color}`}}>
    {name}{stat && <span style={{color, fontSize: 24, marginLeft: 12}}>{stat}</span>}
  </div>
);
