// Wed 9 Dec Short (1080x1920, 38 s): "...and Won't Stop Saying It". Related main video: Pip Learns a New Word.
// Vertical: Pip on her stump says "Actually..." to everyone who walks by. Ends with Snooze getting the last word.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, TurtelFront, visemeAt} from '../upgrade';
import {Bang, Svg, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden, SN, SnoozeTree, TRX} from '../ants/AntEpisode';
import {setBoil} from '../word/WordEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
const gest = (on: boolean, g: any) => (on ? g : undefined);
const PX = 1180, PY = GG - 84;

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: PX, cy: 760, z: 3.0, push: 0.05}, {from: 1.8, cx: 980, cy: 800, z: 2.8}, {from: 3.6, cx: PX - 80, cy: 780, z: 2.4, push: 0.04}, {from: 6.6, cx: 980, cy: 810, z: 3.2},
    {from: 8.4, cx: 1340, cy: 800, z: 2.8}, {from: 10.4, cx: PX + 60, cy: 780, z: 2.6, push: 0.05}, {from: 13.4, cx: 1420, cy: 760, z: 2.4}, {from: 15.6, cx: PX + 100, cy: 760, z: 2.2, push: 0.05},
    {from: 18.8, cx: 960, cy: 800, z: 2.8}, {from: 20.6, cx: PX - 60, cy: 780, z: 2.4, push: 0.04}, {from: 25.2, cx: 960, cy: 790, z: 3.4, push: 0.08}, {from: 27.0, cx: SN.x + 20, cy: 640, z: 2.6, push: 0.04},
    {from: 30.6, cx: PX, cy: 760, z: 3.2, push: 0.06}, {from: 32.4, cx: SN.x + 20, cy: 620, z: 3.0, push: 0.06}, {from: 35.4, cx: PX + 100, cy: 720, z: 1.8},
  ], lt);
  const zipOn = lt < 8.2, mangoOn = at(lt, 8.2, 13.2), ellieOn = at(lt, 13.2, 18.6), turtelOn = at(lt, 18.6, 27);
  const walkIn = (t0: number, from: number, to: number) => lerp(from, to, (lt - t0) / 1.0);
  return (
    <Garden t={t} cam={cam} vw={W} vh={H}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} mouth={mouthOf('snooze', t, pf)} awake={at(lt, 26.8, 31.6) ? 0.6 : 0} />
      <Svg><g><rect x={PX - 46} y={GG - 84} width={92} height={86} rx={8} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={PX} cy={GG - 84} rx={46} ry={12} fill="#C49A6C" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
      {zipOn && <Zip x={980} y={GG} scale={0.6} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 1.6 ? 'sad' : 'happy'} gesture={gest(at(lt, 1.8, 3.4), 'facepalm')} autoBlink />}
      {mangoOn && <Mango x={walkIn(8.2, 1700, 1340)} y={GG} scale={0.62} flip t={tc} mouth={mouthOf('mango', t, pf) || (lt < 10 ? Math.abs(Math.sin(t * 12)) * 0.6 : 0)} brow={lt > 10.2 ? 'angry' : 'happy'} autoBlink />}
      {mangoOn && lt < 10 && <Svg><path d="M 1290 840 Q 1310 810 1330 840 Q 1310 856 1290 840 Z" fill="#E8C95A" stroke={C.charcoal} strokeWidth={3} /></Svg>}
      {ellieOn && <Ellie x={walkIn(13.2, 1900, 1480)} y={GG} scale={0.55} flip t={tc} talking={talking('ellie', t)} brow={lt > 15.6 ? 'up' : 'happy'} gesture={gest(at(lt, 13.6, 15), 'wave')} autoBlink />}
      {turtelOn && <TurtelFront x={walkIn(18.6, 500, 920)} y={GG} scale={0.64} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 24.8 ? 'angry' : 'worried'} shock={at(lt, 25.2, 26.4) ? 0.6 : 0} autoBlink />}
      <Pip x={PX} y={PY} scale={0.58} flip={zipOn || turtelOn} t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 30 ? 'up' : 'happy'} look={lt > 27 ? 1 : 0} gesture={gest(at(lt, 3.8, 6.4) || at(lt, 10.6, 12.2) || at(lt, 15.8, 17.6) || at(lt, 20.8, 24), 'point')} autoBlink />
      {at(lt, 0.4, 1.6) && <Bang x={PX} y={PY - 300} k={(lt - 0.4) / 1.2} text="ACTUALLY..." />}
    </Garden>
  );
};

export const WordShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  const count = [0.4, 3.6, 10.4, 15.6, 20.6, 27.0].filter((s) => t > s).length;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} />
      {t < 3.2 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 200, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: C.charcoal}}>POV: your friend learned "actually" 🦜</span>
        </div>
      )}
      {t > 3.2 && t < 35.4 && <div style={{position: 'absolute', right: 40, top: 200}}><span style={{display: 'inline-block', background: C.cream, border: `4px solid ${C.charcoal}`, borderRadius: 16, padding: '6px 18px', fontFamily: F, fontWeight: 800, fontSize: 44, color: C.brick}}>"actually" × {count}</span></div>}
      {t > 35.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 220, textAlign: 'center', transform: `scale(${pop(t, 35.4, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>Tag your ACTUALLY friend 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: Pip pointing, big word in the middle band.
export const WordShortThumb: React.FC = () => {
  setBoil(0);
  const t = 4;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: PX, cy: 840, z: 3.4}} vw={W} vh={H}>
        <Svg><g><rect x={PX - 46} y={GG - 84} width={92} height={86} rx={8} fill="#8A6040" stroke={C.charcoal} strokeWidth={3} /><ellipse cx={PX} cy={GG - 84} rx={46} ry={12} fill="#C49A6C" stroke={C.charcoal} strokeWidth={3} /></g></Svg>
        <Pip x={PX} y={PY} scale={0.48} flip t={t} brow="up" gesture="point" mouth={0.8} />
      </Garden>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 130, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>"ACTUALLY..."</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
