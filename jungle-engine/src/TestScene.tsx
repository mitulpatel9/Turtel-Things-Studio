import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, Solid, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont} from '@remotion/google-fonts/BricolageGrotesque';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from './paper';
import {Turtel, Zip} from './characters';
import {Foreground, JungleMorning} from './jungle';
import {Captions} from './Captions';
import {speaking, T} from './timeline';

const {fontFamily} = loadFont('normal', {weights: ['700', '800'], subsets: ['latin']});
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const iv = (t: number, a: number[], b: number[], easing?: (n: number) => number) => interpolate(t, a, b, {...clamp, easing});
const outE = Easing.bezier(0.16, 1, 0.3, 1);
const springE = Easing.spring({damping: 11});

const LeakOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity: Math.sin(Math.PI * interpolate(frame, [0, durationInFrames - 1], [0, 1], clamp)),
      background: `radial-gradient(ellipse at ${30 + frame * 2}% 40%, rgba(255,190,90,0.95) 0%, rgba(255,120,60,0.55) 35%, rgba(255,80,40,0) 70%)`}} />
  );
};

const JungleShot: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const camX = iv(t, [0, T.leak], [40, -110]);
  const zoom = iv(t, [0, T.leak], [1, 1.06]);
  const land = T.zipIn[1];
  const shake = t > land && t < land + 0.25 ? Math.sin(t * 90) * 6 * (1 - (t - land) / 0.25) : 0;

  // Turtel
  let tx = iv(tc, T.walkIn, [-380, 600], outE);
  let walking = tc > T.walkIn[0] && tc < T.walkIn[1] - 0.15;
  if (tc > T.walkOut) { tx = 600 + (tc - T.walkOut) * 120; walking = true; }
  const surprised = iv(t, [T.zipIn[0] + 0.1, T.zipIn[0] + 0.3, 11.8, 12.3], [0, 1, 1, 0]);
  const hop = t > T.zipIn[0] + 0.1 && t < T.zipIn[0] + 0.5 ? Math.sin(((t - T.zipIn[0] - 0.1) / 0.4) * Math.PI) * 45 : 0;
  const squash = t > T.zipIn[0] + 0.5 && t < T.zipIn[0] + 0.7 ? 1 - (t - T.zipIn[0] - 0.5) / 0.2 : 0;
  const wave = iv(t, [1.85, 2.15, 3.7, 4.0], [0, 1, 1, 0]);
  const tTalk = speaking('turtel', t);
  const mouth = tTalk ? 0.35 + 0.65 * Math.abs(Math.sin(pf * 1.37)) : 0;
  const blink = !tTalk && surprised < 0.1 && tc % 3.3 < 0.1;

  // Zip
  let zx = -600, zFlip = false, zRun = false, zVisible = false;
  if (t >= T.zipIn[0] && t < T.zipOut[0]) {
    zVisible = true;
    zx = iv(t, T.zipIn, [-450, 1480], Easing.bezier(0.25, 0.9, 0.3, 1));
    zRun = t < T.zipIn[1] - 0.06;
    zFlip = !zRun;
  } else if (t >= T.zipOut[0] && t < T.zipOut[1] + 0.1) {
    zVisible = true;
    zx = iv(t, T.zipOut, [1480, 2500], Easing.in(Easing.cubic));
    zRun = true;
  }
  const zMouth = speaking('zip', t) ? 0.3 + 0.7 * Math.abs(Math.sin(pf * 1.6)) : 0;

  return (
    <AbsoluteFill style={{transform: `scale(${zoom}) translateY(${shake}px)`}}>
      <JungleMorning camX={camX} t={t} />
      <AbsoluteFill style={{transform: `translateX(${camX}px)`}}>
        {zVisible && zRun && [3, 2, 1].map((k) => (
          <Zip key={k} x={zx - k * 85} y={850} scale={0.82} t={t} running ghost={0.12 * (4 - k)} />
        ))}
        <Turtel x={tx} y={850 - hop} scale={1.1} stepFrame={pf / 2} walking={walking} mouth={mouth} blink={blink} surprised={surprised} wave={wave} squash={squash} t={tc} />
        {zVisible && <Zip x={zx} y={850} scale={0.82} flip={zFlip} running={zRun} t={t} mouth={zMouth} />}
        {t > land && t < land + 0.8 && [0, 1, 2, 3].map((i) => {
          const k = (t - land) / 0.8;
          return <div key={i} style={{position: 'absolute', left: 1480 + (i - 1.5) * 70 * (0.5 + k), top: 830 - k * 40 - i * 6, width: 50 + k * 60, height: 50 + k * 60, borderRadius: '50%', background: '#EADFC4', opacity: 0.8 * (1 - k), transform: 'translate(-50%,-50%)'}} />;
        })}
      </AbsoluteFill>
      <Foreground camX={camX} t={t} />
    </AbsoluteFill>
  );
};

