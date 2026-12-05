import React from 'react';
import {C, useBoil} from '../paper';
import {F} from '../ui';

/**
 * 1. Ancient Stone Ruins & Trail Background (1920x1080)
 */
export const AncientTrailBackground: React.FC<{t: number}> = ({t}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <div style={{position: 'absolute', width: 1920, height: 1080, overflow: 'hidden'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="skyTrail" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A90E2" />
            <stop offset="60%" stopColor="#87CEEB" />
            <stop offset="100%" stopColor="#FDE2A7" />
          </linearGradient>
          <linearGradient id="ancientStone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7E8D85" />
            <stop offset="100%" stopColor="#5B6C5D" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width={1920} height={700} fill="url(#skyTrail)" />

        {/* Golden Sunbeams */}
        <g opacity={0.35}>
          <polygon points="400,0 600,0 950,800 650,800" fill="#FFF7D6" />
          <polygon points="900,0 1150,0 1600,800 1300,800" fill="#FFF7D6" />
        </g>

        {/* Distant Mountain Peaks */}
        <g filter={f} opacity={0.6}>
          <polygon points="-80,700 250,380 620,700" fill="#4A6B6C" />
          <polygon points="500,700 950,320 1450,700" fill="#3D5A5B" />
          <polygon points="1250,700 1680,410 2050,700" fill="#4A6B6C" />
        </g>

        {/* Ancient Stone Ruins (Columns & Broken Arch) */}
        <g filter={f}>
          {/* Left Column */}
          <rect x={140} y={320} width={130} height={460} fill="url(#ancientStone)" rx={8} />
          <rect x={110} y={300} width={190} height={35} fill="#94A398" rx={6} />
          {/* Carved spiral runes on pillar */}
          <path d="M 205 420 A 25 25 0 0 1 205 470 A 15 15 0 0 1 205 440" stroke="#3D4B40" strokeWidth={6} fill="none" />
          <path d="M 205 560 A 25 25 0 0 1 205 610 A 15 15 0 0 1 205 580" stroke="#3D4B40" strokeWidth={6} fill="none" />

          {/* Right Broken Column */}
          <rect x={1620} y={440} width={140} height={340} fill="url(#ancientStone)" rx={8} />
          <polygon points="1600,440 1780,440 1730,410 1650,410" fill="#94A398" />

          {/* Vines draping down ruins */}
          <path d="M 120 330 Q 150 480 135 600" stroke="#386326" strokeWidth={8} fill="none" />
          <path d="M 260 330 Q 240 450 255 580" stroke="#386326" strokeWidth={8} fill="none" />
        </g>

        {/* Midground Lush Forest Canopy */}
        <g filter={f}>
          <circle cx={420} cy={660} r={280} fill="#2D5A27" />
          <circle cx={1450} cy={670} r={320} fill="#2D5A27" />
          <circle cx={880} cy={690} r={340} fill="#3E7535" />
        </g>

        {/* Ground Dirt & Moss Trail */}
        <rect y={680} width={1920} height={400} fill="#546E3F" />
        <path d="M -50 780 Q 960 740 1970 780 L 1970 1080 L -50 1080 Z" fill="#755333" filter={f} />
        {/* Ancient Stone Pavers in Trail */}
        <g filter={f} opacity={0.75}>
          {[200, 480, 780, 1100, 1420, 1700].map((px, i) => (
            <ellipse key={i} cx={px} cy={880 + (i % 2) * 40} rx={95} ry={45} fill="#8A9A86" stroke="#485B45" strokeWidth={5} />
          ))}
        </g>
      </svg>
    </div>
  );
};

/**
 * 2. River Rapids Background with Layered Rushing Water (1920x1080)
 */
export const RiverRapidsBackground: React.FC<{t: number}> = ({t}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <div style={{position: 'absolute', width: 1920, height: 1080, overflow: 'hidden'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {/* Rocky Canyon Sky */}
        <rect width={1920} height={520} fill="#7BB3D6" />

        {/* Distant Canyon Cliffs */}
        <g filter={f}>
          <polygon points="-50,520 220,180 550,520" fill="#6A5144" />
          <polygon points="450,520 880,120 1320,520" fill="#584135" />
          <polygon points="1200,520 1620,190 2000,520" fill="#6A5144" />
        </g>

        {/* Far River Bank (Green Moss & Mud) */}
        <rect y={480} width={1920} height={140} fill="#466635" />

        {/* Deep Fast River Currents (Cyan & Blue Waves) */}
        <rect y={580} width={1920} height={500} fill="#2E79B6" />

        {/* Dynamic Rushing Wave Bands moving with time */}
        <g filter={f}>
          {[0, 1, 2, 3, 4].map((wi) => {
            const waveX = ((t * 280 + wi * 380) % 2200) - 200;
            const waveY = 620 + wi * 80;
            return (
              <g key={wi} transform={`translate(${waveX} ${waveY})`}>
                <path
                  d="M -200 0 Q 0 -30 200 0 Q 400 30 600 0 Q 800 -30 1000 0"
                  stroke="#56A5E8"
                  strokeWidth={28}
                  fill="none"
                  strokeLinecap="round"
                />
                {/* White Foam Crest */}
                <path
                  d="M -180 -8 Q 0 -38 180 -8"
                  stroke="#FFFFFF"
                  strokeWidth={12}
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>

        {/* Carved Spiral Stone Turtles (Safe Stepping Stones) */}
        <g filter={f}>
          {[
            {x: 350, y: 780},
            {x: 720, y: 820},
            {x: 1100, y: 760},
            {x: 1480, y: 800},
          ].map((st, i) => (
            <g key={i} transform={`translate(${st.x} ${st.y})`}>
              {/* Stone Turtle Shell */}
              <ellipse cx={0} cy={0} rx={90} ry={55} fill="#4D6052" stroke="#2D3B31" strokeWidth={6} />
              <ellipse cx={0} cy={-4} rx={76} ry={44} fill="#627867" />
              {/* Carved Spiral Rune (Golden Glow) */}
              <path
                d="M 0 -22 A 20 20 0 0 1 0 18 A 12 12 0 0 1 0 -6"
                stroke="#E9C46A"
                strokeWidth={7}
                fill="none"
                strokeLinecap="round"
              />
              {/* Water Splash around stone */}
              <path
                d="M -95 10 Q -115 -10 -90 -20"
                stroke="#FFFFFF"
                strokeWidth={6}
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 95 10 Q 115 -10 90 -20"
                stroke="#FFFFFF"
                strokeWidth={6}
                fill="none"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

/**
 * 3. Echoing Crystal Cavern Background (1920x1080)
 */
export const EchoCaveBackground: React.FC<{t: number}> = ({t}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <div style={{position: 'absolute', width: 1920, height: 1080, overflow: 'hidden'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="caveWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B122C" />
            <stop offset="50%" stopColor="#2E1F4B" />
            <stop offset="100%" stopColor="#1A112B" />
          </linearGradient>
        </defs>

        {/* Deep Cavern Background */}
        <rect width={1920} height={1080} fill="url(#caveWall)" />

        {/* Hanging Stalactites from Ceiling */}
        <g filter={f}>
          {[120, 320, 560, 840, 1100, 1380, 1640, 1820].map((sx, i) => {
            const h = 180 + (i % 3) * 80;
            return (
              <polygon
                key={i}
                points={`${sx - 50},0 ${sx + 50},0 ${sx},${h}`}
                fill="#3E2B63"
                stroke="#1B122C"
                strokeWidth={5}
              />
            );
          })}
        </g>

        {/* Glowing Bioluminescent Crystals & Mushrooms */}
        <g filter={f}>
          {[
            {x: 240, y: 840, c: '#4CC9F0'},
            {x: 480, y: 780, c: '#7209B7'},
            {x: 920, y: 860, c: '#F72585'},
            {x: 1350, y: 810, c: '#4CC9F0'},
            {x: 1680, y: 840, c: '#4895EF'},
          ].map((c, i) => {
            const glow = 0.6 + 0.3 * Math.sin(t * 3 + i * 1.5);
            return (
              <g key={i} transform={`translate(${c.x} ${c.y})`} opacity={glow}>
                {/* Glow ring */}
                <circle cx={0} cy={0} r={48} fill={c.c} opacity={0.3} />
                {/* Crystal / Shroom Cap */}
                <path d="M -30 0 Q 0 -45 30 0 Z" fill={c.c} />
                <rect x={-6} y={0} width={12} height={35} fill="#D8BBFF" rx={4} />
              </g>
            );
          })}
        </g>

        {/* Three Cave Archways (Tunnels A, B, C) */}
        <g filter={f}>
          {/* Tunnel A */}
          <path d="M 180 880 C 180 580, 480 580, 480 880 Z" fill="#0D0717" stroke="#3E2B63" strokeWidth={12} />
          {/* Tunnel B (The Right Way) */}
          <path d="M 760 880 C 760 540, 1160 540, 1160 880 Z" fill="#0D0717" stroke="#5E3F8C" strokeWidth={14} />
          {/* Subtle mist drift from Tunnel B */}
          <ellipse cx={960} cy={820} rx={140} ry={40} fill="#BDE0FE" opacity={0.25} />
          {/* Tunnel C (Crocodile footprints) */}
          <path d="M 1440 880 C 1440 580, 1740 580, 1740 880 Z" fill="#0D0717" stroke="#3E2B63" strokeWidth={12} />
        </g>

        {/* Cavern Floor */}
        <rect y={880} width={1920} height={200} fill="#180F26" />
      </svg>
    </div>
  );
};

/**
 * 4. The Grand Misty Waterfall & Hidden Grotto Background (1920x1080)
 */
export const MistyWaterfallBackground: React.FC<{t: number}> = ({t}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <div style={{position: 'absolute', width: 1920, height: 1080, overflow: 'hidden'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="fallWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A8DADC" />
            <stop offset="40%" stopColor="#457B9D" />
            <stop offset="80%" stopColor="#1D3557" />
            <stop offset="100%" stopColor="#F1FAEE" />
          </linearGradient>
          <linearGradient id="poolGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#48CAE4" />
            <stop offset="100%" stopColor="#0077B6" />
          </linearGradient>
        </defs>

        {/* Sky above the mountain ridge */}
        <rect width={1920} height={350} fill="#E2ECE9" />

        {/* Twin Rocky Mountain Cliffs flanking the waterfall */}
        <g filter={f}>
          <polygon points="-80,750 350,0 600,750" fill="#435058" />
          <polygon points="1320,750 1570,0 2000,750" fill="#364147" />
        </g>

        {/* The Grand Cascading Waterfall Sheets */}
        <g filter={f}>
          {/* Main Waterfall Stream (Center) */}
          <rect x={600} y={0} width={720} height={780} fill="url(#fallWater)" />

          {/* Animated Vertical Water Ribbons */}
          {[-180, -90, 0, 90, 180, 270].map((dx, i) => {
            const dropY = ((t * 700 + i * 220) % 900) - 100;
            return (
              <g key={i} transform={`translate(${960 + dx} ${dropY})`}>
                <line x1={0} y1={0} x2={0} y2={180} stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
                <line x1={20} y1={20} x2={20} y2={140} stroke="#E0FAFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
              </g>
            );
          })}
        </g>

        {/* Shimmering Rainbow Arc in the Mist */}
        <g opacity={0.75}>
          <path d="M 640 680 A 320 240 0 0 1 1280 680" stroke="#FF595E" strokeWidth={10} fill="none" />
          <path d="M 650 690 A 310 230 0 0 1 1270 690" stroke="#FFCA3A" strokeWidth={10} fill="none" />
          <path d="M 660 700 A 300 220 0 0 1 1260 700" stroke="#8AC926" strokeWidth={10} fill="none" />
          <path d="M 670 710 A 290 210 0 0 1 1250 710" stroke="#1982C4" strokeWidth={10} fill="none" />
          <path d="M 680 720 A 280 200 0 0 1 1240 720" stroke="#6A4C93" strokeWidth={10} fill="none" />
        </g>

        {/* Foaming Plunge Pool */}
        <rect y={740} width={1920} height={340} fill="url(#poolGrad)" />
        {/* Splash Mist Cloud */}
        <g filter={f} opacity={0.85}>
          {[580, 720, 860, 1000, 1140, 1280, 1420].map((mx, idx) => (
            <ellipse
              key={idx}
              cx={mx}
              cy={750 + Math.sin(t * 8 + idx) * 12}
              rx={90}
              ry={40}
              fill="#FFFFFF"
            />
          ))}
        </g>

        {/* Lush Tropical Grotto Flowers on Front Bank */}
        <g filter={f}>
          {[120, 300, 1620, 1800].map((bx, i) => (
            <g key={i} transform={`translate(${bx} 940)`}>
              <ellipse cx={0} cy={0} rx={45} ry={18} fill="#2D5A27" />
              <circle cx={-15} cy={-20} r={16} fill="#FF595E" />
              <circle cx={15} cy={-20} r={16} fill="#FFCA3A" />
              <circle cx={0} cy={-30} r={14} fill="#FF924C" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

/**
 * Ancient Parchment Map Prop
 */
export const AncientMapProp: React.FC<{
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
        {/* Torn Parchment Base */}
        <rect x={-80} y={-55} width={160} height={110} fill="#EBD5B3" rx={6} stroke="#C4A47C" strokeWidth={4} />
        {/* Burnt / Torn Edges */}
        <path d="M -80 -20 Q -86 0 -80 20" stroke="#8A6B47" strokeWidth={4} fill="none" />
        <path d="M 80 -20 Q 86 0 80 20" stroke="#8A6B47" strokeWidth={4} fill="none" />

        {/* Trail Dashed Line */}
        <path
          d="M -60 30 Q -20 10 0 20 T 40 -10 T 60 -30"
          stroke="#9B2226"
          strokeWidth={4}
          strokeDasharray="6 6"
          fill="none"
        />

        {/* Landmarks */}
        {/* River Waves */}
        <path d="M -35 25 Q -25 20 -15 25" stroke="#2B6CB0" strokeWidth={3} fill="none" />
        {/* Cave Arch */}
        <path d="M 10 5 Q 20 -8 30 5" stroke="#4A3B69" strokeWidth={3} fill="none" />
        {/* Red X on Destination */}
        <g transform="translate(60 -30)">
          <line x1={-10} y1={-10} x2={10} y2={10} stroke="#D90429" strokeWidth={5} strokeLinecap="round" />
          <line x1={10} y1={-10} x2={-10} y2={10} stroke="#D90429" strokeWidth={5} strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};
