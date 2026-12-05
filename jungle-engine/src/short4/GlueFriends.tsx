// Short: "POV: Turtel is the glue of the friend group" (vertical 1080x1920), using the animation upgrade pack.
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
const SHOTS: Shot[] = [
  {from: 0, cx: 960, cy: 740, z: 1.75, push: 0.04},     // 1 wide: the gang + tags
  {from: 3.4, cx: 960, cy: 770, z: 2.5},                 // 2 Zip vs Mango tug of war
  {from: 5.8, cx: 960, cy: 560, z: 3.2, push: 0.05},    // 3 close-up Turtel: "Half each."
  {from: 6.85, cx: 960, cy: 800, z: 2.4},                // 4 both happy with halves
  {from: 7.4, cx: 1150, cy: 560, z: 3.3, push: 0.06},   // 5 close-up Pip crying
  {from: 9.4, cx: 1120, cy: 680, z: 2.1},                // 6 mic + Pip sings, others wince
  {from: 12.5, cx: 960, cy: 740, z: 1.7},                // 7 everyone wanders off
  {from: 15.1, cx: 960, cy: 560, z: 3.0},                // 8 close-up: "Group photo!"
  {from: 15.9, cx: 960, cy: 740, z: 1.75},               // 9 everyone zooms back + photo
  {from: 19.2, cx: 960, cy: 600, z: 2.6},                // 10 "Be right back" + walks off
  {from: 20.4, cx: 960, cy: 760, z: 1.7, push: 0.05},   // 11 CHAOS
  {from: 24.2, cx: 960, cy: 560, z: 3.1, push: 0.08},   // 12 close-up: "What happened?"
  {from: 25.6, cx: 960, cy: 740, z: 1.75},               // 13 "Nothing!" line-up
];
// home positions (world)
const P = {zip: [770, 945], mango: [1150, 945], pip: [1170, 560], snooze: [930, 1040], ellie: [1060, 860], turtel: [960, 955]};
const toScreen = (wx: number, wy: number, cam: {cx: number; cy: number; z: number}) => [W / 2 + (wx - cam.cx) * cam.z, H / 2 + (wy - cam.cy) * cam.z];

