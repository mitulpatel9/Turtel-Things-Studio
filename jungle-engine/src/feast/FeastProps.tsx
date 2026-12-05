import React from 'react';
import {C, useBoil} from '../paper';
import {F} from '../ui';

export const SunsetFeastBackground: React.FC<{t: number}> = ({t}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <div style={{position: 'absolute', width: 1920, height: 1080, overflow: 'hidden'}}>
      {/* Sunset Sky Gradient */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C85A32" />
            <stop offset="40%" stopColor="#E07A5F" />
            <stop offset="70%" stopColor="#F4A261" />
            <stop offset="100%" stopColor="#FDE2A7" />
          </linearGradient>
          <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5E8348" />
            <stop offset="100%" stopColor="#415D30" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width={1920} height={780} fill="url(#sunsetSky)" />

        {/* Distant Mountain Silhouettes in Dusky Purple */}
        <g filter={f} opacity={0.65}>
          <polygon points="-50,720 300,420 650,720" fill="#6A4C6D" />
          <polygon points="500,720 950,380 1400,720" fill="#583C5B" />
          <polygon points="1200,720 1600,450 2000,720" fill="#6A4C6D" />
        </g>

        {/* Midground Golden Autumn Canopy */}
        <g filter={f} opacity={0.85}>
          <circle cx={200} cy={600} r={280} fill="#B85A28" />
          <circle cx={650} cy={640} r={320} fill="#D48C3A" />
          <circle cx={1250} cy={620} r={300} fill="#B85A28" />
          <circle cx={1750} cy={590} r={340} fill="#A04C20" />
        </g>

        {/* Forest Ground */}
        <rect y={740} width={1920} height={340} fill="url(#groundGrad)" />

        {/* Autumn Leaf Litter on Ground */}
        <g filter={f}>
          {[
            [120, 770, '#D48C3A', 25],
            [280, 810, '#C85A32', -35],
            [450, 760, '#E9C46A', 40],
            [720, 830, '#C85A32', 15],
            [980, 780, '#D48C3A', -20],
            [1220, 820, '#E9C46A', 30],
            [1460, 770, '#C85A32', -45],
            [1680, 810, '#D48C3A', 10],
            [1840, 760, '#E9C46A', -15],
          ].map(([x, y, col, rot], i) => (
            <ellipse
              key={i}
              cx={x as number}
              cy={y as number}
              rx={18}
              ry={8}
              fill={col as string}
              transform={`rotate(${rot} ${x} ${y})`}
            />
          ))}
        </g>

        {/* Hanging Festive Paper Lanterns */}
        <path
          d="M -50 90 Q 480 180 960 120 Q 1440 180 1970 90"
          stroke="#4A2E18"
          strokeWidth={4}
          fill="none"
        />
        {[180, 420, 680, 960, 1240, 1500, 1740].map((lx, idx) => {
          const ly = 135 + Math.sin((lx / 1920) * Math.PI) * 45;
          const sway = Math.sin(t * 2 + idx) * 4;
          const cols = ['#E76F51', '#F4A261', '#E9C46A', '#2A9D8F'];
          const col = cols[idx % cols.length];
          return (
            <g key={idx} transform={`translate(${lx + sway} ${ly})`} filter={f}>
              <line x1={0} y1={-25} x2={0} y2={0} stroke="#4A2E18" strokeWidth={3} />
              {/* Glowing Lantern Body */}
              <circle cx={0} cy={16} r={22} fill={col} />
              <rect x={-8} y={-4} width={16} height={6} fill="#4A2E18" rx={2} />
              <rect x={-8} y={34} width={16} height={6} fill="#4A2E18" rx={2} />
              {/* Inner Light Glow */}
              <circle cx={0} cy={16} r={10} fill="#FFF3B0" opacity={0.8 + Math.sin(t * 5 + idx) * 0.15} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Grand Carved Wooden Banquet Table
 */
export const BanquetTable: React.FC<{
  x: number;
  y: number;
  scale?: number;
  platesCovered?: boolean;
  platesEmpty?: boolean;
  platesWithMelon?: boolean;
}> = ({x, y, scale = 1, platesCovered = true, platesEmpty = false, platesWithMelon = false}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <svg
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        transform: `scale(${scale})`,
        transformOrigin: '0 0',
      }}
      width={1}
      height={1}
    >
      <g filter={f}>
        {/* Table Legs (Sturdy Tree Trunks) */}
        <rect x={-580} y={100} width={75} height={180} rx={14} fill="#5C3D24" />
        <rect x={-550} y={110} width={45} height={170} rx={8} fill="#432814" />
        <rect x={510} y={100} width={75} height={180} rx={14} fill="#5C3D24" />
        <rect x={530} y={110} width={45} height={170} rx={8} fill="#432814" />

        {/* Central Log Plank */}
        <rect x={-650} y={40} width={1300} height={70} rx={18} fill="#8A5A36" />
        <rect x={-640} y={50} width={1280} height={18} rx={6} fill="#A6734A" />

        {/* Decorative Table Runner (Autumn Cream Fabric) */}
        <rect x={-540} y={35} width={1080} height={18} rx={4} fill="#FDF3E3" />

        {/* Banquet Dishes / Platters */}
        {[-420, -210, 0, 210, 420].map((px, i) => (
          <g key={i} transform={`translate(${px} 35)`}>
            {/* Wooden Platter Base */}
            <ellipse cx={0} cy={0} rx={65} ry={14} fill="#6E4424" />
            <ellipse cx={0} cy={-2} rx={58} ry={11} fill="#8A5A36" />

            {/* State 1: Covered by Giant Glossy Banana Leaf Cloche */}
            {platesCovered && (
              <g>
                <path
                  d="M -50 -2 Q 0 -55 50 -2 Z"
                  fill="#4F8A38"
                  stroke="#386326"
                  strokeWidth={3}
                />
                <line x1={0} y1={-45} x2={0} y2={-2} stroke="#386326" strokeWidth={2} />
                {/* Steam Puffs */}
                <circle cx={-10} cy={-60} r={4} fill="#FFFFFF" opacity={0.4} />
                <circle cx={5} cy={-70} r={6} fill="#FFFFFF" opacity={0.3} />
              </g>
            )}

            {/* State 2: Licked Bone Clean with Lone Parsley */}
            {platesEmpty && (
              <g>
                {/* Purple berry juice puddle */}
                <ellipse cx={-12} cy={-3} rx={16} ry={5} fill="#6A1B4D" opacity={0.6} />
                {/* Lone Parsley Twig */}
                {i === 2 && (
                  <path d="M 0 -2 Q 4 -12 12 -10 Q 8 -4 0 -2 Z" fill="#4F8A38" />
                )}
              </g>
            )}

            {/* State 3: Piled with Fresh Juicy Golden Melon Wedges */}
            {platesWithMelon && (
              <g>
                {[-18, 0, 18].map((mx, mi) => (
                  <g key={mi} transform={`translate(${mx} -10) rotate(${mi * 15 - 15})`}>
                    {/* Golden Melon Slice */}
                    <path
                      d="M -22 0 Q 0 -22 22 0 Z"
                      fill="#F4A261"
                      stroke="#4F8A38"
                      strokeWidth={3}
                    />
                    <circle cx={-5} cy={-7} r={2} fill="#3A2010" />
                    <circle cx={4} cy={-9} r={2} fill="#3A2010" />
                  </g>
                ))}
              </g>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
};

/**
 * Chonky Mango: Inflated spherical bloated monkey
 */
export const ChonkyMango: React.FC<{
  x: number;
  y: number;
  scale?: number;
  burp?: boolean;
  t?: number;
}> = ({x, y, scale = 1, burp = false, t = 0}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  const tummyPulse = burp ? Math.sin(t * 30) * 8 : Math.sin(t * 2) * 3;

  return (
    <svg
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        transform: `scale(${scale})`,
        transformOrigin: '0 0',
      }}
      width={1}
      height={1}
    >
      <g filter={f}>
        {/* Shadow */}
        <ellipse cx={0} cy={120} rx={140} ry={25} fill="rgba(40,25,15,0.25)" />

        {/* Giant Spherical Tummy (Inflated Basketball) */}
        <circle cx={0} cy={0 + tummyPulse} r={115} fill="#8B5A3C" />
        <ellipse cx={0} cy={15 + tummyPulse} rx={85} ry={70} fill="#E8C8A0" />

        {/* Small Furry Arms resting on belly */}
        <path
          d="M -100 -20 Q -80 30 -40 35"
          stroke="#8B5A3C"
          strokeWidth={24}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 100 -20 Q 80 30 40 35"
          stroke="#8B5A3C"
          strokeWidth={24}
          strokeLinecap="round"
          fill="none"
        />

        {/* Furry Head tilted back lazily */}
        <circle cx={0} cy={-110} r={55} fill="#8B5A3C" />
        <ellipse cx={0} cy={-100} rx={42} ry={32} fill="#E8C8A0" />

        {/* Monkey Ears */}
        <circle cx={-52} cy={-115} r={18} fill="#8B5A3C" />
        <circle cx={-52} cy={-115} r={10} fill="#E8C8A0" />
        <circle cx={52} cy={-115} r={18} fill="#8B5A3C" />
        <circle cx={52} cy={-115} r={10} fill="#E8C8A0" />

        {/* Sleepy Satisfied Face */}
        {/* Closed smiling squinty eyes */}
        <path d="M -24 -105 Q -16 -112 -8 -105" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M 8 -105 Q 16 -112 24 -105" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />

        {/* Nose */}
        <ellipse cx={0} cy={-98} rx={6} ry={4} fill="#5C3D24" />

        {/* Mouth with whipped cream moustache */}
        <path d="M -14 -88 Q 0 -80 14 -88" stroke={C.charcoal} strokeWidth={4} fill="none" />
        {/* Whipped Cream Blob */}
        <circle cx={-8} cy={-92} r={6} fill="#FFFFFF" />
        <circle cx={6} cy={-90} r={8} fill="#FFFFFF" />
        <circle cx={0} cy={-85} r={5} fill="#FFFFFF" />

        {/* Little Watermelon Rind Bib on Tummy */}
        <path
          d="M -45 -35 Q 0 5 45 -35 Q 0 -15 -45 -35 Z"
          fill="#4F8A38"
          stroke="#C85A32"
          strokeWidth={4}
        />

        {/* Banana Peels strewn around */}
        <path d="M -130 90 Q -100 70 -70 95" stroke="#E9C46A" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M 80 100 Q 115 80 140 105" stroke="#E9C46A" strokeWidth={12} fill="none" strokeLinecap="round" />

        {/* ZZZ or Burp steam */}
        {burp && (
          <g transform="translate(40 -120)">
            <text x={0} y={0} fill="#5E8348" fontFamily={F} fontWeight={800} fontSize={28}>
              *BURP*
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};

/**
 * 100-Pound King Melon (Drops from canopy)
 */
export const KingMelon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rot?: number;
}> = ({x, y, scale = 1, rot = 0}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <svg
      style={{
        position: 'absolute',
        left: x,
        top: y,
        overflow: 'visible',
        transform: `scale(${scale}) rotate(${rot}deg)`,
        transformOrigin: '0 0',
      }}
      width={1}
      height={1}
    >
      <g filter={f}>
        {/* Giant Striped Golden Watermelon */}
        <ellipse cx={0} cy={0} rx={95} ry={80} fill="#E9C46A" />
        {/* Dark Green Stripes */}
        <path d="M -80 0 Q 0 -60 80 0" stroke="#386326" strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d="M -85 25 Q 0 -35 85 25" stroke="#386326" strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M -85 -25 Q 0 -85 85 -25" stroke="#386326" strokeWidth={14} fill="none" strokeLinecap="round" />
        {/* Curly Vine Stem */}
        <path d="M 0 -80 Q 15 -105 35 -95" stroke="#386326" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};
