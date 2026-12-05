// Thu 10 Dec Short (1080x1920, 38 s): "Jaguars Love to Swim". Related main video: New Friend: Jaya the Jaguar.
// Vertical: Zip says cats hate water... then Jaya dives in, swims, and catches lunch. Punchline: cats still hate baths.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Mango} from '../props';
import {Pip, Fish} from '../props2';
import {Jaya, JayaFront} from '../cast/Jaya';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt} from '../upgrade';
import {jump} from '../kit/motion';
import {Svg, lerp, at} from '../sneak/SneakEpisode';
import {GG} from '../ants/AntEpisode';
import {RiverPlace, WaterFront, RW} from '../twoday/TwoDay';
import {setBoil} from '../jaya/JayaEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
const gest = (on: boolean, g: any) => (on ? g : undefined);
const Splash: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => k <= 0 || k >= 1 ? null : (
  <Svg><g opacity={1 - k}>{Array.from({length: 9}).map((_, i) => { const a = -Math.PI * (0.1 + 0.8 * i / 8), r = (60 + 160 * k) * s; return <ellipse key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * 1.2 + k * k * 120 * s} rx={14 * s} ry={20 * s} fill="#9CC3D5" stroke="#4A7FA8" strokeWidth={2} />; })}</g></Svg>
);

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: 420, cy: 800, z: 2.8, push: 0.05}, {from: 3.6, cx: 700, cy: 760, z: 1.6}, {from: 4.6, cx: 360, cy: 790, z: 3.0}, {from: 6.0, cx: 1000, cy: 860, z: 2.4},
    {from: 8.6, cx: 1000, cy: 820, z: 3.2, push: 0.06}, {from: 12.8, cx: 560, cy: 720, z: 2.6}, {from: 16.0, cx: 1050, cy: 880, z: 2.2, dx: 120}, {from: 19.6, cx: 560, cy: 720, z: 2.8, push: 0.05},
    {from: 21.6, cx: 1200, cy: 900, z: 2.6}, {from: 24.2, cx: 1200, cy: 860, z: 3.2, push: 0.06}, {from: 28.2, cx: 420, cy: 800, z: 3.0, push: 0.05}, {from: 32.6, cx: 1150, cy: 820, z: 3.4, push: 0.07}, {from: 35.6, cx: 800, cy: 760, z: 1.6},
  ], lt);
  const dj = jump(lt, {t0: 3.8, dur: 0.6, from: [560, GG], to: [900, RW + 40], h: 260});
  const jx = lt < 4.4 ? dj.x : lt < 21.4 ? lerp(900, 1200, (lt - 4.4) / 17) : 1200;
  const diveDown = at(lt, 21.4, 22.6);
  const close = at(lt, 8.6, 12.8) || at(lt, 32.6, 35.6);
  const fish = lt > 22.4;
  return (
    <RiverPlace t={t} cam={cam} vw={W} vh={H} front={<>
      <WaterFront x0={600} x1={1640} t={t} />
      {close && <><JayaFront x={lt < 20 ? 1000 : 1150} y={RW + 40} scale={0.62} t={tc} mood={lt > 32 ? 'smug' : 'cool'} viseme={(mouthOf('jaya', t, pf) > 0.2 ? 'open' : 'rest') as any} autoBlink /><WaterFront x0={600} x1={1640} t={t} /></>}
      {at(lt, 4.4, 5.4) && <Splash x={900} y={RW} k={(lt - 4.4) / 1.0} s={1.3} />}
      {at(lt, 22.0, 23.0) && <Splash x={1200} y={RW} k={(lt - 22.0) / 1.0} />}
    </>}>
      {!close && lt > 3.8 && <Jaya x={jx} y={lt < 4.4 ? dj.y : RW + 30} scale={0.6} t={tc} swim={lt < 4.4 ? 0 : diveDown ? 1.2 : 0.55} dive={lt < 4.4 ? 1 : 0} mood={fish ? 'happy' : 'cool'} mouth={fish ? 0.4 : mouthOf('jaya', t, pf)} autoBlink />}
      {fish && !close && <Fish x={jx + 140} y={RW - 70} scale={0.7} t={t} />}
      {at(lt, 16, 21.4) && <Svg>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${1250 + i * 90 + Math.sin(lt * 2 + i) * 30} ${RW + 100 + i * 20})`}><path d="M 0 0 q 20 -14 40 0 q -20 14 -40 0 Z M 40 0 l 14 -10 l 0 20 Z" fill={C.mustard} stroke={C.charcoal} strokeWidth={2} /></g>)}</Svg>}
      <Zip x={420} y={GG} scale={0.6} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 4 && lt < 28 ? 'up' : 'happy'} shock={at(lt, 4.4, 7) ? 1 : 0} gesture={gest(lt < 3.4, 'thumbsUp') ?? gest(at(lt, 28.4, 30.6), 'point')} autoBlink />
      <Mango x={260} y={GG} scale={0.62} t={tc} mouth={mouthOf('mango', t, pf)} brow="up" shock={at(lt, 4.4, 7) ? 1 : 0} gesture={gest(at(lt, 4.6, 6), 'point')} autoBlink />
      <Pip x={560} y={GG - 240 + Math.sin(t * 4) * 8} scale={0.46} t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 13, 16) || at(lt, 19.8, 21.4), 'point')} autoBlink />
    </RiverPlace>
  );
};

export const JayaShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  const stamp = iv(t, [13.6, 17.4], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} />
      {t < 3.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 200, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 68, lineHeight: 1.15, color: C.charcoal}}>"Cats hate water" 🐱💧</span>
        </div>
      )}
      {stamp > 0 && stamp < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', transform: `rotate(-6deg) scale(${0.7 + 0.3 * Math.min(1, stamp * 6)})`}}><span style={{display: 'inline-block', border: '6px solid #3F7D5A', color: '#3F7D5A', background: 'rgba(251,247,238,0.92)', borderRadius: 14, padding: '6px 20px', fontFamily: F, fontWeight: 800, fontSize: 56}}>✔ TRUE FACT</span></div>}
      {t > 35.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 220, textAlign: 'center', transform: `scale(${pop(t, 35.6, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>Follow for more animal facts 🐾</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: Jaya mid-dive, big words in the middle band.
export const JayaShortThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <RiverPlace t={t} cam={{cx: 1000, cy: 780, z: 3.0}} vw={W} vh={H} front={<><WaterFront x0={600} x1={1640} t={t} /><Splash x={960} y={RW} k={0.3} s={1.2} /></>}>
        <Jaya x={900} y={RW - 150} scale={0.62} t={t} dive={1} mood="happy" mouth={0.6} />
      </RiverPlace>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1100, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 116, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>THIS CAT<br />LOVES WATER</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
