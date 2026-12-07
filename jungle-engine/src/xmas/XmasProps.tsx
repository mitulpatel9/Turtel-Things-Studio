// Shared paper-cutout props for Sun 20 Dec: "Decorating the Jungle Christmas Tree" (Main + Short).
import React from 'react';
import {C} from '../paper';
import {RimGlow} from '../kit/Grade';

let BOIL = 0;
export const setXmasBoil = (b: number) => {
  BOIL = b;
};
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;

export const Svg: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}} width={1} height={1}>
    {children}
  </svg>
);

export type TreeMode = 'bare' | 'chaos' | 'baubles' | 'lit' | 'team' | 'dark';

// Main layered paper-cutout jungle pine tree. (x, y) = ground center under the trunk.
export const XmasTree: React.FC<{
  x: number;
  y: number;
  s?: number;
  lean?: number;
  t?: number;
  mode?: TreeMode;
  star?: boolean;
  ribbon?: boolean;
  snoozeInside?: boolean;
  snoozeAwake?: boolean;
  lightsOn?: boolean;
}> = ({
  x,
  y,
  s = 1,
  lean = 0,
  t = 0,
  mode = 'bare',
  star = false,
  ribbon = false,
  snoozeInside = false,
  snoozeAwake = false,
  lightsOn = false,
}) => {
  const sway = lean + Math.sin(t * 2.4) * (lightsOn ? 1.2 : 0.6);
  const bulbs: [number, number, string][] = [
    [-70, -145, C.brick], [75, -140, C.mustard], [0, -180, '#72C3F0'],
    [-55, -245, C.mustard], [55, -250, C.brick], [-15, -310, '#E58FA0'],
    [38, -335, C.mustard], [-32, -395, '#72C3F0'], [0, -455, C.brick],
  ];
  const snowCaps = [
    'M -150 -120 Q -90 -105 -30 -122 Q 40 -104 150 -120',
    'M -115 -230 Q -50 -216 10 -230 Q 70 -216 115 -230',
    'M -75 -340 Q 0 -325 75 -340',
  ];

  return (
    <>
      {lightsOn && <RimGlow x={x} y={y - 310 * s} r={340 * s} color="rgba(255,232,140,0.42)" />}
      <Svg>
        <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway} 0 0)`}>
          <ellipse cx={0} cy={8} rx={165} ry={20} fill="rgba(40,25,10,0.22)" />
          <g filter={pb_()}>
            <rect x={-30} y={-110} width={60} height={115} rx={8} fill="#7B5233" stroke={C.charcoal} strokeWidth={3} />
            {/* 4 lush tiered pine triangles */}
            <path d="M -180 -105 L 0 -295 L 180 -105 Q 0 -85 -180 -105 Z" fill="#2D6B4E" stroke={C.charcoal} strokeWidth={3} />
            <path d="M -146 -215 L 0 -395 L 146 -215 Q 0 -196 -146 -215 Z" fill="#377C5B" stroke={C.charcoal} strokeWidth={3} />
            <path d="M -108 -325 L 0 -485 L 108 -325 Q 0 -308 -108 -325 Z" fill="#448E68" stroke={C.charcoal} strokeWidth={3} />
            <path d="M -70 -415 L 0 -555 L 70 -415 Q 0 -400 -70 -415 Z" fill="#529E73" stroke={C.charcoal} strokeWidth={3} />
            {snowCaps.map((d, i) => (
              <path key={i} d={d} stroke="#F8FCFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />
            ))}
          </g>

          {/* String garlands for lit/teamwork/chaos modes */}
          {(mode === 'lit' || mode === 'team' || mode === 'chaos') && (
            <g>
              <path d="M -140 -140 Q 0 -102 140 -140 M -108 -250 Q 0 -216 108 -250 M -72 -355 Q 0 -330 72 -355" stroke={C.charcoal} strokeWidth={5} fill="none" />
              {bulbs.map(([bx, by, col], i) => {
                const on = lightsOn && Math.sin(t * 6 + i * 1.1) > -0.6;
                return (
                  <g key={i} filter={pf_()}>
                    {on && <circle cx={bx} cy={by} r={22} fill={col} opacity={0.35} />}
                    <circle cx={bx} cy={by} r={14} fill={col} stroke={C.charcoal} strokeWidth={2.5} />
                    <circle cx={bx - 4} cy={by - 4} r={4} fill="#FFFDF6" opacity={0.8} />
                  </g>
                );
              })}
            </g>
          )}

          {/* Baubles-only early attempts */}
          {mode === 'baubles' &&
            bulbs.slice(0, 5).map(([bx, by, col], i) => (
              <g key={i} filter={pf_()}>
                <circle cx={bx} cy={by} r={14} fill={col} stroke={C.charcoal} strokeWidth={2.5} />
                {i % 2 === 1 && (
                  <path d={`M ${bx - 16} ${by + 16} Q ${bx} ${by + 36} ${bx + 22} ${by + 12}`} stroke={C.mustard} strokeWidth={10} fill="none" strokeLinecap="round" />
                )}
              </g>
            ))}

          {/* Zip's 3-second chaos objects: watermelon topper, toaster, bananas, coconut */}
          {mode === 'chaos' && (
            <g filter={pf_()}>
              {/* Watermelon on top */}
              <ellipse cx={0} cy={-575} rx={36} ry={26} fill="#3F7D5A" stroke={C.charcoal} strokeWidth={3} />
              <path d="M -18 -598 Q -8 -575 -18 -552 M 0 -601 Q 8 -575 0 -549 M 18 -598 Q 24 -575 18 -552" stroke="#224A34" strokeWidth={4} fill="none" />
              {/* Silver toaster hanging on right branch */}
              <g transform="translate(82 -290) rotate(22)">
                <rect x={-26} y={-24} width={52} height={44} rx={8} fill="#B8C0C8" stroke={C.charcoal} strokeWidth={3} />
                <rect x={-16} y={-34} width={14} height={14} rx={3} fill="#D9A76A" stroke={C.charcoal} strokeWidth={2} />
                <rect x={4} y={-34} width={14} height={14} rx={3} fill="#D9A76A" stroke={C.charcoal} strokeWidth={2} />
              </g>
              {/* Banana hung crooked on left branch */}
              <path d="M -120 -195 Q -95 -150 -62 -178" stroke={C.mustard} strokeWidth={14} fill="none" strokeLinecap="round" />
              {/* Upside-down red cooking pot */}
              <path d="M -52 -370 L -22 -370 L -18 -404 L -56 -404 Z" fill={C.brick} stroke={C.charcoal} strokeWidth={3} transform="rotate(-18 -38 -385)" />
            </g>
          )}

          {/* Fancy gold Fifi ribbon bow */}
          {ribbon && (
            <g transform="translate(0 -485)" filter={pf_()}>
              <path d="M 0 0 C -34 -28, -50 18, 0 4 C 50 18, 34 -28, 0 0 Z" fill={C.brick} stroke={C.charcoal} strokeWidth={3} />
              <circle cx={0} cy={2} r={9} fill={C.mustard} stroke={C.charcoal} strokeWidth={2.5} />
            </g>
          )}

          {/* Golden star topper */}
          {star && (
            <g transform="translate(0 -572)" filter={pf_()}>
              {lightsOn && <circle cx={0} cy={0} r={54} fill="rgba(255,230,110,0.45)" />}
              <polygon
                points="0,-38 11,-12 38,-12 16,6 24,34 0,18 -24,34 -16,6 -38,-12 -11,-12"
                fill={C.mustard}
                stroke={C.charcoal}
                strokeWidth={3}
              />
            </g>
          )}

          {/* Snooze hidden inside pine tree for Button Joke */}
          {snoozeInside && (
            <g transform="translate(0 -285)">
              <ellipse cx={0} cy={0} rx={42} ry={34} fill="#E8DCC4" stroke={C.charcoal} strokeWidth={2.5} />
              <ellipse cx={-18} cy={-6} rx={12} ry={10} fill="#5a4a3a" />
              <ellipse cx={18} cy={-6} rx={12} ry={10} fill="#5a4a3a" />
              {snoozeAwake ? (
                <>
                  <circle cx={-18} cy={-6} r={7} fill="#FFF8EC" /><circle cx={-18} cy={-6} r={3.5} fill="#1f1a14" />
                  <circle cx={18} cy={-6} r={7} fill="#FFF8EC" /><circle cx={18} cy={-6} r={3.5} fill="#1f1a14" />
                </>
              ) : (
                <>
                  <path d="M -25 -6 Q -18 -2 -11 -6" stroke="#1f1a14" strokeWidth={3.5} fill="none" />
                  <path d="M 11 -6 Q 18 -2 25 -6" stroke="#1f1a14" strokeWidth={3.5} fill="none" />
                  <text x={38} y={-28 - Math.sin(t * 2) * 6} fontSize={36} fontWeight={800} fill="#FBF7EE">z</text>
                </>
              )}
              <ellipse cx={0} cy={8} rx={6} ry={4} fill="#3a2e24" />
            </g>
          )}
        </g>
      </Svg>
    </>
  );
};

export const OrnamentBox: React.FC<{x: number; y: number; s?: number; open?: boolean}> = ({x, y, s = 1, open = true}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <rect x={-48} y={-54} width={96} height={54} rx={6} fill="#B38352" stroke={C.charcoal} strokeWidth={3} />
      {open && (
        <>
          <circle cx={-22} cy={-56} r={14} fill={C.brick} stroke={C.charcoal} strokeWidth={2.5} />
          <circle cx={6} cy={-58} r={14} fill={C.mustard} stroke={C.charcoal} strokeWidth={2.5} />
          <circle cx={28} cy={-54} r={12} fill="#72C3F0" stroke={C.charcoal} strokeWidth={2.5} />
        </>
      )}
    </g>
  </Svg>
);

export const GoldenStarProp: React.FC<{x: number; y: number; s?: number; rot?: number; glow?: boolean}> = ({x, y, s = 1, rot = 0, glow}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} filter={pf_()}>
      {glow && <circle cx={0} cy={0} r={48} fill="rgba(255,224,100,0.45)" />}
      <polygon
        points="0,-38 11,-12 38,-12 16,6 24,34 0,18 -24,34 -16,6 -38,-12 -11,-12"
        fill={C.mustard}
        stroke={C.charcoal}
        strokeWidth={3}
      />
    </g>
  </Svg>
);

export const CocoaMug: React.FC<{x: number; y: number; s?: number; t?: number}> = ({x, y, s = 1, t = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={pf_()}>
      <path d="M 16 -24 C 30 -24, 30 -6, 16 -6" stroke={C.brick} strokeWidth={5} fill="none" />
      <rect x={-18} y={-32} width={36} height={34} rx={6} fill={C.brick} stroke={C.charcoal} strokeWidth={2.5} />
      <ellipse cx={0} cy={-30} rx={15} ry={5} fill="#5A331E" />
      <path d={`M -6 -40 Q ${Math.sin(t * 4) * 5} -56 -2 -70 M 6 -42 Q ${-Math.sin(t * 4) * 5} -58 8 -72`} stroke="#FBF7EE" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  </Svg>
);
