// Sat 12 Dec Short (1080x1920, 38 s): "If Jungle Animals Had Jobs". Related main video: Jungle Job Day.
// Vertical montage: one job card per animal, each a big close-up with its job hat and one gag.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Coco} from '../cast/Coco';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Sweat} from '../upgrade';
import {Svg, Speed, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden, SN, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Table} from '../twoday/TwoDay';
import {Hat, setBoil} from '../jobs/JobsEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
const SEG = [
  {t: 0, title: 'IF ANIMALS HAD JOBS', who: 'pip'}, {t: 3.0, title: '✉️ MAIL CARRIER', who: 'zip'}, {t: 8.0, title: '🍲 CHEF', who: 'mango'}, {t: 12.8, title: '🌻 GARDENER', who: 'ellie'},
  {t: 17.8, title: '🦷 DENTIST', who: 'coco'}, {t: 22.6, title: '🌙 NIGHT GUARD', who: 'snooze'}, {t: 30.4, title: '📰 REPORTER', who: 'pip2'},
];
const X = {pip: 1000, zip: 900, mango: 900, ellie: 860, coco: 960};

const Scene: React.FC<{t: number; tc: number; pf: number; seg: number}> = ({t, tc, pf, seg}) => {
  const lt = t;
  const s0 = SEG[seg].t;
  const who = SEG[seg].who;
  const cam = shotAt([
    {from: 0, cx: 1000, cy: 820, z: 2.6, push: 0.05}, {from: 1.6, cx: 1000, cy: 800, z: 3.2},
    {from: 3.0, cx: 900, cy: 820, z: 3.0}, {from: 4.6, cx: 1150, cy: 800, z: 1.8, dx: 200}, {from: 6.4, cx: 1300, cy: 820, z: 2.6},
    {from: 8.0, cx: 960, cy: 820, z: 2.8, push: 0.05}, {from: 10.6, cx: 900, cy: 800, z: 3.4, push: 0.06},
    {from: 12.8, cx: 920, cy: 820, z: 2.6}, {from: 14.6, cx: 1100, cy: 800, z: 1.8},
    {from: 17.8, cx: 900, cy: 880, z: 3.0, push: 0.05}, {from: 20.4, cx: 700, cy: 860, z: 1.8},
    {from: 22.6, cx: SN.x + 20, cy: 640, z: 2.4}, {from: 26.4, cx: SN.x + 20, cy: 620, z: 3.2, push: 0.05},
    {from: 30.4, cx: 1000, cy: 820, z: 3.0, push: 0.05}, {from: 33.4, cx: 1000, cy: 800, z: 3.6, push: 0.06}, {from: 35.6, cx: 1000, cy: 760, z: 2.2},
  ], lt);
  const run = who === 'zip' && at(lt, 4.6, 7.6);
  return (
    <Garden t={t} cam={cam} vw={W} vh={H} eve={who === 'snooze' ? 1 : 0}>
      {who === 'snooze' && <div style={{position: 'absolute', left: -2500, top: -2000, width: 8000, height: 5000, background: 'rgba(14,22,50,0.5)'}} />}
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} noSun={who === 'snooze'} mouth={mouthOf('snooze', t, pf)} />
      {who === 'snooze' && <Hat kind="guard" x={SN.x + 70} y={SN.y - 40} s={0.8} rot={20} />}
      {(who === 'pip' || who === 'pip2') && <><Pip x={X.pip} y={GG - 60} scale={0.6} t={t} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={who === 'pip' ? 'wave' : 'point'} autoBlink />{who === 'pip2' && <Svg><g transform={`translate(${X.pip + 70} ${GG - 230}) rotate(-20)`}><rect x={-6} y={0} width={12} height={50} rx={4} fill="#2B2B2B" /><circle cx={0} cy={-8} r={15} fill="#9E9A8E" stroke={C.charcoal} strokeWidth={2.5} /></g></Svg>}</>}
      {who === 'zip' && <><Zip x={run ? lerp(X.zip, 1400, (lt - 4.6) / 3) : X.zip} y={GG} scale={0.62} t={tc} running={run} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={run ? undefined : 'thumbsUp'} earLag={run ? 30 : 0} autoBlink />
        <Hat kind="mail" x={(run ? lerp(X.zip, 1400, (lt - 4.6) / 3) : X.zip) + 70} y={GG - 168} s={1.0} rot={-10} />{run && <Speed x={lerp(X.zip, 1400, (lt - 4.6) / 3) - 40} y={GG - 80} dir={1} s={0.8} />}</>}
      {who === 'mango' && <><Table x={X.mango + 160} y={GG} w={240} /><Svg><path d={`M ${X.mango + 110} ${GG - 136} q 10 -24 22 0 q -10 6 -22 0 M ${X.mango + 150} ${GG - 136} q 10 -24 22 0 q -10 6 -22 0`} fill="#E8C95A" stroke={C.charcoal} strokeWidth={2} /></Svg>
        <Mango x={X.mango} y={GG} scale={0.64} t={tc} mouth={lt > 10.6 ? Math.abs(Math.sin(t * 12)) * 0.6 : mouthOf('mango', t, pf)} brow="happy" autoBlink /><Hat kind="chef" x={X.mango + 9} y={GG - 137} s={0.96} /></>}
      {who === 'ellie' && <><Svg><ellipse cx={X.ellie + 320} cy={GG + 10} rx={320 * iv(lt, [13.6, 15.6], [0.2, 1])} ry={40} fill="#4A7FA8" stroke={C.charcoal} strokeWidth={3} /></Svg>
        <Ellie x={X.ellie} y={GG} scale={0.55} t={tc} talking={talking('ellie', t)} brow="happy" gesture="point" autoBlink /><Hat kind="garden" x={X.ellie + 83} y={GG - 182} s={1.1} rot={-8} />
        {at(lt, 13.4, 16.6) && <Svg>{Array.from({length: 10}).map((_, i) => { const k = ((lt * 2.2 + i / 10) % 1); return <circle key={i} cx={lerp(X.ellie + 200, X.ellie + 560, k)} cy={GG - 120 - Math.sin(k * Math.PI) * 120 + k * 80} r={10} fill="#9CC3D5" />; })}</Svg>}</>}
      {who === 'coco' && <><Coco x={X.coco} y={GG} scale={0.55} flip t={tc} mood="shy" mouth={mouthOf('coco', t, pf) * 0.6} autoBlink /><Hat kind="dent" x={X.coco - 92} y={GG - 86} s={0.8} />
        {lt > 20.4 && <Zip x={lerp(X.coco - 300, X.coco - 900, (lt - 20.4) / 1.2)} y={GG} scale={0.5} flip t={tc} running shock={1} earLag={30} />}</>}
    </Garden>
  );
};

