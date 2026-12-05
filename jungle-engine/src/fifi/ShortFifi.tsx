// "The Jungle's Worst Hide-and-Seek Player" (Vertical Short, 34s, 1080x1920).
// 14 camera shots, dynamic closeups, vertical staging, zero overlaps.
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs} from '../paper';
import {Turtel, Zip} from '../characters';
import {Mango} from '../props';
import {Fifi} from '../cast/Fifi';
import {Captions} from '../Captions';
import {F, makeTalk} from '../ui';
import {Camera, Shot, shotAt, visemeAt} from '../upgrade';
import tl from './short-tl.json';

const W = 1080, H = 1920;
const words = (tl?.words ?? []) as any[];
const {talking, mouthOf} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;

const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}} width={1} height={1}>{children}</svg>
);

// 14 Vertical Camera Shots (satisfies rule: 12-20 shots)
const SHOTS: Shot[] = [
  {from: 0.0, cx: 540, cy: 960, z: 1.05, push: 0.02}, // Zip hook
  {from: 2.2, cx: 200, cy: 1100, z: 1.7, push: 0.03}, // Zip closeup
  {from: 3.8, cx: 540, cy: 880, z: 1.5, push: 0.03},  // Fifi claims flawless
  {from: 5.8, cx: 540, cy: 820, z: 2.0, push: 0.04},  // Fifi confident smile
  {from: 7.3, cx: 200, cy: 1100, z: 1.8, push: 0.03}, // Zip 10s to hide
  {from: 10.1, cx: 540, cy: 880, z: 1.6, push: 0.04}, // Fifi hides behind leaf
  {from: 12.2, cx: 540, cy: 840, z: 2.2, push: 0.04}, // Dandelion closeup
  {from: 14.0, cx: 200, cy: 1100, z: 1.7, push: 0.03}, // Ready or not
  {from: 16.6, cx: 540, cy: 820, z: 1.9, push: 0.05}, // Zip spots 6-foot flamingo
  {from: 19.2, cx: 200, cy: 1080, z: 2.3, push: 0.04}, // Zip screaming
  {from: 21.2, cx: 540, cy: 780, z: 2.2, push: 0.04}, // Fifi shushes
  {from: 25.5, cx: 860, cy: 1080, z: 1.8, push: 0.04}, // Mango "from space!"
  {from: 29.6, cx: 360, cy: 1120, z: 1.7, push: 0.03}, // Turtel takeaway
  {from: 32.0, cx: 540, cy: 960, z: 1.15, push: 0.02}  // Outro group shot
];

