import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Sweat} from '../upgrade';
import {F} from '../ui';
import {SunsetFeastBackground, BanquetTable, ChonkyMango} from './FeastProps';

/**
 * HIGH-CTR THUMBNAIL (1280x720)
 * Headline: "WHO ATE THE WHOLE FEAST?!"
 * Badge: "💀 40 LBS GONE!"
 */
export const FeastThumb: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#FDF3E3', overflow: 'hidden'}}>
      <PaperDefs />
      <SunsetFeastBackground t={0} />

      {/* Banquet Table in background */}
      <BanquetTable x={640} y={540} scale={0.88} platesCovered={false} platesEmpty={true} />

      {/* Left: Turtel in Maximum Shock with Chef Hat */}
      <div style={{position: 'absolute', left: 80, top: 220}}>
        <Turtel x={0} y={320} scale={1.3} surprised={1} sad={1} t={0} />
        <Sweat x={80} y={180} t={0} s={2.2} />
      </div>

      {/* Center: Zip in Hyper Panic */}
      <div style={{position: 'absolute', left: 440, top: 240}}>
        <Zip x={0} y={300} scale={1.05} shock={1} t={0} />
      </div>

      {/* Right: Massive Spherical Chonky Mango Burping */}
      <div style={{position: 'absolute', left: 920, top: 380}}>
        {/* Glow halo behind Mango */}
        <svg style={{position: 'absolute', left: -200, top: -200, width: 400, height: 400}}>
          <circle cx={200} cy={200} r={170} fill={C.mustard} opacity={0.6} filter="url(#paper0)" />
        </svg>
        <ChonkyMango x={0} y={0} scale={1.25} burp={true} t={0} />
      </div>

      {/* Big Bold Headline */}
      <div
        style={{
          position: 'absolute',
          left: 55,
          top: 35,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 98,
          lineHeight: 0.95,
          color: C.cream,
          WebkitTextStroke: `16px ${C.charcoal}`,
          paintOrder: 'stroke fill',
          transform: 'rotate(-3deg)',
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.45))',
        }}
      >
        WHO ATE THE<br />
        <span style={{color: C.mustard}}>WHOLE FEAST?!</span>
      </div>

      {/* Red Callout Badge */}
      <div
        style={{
          position: 'absolute',
          left: 55,
          top: 245,
          background: C.brick,
          color: C.cream,
          fontFamily: F,
          fontWeight: 800,
          fontSize: 32,
          padding: '8px 24px',
          borderRadius: 14,
          filter: 'url(#paper0)',
          transform: 'rotate(-2deg)',
          boxShadow: '0 6px 18px rgba(0,0,0,0.3)',
        }}
      >
        💀 40 LBS GONE!
      </div>

      <PaperTexture opacity={0.34} />
      <Finish />
    </AbsoluteFill>
  );
};
