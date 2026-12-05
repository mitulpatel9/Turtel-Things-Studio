import React from 'react';
import {C, useBoil} from '../paper';

// Round 1 Shadow: Menacing curvy snake-like silhouette that sways
export const ShadowViper: React.FC<{t: number; x: number; y: number; scale?: number}> = ({
  t,
  x,
  y,
  scale = 1,
}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const sway = Math.sin(t * 3.5) * 18;
  const tongue = Math.sin(t * 12) > 0.3;

  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g
        transform={`translate(${x} ${y}) scale(${scale})`}
        fill="#1E2A3A"
        opacity={0.88}
        filter={f}
      >
        {/* Curvy body raising from bottom */}
        <path
          d={`M -40 260 C -60 120, ${-40 + sway} 20, ${10 + sway} -90 C ${50 + sway} -180, ${20 + sway} -240, ${-10 + sway} -270 L ${30 + sway} -280 C ${60 + sway} -240, ${90 + sway} -160, ${40 + sway} -70 C ${-10 + sway} 30, 20 140, 40 260 Z`}
        />
        {/* Snake / Turtel Head */}
        <circle cx={10 + sway} cy={-285} r={46} />
        <ellipse cx={-15 + sway} cy={-295} rx={28} ry={22} />
        {/* Flickering tongue */}
        {tongue && (
          <path
            d={`M ${-40 + sway} -295 L ${-75 + sway} -295 L ${-90 + sway} -308 M ${-75 + sway} -295 L ${-90 + sway} -282`}
            stroke="#1E2A3A"
            strokeWidth={5}
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  );
};

// Round 2 Shadow: Giant terrifying horned monster with wings and sharp claws
export const ShadowMonster: React.FC<{t: number; x: number; y: number; scale?: number}> = ({
  t,
  x,
  y,
  scale = 1,
}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const breathe = Math.sin(t * 5) * 15;
  const wingFlap = Math.sin(t * 6) * 20;

  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g
        transform={`translate(${x} ${y + breathe}) scale(${scale})`}
        fill="#1E2A3A"
        opacity={0.92}
        filter={f}
      >
        {/* Massive Body */}
        <ellipse cx={0} cy={60} rx={180} ry={140} />

        {/* Giant Jagged Horns */}
        <path d="M -60 -120 Q -180 -240 -240 -160 Q -160 -150 -80 -70 Z" />
        <path d="M 60 -120 Q 180 -240 240 -160 Q 160 -150 80 -70 Z" />

        {/* Head */}
        <ellipse cx={0} cy={-60} rx={110} ry={90} />

        {/* Razor fangs */}
        <polygon points="-50,-30 -35,20 -20,-30" />
        <polygon points="-15,-30 0,30 15,-30" />
        <polygon points="20,-30 35,20 50,-30" />

        {/* Huge Bat Wings */}
        <path
          d={`M -120 0 Q ${-320 + wingFlap} -180 ${-440 + wingFlap} -60 Q ${-360 + wingFlap} 80 -140 100 Z`}
        />
        <path
          d={`M 120 0 Q ${320 - wingFlap} -180 ${440 - wingFlap} -60 Q ${360 - wingFlap} 80 140 100 Z`}
        />

        {/* Terrifying Sharp Claws */}
        <g transform="translate(-140 160)">
          <path d="M 0 0 L -40 60 L -30 20 L -60 50 L -40 0 L -60 20 Z" />
        </g>
        <g transform="translate(140 160)">
          <path d="M 0 0 L 40 60 L 30 20 L 60 50 L 40 0 L 60 20 Z" />
        </g>
      </g>
    </svg>
  );
};

// Round 3 Shadow: Completely motionless hanging potato / lump (Snooze upside down)
export const ShadowLump: React.FC<{t: number; x: number; y: number; scale?: number}> = ({
  t,
  x,
  y,
  scale = 1,
}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const dangle = Math.sin(t * 1.5) * 4;

  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g
        transform={`translate(${x} ${y}) scale(${scale}) rotate(${dangle} 0 -180)`}
        fill="#1E2A3A"
        opacity={0.88}
        filter={f}
      >
        {/* Tree Branch */}
        <rect x={-280} y={-195} width={560} height={28} rx={10} />

        {/* Hanging Claws hooked on branch */}
        <path d="M -70 -195 Q -65 -150 -55 -110" stroke="#1E2A3A" strokeWidth={18} strokeLinecap="round" />
        <path d="M 50 -195 Q 55 -150 65 -110" stroke="#1E2A3A" strokeWidth={18} strokeLinecap="round" />

        {/* The Big Round Potato Sack Lump (Snooze body) */}
        <ellipse cx={0} cy={-20} rx={145} ry={115} />

        {/* Hanging head droop */}
        <circle cx={-85} cy={55} r={55} />

        {/* Snoring z's */}
        <text
          x={140}
          y={-30 - (t * 25) % 80}
          fontSize={54}
          fontWeight={800}
          fill="#1E2A3A"
          opacity={0.7}
        >
          z
        </text>
        <text
          x={175}
          y={-70 - (t * 25) % 80}
          fontSize={72}
          fontWeight={800}
          fill="#1E2A3A"
          opacity={0.9}
        >
          Z
        </text>
      </g>
    </svg>
  );
};
