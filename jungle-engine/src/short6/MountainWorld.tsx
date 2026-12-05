import React from 'react';
import {C, useBoil} from '../paper';

export const MountainWorld: React.FC<{t: number; camX?: number}> = ({t, camX = 0}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      {/* Sky */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #FDF3E3 0%, #F8DEC0 50%, #EFC5A4 100%)',
        }}
      />

      {/* Floating Paper Clouds */}
      <svg
        style={{position: 'absolute', left: 0, top: 0, width: 2400, height: 1080}}
        transform={`translate(${(-camX * 0.1 - (t * 12) % 600)} 0)`}
      >
        <g filter={f} opacity={0.65} fill="#FFF9F0">
          <ellipse cx={300} cy={220} rx={160} ry={50} />
          <ellipse cx={240} cy={190} rx={90} ry={60} />
          <ellipse cx={360} cy={200} rx={100} ry={55} />

          <ellipse cx={1100} cy={160} rx={220} ry={60} />
          <ellipse cx={1040} cy={130} rx={110} ry={70} />
          <ellipse cx={1180} cy={140} rx={120} ry={65} />

          <ellipse cx={1800} cy={240} rx={180} ry={55} />
        </g>
      </svg>

      {/* Distant Mountain Peaks (Far Layer) */}
      <svg
        style={{position: 'absolute', left: -200, top: 280, width: 2400, height: 800}}
        transform={`translate(${-camX * 0.25} 0)`}
      >
        <g filter={f}>
          <polygon points="100,500 450,140 800,500" fill="#9FB5B0" />
          <polygon points="650,500 1050,90 1450,500" fill="#8EA6A1" />
          <polygon points="1300,500 1700,160 2100,500" fill="#9FB5B0" />
          {/* Snowy paper caps */}
          <polygon points="410,180 450,140 490,180 470,195 450,185 430,195" fill="#FFFDF8" />
          <polygon points="1000,140 1050,90 1100,140 1075,160 1050,148 1025,160" fill="#FFFDF8" />
        </g>
      </svg>

      {/* Midground Ridge with Pines */}
      <svg
        style={{position: 'absolute', left: -200, top: 480, width: 2400, height: 700}}
        transform={`translate(${-camX * 0.55} 0)`}
      >
        <g filter={f}>
          <path d="M 0 500 Q 400 280 900 320 T 1900 300 T 2400 450 L 2400 700 L 0 700 Z" fill="#5A7870" />
          {/* Paper Pine silhouettes */}
          {[150, 260, 380, 520, 680, 840, 1100, 1280, 1450, 1620, 1800].map((px, i) => (
            <polygon
              key={i}
              points={`${px},310 ${px - 30},380 ${px - 20},380 ${px - 40},440 ${px - 25},440 ${px - 50},500 ${px + 50},500 ${px + 25},440 ${px + 40},440 ${px + 20},380 ${px + 30},380`}
              fill="#435E57"
            />
          ))}
        </g>
      </svg>

      {/* Foreground Mountain Rock Ledge (Ground) */}
      <svg
        style={{position: 'absolute', left: -200, top: 720, width: 2400, height: 600}}
        transform={`translate(${-camX} 0)`}
      >
        <g filter={f}>
          {/* Main rugged cliff platform */}
          <path
            d="M 0 450 L 200 240 L 700 220 L 1200 240 L 1600 210 L 2100 250 L 2400 450 L 2400 700 L 0 700 Z"
            fill="#7C6853"
          />
          {/* Top moss / grass rim */}
          <path
            d="M 0 450 L 200 240 L 700 220 L 1200 240 L 1600 210 L 2100 250 L 2400 450 L 2400 470 L 2100 270 L 1600 230 L 1200 260 L 700 240 L 200 260 L 0 470 Z"
            fill="#5E8F50"
          />
        </g>
      </svg>
    </div>
  );
};

// Rock prop for Leo to hide behind during the tactical retreat
export const HideRock: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx={0} cy={10} rx={140} ry={25} fill="rgba(40, 25, 10, 0.3)" />
        <g filter={f}>
          <polygon points="-130,0 -90,-120 -20,-160 80,-140 140,-20 110,0" fill="#6A5A4A" />
          <polygon points="-80,-10 -60,-100 0,-130 60,-110 100,-10" fill="#7D6D5C" />
          {/* Moss on rock */}
          <path d="M -70 -115 Q -20 -165 40 -135 L 75 -138 Q -20 -175 -85 -110 Z" fill="#5E8F50" />
        </g>
      </g>
    </svg>
  );
};
