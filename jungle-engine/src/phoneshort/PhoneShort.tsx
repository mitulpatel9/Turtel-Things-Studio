// Mon 7 Dec Short (1080x1920, 38 s): "Jungle Animals as Phone Notifications". Related main video: Pip Gets Her First Phone.
// A giant paper phone fills the frame; its screen is a window into the jungle. Each animal is one notification.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, TurtelFront, visemeAt} from '../upgrade';
import {hops} from '../kit/motion';
import {Svg, Bang, lerp, at} from '../sneak/SneakEpisode';
import {GG, Garden, SN, SnoozeTree, TRX} from '../ants/AntEpisode';
import {Table} from '../twoday/TwoDay';
import {setBoil} from '../phone/PhoneEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const SX = 170, SY = 300, SW = 740, SH = 1080; // phone screen rect
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
const gest = (on: boolean, g: any) => (on ? g : undefined);
const SEG: {t: number; icon: string; app: string; text: (lt: number) => string}[] = [
  {t: 0, icon: '🔔', app: 'Jungle Phone', text: () => 'You have 6 new notifications'},
  {t: 3.2, icon: '🐰', app: 'Zip', text: (lt) => `${Math.min(47, Math.max(1, Math.floor((lt - 3.2) * 12)))} new messages`},
  {t: 8.4, icon: '🦥', app: 'Snooze', text: () => 'Reminder: (from last week)'},
  {t: 14.4, icon: '🐵', app: 'Mango Delivery', text: (lt) => (lt < 16.6 ? 'Your snack has arrived 🍌' : 'Your snack has been eaten 🍌')},
  {t: 19.6, icon: '🐘', app: 'Ellie', text: () => 'Incoming call · LOUD MODE 🔊'},
  {t: 25.0, icon: '🐢', app: 'Turtel OS', text: (lt) => `Update installing… ${Math.min(3, Math.floor((lt - 25) / 1.6) + 1)}%`},
  {t: 30.0, icon: '🦜', app: 'Pip', text: (lt) => (lt < 34.2 ? 'Ring ring! Ding! Buzz!' : '…that one was me')},
];