const Tag: React.FC<{label: string; color: string; t: number; t0: number; rot: number}> = ({label, color, t, t0, rot}) => {
  const s = iv(t, [t0, t0 + 0.45], [0, 1], springE);
  const boil = useBoil();
  return (
    <div style={{transform: `scale(${s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 3), background: color, color: C.charcoal, fontFamily, fontWeight: 800, fontSize: 44, padding: '12px 34px', borderRadius: 6, filter: `url(#paper${boil})`}}>
      {label}
    </div>
  );
};

const CardShot: React.FC<{t: number; tc: number; pf: number}> = ({t, tc, pf}) => {
  const lt = t - T.card;
  const s = iv(lt, [0.1, 0.7], [0, 1], springE);
  const boil = useBoil();
  const tags: [string, string][] = [['Stories', C.mustard], ['Songs', '#E58FA0'], ['Adventures', '#8DBF7A'], ['Life Theories', '#F3E9D2'], ['Jungle News', '#9CC3D5']];
  return (
    <AbsoluteFill style={{background: C.ink}}>
      {/* stars cut from paper */}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[[200, 140], [460, 260], [820, 110], [1240, 200], [1620, 130], [1780, 320], [120, 420], [1500, 470]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4 + (i % 3) * 2} fill="#F3E9D2" opacity={0.5 + 0.4 * Math.abs(Math.sin(tc * 2 + i))} />
        ))}
        <g filter={`url(#paperBig${boil})`}><circle cx={1760} cy={130} r={60} fill="#F3E9D2" /><circle cx={1786} cy={115} r={52} fill={C.ink} /></g>
        <g filter={`url(#paperBig${boil})`}><path d="M -50 900 Q 500 840 960 880 T 2000 860 L 2000 1200 L -50 1200 Z" fill="#2E4A3E" /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `scale(${s}) rotate(-3deg)`, position: 'relative'}}>
          <div style={{background: C.cream, padding: '30px 70px 36px', fontFamily, fontWeight: 800, fontSize: 116, color: C.charcoal, letterSpacing: -2, filter: `url(#paper${boil})`}}>
            TURTEL THINGS <span style={{color: C.leaf}}>STUDIO</span>
          </div>
          <div style={{position: 'absolute', left: -30, top: -18, width: 130, height: 44, background: 'rgba(233,180,76,0.85)', transform: 'rotate(-28deg)'}} />
          <div style={{position: 'absolute', right: -30, bottom: -14, width: 130, height: 44, background: 'rgba(233,180,76,0.85)', transform: 'rotate(-28deg)'}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 26}}>
        {tags.map(([l, c], i) => <Tag key={l} label={l} color={c} t={lt} t0={0.8 + i * 0.12} rot={(i % 2 ? 2 : -2.5)} />)}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 610, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 46, color: C.mustard, opacity: iv(lt, [1.7, 2.1], [0, 1]), transform: `translateY(${iv(lt, [1.7, 2.1], [20, 0], outE)}px)`}}>
        New videos every day
      </div>
      <Turtel x={iv(lt, [0.2, 1.0], [-200, 330], outE)} y={930} scale={0.85} glasses wave={iv(lt, [1.2, 1.5], [0, 1])} t={tc} stepFrame={pf / 2} walking={lt < 0.9} />
      <Zip x={iv(lt, [0.4, 0.9], [2200, 1600], outE)} y={925} scale={0.75} flip t={tc} running={lt < 0.85} />
    </AbsoluteFill>
  );
};

export const TestScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;      // characters animate on 2s (15 fps), camera stays at 30 fps
  const tc = pf / fps;
  const fade = Math.max(iv(t, [0, 0.5], [1, 0]), iv(t, [T.end - 0.8, T.end], [0, 1]));
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      {t < T.card ? <JungleShot t={t} tc={tc} pf={pf} /> : <CardShot t={t} tc={tc} pf={pf} />}
      {t < T.card && <Captions t={t} font={fontFamily} />}
      <PaperTexture opacity={t < T.card ? 0.38 : 0.3} />
      <Sequence from={Math.round(T.leak * fps)} durationInFrames={Math.round(1.1 * fps)}>
        <LeakOverlay />
      </Sequence>
      <Finish />
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('mix.wav')} />
    </AbsoluteFill>
  );
};
