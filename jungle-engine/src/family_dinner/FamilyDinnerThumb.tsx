// High-CTR YouTube Thumbnail for "POV: Mango at Every Family Dinner" (1280x720)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel} from '../characters';
import {F} from '../ui';
import {DiningRoomBackground, PuffyMango} from './FamilyDinnerProps';

export const FamilyDinnerThumb: React.FC = () => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <AbsoluteFill style={{background: '#FAF6EE'}}>
      <PaperDefs />

      {/* Background scaled to 1280x720 */}
      <div style={{position: 'absolute', width: 1280, height: 720, overflow: 'hidden'}}>
        <svg width={1280} height={720}>
          <defs>
            <linearGradient id="thumbBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C85A32" />
              <stop offset="50%" stopColor="#E07A5F" />
              <stop offset="100%" stopColor="#F4A261" />
            </linearGradient>
          </defs>
          <rect width={1280} height={720} fill="url(#thumbBg)" />

          {/* Autumn Leaves Garland at Top */}
          <g filter={f}>
            {[100, 250, 400, 550, 700, 850, 1000, 1150].map((lx, i) => (
              <ellipse
                key={i}
                cx={lx}
                cy={60 + (i % 2) * 20}
                rx={36}
                ry={20}
                transform={`rotate(${i % 2 === 0 ? 25 : -25} ${lx} ${60 + (i % 2) * 20})`}
                fill={i % 3 === 0 ? '#FFE6A7' : i % 3 === 1 ? '#D94E34' : '#5E8348'}
              />
            ))}
          </g>
        </svg>

        {/* Turtel on Left (Judging / Side-Eye) */}
        <g transform="translate(-10 0)">
          <Turtel
            x={190}
            y={590}
            scale={1.35}
            mouth={0}
            surprised={0.8}
            t={1}
          />
        </g>

        {/* Giant Puffy Mango in Center-Right (Main Attraction) */}
        <g transform="translate(180 0)">
          <PuffyMango
            x={640}
            y={520}
            scale={2.2}
            t={2}
            whippedCream={true}
            sweating={true}
          />
        </g>

        {/* Empty Silver Pie Tin in Foreground */}
        <svg style={{position: 'absolute', left: 420, top: 520, overflow: 'visible'}} width={1} height={1}>
          <g filter={f}>
            <ellipse cx={0} cy={0} rx={110} ry={36} fill="#D0D5DD" stroke="#98A2B3" strokeWidth={5} />
            <ellipse cx={0} cy={-4} rx={95} ry={28} fill="#EAECF0" />
            <circle cx={-28} cy={-4} r={6} fill="#6A0D45" />
            <circle cx={35} cy={-2} r={7} fill="#D48C3A" />
            <circle cx={0} cy={5} r={8} fill="#FFFFFF" />
          </g>
        </svg>

        {/* Big Bold Headline Banner: WHO ATE THE PIE?! */}
        <div
          style={{
            position: 'absolute',
            left: 50,
            top: 75,
            transform: 'rotate(-4deg)',
            filter: 'drop-shadow(0 12px 24px rgba(40,15,5,0.45))',
          }}
        >
          <div
            style={{
              background: '#D94E34',
              color: '#FFE6A7',
              fontFamily: F,
              fontWeight: 800,
              fontSize: 68,
              padding: '14px 44px 18px',
              borderRadius: 18,
              border: '6px solid #FFF3B0',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            WHO ATE THE PIE?! 🥧💀
          </div>
        </div>

        {/* Secondary Subtitle Tag */}
        <div
          style={{
            position: 'absolute',
            left: 100,
            top: 195,
            transform: 'rotate(-1deg)',
            filter: 'drop-shadow(0 8px 16px rgba(40,15,5,0.35))',
          }}
        >
          <div
            style={{
              background: '#2B2D42',
              color: '#FFFFFF',
              fontFamily: F,
              fontWeight: 800,
              fontSize: 34,
              padding: '8px 26px 12px',
              borderRadius: 12,
              border: '3px solid #8D99AE',
              letterSpacing: 1,
            }}
          >
            POV: Every Holiday Dinner 😂🦃
          </div>
        </div>
      </div>

      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};