const World: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: 1080, cy: 700, z: 1.5}, {from: 1.6, cx: 1060, cy: 760, z: 2.6, push: 0.05},
    {from: 3.2, cx: 860, cy: 800, z: 2.4}, {from: 5.6, cx: 860, cy: 820, z: 3.0, push: 0.05},
    {from: 8.4, cx: SN.x + 20, cy: 500, z: 2.4}, {from: 11.0, cx: SN.x + 40, cy: 500, z: 3.0, push: 0.04},
    {from: 14.4, cx: 1080, cy: 800, z: 2.4}, {from: 16.6, cx: 1140, cy: 780, z: 3.0, push: 0.06},
    {from: 19.6, cx: 1220, cy: 740, z: 2.0}, {from: 21.6, cx: 1240, cy: 720, z: 2.4, push: 0.07},
    {from: 25.0, cx: 740, cy: 790, z: 2.6, push: 0.02}, {from: 27.8, cx: 740, cy: 760, z: 3.2},
    {from: 30.0, cx: 1060, cy: 760, z: 2.6}, {from: 32.4, cx: 1060, cy: 740, z: 3.2, push: 0.05}, {from: 34.2, cx: 1060, cy: 740, z: 3.6, push: 0.06},
  ], lt);
  const seg = SEG.reduce((a, s, i) => (lt >= s.t ? i : a), 0);
  const zh = hops(lt, {speed: 3.4, h: 34});
  const trumpet = at(lt, 21.6, 23.2);
  return (
    <Garden t={t} cam={cam} vw={SW} vh={SH} shake={trumpet ? Math.sin(t * 80) * 10 : 0}>
      <SnoozeTree x={TRX} t={t} tc={tc} dens={0.45} mouth={mouthOf('snooze', t, pf)} awake={at(lt, 8.4, 13) ? 0.4 : 0} />
      {(seg === 0 || seg === 6) && <Table x={1100} y={GG} w={240} />}
      {(seg === 0 || seg === 6) && <Pip x={1060} y={GG - 136} scale={0.44} t={t} mouth={mouthOf('pip', t, pf)} brow={lt > 34 ? 'up' : 'happy'} flap={at(lt, 30.2, 33) ? 1 : 0} gesture={gest(at(lt, 34.4, 36), 'shrug') ?? gest(at(lt, 0.4, 2.4), 'wave')} autoBlink />}
      {seg === 1 && <Zip x={860} y={GG + zh.y} scale={0.56} t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(Math.floor(lt * 3) % 2 === 0, 'wave')} earLag={zh.y < -10 ? 30 : 0} autoBlink />}
      {seg === 3 && <><Mango x={1120} y={GG} scale={0.6} t={tc} mouth={lt > 16.6 && lt < 17.6 ? Math.abs(Math.sin(t * 12)) : mouthOf('mango', t, pf)} brow={lt > 16.6 ? 'happy' : 'up'} gesture={gest(at(lt, 14.6, 16.4), 'point')} autoBlink />
        {lt < 16.6 && <Svg><path d="M 1190 900 Q 1230 860 1250 900 Q 1230 920 1190 900 Z" fill="#E8C95A" stroke={C.charcoal} strokeWidth={3} /></Svg>}</>}
      {seg === 4 && <><Ellie x={1200} y={GG} scale={0.55} t={tc} talking={talking('ellie', t)} brow={trumpet ? 'angry' : 'happy'} gesture={gest(trumpet, 'wave')} earFlap={trumpet ? 1 : 0} autoBlink />
        {trumpet && <Bang x={1240} y={780} k={(lt - 21.6) / 1.6} text="PAWOO!" />}</>}
      {seg === 5 && <><TurtelFront x={740} y={GG} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} brow="happy" blink={lt > 28 ? true : undefined} autoBlink />
        <div style={{position: 'absolute', left: 640, top: GG - 300, width: 200, height: 22, border: `3px solid ${C.charcoal}`, borderRadius: 8, background: '#FBF7EE'}}><div style={{width: `${Math.min(3, (lt - 25) * 0.6)}%`, height: '100%', background: '#9BC48A'}} /></div></>}
      {seg === 2 && lt > 9 && <Svg>{[0, 1, 2].map((i) => { const k = (lt * 0.6 + i / 3) % 1; return <text key={i} x={SN.x + 70 + k * 60} y={SN.y - 40 - k * 100} fontSize={34 + k * 20} fontFamily={F} fontWeight={800} fill="#C9D6E8" stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={1 - k}>z</text>; })}</Svg>}
      {seg === 6 && lt < 34 && <Svg>{[0, 1, 2].map((i) => <text key={i} x={1120 + i * 40} y={GG - 330 - i * 24} fontFamily={F} fontWeight={800} fontSize={44} fill={C.mustard} stroke={C.charcoal} strokeWidth={2} paintOrder="stroke" opacity={Math.abs(Math.sin(lt * 8 + i))}>♪</text>)}</Svg>}
    </Garden>
  );
};

