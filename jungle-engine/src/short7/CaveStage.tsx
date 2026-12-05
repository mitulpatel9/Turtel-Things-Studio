import React from 'react';
import {C, useBoil} from '../paper';

export const CaveStage: React.FC<{t: number; flicker?: number}> = ({t, flicker = 0}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  // Torchlight flame animation
  const flameWobble = Math.sin(t * 18) * 8;
  const flameH = 40 + Math.cos(t * 15) * 6;

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      {/* Dark Cave Wall Background with Warm Torchlight Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 55%, #4A3A2C 0%, #2E2218 55%, #18110B 100%)',
        }}
      />

      {/* Dynamic Torch Glow Pulse */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 52%, rgba(255, 185, 75, ${0.32 + flicker * 0.08 + Math.sin(t * 12) * 0.04}) 0%, rgba(255, 140, 40, 0.12) 45%, rgba(0,0,0,0) 75%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Cave Stalactites (Ceiling) */}
      <svg
        style={{position: 'absolute', left: -100, top: 0, width: 2200, height: 350}}
      >
        <g filter={f} fill="#261C14">
          <polygon points="0,0 120,240 240,0" />
          <polygon points="200,0 320,180 440,0" />
          <polygon points="400,0 550,280 700,0" />
          <polygon points="680,0 800,160 920,0" />
          <polygon points="900,0 1080,310 1260,0" />
          <polygon points="1220,0 1360,200 1500,0" />
          <polygon points="1460,0 1620,290 1780,0" />
          <polygon points="1740,0 1900,190 2060,0" />
        </g>
      </svg>

      {/* Hanging Vines */}
      <svg style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
        <g filter={f} stroke="#3D5038" strokeWidth={10} fill="none" strokeLinecap="round">
          <path d="M 280 0 Q 300 240 260 480" />
          <path d="M 1640 0 Q 1610 260 1660 520" />
        </g>
      </svg>

      {/* The Central Shadow Projection Screen (Torn Parchment) */}
      <div
        style={{
          position: 'absolute',
          left: 480,
          top: 280,
          width: 960,
          height: 620,
          background: '#FFF4DE',
          borderRadius: 24,
          boxShadow: '0 0 60px rgba(255, 200, 100, 0.4), inset 0 0 40px rgba(210, 160, 90, 0.4)',
          filter: f,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          border: '12px solid #5A4432',
        }}
      >
        {/* Subtle Paper Fiber Grid on Screen */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.7) 0%, rgba(240,220,180,0.5) 100%)',
          }}
        />
      </div>

      {/* Wooden Torches on Left and Right Walls */}
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
        {/* Left Torch */}
        <g transform="translate(360 520)">
          <rect x={-8} y={0} width={16} height={110} rx={6} fill="#543824" />
          <polygon points="-18,0 18,0 10,-35 -10,-35" fill="#3D2616" />
          {/* Flame */}
          <g filter={f} transform={`translate(0 -35)`}>
            <ellipse cx={flameWobble * 0.4} cy={-flameH * 0.5} rx={16} ry={flameH * 0.6} fill="#FF5E20" />
            <ellipse cx={flameWobble * 0.6} cy={-flameH * 0.55} rx={10} ry={flameH * 0.45} fill="#FFAE20" />
            <ellipse cx={flameWobble * 0.8} cy={-flameH * 0.6} rx={5} ry={flameH * 0.3} fill="#FFF490" />
          </g>
        </g>

        {/* Right Torch */}
        <g transform="translate(1560 520)">
          <rect x={-8} y={0} width={16} height={110} rx={6} fill="#543824" />
          <polygon points="-18,0 18,0 10,-35 -10,-35" fill="#3D2616" />
          {/* Flame */}
          <g filter={f} transform={`translate(0 -35)`}>
            <ellipse cx={-flameWobble * 0.4} cy={-flameH * 0.5} rx={16} ry={flameH * 0.6} fill="#FF5E20" />
            <ellipse cx={-flameWobble * 0.6} cy={-flameH * 0.55} rx={10} ry={flameH * 0.45} fill="#FFAE20" />
            <ellipse cx={-flameWobble * 0.8} cy={-flameH * 0.6} rx={5} ry={flameH * 0.3} fill="#FFF490" />
          </g>
        </g>
      </svg>

      {/* Ground Shelf with Rocks */}
      <svg
        style={{position: 'absolute', left: -100, top: 820, width: 2200, height: 400}}
      >
        <g filter={f}>
          <path
            d="M 0 300 L 0 140 Q 600 110 1100 130 T 2200 120 L 2200 300 Z"
            fill="#33251B"
          />
          <path
            d="M 0 140 Q 600 110 1100 130 T 2200 120 L 2200 145 Q 1600 155 1100 145 T 0 155 Z"
            fill="#453326"
          />
        </g>
      </svg>
    </div>
  );
};
