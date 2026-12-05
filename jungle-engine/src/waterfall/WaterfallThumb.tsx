// High-CTR YouTube Thumbnail for "Turtel and the Lost Waterfall" (1280x720)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {F} from '../ui';
import {AncientMapProp, MistyWaterfallBackground} from './WaterfallProps';

export const WaterfallThumb: React.FC = () => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  return (
    <AbsoluteFill style={{background: '#FAF6EE'}}>
      <PaperDefs />

      {/* Background scaled to 1280x720 */}
      <div style={{position: 'absolute', width: 1280, height: 720, overflow: 'hidden'}}>
        <div style={{transform: 'scale(0.6667)', transformOrigin: '0 0'}}>
          <MistyWaterfallBackground t={2} />
        </div>

        {/* Turtel Explorer on Left */}
        <g transform="translate(140 380)">
          <Turtel
            x={160}
            y={240}
            scale={1.45}
            mouth={0}
            surprised={0.2}
            t={1}
          />
          {/* Pith Helmet */}
          <svg style={{position: 'absolute', left: 160, top: 40, overflow: 'visible'}} width={1} height={1}>
            <g filter={f}>
              <ellipse cx={80} cy={-20} rx={60} ry={16} fill="#D4A373" stroke="#8A6B47" strokeWidth={5} />
              <ellipse cx={80} cy={-36} rx={42} ry={24} fill="#FAEDCD" />
              <rect x={52} y={-25} width={56} height={9} fill="#9B2226" />
            </g>
          </svg>

          {/* Ancient Glowing Map */}
          <AncientMapProp x={320} y={220} scale={1.3} rot={-10} />
        </g>

        {/* Zip Soaking Wet on Right in Complete Awe */}
        <g transform="translate(740 400)">
          <Zip
            x={180}
            y={220}
            scale={1.35}
            flip={true}
            mouth={0.5}
            shock={0.9}
            t={2}
          />
          {/* Water Dripping off Zip */}
          <svg style={{position: 'absolute', left: 180, top: 120, overflow: 'visible'}} width={1} height={1}>
            <g filter={f}>
              <ellipse cx={-25} cy={-10} rx={6} ry={12} fill="#4CC9F0" />
              <ellipse cx={25} cy={-5} rx={6} ry={12} fill="#4CC9F0" />
              <ellipse cx={0} cy={30} rx={8} ry={14} fill="#4CC9F0" />
            </g>
          </svg>
        </g>

        {/* Giant Bold Headline Banner: THE LOST WATERFALL?! */}
        <div
          style={{
            position: 'absolute',
            left: 50,
            top: 60,
            transform: 'rotate(-3deg)',
            filter: 'drop-shadow(0 14px 28px rgba(35,15,5,0.45))',
          }}
        >
          <div
            style={{
              background: '#0077B6',
              color: '#FFE6A7',
              fontFamily: F,
              fontWeight: 800,
              fontSize: 66,
              padding: '14px 44px 18px',
              borderRadius: 18,
              border: '6px solid #90E0EF',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            THE LOST WATERFALL?! 🗺️🌊
          </div>
        </div>

        {/* Secondary Subtitle Tag */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 180,
            transform: 'rotate(1deg)',
            filter: 'drop-shadow(0 8px 16px rgba(35,15,5,0.35))',
          }}
        >
          <div
            style={{
              background: '#C85A32',
              color: '#FFFFFF',
              fontFamily: F,
              fontWeight: 800,
              fontSize: 34,
              padding: '8px 28px 12px',
              borderRadius: 12,
              border: '3px solid #FFE6A7',
              letterSpacing: 1.5,
            }}
          >
            SECRET ANCIENT GROTTO DISCOVERED! ✨
          </div>
        </div>
      </div>

      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};
