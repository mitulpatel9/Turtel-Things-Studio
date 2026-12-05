// Sat 5 Dec Short (1080x1920, 38 s): "Leafcutter Ants Are Actually Farmers". Related main video: Turtel Visits the Ant Farm.
// Reuses the garden + underground farm from ../ants/AntEpisode. Staged for vertical: big close-ups, ~21 shots.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Zip} from '../characters';
import {Mango} from '../props';
import {Pip} from '../props2';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {shotAt, Stars, Sweat} from '../upgrade';
import {Squash, jump, hops} from '../kit/motion';
import {Svg, Rot, Puff, Speed, Bang, lerp, at} from '../sneak/SneakEpisode';
import {Ant, AntG, FLY, GG, Garden, LEAVES, SaladBush, UG, setBoil} from '../ants/AntEpisode';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf} = makeTalk(words);
const HOLEX = 1160;
const pfil = (b: number) => `url(#paper${b})`;

const Scene: React.FC<{t: number; tc: number; pf: number; boil: number}> = ({t, tc, pf, boil}) => {
  const lt = t;
  const cam = shotAt([
    {from: 0, cx: 700, cy: 850, z: 2.8, push: 0.05}, {from: 1.6, cx: 560, cy: 880, z: 3.0}, {from: 2.6, cx: 740, cy: 900, z: 3.0}, {from: 4.0, cx: 830, cy: 960, z: 4.2},
    {from: 5.4, cx: 900, cy: 860, z: 2.4, dx: 240}, {from: 7.2, cx: HOLEX - 20, cy: 900, z: 3.4}, {from: 8.6, cx: 940, cy: 560, z: 1.0}, {from: 10.4, cx: 1090, cy: 640, z: 2.6},
    {from: 11.6, cx: 1250, cy: 700, z: 3.4}, {from: 13.2, cx: 780, cy: 680, z: 2.8}, {from: 14.8, cx: 1090, cy: 640, z: 2.6}, {from: 16.6, cx: 1000, cy: 650, z: 2.8, push: 0.05},
    {from: 19.2, cx: 340, cy: 830, z: 2.4}, {from: 21.2, cx: 1090, cy: 640, z: 2.6}, {from: 23.6, cx: 900, cy: 560, z: 1.0}, {from: 25.8, cx: 1000, cy: 650, z: 3.0, push: 0.05},
    {from: 27.8, cx: 960, cy: 660, z: 2.0}, {from: 29.4, cx: 960, cy: 640, z: 2.8, dx: -120}, {from: 32.6, cx: 1150, cy: 650, z: 2.6}, {from: 34.4, cx: 800, cy: 640, z: 2.2}, {from: 36.2, cx: 760, cy: 620, z: 3.0, push: 0.06},
  ], lt);
  if (lt < 8.6) {
    // garden: Mango follows the walking leaf to a little hole and dives in
    const ax = lt < 2.6 ? 600 : lt < 7.0 ? lerp(600, HOLEX, (lt - 2.6) / 4.4) : HOLEX;
    const mh = hops(lt, {speed: 2.6, h: 30});
    const mx = lt < 5.4 ? 760 : lt < 7.4 ? lerp(760, HOLEX - 120, (lt - 5.4) / 2.0) : HOLEX - 120;
    const dive = jump(lt, {t0: 7.6, dur: 0.6, from: [HOLEX - 120, GG], to: [HOLEX, GG + 40], h: 160, antic: 0.15});
    const m = lt < 7.6 ? {x: mx, y: GG + (at(lt, 5.4, 7.4) ? mh.y : 0), squash: at(lt, 5.4, 7.4) ? mh.squash : 0, air: false} : dive;
    const ms = 0.8 * (1 - iv(lt, [8.0, 8.3], [0, 1]));
    return (
      <Garden t={t} cam={cam} vw={W} vh={H}>
        <SaladBush x={560} y={GG} s={1.2} n={0} t={t} />
        <Svg><ellipse cx={HOLEX} cy={GG + 20} rx={56} ry={18} fill="#3A2416" stroke={C.charcoal} strokeWidth={3} /></Svg>
        {ms > 0.02 && <Squash x={m.x} y={m.y} amount={m.squash}>
          <Rot x={m.x} y={m.y - 60} deg={lt > 7.8 ? 160 : 0}>
            <Mango x={m.x} y={m.y} scale={ms} flip={lt < 2.4} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt < 2.6 ? 'sad' : lt < 5.6 ? 'up' : 'angry'} shock={lt < 1.6 ? 1 : 0} lookY={at(lt, 2.6, 7.4) ? 0.9 : 0} look={at(lt, 2.6, 7.4) ? 0.6 : 0} gesture={lt < 1.6 ? 'shrug' : at(lt, 5.8, 7.2) ? 'point' : undefined} autoBlink />
          </Rot>
        </Squash>}
        {lt < 1.6 && <Svg>{[0, 1].map((i) => <path key={i} d={`M ${720 + i * 34} ${GG - 150 + ((t * 140 + i * 40) % 90)} c 6 10 6 16 0 20 c -6 -4 -6 -10 0 -20 Z`} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</Svg>}
        {lt < 7.0 && <Ant x={ax} y={GG + 18} s={0.8} tc={tc} leaf={LEAVES[0]} />}
        {at(lt, 5.4, 7.4) && <Speed x={mx - 40} y={GG - 80} dir={1} s={0.6} />}
        {at(lt, 8.0, 8.6) && <Puff x={HOLEX} y={GG + 10} k={(lt - 8.0) / 0.6} color="#B5835A" />}
      </Garden>
    );
  }
  // underground farm
  const drop = jump(lt, {t0: 8.6, dur: 0.9, from: [1000, 200], to: [1000, FLY], h: -40});
  const lifted = lt > 28.4;
  const cx = lifted ? (lt < 35.6 ? lerp(1000, 780, (lt - 28.4) / 7.2) : 780) : 1000;
  const dump = jump(lt, {t0: 35.6, dur: 0.6, from: [780, FLY - 20], to: [770, FLY - 70], h: 120});
  const m = lt < 9.5 ? drop : lt < 35.6 ? {x: cx, y: FLY - (lifted ? 24 : 0), squash: 0, air: false} : dump;
  const pj = jump(lt, {t0: 9.4, dur: 0.9, from: [1000, 150], to: [1110, FLY], h: -30});
  const zj = jump(lt, {t0: 32.2, dur: 0.6, from: [980, 500], to: [1200, FLY], h: 60});
  const conv = iv(lt, [27.8, 28.4], [0, 1]);
  return (
    <UG t={t} tc={tc} cam={cam} vw={W} vh={H} shake={at(lt, 9.4, 9.7) || at(lt, 36.2, 36.7) ? Math.sin(t * 90) * 8 : 0}>
      <Squash x={m.x} y={m.y} amount={m.squash}>
        <Rot x={m.x} y={m.y - 40} deg={lifted && lt < 35.6 ? -80 : lt > 36.2 ? 0 : 0}>
          <Mango x={m.x} y={m.y} scale={0.5} flip={lt > 12.6 && lt < 16.4} t={tc} mouth={mouthOf('mango', t, pf)} brow={lt > 36 ? 'angry' : lifted ? 'worried' : at(lt, 16.6, 19.4) ? 'up' : at(lt, 25.8, 27.8) ? 'happy' : 'up'} shock={at(lt, 9.4, 10.6) || at(lt, 28.2, 31) || lt > 36.1 ? 1 : 0} gesture={gest(at(lt, 25.9, 27.4), 'shrug')} look={at(lt, 10.4, 16.4) ? 0.5 : 0} autoBlink />
        </Rot>
      </Squash>
      {at(lt, 9.4, 10.4) && <Stars x={1000} y={FLY - 130} t={t} r={36} />}
      {lifted && lt < 35.6 && <Svg><g filter={pfil(boil)}>{[-48, -16, 16, 48].map((o, i) => <AntG key={i} x={m.x + o} y={FLY + 4} s={0.5} tc={tc} flip seed={i} />)}</g></Svg>}
      {lt > 27.8 && !lifted && <Svg><g filter={pfil(boil)}>{[-1, 1].flatMap((d) => [0, 1].map((i) => <AntG key={d + '' + i} x={1000 + d * lerp(260 + i * 60, 40 + i * 30, conv)} y={FLY} s={0.5} tc={tc} flip={d > 0} seed={i * 3 + d} />))}</g></Svg>}
      {at(lt, 28.6, 31) && <Sweat x={m.x + 40} y={FLY - 140} t={t} s={0.8} />}
      {lt > 9.4 && <Squash x={pj.x} y={pj.y} amount={pj.squash}><Pip x={pj.x} y={pj.y} scale={0.4} flip t={t} flap={pj.air ? 1 : 0} mouth={mouthOf('pip', t, pf)} brow="happy" gesture={gest(at(lt, 10.6, 12) || at(lt, 13.4, 14.8) || at(lt, 21.4, 23), 'point')} autoBlink /></Squash>}
      {lt > 32.2 && <Squash x={zj.x} y={zj.y} amount={zj.squash}><Zip x={zj.x} y={zj.y} scale={0.42} flip t={tc} mouth={mouthOf('zip', t, pf)} brow="happy" gesture={gest(at(lt, 33, 34.6), 'point')} earLag={zj.air ? 30 : 0} autoBlink /></Squash>}
      {at(lt, 36.2, 37.2) && <Bang x={780} y={FLY - 230} k={(lt - 36.2) / 1.0} text="HEY!" />}
    </UG>
  );
};
const gest = (on: boolean, g: any) => (on ? g : undefined);

export const AntShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const boil = Math.floor(frame / 4) % 3;
  setBoil(boil);
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const fade = iv(t, [tl.duration - 0.3, tl.duration], [0, 1]);
  const flash = at(t, 8.6, 8.85) ? iv(t, [8.6, 8.85], [0.4, 0]) : 0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} tc={tc} pf={pf} boil={boil} />
      {t < 3.2 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 200, textAlign: 'center', transform: `scale(${pop(t, 0.1, 0.4)}) rotate(-2deg)`}}>
          <span style={{display: 'inline-block', background: C.mustard, padding: '12px 30px', fontFamily: F, fontWeight: 800, fontSize: 70, lineHeight: 1.15, color: C.charcoal}}>Ants don't eat leaves?! 🐜</span>
        </div>
      )}
      {t > 35.6 && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 220, textAlign: 'center', transform: `scale(${pop(t, 35.6, 0.4)}) rotate(2deg)`}}>
          <span style={{display: 'inline-block', background: C.cream, padding: '10px 26px', fontFamily: F, fontWeight: 800, fontSize: 58, color: C.charcoal}}>Tag a friend who'd steal your snack 😂</span>
        </div>
      )}
      <Captions t={t} font={F} words={words} top={1500} size={72} />
      <PaperTexture opacity={0.3} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      {fade > 0 && <AbsoluteFill style={{background: '#000', opacity: fade * 0.6}} />}
    </AbsoluteFill>
  );
};

// Vertical cover: Mango shocked in the fungus farm, ants with leaves. Face and text in the middle band (15%-70%).
export const AntShortThumb: React.FC = () => {
  setBoil(0);
  const t = 14;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <UG t={t} tc={t} cam={{cx: 1030, cy: 700, z: 3.4}} vw={W} vh={H}>
        <Mango x={975} y={FLY} scale={0.5} flip t={t} shock={1} brow="up" mouth={1} look={-0.6} />
        <Ant x={1105} y={FLY} s={1.0} tc={t} leaf={LEAVES[2]} flip still seed={2} />
      </UG>
      <div style={{position: 'absolute', left: 40, right: 40, top: 330, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 128, lineHeight: 1.05, padding: '10px 40px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>ANTS ARE FARMERS?!</span>
      </div>
      <PaperTexture opacity={0.3} />
      <Finish />
    </AbsoluteFill>
  );
};
