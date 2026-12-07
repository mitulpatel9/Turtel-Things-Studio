// Wed 16 Dec Short (1080x1920, 38 s): "Mango Tries a Superhero Landing". Related main video: Superhero Training Day.
// Take one: face. Take two: bush. Take three: Zip. Take four: PERFECT... then the branch falls. Loops to "Take five?".
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars} from '../upgrade';
import {Squash, jump} from '../kit/motion';
import {Svg, Puff, Bang, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden} from '../ants/AntEpisode';
import {BushT, JumpTree, MangoJ, setBoil} from '../training/TrainingEpisode';
import tl from './tl.json';

const W = 1080, H = 1920, TREEX = 700, BY = GG - 420, TOPX = 850, LX = 1000;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
const gest = (on: boolean, g: any) => (on ? g : undefined);

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const takes = [{t0: 2.4, dur: 1.0, to: [LX, GG + 20]}, {t0: 8.6, dur: 1.2, to: [LX + 40, GG - 80]}, {t0: 14.8, dur: 1.2, to: [LX + 120, GG - 100]}, {t0: 22.0, dur: 1.4, to: [LX, GG]}];
  const idx = lt < 7.0 ? 0 : lt < 13.0 ? 1 : lt < 20.4 ? 2 : 3;
  const tk = takes[idx];
  const climbBack = idx > 0 && lt < tk.t0 - 0.6;
  const j = jump(lt, {t0: tk.t0, dur: tk.dur, from: [TOPX, BY], to: tk.to as [number, number], h: 220});
  const landed = lt > tk.t0 + tk.dur;
  const fall = iv(lt, [30.4, 31.0], [0, 1]);
  const bush = idx === 1 || (lt > 9.8 && lt < 13.0);
  const onZip = idx === 2 && landed;
  const cam = shotAt([
    {from: 0, cx: TOPX, cy: BY + 40, z: 2.8, push: 0.04}, {from: 2.4, cx: 900, cy: 640, z: 1.6}, {from: 3.4, cx: LX, cy: 860, z: 3.0, push: 0.06}, {from: 5.0, cx: LX - 200, cy: 800, z: 2.6},
    {from: 7.0, cx: TOPX, cy: BY + 40, z: 2.8}, {from: 9.8, cx: LX, cy: 800, z: 2.6, push: 0.05}, {from: 11.0, cx: LX + 80, cy: 760, z: 3.0}, {from: 13.0, cx: TOPX, cy: BY + 40, z: 2.8},
    {from: 16.0, cx: LX + 120, cy: 840, z: 3.0, push: 0.06}, {from: 20.4, cx: TOPX, cy: BY + 40, z: 2.8, push: 0.04}, {from: 22.0, cx: 900, cy: 640, z: 1.6}, {from: 23.4, cx: LX, cy: 820, z: 3.2, push: 0.07},
    {from: 25.0, cx: LX + 160, cy: 760, z: 2.4}, {from: 28.4, cx: LX, cy: 820, z: 3.2, push: 0.05}, {from: 30.4, cx: LX, cy: 700, z: 1.9}, {from: 31.6, cx: LX, cy: 860, z: 3.4, push: 0.07}, {from: 35.4, cx: LX - 100, cy: 800, z: 3.0, push: 0.05},
  ], lt);
  const zx = LX - 190;
  return (
    <Garden t={t} cam={cam} vw={W} vh={H} shake={(at(lt, 3.4, 3.9) || at(lt, 31.0, 31.6)) ? Math.sin(t * 90) * 8 : 0}>
      {lt < 30.4 ? <JumpTree x={TREEX} by={BY} /> : <Svg><g><rect x={TREEX - 45} y={GG - 760} width={90} height={760} fill="#6A4A30" stroke={C.charcoal} strokeWidth={4} /></g></Svg>}
      {bush && <BushT x={LX + 40} s={0.9} shake={at(lt, 9.8, 10.8) ? Math.sin(t * 60) * 12 : 0} />}
      {onZip ? <Squash x={LX + 120} y={GG} amount={0.4}><Zip x={LX + 120} y={GG} scale={0.56} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="angry" shock={1} autoBlink /></Squash>
        : <Zip x={idx === 2 ? LX + 120 : zx} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 34 ? 'angry' : 'up'} flip={idx === 2} shock={at(lt, 3.4, 5) ? 1 : 0} autoBlink />}
      {onZip && <Stars x={LX + 120} y={GG - 200} t={t} />}
      {idx === 0 && landed ? <><MangoJ x={LX} y={GG + 20} rot={-95} tc={tc} brow="sad" /><Stars x={LX + 40} y={GG - 120} t={t} /></>
        : idx === 1 && landed ? <Svg><g><path d={`M ${LX + 30} ${GG - 230} q -20 -40 -50 -40 M ${LX + 50} ${GG - 230} q 20 -40 50 -40`} stroke="#8A6040" strokeWidth={14} strokeLinecap="round" fill="none" /></g></Svg>
        : <MangoJ x={climbBack ? TOPX : j.x} y={climbBack ? BY : j.y} sq={lt > 31 ? 0.45 : j.squash} rot={j.air ? (lt - tk.t0) * -120 : 0} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 31 ? 'sad' : 'happy'} gesture={gest(idx === 3 && landed && lt < 30.4, 'thumbsUp')} />}
      {at(lt, 23.4, 25) && <Svg>{[0, 1, 2, 3, 4].map((i) => <text key={i} x={LX - 140 + i * 70} y={GG - 300 - (i % 2) * 30} fontSize={44} fill={C.mustard} stroke={C.charcoal} strokeWidth={1.5} paintOrder="stroke">✦</text>)}</Svg>}
      {lt >= 30.4 && <Svg><path d={`M ${TREEX + 200} ${lerp(BY, GG - 110, fall)} L ${TREEX + 460} ${lerp(BY - 10, GG - 115, fall)}`} stroke="#6A4A30" strokeWidth={30} strokeLinecap="round" /></Svg>}
      {lt > 31 && <Stars x={LX} y={GG - 260} t={t} />}
      {at(lt, 31.0, 32.0) && <Bang x={LX} y={GG - 420} k={(lt - 31.0) / 1.0} text="BONK!" />}
      {(at(lt, 3.4, 4.0) || at(lt, 23.4, 24.0)) && <Puff x={LX} y={GG} k={((lt - (lt < 10 ? 3.4 : 23.4)) / 0.6)} r={50} />}
      <Pip x={LX + 260} y={GG - 380 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="happy" autoBlink />
    </Garden>
  );
};

