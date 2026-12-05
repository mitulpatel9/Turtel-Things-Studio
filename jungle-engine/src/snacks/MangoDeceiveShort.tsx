// "POV: Mango says 'Why would I deceive you?'" (Short, 34s = 1020 frames, 1080x1920 vertical).
// 15 dynamic camera shots, vertical framing, rich paper cutout crime scene.
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Mango} from '../props';
import {Captions} from '../Captions';
import {F, iv, makeTalk} from '../ui';
import {Camera, Shot, shotAt} from '../upgrade';
import shortTl from './short-tl.json';

const W = 1080, H = 1920;
const words = shortTl.words as any[];
const {talking, mouthOf} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
const blink = (tc: number) => tc % 3.3 < 0.12;

const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}} width={1} height={1}>{children}</svg>
);

// 15 Vertical Camera Shots
const SHOTS: Shot[] = [
  {from: 0.0, cx: 540, cy: 960, z: 1.0, push: 0.03},
  {from: 2.0, cx: 320, cy: 1350, z: 1.8, push: 0.04}, // Turtel questions
  {from: 4.8, cx: 540, cy: 750, z: 1.6, push: 0.03},  // Mango chewing
  {from: 6.8, cx: 540, cy: 720, z: 2.4, push: 0.05},  // Mango: "Spiritual chewing!"
  {from: 10.5, cx: 540, cy: 960, z: 1.15, push: 0.02},
  {from: 13.5, cx: 760, cy: 1350, z: 1.9, push: 0.05}, // Zip shouting
  {from: 17.0, cx: 540, cy: 750, z: 2.0, push: 0.04},  // Banana closeup
  {from: 19.5, cx: 540, cy: 720, z: 2.5, push: 0.05},  // Mango: "Emotional support banana!"
  {from: 23.8, cx: 540, cy: 960, z: 1.2, push: 0.02},  // Reaction shot
  {from: 26.5, cx: 320, cy: 1350, z: 2.2, push: 0.04}, // Turtel delivers sentence
  {from: 29.8, cx: 540, cy: 960, z: 1.1, push: 0.02},  // Everyone happy
  {from: 31.5, cx: 540, cy: 960, z: 1.0, push: 0.02},  // Outro
  {from: 33.0, cx: 540, cy: 960, z: 0.98, push: 0.01},
];

// Vertical Paper Cutout Background
const VerticalPicnicBG: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: -200, background: 'linear-gradient(180deg, #FDEBD0 0%, #FCF3CF 40%, #E8F8F5 100%)'}} />
    <Svg>
      <g filter={pb_()}>
        <circle cx={120} cy={180} r={280} fill="#27AE60" opacity={0.7} />
        <circle cx={960} cy={240} r={320} fill="#229954" opacity={0.7} />
        <circle cx={540} cy={100} r={240} fill="#1E8449" opacity={0.6} />

        {/* Yellow caution crime tape */}
        <line x1={-100} y1={520} x2={1180} y2={520} stroke="#F1C40F" strokeWidth={34} />
        {Array.from({length: 16}).map((_, i) => (
          <line key={i} x1={-80 + i * 80} y1={503} x2={-50 + i * 80} y2={537} stroke="#2C3E50" strokeWidth={14} />
        ))}

        {/* Floor */}
        <rect x={-100} y={1580} width={1280} height={500} fill="#27AE60" />
        <rect x={-100} y={1580} width={1280} height={40} fill="#1E8449" />
      </g>
    </Svg>
  </>
);

// Suspect Stool for Vertical Layout
const VerticalSuspectStool: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg>
    <g filter={pf_()}>
      <rect x={x - 65} y={y + 60} width={130} height={120} rx={14} fill="#B9770E" stroke="#7E5109" strokeWidth={6} />
      <rect x={x - 75} y={y + 50} width={150} height={18} rx={6} fill="#D68910" />
      <text x={x} y={y + 125} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={24} fill="#FEF9E7">PRIME SUSPECT</text>
    </g>
  </Svg>
);

