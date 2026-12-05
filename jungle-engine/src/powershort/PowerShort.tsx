// Mon 14 Dec Short (1080x1920, 38 s): "Captain Shell's Origin in 30 Seconds". Related main video: Turtel Discovers a Superpower?!
// Fast comic-book origin: a tap on the shell, the cape, and the "other power" (being slow).
// Fact (2 sources): turtles can feel touch through their shells (Olive Ridley Project; Nashville Zoo).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Mango} from '../props';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Sweat, TurtelFront, visemeAt} from '../upgrade';
import {Svg, Puff, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Cape, setBoil} from '../power/PowerEpisode';
import tl from './tl.json';

const W = 1080, H = 1920, TX = 960, ZX = 640, MX = 1290;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);

const Rays: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <Svg>{Array.from({length: 10}).map((_, i) => { const a = i * 0.628 + t * 0.4; return <path key={i} d={`M ${x + Math.cos(a) * 200} ${y + Math.sin(a) * 200} l ${Math.cos(a) * 70} ${Math.sin(a) * 70}`} stroke={C.mustard} strokeWidth={10} strokeLinecap="round" />; })}</Svg>
);

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: TX + 110, cy: 700, z: 2.6, push: 0.05}, {from: 3.8, cx: TX, cy: 760, z: 2.6}, {from: 5.6, cx: TX, cy: 720, z: 3.4, push: 0.04}, {from: 7.4, cx: TX + 80, cy: 640, z: 2.4},
    {from: 9.0, cx: TX, cy: 700, z: 3.6, push: 0.06}, {from: 11.0, cx: TX, cy: 740, z: 3.2, push: 0.05}, {from: 14.6, cx: ZX, cy: 790, z: 3.2, push: 0.05}, {from: 18.4, cx: MX, cy: 790, z: 3.2, push: 0.05},
    {from: 22.0, cx: TX, cy: 720, z: 2.4}, {from: 23.6, cx: TX, cy: 740, z: 3.6, push: 0.07}, {from: 26.4, cx: ZX + 100, cy: 790, z: 3.0}, {from: 29.0, cx: TX, cy: 740, z: 3.6, push: 0.06},
    {from: 30.8, cx: TX, cy: 760, z: 2.2}, {from: 32.4, cx: TX + 160, cy: 640, z: 3.0, push: 0.05}, {from: 35.4, cx: TX + 60, cy: 760, z: 3.0, push: 0.07},
  ], lt);
  const land = iv(lt, [7.4, 8.0], [0, 1]);
  const pipOn = lt >= 7.4 && lt < 14.6;
  const px = pipOn ? lerp(TX + 400, TX, land) : TX + 220, py = pipOn ? lerp(GG - 600, GG - 262, land) : GG - 330 + Math.sin(t * 4) * 10;
  const caped = lt > 22;
  const walkOff = false;
  return (
    <Garden t={t} cam={cam} vw={W} vh={H}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} />
      {at(lt, 22, 26.4) && <Rays x={TX} y={GG - 180} t={t} />}
      {caped && !walkOff && <Cape x={TX} y={GG} s={0.99} t={t} />}
      {walkOff ? <Turtel x={TX + (lt - 35.8) * 18} y={GG} scale={0.75} stepFrame={Math.floor(pf / 8)} walking t={tc} brow="happy" autoBlink />
        : <TurtelFront x={TX} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={at(lt, 6.4, 10.8)} brow={at(lt, 29, 31) ? 'worried' : 'up'} shock={at(lt, 11, 14.6) ? 0.8 : 0} smug={at(lt, 22, 26.4) || lt > 35} autoBlink={!at(lt, 6.4, 10.8)} />}
      {lt < 7.4 && lt > 3.8 && <Svg><g transform={`translate(${TX + 60} ${GG - 150}) rotate(-20)`}><path d="M 0 0 q 30 -40 60 0 q -30 20 -60 0 Z" fill="#5B9A6A" stroke={C.charcoal} strokeWidth={3} /></g></Svg>}
      {at(lt, 8.0, 8.6) && <Puff x={TX} y={GG - 262} k={(lt - 8.0) / 0.6} r={24} />}
      {lt < 14.6 || lt > 32 ? <Pip x={px} y={py} scale={0.38} flip t={t} flap={pipOn && land >= 1 ? 0 : 1} mouth={mouthOf('pip', t, pf)} brow={lt > 32 ? 'happy' : 'up'} autoBlink /> : null}
      <Zip x={ZX} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 14 ? 'happy' : 'up'} shock={at(lt, 14.6, 16.4) ? 1 : 0} autoBlink />
      <Mango x={MX} y={GG} scale={0.58} flip t={tc} mouth={mouthOf('mango', t, pf)} brow="happy" gesture={gest(at(lt, 18.4, 20.4), 'point')} autoBlink />
      {at(lt, 29.4, 32) && <Sweat x={TX + 80} y={GG - 280} t={t} />}
    </Garden>
  );
};
const gest = (on: boolean, g: any) => (on ? g : undefined);

export const PowerShort: React.FC = () => {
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
      {t < 3.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 260, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.brick, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 66, lineHeight: 1.15, color: '#FBF7EE'}}>CAPTAIN SHELL: THE ORIGIN 🐢⚡</span>
        </div>
      )}
      {t > 35.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 260, textAlign: 'center', transform: `scale(${pop(t, 35.6, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 58, color: C.charcoal}}>Tag your slowest friend 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

export const PowerShortThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: TX, cy: 830, z: 3.4}} vw={W} vh={H}>
        <Rays x={TX} y={GG - 180} t={0} />
        <Cape x={TX} y={GG} s={0.99} t={0.3} />
        <TurtelFront x={TX} y={GG} scale={0.62} t={t} brow="up" smug />
      </Garden>
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 110, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>CAPTAIN<br />SHELL 🐢</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