export const TrainShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  const take = t < 7 ? 1 : t < 13 ? 2 : t < 20.4 ? 3 : t < 32.8 ? 4 : 5;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} />
      <div style={{position: 'absolute', left: 50, top: 220, fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}><span style={{background: '#FBF7EE', padding: '6px 20px', border: `4px solid ${C.charcoal}`}}>🎬 TAKE {take}</span></div>
      {t < 2.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 340, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.brick, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 62, lineHeight: 1.15, color: '#FBF7EE'}}>Superhero landing attempt 🦸</span>
        </div>
      )}
      {t > 36.0 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 340, textAlign: 'center', transform: `scale(${pop(t, 36.0, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>Tag a friend who never gives up 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

export const TrainShortThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: LX + 60, cy: 760, z: 3.2}} vw={W} vh={H}>
        <Zip x={LX + 140} y={GG} scale={0.56} flip t={t} brow="up" shock={1} look={1} lookY={-1} />
        <MangoJ x={LX + 10} y={GG - 200} rot={-20} tc={t} brow="happy" shock={1} gesture="point" />
        <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${LX + 120 + i * 30} ${GG - 330 + i * 50} l 120 -60`} stroke="#FBF7EE" strokeWidth={9} strokeLinecap="round" />)}</Svg>
      </Garden>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 104, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>HERO<br />LANDING?!</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