const Fruit: React.FC<{x: number; y: number; s?: number; half?: boolean; flipH?: boolean; r?: number}> = ({x, y, s = 1, half, flipH, r = 0}) => (
  <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
    <g filter={`url(#paper${useBoil()})`} transform={`translate(${x} ${y}) scale(${(flipH ? -1 : 1) * s} ${s}) rotate(${r})`}>
      {half ? <><path d="M 0 -46 C 40 -46, 46 30, 0 46 Z" fill="#F2A33A" /><path d="M 2 -36 C 30 -34, 34 24, 2 36 Z" fill="#FFD27A" /></> : <><ellipse rx={56} ry={44} fill="#F2A33A" /><ellipse cx={-14} cy={-12} rx={22} ry={12} fill="#FFC562" /></>}
      <path d="M -6 -44 C -20 -70, 10 -76, 18 -60 C 6 -60, 0 -54, -6 -44 Z" fill="#5E9E6E" />
    </g>
  </svg>
);
const Mic: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
    <g filter={`url(#paper${useBoil()})`} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-6} y={-220} width={12} height={220} fill="#5a5a6e" /><ellipse cx={0} cy={0} rx={50} ry={12} fill="#5a5a6e" />
      <rect x={-18} y={-270} width={36} height={56} rx={18} fill="#3a3a4e" /><rect x={-18} y={-262} width={36} height={6} fill="#8a8aa0" />
    </g>
  </svg>
);
const FightCloud: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
    <g transform={`translate(${x + Math.sin(t * 25) * 14} ${y + Math.cos(t * 21) * 10}) rotate(${Math.sin(t * 9) * 6})`} filter={`url(#paperBig${useBoil()})`}>
      {[[-120, 0, 120], [0, -40, 140], [120, 0, 120], [-60, 60, 110], [70, 60, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#E8E2D2" />)}
    </g>
    {/* bits sticking out of the fight */}
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={-230 + Math.sin(t * 30) * 20} cy={-20} rx={20} ry={60} fill="#EDE6DA" stroke={C.charcoal} strokeWidth={4} transform={`rotate(${-40 + Math.sin(t * 30) * 20} -230 -20)`} />
      <path d={`M 200 ${-40 + Math.sin(t * 28) * 20} Q 280 -100 300 -30`} stroke="#8B5A3C" strokeWidth={16} fill="none" strokeLinecap="round" />
      <ellipse cx={30} cy={-200 + Math.cos(t * 26) * 14} rx={16} ry={44} fill="#ffb3c6" stroke={C.charcoal} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <text key={i} x={Math.cos(t * 7 + i * 1.6) * 230} y={Math.sin(t * 7 + i * 1.6) * 130} fontSize={56} textAnchor="middle" fill={C.mustard} stroke={C.charcoal} strokeWidth={4} paintOrder="stroke">{['★', '!', '#', '@'][i]}</text>)}
    </g>
  </svg>
);
const Tag: React.FC<{x: number; y: number; s: number; text: string; bg?: string; big?: boolean}> = ({x, y, s, text, bg = '#FBF7EE', big}) => s <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${s}) rotate(${big ? -4 : 2}deg)`, background: bg, color: C.charcoal, fontFamily: F, fontWeight: 800, fontSize: big ? 64 : 40, padding: big ? '10px 30px' : '6px 18px', whiteSpace: 'nowrap', filter: 'url(#paper0)'}}>{text}</div>
);

export const GlueFriends: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const cam = shotAt(SHOTS, t);
  const chaos = t > 20.4 && t < 24.1;
  const shake = chaos ? Math.sin(t * 70) * 10 : (t > 6.7 && t < 6.9) || (t > 17 && t < 17.15) ? Math.sin(t * 95) * 10 : 0;
  // wander-off (12.6–15.9) and zoom back (15.9–16.6)
  const away = iv(t, [12.6, 14.4], [0, 1], Easing.inOut(Easing.quad)) * iv(t, [15.9, 16.6], [1, 0], Easing.out(Easing.cubic));
  const tug = t > 3.4 && t < 6.7;
  const tugWob = tug ? Math.sin(t * 16) * 12 : 0;
  const zipX = P.zip[0] - away * 700 + (tug ? 60 + tugWob : 0);
  const mangoX = P.mango[0] + (tug ? -60 + tugWob : 0);
  const mangoY = P.mango[1] - away * 700;
  const pipY = P.pip[1] - away * 800 + Math.sin(t * 3) * 10;
  const pipCry = t > 7.4 && t < 9.5;
  const singing = t > 11.3 && t < 12.6;
  const wince = t > 11.3 && t < 12.6;
  // Turtel: front most of the time; side view while walking out (19.9–20.4) and back in (23.6–24.2)
  const turtelSide = (t > 19.95 && t < 20.4) || (t > 23.6 && t < 24.15);
  const sideX = t < 21 ? iv(t, [19.95, 20.4], [960, 1500]) : iv(t, [23.6, 24.15], [1600, 960]);
  const turtelGone = t >= 20.4 && t <= 23.6;
  const halves = t > 6.85;
  const photo = t > 17 && t < 19.1;
  const tagS = (k: number) => pop(t, 0.4 + k * 0.5, 0.35) * iv(t, [3.2, 3.4], [1, 0]);
  const fade = iv(t, [0, 0.2], [1, 0]);
  const cut = iv(cam.since, [0, 0.1], [0.3, 0]);
  const scr = (k: keyof typeof P) => toScreen(P[k][0], P[k][1], cam);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={shake}>
        <JungleMorning camX={-80} t={t} />
        <div style={{position: 'absolute', left: -400, top: 1000, width: 2720, height: 900, background: 'linear-gradient(180deg, #6A9D5A 0%, #5E8F50 100%)'}} />
        {/* picnic blanket */}
        <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
          <g filter={`url(#paperBig${useBoil()})`}><path d="M 620 920 L 1300 920 L 1400 1080 L 520 1080 Z" fill="#E0453A" /></g>
          {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${640 + i * 120} 920 L ${560 + i * 160} 1080`} stroke="#F3E9D2" strokeWidth={14} opacity={0.6} />)}
          <path d="M 590 970 L 1340 970 M 555 1025 L 1370 1025" stroke="#F3E9D2" strokeWidth={14} opacity={0.6} />
        </svg>
        {/* branch for Pip */}
        <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><g filter={`url(#paper${useBoil()})`}><path d="M 1060 566 Q 1200 548 1420 560 L 1420 580 Q 1200 566 1060 584 Z" fill="#7a5a3a" /><ellipse cx={1400} cy={548} rx={40} ry={18} fill="#5E9E6E" /></g></svg>
        {/* Ellie behind (faints in the chaos) */}
        {!chaos ? <Ellie x={P.ellie[0] + 120} y={P.ellie[1]} scale={0.42} flip t={tc} talking={false} /> : (
          <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `1180px 860px`, transform: 'rotate(-80deg)'}}><Ellie x={1180} y={860} scale={0.42} flip t={tc} /></div>
        )}
        {chaos && <Stars x={1180} y={700} t={t} r={60} />}
        {/* mic stand */}
        {t > 9.9 && t < 12.6 && <Mic x={1300} y={960} s={0.9} />}
        {/* Turtel */}
        {!turtelGone && !turtelSide && <TurtelFront x={P.turtel[0]} y={P.turtel[1]} scale={0.8} t={tc} viseme={visemeAt(words, 'turtel', t)} smug={t > 25.6 || (t > 6.8 && t < 7.4) || (t > 17 && t < 19.2)} shock={t > 24.1 && t < 25.4 ? 0.8 : 0} blink={tc % 3.3 < 0.1} />}
        {turtelSide && <Turtel x={sideX} y={P.turtel[1]} scale={0.75} walking stepFrame={pf / 2} t={tc} />}
        {/* Zip */}
        {!chaos && <Zip x={zipX} y={P.zip[1]} scale={0.6} t={tc} running={away > 0.05 && away < 0.95} mouth={mouthOf('zip', t, pf)} shock={wince || (t > 24.1 && t < 25.8) ? 1 : 0} />}
        {wince && <Sweat x={zipX + 70} y={P.zip[1] - 140} t={t} />}
        {/* Mango */}
        {!chaos && <Mango x={mangoX} y={mangoY} scale={0.62} flip t={tc} mouth={mouthOf('mango', t, pf)} shock={wince ? 1 : 0} laugh={t > 26.9} />}
        {/* Snooze sleeps through everything (rolls in the chaos) */}
        {!chaos ? <Snooze x={P.snooze[0] - 160} y={P.snooze[1]} scale={0.7} t={t} /> : (
          <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${700 + Math.sin(t * 3) * 200}px 1000px`, transform: `rotate(${t * 400}deg)`}}><Snooze x={700 + Math.sin(t * 3) * 200} y={1040} scale={0.6} t={t} /></div>
        )}
        {/* fruit: one mango being pulled, then two halves */}
        {t > 3.4 && !halves && <Fruit x={960 + tugWob} y={800} s={1.1} r={tugWob} />}
        {halves && t < 12.6 && <><Fruit x={iv(t, [6.85, 7.2], [960, zipX + 60])} y={iv(t, [6.85, 7.2], [800, 820])} s={0.9} half flipH /><Fruit x={iv(t, [6.85, 7.2], [960, mangoX - 60])} y={iv(t, [6.85, 7.2], [800, 820])} s={0.9} half /></>}
        {/* Pip */}
        {!chaos && <Pip x={singing ? 1300 : P.pip[0]} y={singing ? 700 + Math.sin(t * 8) * 6 : pipY} scale={0.48} flip t={t} flap={away > 0.05 || singing ? 1 : 0} mouth={mouthOf('pip', t, pf)} />}
        {pipCry && <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>{[0, 1].map((i) => <ellipse key={i} cx={1140 + i * 40} cy={500 + ((t * 180 + i * 40) % 120)} rx={8} ry={14} fill="#9CC3D5" stroke={C.charcoal} strokeWidth={2} />)}</svg>}
        {singing && <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>{[0, 1, 2].map((i) => { const k = (t * 0.9 + i / 3) % 1; return <text key={i} x={1340 + k * 140 + i * 20} y={620 - k * 200} fontSize={60} fill={C.charcoal} opacity={1 - k}>♪</text>; })}</svg>}
        {chaos && <FightCloud x={900} y={820} t={t} />}
        {chaos && <Pip x={960 + Math.cos(t * 6) * 320} y={460 + Math.sin(t * 6) * 120} scale={0.45} flip={Math.sin(t * 6) > 0} t={t} flap={1} mouth={mouthOf('pip', t, pf)} />}
        {halves && t > 7 && t < 7.4 && <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><text x={960} y={700} textAnchor="middle" fontSize={60} fill="#E0453A">♥ ♥</text></svg>}
        <Foreground camX={-60} t={t} />
      </Camera>
      {/* screen-space overlays */}
      {t < 3.4 && (
        <>
          <div style={{position: 'absolute', left: 40, right: 40, top: 150, textAlign: 'center', transform: `scale(${pop(t, 0.05, 0.4)}) rotate(-2deg)`}}><span style={{background: '#FBF7EE', padding: '12px 24px', fontFamily: F, fontWeight: 800, fontSize: 72, color: C.charcoal, lineHeight: 1.3, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>POV: Turtel is the <span style={{color: C.leaf}}>glue</span> of the friend group</span></div>
          {(() => { const z = scr('zip'), m = scr('mango'), p = scr('pip'), s = scr('snooze'), e = scr('ellie'), tu = scr('turtel'); return (<>
            <Tag x={z[0] - 20} y={z[1] - 210} s={tagS(0)} text="the loud one" />
            <Tag x={m[0] + 10} y={m[1] - 230} s={tagS(1)} text="the chaotic one" />
            <Tag x={p[0] - 40} y={p[1] - 130} s={tagS(2)} text="the drama one" />
            <Tag x={s[0] - 260} y={s[1] - 40} s={tagS(3)} text="the sleepy one" />
            <Tag x={e[0] + 180} y={e[1] - 300} s={tagS(4)} text="the wise one" />
            <Tag x={tu[0]} y={tu[1] - 600} s={pop(t, 2.9, 0.4) * iv(t, [3.2, 3.4], [1, 0])} text="THE GLUE 🐢" bg={C.mustard} big />
          </>); })()}
        </>
      )}
      {chaos && <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', transform: `scale(${pop(t, 20.5, 0.35)}) rotate(-3deg)`}}><span style={{background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 64, padding: '10px 28px'}}>Turtel left for 5 seconds:</span></div>}
      {/* polaroid freeze frame */}
      {photo && (
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          <AbsoluteFill style={{background: '#fff', opacity: iv(t, [17, 17.25], [0.9, 0])}} />
          <div style={{position: 'absolute', left: 70, top: 430, width: 940, height: 1100, border: '34px solid #FBF7EE', borderBottomWidth: 170, boxShadow: '0 20px 40px rgba(0,0,0,0.35)', transform: `rotate(-3deg) scale(${pop(t, 17.05, 0.4)})`}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: -140, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 56, color: C.charcoal}}>best friends 🐢💛</div>
          </div>
        </AbsoluteFill>
      )}
      {t > 26.5 && <div style={{position: 'absolute', left: 40, right: 40, top: 200, textAlign: 'center', transform: `scale(${pop(t, 26.5, 0.4)}) rotate(-2deg)`}}><span style={{background: C.mustard, padding: '12px 24px', fontFamily: F, fontWeight: 800, fontSize: 64, color: C.charcoal, lineHeight: 1.3, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>Every friend group needs a Turtel 🐢 Tag yours 👇</span></div>}
      {t > 25.8 && t < 26.6 && <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontSize: 110}}>😇😇😇</div>}
      <Captions t={t} font={F} words={words} top={1500} size={64} />
      <PaperTexture opacity={0.32} />
      <Finish />
      {cut > 0 && <AbsoluteFill style={{background: '#fff', opacity: cut * 0.35}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('short4/mix.wav')} />
    </AbsoluteFill>
  );
};
