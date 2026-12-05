// Sun 13 Dec Short (1080x1920, 38 s): "The Twist: Leo Was Sleepwalking". Related main video: Who Ate the Last Mango?
// Vertical night-camera footage: Leo sleepwalks to the table and eats the golden mango.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Leo} from '../cast/Leo';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt} from '../upgrade';
import {lerp, at, Bang} from '../sneak/SneakEpisode';
import {GG, Garden, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Table} from '../twoday/TwoDay';
import {GoldMango, setBoil} from '../mystery/MysteryEpisode';
import tl from './tl.json';

const W = 1080, H = 1920, TBX = 1000;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: TBX, cy: 780, z: 2.2}, {from: 2.4, cx: TBX, cy: 840, z: 3.2, push: 0.04}, {from: 4.0, cx: 600, cy: 800, z: 2.0, dx: 200}, {from: 7.4, cx: 700, cy: 760, z: 2.6},
    {from: 9.6, cx: 760, cy: 720, z: 3.2, push: 0.05}, {from: 13.2, cx: 840, cy: 700, z: 3.6, push: 0.06}, {from: 16.8, cx: 900, cy: 760, z: 2.6}, {from: 19.4, cx: TBX - 40, cy: 820, z: 3.4, push: 0.06},
    {from: 23.0, cx: TBX, cy: 780, z: 2.2}, {from: 25.4, cx: 900, cy: 720, z: 3.4, push: 0.06}, {from: 30.4, cx: 900, cy: 760, z: 2.4}, {from: 32.6, cx: TBX, cy: 780, z: 2.0},
  ], lt);
  const lx = lt < 4.0 ? -400 : lt < 19.4 ? lerp(-300, 860, (lt - 4.0) / 15.4) : 860;
  const eat = iv(lt, [20.0, 22.0], [0, 1]);
  return (
    <Garden t={t} cam={cam} vw={W} vh={H}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun />
      <Table x={TBX} y={GG} w={260} />
      {eat < 1 && <GoldMango x={TBX} y={GG - 130} s={1} bite={eat} />}
      <Leo x={lx} y={GG} scale={0.6} t={tc} mouth={lt > 20 && lt < 22.4 ? Math.abs(Math.sin(t * 12)) * 0.8 : mouthOf('leo', t, pf)} blink gesture={lt < 19.4 ? 'point' : undefined} />
      {at(lt, 22.4, 23.8) && <Bang x={TBX - 80} y={GG - 420} k={(lt - 22.4) / 1.4} text="GULP." />}
    </Garden>
  );
};

export const MystShort: React.FC = () => {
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
      <AbsoluteFill style={{background: 'rgba(30,70,40,0.55)', mixBlendMode: 'multiply'}} />
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)'}} />
      <div style={{position: 'absolute', left: 60, top: 140, fontFamily: F, fontWeight: 800, fontSize: 52, color: '#FBF7EE'}}><span style={{color: C.brick, opacity: Math.floor(t * 2) % 2 ? 1 : 0.2}}>●</span> REC  02:{String(14 + Math.floor(t / 10)).padStart(2, '0')} AM</div>
      {t < 3.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 300, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 62, lineHeight: 1.15, color: C.charcoal}}>Who ate the golden mango? 🥭🔍</span>
        </div>
      )}
      {t > 35.4 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 300, textAlign: 'center', transform: `scale(${pop(t, 35.4, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 54, color: C.charcoal}}>Tag your midnight snacker 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

export const MystShortThumb: React.FC = () => {
  setBoil(0);
  const t = 18;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 900, cy: 760, z: 3.0}} vw={W} vh={H}>
        <Table x={TBX} y={GG} w={260} />
        <GoldMango x={TBX} y={GG - 130} s={1} />
        <Leo x={820} y={GG} scale={0.6} t={t} blink gesture="point" />
      </Garden>
      <AbsoluteFill style={{background: 'rgba(30,70,40,0.5)', mixBlendMode: 'multiply'}} />
      <div style={{position: 'absolute', left: 60, top: 220, fontFamily: F, fontWeight: 800, fontSize: 56, color: '#FBF7EE'}}><span style={{color: C.brick}}>●</span> REC 02:14 AM</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 104, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>CAUGHT ON<br />CAMERA 😱</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
