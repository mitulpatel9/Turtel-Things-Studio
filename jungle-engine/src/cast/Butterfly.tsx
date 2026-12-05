import React from 'react';
import {C, useBoil} from '../paper';

export type ButterflyProps = {
  x: number;
  y: number;
  scale?: number;
  flap?: number; // 0..1
  rot?: number;
  opacity?: number;
  smear?: boolean;
};

export const Butterfly: React.FC<ButterflyProps> = ({
  x,
  y,
  scale = 1,
  flap = 0,
  rot = 0,
  opacity = 1,
  smear = false,
}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  // Wing scale based on flap (0: flat open, 1: upright closed)
  const wingY = 0.25 + 0.75 * Math.abs(Math.cos(flap * Math.PI));

  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rot})`}>
        {/* Smear motion trail */}
        {smear && (
          <g opacity={0.35} transform="translate(-40 10) scale(1.1 0.7)">
            <ellipse cx={-25} cy={-20} rx={45} ry={25} fill={C.brick} />
            <ellipse cx={25} cy={-20} rx={45} ry={25} fill={C.brick} />
          </g>
        )}

        {/* Wings */}
        <g filter={f} transform={`scale(1 ${wingY})`}>
          {/* Top Left Wing */}
          <path d="M 0 -8 C -40 -65, -85 -35, -55 10 C -35 22, -15 10, 0 0 Z" fill={C.brick} />
          <circle cx={-45} cy={-20} r={10} fill={C.mustard} />
          <circle cx={-30} cy={-35} r={6} fill="#FFF" />

          {/* Top Right Wing */}
          <path d="M 0 -8 C 40 -65, 85 -35, 55 10 C 35 22, 15 10, 0 0 Z" fill={C.brick} />
          <circle cx={45} cy={-20} r={10} fill={C.mustard} />
          <circle cx={30} cy={-35} r={6} fill="#FFF" />

          {/* Bottom Left Wing */}
          <path d="M 0 0 C -35 15, -55 45, -30 60 C -15 62, -5 35, 0 5 Z" fill={C.mustard} />
          <circle cx={-28} cy={35} r={5} fill={C.brick} />

          {/* Bottom Right Wing */}
          <path d="M 0 0 C 35 15, 55 45, 30 60 C 15 62, 5 35, 0 5 Z" fill={C.mustard} />
          <circle cx={28} cy={35} r={5} fill={C.brick} />
        </g>

        {/* Slender Charcoal Body & Head */}
        <g filter={f}>
          <ellipse cx={0} cy={8} rx={6} ry={28} fill={C.charcoal} />
          <circle cx={0} cy={-20} r={8} fill={C.charcoal} />
          {/* Antennae */}
          <path d="M -3 -26 Q -12 -42 -22 -40" stroke={C.charcoal} strokeWidth={3} fill="none" strokeLinecap="round" />
          <circle cx={-22} cy={-40} r={3} fill={C.charcoal} />
          <path d="M 3 -26 Q 12 -42 22 -40" stroke={C.charcoal} strokeWidth={3} fill="none" strokeLinecap="round" />
          <circle cx={22} cy={-40} r={3} fill={C.charcoal} />
        </g>
      </g>
    </svg>
  );
};