const Card: React.FC<{icon: string; app: string; text: string; k: number; y: number; dim?: boolean}> = ({icon, app, text, k, y, dim}) => (
  <div style={{position: 'absolute', left: SX + 24, width: SW - 48, top: SY + y - (1 - Math.min(1, k)) * 120, opacity: Math.min(1, k * 2) * (dim ? 0.75 : 1), transform: `scale(${dim ? 0.94 : 1})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(251,247,238,0.96)', border: `3px solid ${C.charcoal}`, borderRadius: 26, padding: '14px 20px', boxShadow: '5px 5px 0 rgba(43,43,43,0.25)'}}>
      <div style={{fontSize: 58, lineHeight: 1}}>{icon}</div>
      <div style={{fontFamily: F, color: C.charcoal}}><div style={{fontWeight: 800, fontSize: 30, opacity: 0.7}}>{app} · now</div><div style={{fontWeight: 800, fontSize: 38, lineHeight: 1.1}}>{text}</div></div>
    </div>
  </div>
);

export const PhoneShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  setBoil(Math.floor(frame / 4) % 3);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const seg = SEG.reduce((a, s, i) => (t >= s.t ? i : a), 0);
  const cur = SEG[seg], prev = seg > 0 ? SEG[seg - 1] : null;
  const k = iv(t, [cur.t, cur.t + 0.35], [0, 1]);
  const shake = at(t, 21.6, 23.2) ? Math.sin(t * 70) * 14 : at(t, 30.2, 33) ? Math.sin(t * 50) * 6 : 0;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #CFE3C0 0%, #9BC48A 70%)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translate(${shake}px, 0) rotate(${shake * 0.15}deg)`, transformOrigin: '540px 840px'}}>
        <div style={{position: 'absolute', left: SX - 34, top: SY - 90, width: SW + 68, height: SH + 180, background: '#2B2B2B', borderRadius: 90, boxShadow: '14px 14px 0 rgba(43,43,43,0.25)'}} />
        <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, overflow: 'hidden', borderRadius: 50, background: C.cream}}>
          <World t={t} tc={tc} pf={pf} />
          <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: 70, background: 'rgba(43,43,43,0.25)'}} />
        </div>
        <div style={{position: 'absolute', left: SX + 30, top: SY + 14, fontFamily: F, fontWeight: 800, fontSize: 34, color: '#FBF7EE'}}>9:41</div>
        <div style={{position: 'absolute', left: SX + SW - 120, top: SY + 14, fontFamily: F, fontWeight: 800, fontSize: 30, color: '#FBF7EE'}}>{seg === 5 ? '🔋 3%' : '🔋 99%'}</div>
        <div style={{position: 'absolute', left: SX + SW / 2 - 90, top: SY - 58, width: 180, height: 26, background: '#1a1a1a', borderRadius: 13}} />
        <div style={{position: 'absolute', left: SX + SW / 2 - 110, top: SY + SH + 46, width: 220, height: 12, background: '#555', borderRadius: 6}} />
        {prev && <Card icon={prev.icon} app={prev.app} text={prev.text(t)} k={1} y={210} dim />}
        <Card icon={cur.icon} app={cur.app} text={cur.text(t)} k={k} y={90} />
      </div>
      {t > 35.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 150, textAlign: 'center', transform: `scale(${pop(t, 35.6, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 52, color: C.charcoal}}>Which one is YOUR phone? 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1540} size={70} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: the giant phone with Zip's 47 messages and Zip hopping on screen.
export const PhoneShortThumb: React.FC = () => {
  setBoil(0);
  const t = 7.2;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #CFE3C0 0%, #9BC48A 70%)'}} />
      <div style={{position: 'absolute', left: SX - 34, top: SY - 90, width: SW + 68, height: SH + 180, background: '#2B2B2B', borderRadius: 90}} />
      <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, overflow: 'hidden', borderRadius: 50, background: C.cream}}>
        <Garden t={t} cam={{cx: 860, cy: 860, z: 3.2}} vw={SW} vh={SH}>
          <Zip x={860} y={GG - 30} scale={0.56} t={t} shock={1} mouth={1} brow="happy" earLag={30} />
        </Garden>
      </div>
      <Card icon="🐰" app="Zip" text="47 new messages" k={1} y={90} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1130, textAlign: 'center'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 104, lineHeight: 1.05, padding: '8px 36px', transform: 'rotate(-3deg)', textShadow: '4px 4px 0 #2B2B2B'}}>IF ANIMALS<br />WERE PHONES</span></div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