export const JobShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const seg = SEG.reduce((a, s, i) => (t >= s.t ? i : a), 0);
  const k = t - SEG[seg].t;
  const flash = k < 0.2 && seg > 0 ? 1 - k / 0.2 : 0;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} seg={seg} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', transform: `scale(${pop(t, SEG[seg].t, 0.35)}) rotate(${seg % 2 ? 2 : -2}deg)`}}>
        <span style={{display: 'inline-block', background: seg === 0 ? C.brick : C.mustard, color: seg === 0 ? '#FBF7EE' : C.charcoal, padding: '10px 30px', fontFamily: F, fontWeight: 800, fontSize: seg === 0 ? 84 : 72, border: `4px solid ${C.charcoal}`}}>{SEG[seg].title}</span>
      </div>
      {t > 35.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 380, textAlign: 'center', transform: `scale(${pop(t, 35.6, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 52, color: C.charcoal}}>Which job would YOU get? 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash * 0.5}} />}
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: Chef Mango with his hat, title in the middle band.
export const JobShortThumb: React.FC = () => {
  setBoil(0);
  const t = 2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Garden t={t} cam={{cx: 960, cy: 860, z: 3.2}} vw={W} vh={H}>
        <Table x={1060} y={GG} w={240} />
        <Mango x={900} y={GG} scale={0.64} t={t} brow="happy" mouth={0.6} gesture="thumbsUp" /><Hat kind="chef" x={909} y={GG - 137} s={0.96} />
      </Garden>
      <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 110, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>IF ANIMALS<br />HAD JOBS</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
