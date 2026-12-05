// Tue 15 Dec Short (1080x1920, 38 s): "The Speedy Rabbit Is TOO Fast". Related main video: If Jungle Animals Were Superheroes.
// The Blur (Zip) does every job before you finish asking, can't stop, laps the jungle, and the ending loops to the start.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Mango} from '../props';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Svg, Puff, Speed, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden} from '../ants/AntEpisode';
import {Cape} from '../power/PowerEpisode';
import {Blur, MiniCape, setBoil} from '../heroes/HeroesEpisode';
import tl from './tl.json';

const W = 1080, H = 1920, ZX = 960, PX = 1260, MX = 640, TX = 1240, TRX = 700;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
const YELLOW = '#E2B23A';

const Tree: React.FC<{x: number; shiny: boolean; t: number}> = ({x, shiny, t}) => (
  <Svg><g>
    <rect x={x - 26} y={GG - 420} width={52} height={420} fill="#6A4A30" stroke={C.charcoal} strokeWidth={3} />
    {[[-110, -460, 130, '#3F7D5A'], [100, -470, 135, '#4E8A60'], [0, -580, 140, '#5B9A6A']].map(([a, b, r, c], i) => <circle key={i} cx={x + (a as number)} cy={GG + (b as number)} r={r as number} fill={c as string} stroke={C.charcoal} strokeWidth={3} />)}
    {shiny && [0, 1, 2, 3, 4, 5].map((i) => <text key={i} x={x - 160 + ((i * 71) % 320)} y={GG - 640 + ((i * 53) % 260)} fontSize={40 + Math.sin(t * 6 + i) * 10} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke">✦</text>)}
  </g></Svg>
);
const Berries: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg><g><path d={`M ${x - 60} ${y - 40} Q ${x} ${y + 10} ${x + 60} ${y - 40} Z`} fill="#B07B48" stroke={C.charcoal} strokeWidth={3} />{[[-30, -50], [0, -58], [30, -50], [-14, -70], [16, -72]].map(([a, b], i) => <circle key={i} cx={x + a} cy={y + b} r={14} fill={i % 2 ? '#B8334A' : '#7A3A8A'} stroke={C.charcoal} strokeWidth={2} />)}</g></Svg>
);

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: 1100, cy: 720, z: 2.6, push: 0.04}, {from: 3.0, cx: ZX, cy: 760, z: 3.2, push: 0.06}, {from: 4.4, cx: PX - 60, cy: 720, z: 3.0}, {from: 7.0, cx: 800, cy: 740, z: 2.6},
    {from: 9.2, cx: 760, cy: 640, z: 1.8}, {from: 10.8, cx: MX, cy: 790, z: 3.2, push: 0.06}, {from: 14.0, cx: TX + 260, cy: 760, z: 3.0, push: 0.04}, {from: 17.4, cx: ZX, cy: 780, z: 3.4, push: 0.07},
    {from: 19.6, cx: 1000, cy: 740, z: 2.2}, {from: 21.6, cx: PX - 100, cy: 720, z: 3.0, push: 0.05}, {from: 23.8, cx: 960, cy: 720, z: 2.0}, {from: 24.6, cx: ZX, cy: 780, z: 3.4, push: 0.06},
    {from: 28.2, cx: TX + 260, cy: 760, z: 3.2, push: 0.05}, {from: 31.0, cx: ZX, cy: 780, z: 3.6, push: 0.08}, {from: 34.0, cx: 1100, cy: 720, z: 2.6, push: 0.04},
  ], lt);
  // Blur dashes: jobs at 2.6-3.0 and 8.8-9.2, leaves at 19.6, back from the right at 23.8, last dash at 36.0
  const dash = at(lt, 2.4, 3.0) || at(lt, 8.8, 9.3) || at(lt, 35.8, 36.3);
  const gone = lt > 19.6 && lt < 23.8;
  const zx = lt > 19.0 && lt < 19.6 ? lerp(ZX, -600, (lt - 19.0) / 0.6) : lt > 23.8 && lt < 24.4 ? lerp(2400, ZX, (lt - 23.8) / 0.6) : ZX;
  const run = (lt > 19.0 && lt < 19.6) || (lt > 23.8 && lt < 24.4) || dash;
  return (
    <Garden t={t} cam={cam} vw={W} vh={H}>
      <Tree x={TRX - 200} shiny={lt > 9.2} t={t} />
      {(lt > 3.0 && lt < 34) && <Berries x={PX + 30} y={GG} />}
      {lt > 36.3 && <Berries x={PX + 30} y={GG} />}
      <Cape x={TX + 260} y={GG} s={0.99} t={t} />
      <TurtelFront x={TX + 260} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 28 ? 'worried' : 'up'} autoBlink />
      
      <Mango x={MX} y={GG} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 10 && lt < 14 ? 'up' : 'happy'} shock={at(lt, 9.4, 13.4) ? 1 : 0} autoBlink />
      <Pip x={PX} y={GG - 300 + Math.sin(t * 4) * 10} scale={0.44} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow={at(lt, 3.2, 6.4) || at(lt, 21, 24) ? 'up' : 'happy'} autoBlink />
      {!gone && <Blur x={zx} y={GG} t={t} tc={tc} flip={lt > 23.8 && lt < 24.4} running={run} trail={run ? (lt > 23.8 && lt < 24.4 ? -1 : 1) : 0} ghost={dash ? 0.3 : 1} mouth={mouthOf('zip', t, pf)} brow={lt > 28 && lt < 34 ? 'worried' : 'happy'} gesture={gest(at(lt, 3.0, 4.2) || at(lt, 9.3, 10.4) || lt > 36.3, 'thumbsUp')} />}
      {run && <Speed x={zx} y={GG - 100} dir={lt > 23.8 && lt < 24.4 ? -1 : 1} s={1.2} />}
      {(at(lt, 3.0, 3.6) || at(lt, 9.3, 9.9) || at(lt, 36.3, 36.9)) && <Puff x={ZX} y={GG} k={((lt * 10) % 6) / 6} />}
      {at(lt, 30.6, 33) && <Sweat x={ZX + 60} y={GG - 280} t={t} />}
    </Garden>
  );
};
const gest = (on: boolean, g: any) => (on ? g : undefined);

export const HeroShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} />
      {t < 3.0 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 260, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: '#4F7FB8', padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 66, lineHeight: 1.15, color: '#FBF7EE'}}>When your friend is TOO fast ⚡</span>
        </div>
      )}
      {t > 36.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 260, textAlign: 'center', transform: `scale(${pop(t, 36.6, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 58, color: C.charcoal}}>Tag your fastest friend 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

export const HeroShortThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: ZX - 40, cy: 820, z: 3.4}} vw={W} vh={H}>
        <Blur x={ZX} y={GG} t={0.3} tc={t} running trail={1} brow="happy" mouth={1} />
        <Speed x={ZX} y={GG - 100} dir={1} s={1.2} />
      </Garden>
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center'}}><span style={{display: 'inline-block', background: '#4F7FB8', color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 116, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>TOO FAST ⚡</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