export const MangoDeceiveShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  const cam = shotAt(SHOTS, t);

  const isTurtelTalk = talking('turtel', t);
  const isZipTalk = talking('zip', t);
  const isMangoTalk = talking('mango', t);

  const zipHop = isZipTalk ? Math.abs(Math.sin(t * 18)) * 26 : 0;
  const cutFlash = cam.since < 0.08 ? 0.2 : 0;
  const fade = iv(t, [33.2, 34.0], [0, 1]);

  return (
    <AbsoluteFill style={{background: '#FEF9E7'}}>
      <PaperDefs />

      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <VerticalPicnicBG t={t} />

        {/* Mango front and center (Center x=540, y=720) */}
        <VerticalSuspectStool x={540} y={720} />
        <Mango
          x={540}
          y={710}
          mouth={isMangoTalk ? mouthOf('mango', t, pf) : (Math.sin(t * 8) > 0 ? 0.5 : 0)}
          shock={isMangoTalk ? 0.8 : 0}
          scale={1.25}
          t={t}
          flip={false}
        />

        {/* Banana sticking out of fur */}
        <Svg>
          <g filter={pf_()} transform="translate(630, 680) rotate(-35)">
            <path d="M 0 0 C 15 -25, 45 -35, 65 -20 C 50 10, 20 15, 0 0 Z" fill="#F1C40F" stroke="#B7950B" strokeWidth={5} />
            <circle cx={65} cy={-20} r={4} fill="#7D6608" />
          </g>
        </Svg>

        {/* Turtel on bottom left (Center x=300, y=1420) */}
        <Turtel
          x={300}
          y={1420}
          mouth={isTurtelTalk ? mouthOf('turtel', t, pf) : 0}
          blink={blink(tc)}
          t={t}
          scale={0.95}
        />

        {/* Zip on bottom right (Center x=780, y=1420) - 480px from Turtel! */}
        <Zip
          x={780}
          y={1420 - zipHop}
          mouth={isZipTalk ? mouthOf('zip', t, pf) : 0}
          running={zipHop > 0}
          t={t}
          scale={0.95}
          flip={true}
        />
      </Camera>

      {/* Captions styled for mobile vertical */}
      <Captions t={t} font={F} words={words} />

      <PaperTexture opacity={0.3} />
      <Finish />

      {cutFlash > 0 && (
        <AbsoluteFill style={{background: '#FFF', opacity: cutFlash, pointerEvents: 'none'}} />
      )}
      {fade > 0 && (
        <AbsoluteFill style={{background: '#000', opacity: fade, pointerEvents: 'none'}} />
      )}

      <Audio src={staticFile('snacks/short-mix.wav')} />
    </AbsoluteFill>
  );
};

// Short Vertical Thumbnail (720x1280) - Rule 6 compliant: vertical, clear bold typography!
export const MangoDeceiveThumb: React.FC = () => {
  BOIL = 0;
  return (
    <AbsoluteFill style={{background: '#FEF9E7'}}>
      <PaperDefs />
      <Camera W={720} H={1280} cx={540} cy={960} z={0.72}>
        <VerticalPicnicBG t={0} />

        {/* Big guilty Mango with banana */}
        <VerticalSuspectStool x={540} y={780} />
        <Mango x={540} y={760} mouth={0.8} shock={0.9} scale={1.4} t={0} />

        <Svg>
          <g filter="url(#paper0)" transform="translate(640, 720) rotate(-35)">
            <path d="M 0 0 C 15 -25, 45 -35, 65 -20 C 50 10, 20 15, 0 0 Z" fill="#F1C40F" stroke="#B7950B" strokeWidth={5} />
            <circle cx={65} cy={-20} r={4} fill="#7D6608" />
          </g>
        </Svg>

        {/* Turtel and Zip below */}
        <Turtel x={240} y={1440} mouth={0.3} blink={false} t={0} scale={1.05} />
        <Zip x={840} y={1440} mouth={0.8} t={0} scale={1.05} flip={true} shock={0.8} />
      </Camera>

      {/* Top Banner */}
      <div style={{position: 'absolute', left: 40, top: 60, right: 40, background: '#C0392B', padding: '16px 20px', borderRadius: 20, textAlign: 'center', filter: 'url(#paper0)', boxShadow: '0 8px 20px rgba(0,0,0,0.25)'}}>
        <div style={{fontFamily: F, fontWeight: 900, fontSize: 42, color: '#FFF'}}>
          WHO TOOK THE SNACKS?!
        </div>
      </div>

      {/* Bottom Punchline */}
      <div style={{position: 'absolute', left: 30, bottom: 80, right: 30, background: '#F1C40F', padding: '18px 24px', borderRadius: 24, textAlign: 'center', filter: 'url(#paper0)', boxShadow: '0 8px 24px rgba(0,0,0,0.3)'}}>
        <div style={{fontFamily: F, fontWeight: 900, fontSize: 48, color: '#6E2C00'}}>
          "WHY WOULD I DECEIVE YOU?!"
        </div>
        <div style={{fontFamily: F, fontWeight: 800, fontSize: 30, color: '#C0392B', marginTop: 4}}>
          CAUGHT MID-CHEW!
        </div>
      </div>

      <PaperTexture opacity={0.3} />
    </AbsoluteFill>
  );
};