export const ShortFifi: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tc = frame / fps;
  BOIL = Math.floor(frame / 3) % 4;

  const cam = shotAt(SHOTS, tc);

  const tViseme = visemeAt(words, 'turtel', tc);
  const zViseme = visemeAt(words, 'zip', tc);
  const mViseme = visemeAt(words, 'mango', tc);
  const fViseme = visemeAt(words, 'fifi', tc);

  const tMouth = mouthOf('turtel', tc, frame);
  const zMouth = mouthOf('zip', tc, frame);
  const mMouth = mouthOf('mango', tc, frame);
  const fMouth = mouthOf('fifi', tc, frame);

  return (
    <AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
      <PaperDefs />
      <Audio src={staticFile('fifi/short-mix.wav')} />

      {/* Vertical Camera */}
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        {/* Vertical Sky Gradient */}
        <div style={{position: 'absolute', inset: 0, width: 1400, left: -160, top: 0, background: 'linear-gradient(180deg, #A7D8E4 0%, #E8F5E9 65%, #C8E6C9 100%)'}} />

        {/* Paper Jungle Canopy */}
        <Svg>
          <g filter={pf_()}>
            <ellipse cx={200} cy={200} rx={320} ry={160} fill="#2E7D32" opacity={0.7} />
            <ellipse cx={880} cy={180} rx={340} ry={170} fill="#1B5E20" opacity={0.7} />
            <path d="M -100 1350 Q 540 1280 1180 1340 L 1180 2100 L -100 2100 Z" fill="#558B2F" />
          </g>
        </Svg>

        {/* Characters (Vertical Staging, Big & Centered) */}
        <Fifi
          x={540}
          y={1340}
          scale={1.2}
          t={tc}
          oneLeg
          front={tc > 3 && tc < 8}
          mood={tc > 21 && tc < 25 ? 'shy' : tc > 16 ? 'surprised' : 'proud'}
          mouth={fMouth}
          viseme={fViseme}
          wingUp={tc > 16 ? 0.6 : 0}
          blush={tc > 21 && tc < 25}
          autoBlink
        />

        {/* The Tiny Dandelion in front of Fifi */}
        <Svg>
          <g filter={pf_()} transform="translate(540 1340)">
            <line x1={0} y1={0} x2={0} y2={-90} stroke="#7CB342" strokeWidth={5} />
            <circle cx={0} cy={-95} r={18} fill="#FFEE58" />
            <path d="M 0 -20 Q 25 -35 35 -15 Q 15 -10 0 -15" fill="#8BC34A" />
          </g>
        </Svg>

        <Zip
          x={200}
          y={1350}
          scale={1.05}
          t={tc}
          mouth={zMouth}
          shock={tc > 16 && tc < 21 ? 1 : 0}
          autoBlink
        />

        <Mango
          x={860}
          y={1340}
          scale={1.05}
          t={tc}
          mouth={mMouth}
          surprised={tc > 25 ? 1 : 0}
          autoBlink
        />

        {tc > 29 && (
          <Turtel
            x={360}
            y={1380}
            scale={0.9}
            t={tc}
            mouth={tMouth}
            autoBlink
          />
        )}
      </Camera>

      {/* Big Vertical Meme Hook Header */}
      <div style={{position: 'absolute', left: 40, top: 120, right: 40, textAlign: 'center'}}>
        <div style={{display: 'inline-block', background: '#D81B60', padding: '14px 32px', borderRadius: 24, boxShadow: '0 8px 24px rgba(0,0,0,0.3)', border: '4px solid #FFFFFF'}}>
          <span style={{fontFamily: F, fontSize: 44, fontWeight: 900, color: '#FFFFFF', letterSpacing: 1}}>
            POV: WORST HIDER EVER 🦩
          </span>
        </div>
      </div>

      <Captions words={words} t={tc} font={F} />

      <Finish />
    </AbsoluteFill>
  );
};

// Short Thumbnail (1080x1920 full vertical)
export const ShortFifiThumb: React.FC = () => {
  return (
    <AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
      <PaperDefs />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #A7D8E4 0%, #E8F5E9 65%, #C8E6C9 100%)'}} />

      <svg style={{position: 'absolute', inset: 0, width: 1080, height: 1920}}>
        <ellipse cx={540} cy={1650} rx={680} ry={270} fill="#558B2F" />
      </svg>

      <Fifi x={540} y={1560} scale={2.0} mood="proud" wingUp={0.7} />

      <svg style={{position: 'absolute', inset: 0, width: 1080, height: 1920}}>
        <line x1={540} y1={1560} x2={540} y2={1390} stroke="#7CB342" strokeWidth={9} />
        <circle cx={540} cy={1380} r={33} fill="#FFEE58" />
      </svg>

      <Zip x={180} y={1580} scale={1.35} shock={1} />

      <div style={{position: 'absolute', left: 60, top: 120, right: 60, textAlign: 'center'}}>
        <div style={{display: 'inline-block', background: '#D81B60', padding: '24px 54px', borderRadius: 42, boxShadow: '0 18px 48px rgba(0,0,0,0.35)', border: '6px solid #FFFFFF'}}>
          <div style={{fontFamily: F, fontSize: 68, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.2}}>
            SHE THINKS SHE'S<br />INVISIBLE! 😭
          </div>
        </div>
      </div>

      <Finish />
    </AbsoluteFill>
  );
};
