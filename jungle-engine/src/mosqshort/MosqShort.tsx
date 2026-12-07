// Thu 17 Dec Short (1080x1920, 38 s): "POV: The Villain's Plan Is Tiny". Related main video: Jungle Heroes vs the Mosquito King.
// The Mosquito King presents his evil plan on a tiny sign: one ankle... another ankle... the big toe. He charges Ellie's toenail and bounces off.
// Ends on "Behold! My NEXT evil plan!", which loops back to the start.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie} from '../props';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, TurtelFront, visemeAt} from '../upgrade';
import {Svg, Puff, Bang, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden} from '../ants/AntEpisode';
import {Cape} from '../power/PowerEpisode';
import {MangoJ} from '../training/TrainingEpisode';
import {Mosq, fly, setBoil} from '../mosquito/MosquitoEpisode';
import tl from './tl.json';

const W = 1080, H = 1920, KX = 1000;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);

const PlanSign: React.FC<{x: number; page: number}> = ({x, page}) => {
  const txt = ['PLAN', '1 ANKLE', '2 ANKLES', 'BIG TOE!', 'PLAN 2'][page];
  return (
    <Svg><g>
      <path d={`M ${x - 10} ${GG} L ${x + 10} ${GG - 150} M ${x + 110} ${GG} L ${x + 90} ${GG - 150}`} stroke="#6A4A30" strokeWidth={8} />
      <rect x={x - 20} y={GG - 230} width={140} height={100} rx={6} fill="#FBF7EE" stroke={C.charcoal} strokeWidth={4} />
      <text x={x + 50} y={GG - 168} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={page === 0 || page === 4 ? 34 : 24} fill={C.brick}>{txt}</text>
    </g></Svg>
  );
};

const Scene: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const page = lt < 5.8 ? 0 : lt < 11.2 ? 1 : lt < 20.4 ? 2 : lt < 35.0 ? 3 : 4;
  // King: on the pebble; charges Ellie's toe 22.8-25.0; bounces back; flies off 31.4; back on the pebble 35.0
  const k = lt < 22.8 ? {x: KX - 40, y: GG - 70, dir: 1} : fly(lt, [[22.8, KX - 40, GG - 70], [25.0, KX + 270, GG - 40], [25.4, KX + 120, GG - 160], [26.0, KX + 140, GG - 140], [31.4, KX + 140, GG - 140], [33.0, KX + 500, GG - 800], [34.4, KX + 400, GG - 600], [35.0, KX - 40, GG - 70]], lt > 22.8 ? 1 : 0);
  const cam = shotAt([
    {from: 0, cx: KX + 28, cy: GG - 120, z: 4.0, push: 0.05}, {from: 2.8, cx: KX - 200, cy: 820, z: 3.0}, {from: 5.8, cx: KX + 28, cy: GG - 120, z: 4.0, push: 0.06}, {from: 8.6, cx: KX, cy: 800, z: 2.2},
    {from: 9.4, cx: KX + 200, cy: GG - 380, z: 3.6}, {from: 11.2, cx: KX + 28, cy: GG - 120, z: 4.0, push: 0.06}, {from: 14.6, cx: KX + 300, cy: 720, z: 2.6}, {from: 17.2, cx: KX - 210, cy: GG - 380, z: 3.2, push: 0.05},
    {from: 20.4, cx: KX + 28, cy: GG - 120, z: 4.0, push: 0.06}, {from: 22.8, cx: KX + 150, cy: 860, z: 2.4}, {from: 25.0, cx: KX + 200, cy: GG - 110, z: 4.4}, {from: 25.8, cx: KX + 150, cy: GG - 150, z: 5.0, push: 0.05},
    {from: 29.4, cx: KX - 360, cy: 760, z: 3.0, push: 0.05}, {from: 31.4, cx: KX + 300, cy: GG - 450, z: 2.4}, {from: 33.9, cx: KX, cy: 800, z: 2.2}, {from: 35.0, cx: KX + 28, cy: GG - 120, z: 4.0, push: 0.05},
  ], lt);
  return (
    <Garden t={t} cam={cam} vw={W} vh={H} shake={at(lt, 25.0, 25.5) ? Math.sin(t * 90) * 8 : 0}>
      <Cape x={KX - 380} y={GG} s={0.99} t={t} />
      <TurtelFront x={KX - 380} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow={lt > 29 ? 'happy' : 'up'} smug={lt > 29.4 && lt < 34} autoBlink />
      <Zip x={KX - 210} y={GG} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow={lt > 9 ? 'up' : 'happy'} look={1} lookY={1} autoBlink />
      <MangoJ x={KX - 210 + 0} y={GG - 380} s={0.45} tc={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 17 ? 'worried' : 'up'} />
      <Ellie x={KX + 330} y={GG} scale={0.5} flip t={tc} talking={talking('ellie', t)} brow={lt > 25 ? 'happy' : 'worried'} lookY={1} autoBlink />
      <Pip x={KX + 200} y={GG - 420 + Math.sin(t * 4) * 8} scale={0.42} flip t={t} flap={1} mouth={mouthOf('pip', t, pf)} brow="up" lookY={1} autoBlink />
      <Svg><ellipse cx={KX - 40} cy={GG - 6} rx={46} ry={22} fill="#A59C8E" stroke={C.charcoal} strokeWidth={3} /></Svg>
      <PlanSign x={KX + 40} page={page} />
      <Mosq x={k.x} y={k.y} s={0.7} t={tc} mouth={mouthOf('king', t, pf)} flip={lt > 25.4 && lt < 35} angry={lt > 25.8 && lt < 31.4} shock={at(lt, 25.0, 25.8) ? 1 : 0} bent={lt > 25.0 && lt < 35} />
      {at(lt, 22.8, 25.0) && <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${k.x - 90 - i * 30} ${k.y - 20 + i * 18} l -70 0`} stroke="#FBF7EE" strokeWidth={6} strokeLinecap="round" />)}</Svg>}
      {at(lt, 25.0, 25.9) && <Bang x={KX + 270} y={GG - 240} k={(lt - 25.0) / 0.9} text="BOING!" />}
      {lt > 25.4 && lt < 31.4 && <Stars x={k.x} y={k.y - 70} t={t} />}
      {at(lt, 35.0, 35.6) && <Puff x={KX - 40} y={GG - 30} k={(lt - 35) / 0.6} r={30} />}
    </Garden>
  );
};

export const MosqShort: React.FC = () => {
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
      {t < 2.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 260, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.brick, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: '#FBF7EE'}}>POV: the villain's plan is tiny 🦟</span>
        </div>
      )}
      {t > 31.6 && t < 34.8 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 480, textAlign: 'center', transform: `scale(${pop(t, 31.6, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>Tag a friend with a tiny plan 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

export const MosqShortThumb: React.FC = () => {
  setBoil(0);
  const t = 3;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: KX + 30, cy: GG - 110, z: 3.2}} vw={W} vh={H}>
        <Svg><ellipse cx={KX - 40} cy={GG - 6} rx={46} ry={22} fill="#A59C8E" stroke={C.charcoal} strokeWidth={3} /></Svg>
        <PlanSign x={KX + 40} page={3} />
        <Mosq x={KX - 40} y={GG - 90} s={1.3} t={0.05} mouth={0.6} angry />
      </Garden>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 100, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>HIS EVIL<br />PLAN?! 🦟</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
