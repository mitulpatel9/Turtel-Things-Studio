// "Turtel and the Lost Waterfall" v2 (5:00). Cold open + rewind, 3 dangers, rescue, grotto twist.
// NOTE: no conditional hooks. The line boil comes from the module-level BOIL set once per frame.
import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Snooze} from '../short1/Short1';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop, outE} from '../ui';
import {Camera, Shot, shotAt, Stars, Sweat, TurtelFront, visemeAt} from '../upgrade';
import tl from './tl.json';

const W = 1920, H = 1080;
const SC: any = tl.SC;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
let BOIL = 0;
const pf_ = () => `url(#paper${BOIL})`;
const pb_ = () => `url(#paperBig${BOIL})`;
type P = {t: number; lt: number; tc: number; pf: number};
const blink = (tc: number) => tc % 3.3 < 0.1;
const arc = (k: number, h: number) => -Math.sin(Math.PI * Math.max(0, Math.min(1, k))) * h;
const hop = (t: number, speed = 7, h = 40) => Math.abs(Math.sin(t * speed)) * h;
const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', ...style}} width={1} height={1}>{children}</svg>;
const Rot: React.FC<{x: number; y: number; deg: number; children: React.ReactNode}> = ({x, y, deg, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg)`}}>{children}</div>;
const Flip: React.FC<{x: number; children: React.ReactNode}> = ({x, children}) => <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px 0px`, transform: 'scaleX(-1)'}}>{children}</div>;
const Ground: React.FC<{y?: number; c?: string}> = ({y = 1000, c = '#6A9D5A'}) => <div style={{position: 'absolute', left: -800, top: y, width: 3600, height: 900, background: c}} />;
const Label: React.FC<{t: number; t0: number; t1: number; text: string; bg?: string; color?: string; top?: number; size?: number}> = ({t, t0, t1, text, bg = C.mustard, color = C.charcoal, top = 150, size = 80}) => t < t0 || t > t1 ? null : (
  <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', transform: `scale(${pop(t, t0, 0.4)}) rotate(-3deg)`, opacity: iv(t, [t1 - 0.3, t1], [1, 0])}}>
    <span style={{background: bg, color, fontFamily: F, fontWeight: 800, fontSize: size, padding: '10px 34px', filter: 'url(#paper0)'}}>{text}</span>
  </div>
);
const Lines: React.FC<{x: number; y: number; dir?: number; n?: number; len?: number}> = ({x, y, dir = 1, n = 3, len = 140}) => <Svg>{Array.from({length: n}).map((_, i) => <path key={i} d={`M ${x - dir * (60 + i * 30)} ${y - 60 + i * 40} l ${-dir * len} 0`} stroke="rgba(255,255,255,0.8)" strokeWidth={7} strokeLinecap="round" />)}</Svg>;
const Puff: React.FC<{x: number; y: number; k: number; c?: string; r?: number}> = ({x, y, k, c = '#EADFC4', r = 60}) => k <= 0 || k >= 1 ? null : <Svg><g opacity={1 - k} filter={pb_()}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x + Math.cos(i * 1.3) * r * 1.6 * k} cy={y - Math.abs(Math.sin(i * 1.3)) * r * k} r={r * (0.5 + k * 0.6)} fill={c} />)}</g></Svg>;

// ---------------- the waterfall edge (front view): river flows toward us and pours off the lip at y=760 ----------------
const LIP = 760;
const WaterfallEdge: React.FC<{t: number; mist?: number}> = ({t, mist = 1}) => (
  <>
    <BigFill bg="linear-gradient(180deg, #9CC9E0 0%, #CFE6EE 45%, #EAF3F1 100%)" />
    <Svg>
      <g filter={pb_()}>
        <path d="M -200 330 L 200 150 L 520 300 L 860 120 L 1180 290 L 1500 140 L 1900 300 L 2200 220 L 2200 420 L -200 420 Z" fill="#8FB3B8" />
        <path d="M -200 400 Q 300 300 700 380 Q 1100 330 1500 380 Q 1900 320 2200 380 L 2200 520 L -200 520 Z" fill="#5E9E6E" />
      </g>
      {/* river from far to the lip */}
      <path d={`M 860 420 L 1060 420 L 1440 ${LIP} L 480 ${LIP} Z`} fill="#4F8FB8" filter={pb_()} />
      {Array.from({length: 16}).map((_, i) => { const k = ((t * 0.55 + i / 16) % 1), y = 430 + k * (LIP - 440), half = 100 + k * 380, xo = ((i * 37) % 100) / 100 - 0.5; return <path key={i} d={`M ${960 + xo * half * 1.6} ${y} l 0 ${20 + k * 50}`} stroke="rgba(255,255,255,0.75)" strokeWidth={4 + k * 8} strokeLinecap="round" />; })}
      {/* banks */}
      <g filter={pb_()}>
        <path d={`M -200 420 L 860 420 L 480 ${LIP} L 470 1300 L -200 1300 Z`} fill="#6A9D5A" />
        <path d={`M 2200 420 L 1060 420 L 1440 ${LIP} L 1450 1300 L 2200 1300 Z`} fill="#6A9D5A" />
        <path d={`M 480 ${LIP} L 470 1300 L 300 1300 L 380 ${LIP + 40} Z`} fill="#7a6a5a" />
        <path d={`M 1440 ${LIP} L 1450 1300 L 1620 1300 L 1540 ${LIP + 40} Z`} fill="#6a5a4a" />
        <circle cx={250} cy={520} r={130} fill="#3F7D5A" /><circle cx={120} cy={600} r={120} fill="#4E8A60" /><circle cx={1720} cy={520} r={140} fill="#3F7D5A" /><circle cx={1860} cy={620} r={120} fill="#4E8A60" />
        <ellipse cx={420} cy={720} rx={70} ry={34} fill="#8A8A7E" /><ellipse cx={1500} cy={730} rx={80} ry={36} fill="#7E7E72" />
      </g>
      {/* the fall itself */}
      <rect x={480} y={LIP} width={960} height={600} fill="#6FA9CC" filter={pb_()} />
      {Array.from({length: 22}).map((_, i) => { const x = 500 + i * 43 + ((i * 13) % 17), k = (t * 1.4 + i * 0.37) % 1; return <path key={i} d={`M ${x} ${LIP + k * 360 - 60} l 0 ${120}`} stroke="rgba(255,255,255,0.8)" strokeWidth={10} strokeLinecap="round" />; })}
      <path d={`M 480 ${LIP} Q 960 ${LIP - 22} 1440 ${LIP}`} stroke="#fff" strokeWidth={12} fill="none" />
      {mist > 0 && <g opacity={0.85 * mist} filter={pb_()}>{Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={420 + i * 135} cy={1060 + Math.sin(t * 2 + i) * 14} rx={150} ry={70} fill="#F4F8F6" />)}</g>}
    </Svg>
  </>
);
// stones shaped like turtle shells (the map's safe path), upstream of the lip
const STONES = [455, 535, 615, 695, 775, 855, 930].map((x, i) => ({x, y: 690 - i * 2}));
const TurtleStones: React.FC<{t: number}> = ({t}) => (
  <Svg>
    {STONES.map((s, i) => (
      <g key={i} filter={pf_()} transform={`translate(${s.x} ${s.y})`}>
        <path d={`M -48 4 Q -60 ${-4 + Math.sin(t * 6 + i) * 3} -34 -10`} stroke="#fff" strokeWidth={5} fill="none" />
        <ellipse cx={0} cy={0} rx={42} ry={20} fill="#5F6E64" /><ellipse cx={0} cy={-6} rx={34} ry={14} fill="#7E8D82" />
        <path d="M -16 -6 L 0 -14 L 16 -6 M 0 -14 L 0 2" stroke="#4A584E" strokeWidth={3} fill="none" />
        <circle cx={44} cy={-4} r={9} fill="#7E8D82" />
      </g>
    ))}
  </Svg>
);
// the log across the lip. state: 0 whole, 1 right half gone (Zip hangs from the left half), 2 left half catapults
const Log: React.FC<{state: number; wob?: number; snapK?: number}> = ({state, wob = 0, snapK = 0}) => {
  const bark = '#8A6040', end = '#C29464';
  if (state === 0) return <Svg><g filter={pf_()} transform={`rotate(${wob} 960 ${LIP - 20})`}><rect x={470} y={LIP - 46} width={980} height={50} rx={24} fill={bark} /><ellipse cx={1448} cy={LIP - 21} rx={16} ry={25} fill={end} /><path d={`M 600 ${LIP - 30} l 120 0 M 900 ${LIP - 18} l 160 0 M 1200 ${LIP - 32} l 100 0`} stroke="#6e4a30" strokeWidth={5} /></g></Svg>;
  const fall = state === 1 ? 0 : snapK;
  return (
    <Svg>
      <g filter={pf_()} transform={`rotate(${-4 - fall * 40} 470 ${LIP - 20})`}>
        <rect x={470} y={LIP - 46} width={490} height={50} rx={24} fill={bark} />
        <path d={`M 960 ${LIP - 46} l -14 12 l 16 10 l -12 14 l 12 10`} stroke={end} strokeWidth={10} fill="none" />
        <path d={`M 600 ${LIP - 30} l 120 0 M 800 ${LIP - 18} l 100 0`} stroke="#6e4a30" strokeWidth={5} />
      </g>
    </Svg>
  );
};
// Zip hanging by the paws from a point (x,y)
const ZipHang: React.FC<{x: number; y: number; t: number; tc: number; pf: number; slip?: number; s?: number}> = ({x, y, t, tc, pf, slip = 0, s = 0.5}) => (
  <>
    <Rot x={x} y={y} deg={Math.sin(t * 5) * 7}>
      <Zip x={x - 20} y={y + 420 * s} scale={s} t={tc} shock={1} mouth={mouthOf('zip', t, pf)} />
      <Svg>{[-40, 30].map((dx, i) => (slip > i ? null : <g key={dx}><path d={`M ${x + dx} ${y + 6} L ${x + dx * 0.5} ${y + 300 * s}`} stroke="#EDE6DA" strokeWidth={40 * s} strokeLinecap="round" /><path d={`M ${x + dx} ${y + 6} L ${x + dx * 0.5} ${y + 300 * s}`} stroke={C.charcoal} strokeWidth={40 * s + 6} strokeLinecap="round" opacity={0.0} /><ellipse cx={x + dx} cy={y} rx={34 * s} ry={24 * s} fill="#EDE6DA" stroke={C.charcoal} strokeWidth={3} /></g>))}</Svg>
    </Rot>
    <Sweat x={x + 90} y={y + 30} t={t} />
  </>
);

// ---------------- other props ----------------
const OldMap: React.FC<{x: number; y: number; s?: number; t: number; glow?: number; marks?: number[]; stones?: boolean}> = ({x, y, s = 1, t, glow = 0, marks = [1, 1, 1], stones}) => (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <circle r={240} fill={`rgba(255,214,90,${0.35 * glow})`} />}
      <g filter={pf_()}>
        <path d="M -200 -130 L 200 -138 L 196 130 L -204 136 Z" fill="#E8D3A8" />
        <ellipse cx={-206} cy={0} rx={18} ry={140} fill="#D2B882" /><ellipse cx={206} cy={0} rx={18} ry={140} fill="#D2B882" />
      </g>
      <path d="M -160 90 C -100 40, -60 90, -10 40 S 80 -20, 130 -70" stroke="#9B2226" strokeWidth={5} strokeDasharray="10 9" fill="none" />
      {/* waterfall at the end */}
      <path d="M 120 -110 l 50 0 l 0 60 l -50 0 Z" fill="#6FA9CC" /><path d="M 130 -104 l 0 48 M 145 -104 l 0 48 M 160 -104 l 0 48" stroke="#fff" strokeWidth={3} />
      {/* three dangers */}
      <g opacity={marks[0]} transform={`translate(-120 70) scale(${0.6 + 0.4 * marks[0]})`}><path d="M -30 0 q 10 -10 20 0 t 20 0 t 20 0" stroke="#2B6CB0" strokeWidth={5} fill="none" /></g>
      <g opacity={marks[1]} transform={`translate(-20 30) scale(${0.6 + 0.4 * marks[1]})`}><path d="M -24 12 Q 0 -30 24 12 Z" fill="#4A3B69" /></g>
      <g opacity={marks[2]} transform={`translate(70 -30) scale(${0.6 + 0.4 * marks[2]})`}><ellipse rx={30} ry={14} fill="#B8C4C8" /><ellipse cx={18} cy={-8} rx={20} ry={11} fill="#CBD5D8" /></g>
      {stones && <g transform="translate(-60 -40)">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 40} ${i * -6})`}><ellipse rx={16} ry={9} fill="#5F6E64" /><circle cx={17} cy={-2} r={4} fill="#5F6E64" /></g>)}<text x={-10} y={40} fontFamily={F} fontWeight={800} fontSize={22} fill="#7a5a3a">stone turtles never move</text></g>}
      <text x={-170} y={-95} fontFamily={F} fontWeight={800} fontSize={26} fill="#7a5a3a">LOST WATERFALL</text>
    </g>
  </Svg>
);
const Hippo: React.FC<{x: number; y: number; t: number; eye: number; inhale?: number; sneeze?: number}> = ({x, y, t, eye, inhale = 0, sneeze = 0}) => {
  const sc = 1 + inhale * 0.12;
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${sc} ${1 + inhale * 0.18})`} filter={pb_()}>
        <ellipse cx={0} cy={0} rx={260} ry={120} fill="#8C8FA0" />
        <ellipse cx={-60} cy={-40} rx={90} ry={34} fill="#6F9A64" opacity={0.85} /><ellipse cx={80} cy={-60} rx={60} ry={22} fill="#7FB069" opacity={0.85} />
        <ellipse cx={200} cy={-30} rx={110} ry={80} fill="#9A9DAE" />
        <circle cx={150} cy={-100} r={22} fill="#8C8FA0" /><circle cx={250} cy={-96} r={20} fill="#8C8FA0" />
      </g>
      <g transform={`translate(${x} ${y})`}>
        {eye > 0.05 ? <><ellipse cx={175} cy={-62} rx={20} ry={20 * eye} fill="#fff" stroke={C.charcoal} strokeWidth={3} /><circle cx={170} cy={-62} r={7 * eye} fill={C.charcoal} /></> : <path d="M 160 -60 q 14 8 28 0" stroke={C.charcoal} strokeWidth={4} fill="none" />}
        <ellipse cx={255} cy={-20} rx={8 + inhale * 6} ry={10 + inhale * 6} fill="#4a4a5a" /><ellipse cx={285} cy={-14} rx={8 + inhale * 6} ry={10 + inhale * 6} fill="#4a4a5a" />
        {sneeze > 0 && sneeze < 1 && Array.from({length: 8}).map((_, i) => <path key={i} d={`M 290 -20 l ${220 * sneeze * Math.cos(-0.5 + i * 0.14)} ${220 * sneeze * Math.sin(-0.5 + i * 0.14)}`} stroke="rgba(200,230,240,0.9)" strokeWidth={10} strokeLinecap="round" opacity={1 - sneeze} />)}
      </g>
    </Svg>
  );
};
const SpiralStone: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={pf_()}><ellipse cx={x} cy={y} rx={70} ry={26} fill="#8A9A86" /><path d={`M ${x} ${y - 8} a 10 6 0 1 1 -14 4 a 18 10 0 1 1 30 -6`} stroke="#4A584E" strokeWidth={4} fill="none" /></g></Svg>;
const SideRiver: React.FC<{t: number}> = ({t}) => (
  <Svg>
    <path d="M -400 800 L 2400 800 L 2400 1000 L -400 1000 Z" fill="#4F8FB8" filter={pb_()} />
    {Array.from({length: 14}).map((_, i) => { const x = ((t * 180 + i * 230) % 2600) - 400; return <path key={i} d={`M ${x} ${830 + (i % 4) * 40} l 90 0`} stroke="rgba(255,255,255,0.7)" strokeWidth={6} strokeLinecap="round" />; })}
  </Svg>
);
const Caterpillar: React.FC<{x: number; y: number; t: number; wave?: number}> = ({x, y, t, wave = 0}) => (
  <Svg>
    <g transform={`translate(${x} ${y})`} filter={pf_()}>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={i * 22} cy={-14 - Math.max(0, Math.sin(t * 6 - i * 0.8)) * 10} r={15} fill={i % 2 ? '#8CC26A' : '#A3D27E'} />)}
      <circle cx={-14} cy={-20} r={17} fill="#A3D27E" />
      {wave > 0 && <path d={`M -10 -36 l ${-10 + Math.sin(t * 14) * 8} -26`} stroke="#8CC26A" strokeWidth={7} strokeLinecap="round" />}
    </g>
    <g transform={`translate(${x} ${y})`}><circle cx={-20} cy={-24} r={4} fill={C.charcoal} /><circle cx={-10} cy={-25} r={4} fill={C.charcoal} /><path d="M -22 -14 q 6 5 12 0" stroke={C.charcoal} strokeWidth={2.5} fill="none" /><path d="M -18 -36 l -6 -16 M -10 -36 l 4 -16" stroke={C.charcoal} strokeWidth={2.5} /></g>
  </Svg>
);
const CaveBG: React.FC<{t: number}> = ({t}) => (
  <>
    <BigFill bg="linear-gradient(180deg, #2B2140 0%, #3A2D57 55%, #241B36 100%)" />
    <Svg>
      <g filter={pb_()}>{[60, 260, 470, 700, 1180, 1400, 1620, 1840].map((x, i) => <path key={i} d={`M ${x - 70} -40 L ${x + 70} -40 L ${x + 6} ${200 + (i % 3) * 70} Z`} fill="#4A3B69" />)}
        <path d="M 960 -40 L 1040 -40 L 980 250 Z" fill="#54447A" /></g>
      <path d="M -300 960 Q 960 900 2200 960 L 2200 1300 L -300 1300 Z" fill="#1E1730" filter={pb_()} />
      {[[220, 950, '#4CC9F0'], [520, 930, '#B07CFF'], [1450, 935, '#4CC9F0'], [1720, 950, '#F28FC6'], [860, 940, '#B07CFF']].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity={0.75 + 0.25 * Math.sin(t * 2 + i)}>
          <circle r={90} fill={c as string} opacity={0.15} />
          <g filter={pf_()}><path d="M -30 0 L -14 -90 L 2 0 Z" fill={c as string} /><path d="M 0 0 L 22 -130 L 40 0 Z" fill={c as string} opacity={0.85} /><path d="M 30 0 L 52 -60 L 66 0 Z" fill={c as string} /></g>
        </g>
      ))}
    </Svg>
  </>
);
const Bats: React.FC<{t: number; t0: number}> = ({t, t0}) => {
  const k = t - t0;
  if (k < 0 || k > 2.4) return null;
  return <Svg>{Array.from({length: 10}).map((_, i) => { const x = 960 + (i - 5) * 60 + k * (i % 2 ? 520 : -520) * (0.6 + (i % 3) * 0.2), y = 260 - k * 120 + Math.sin(k * 10 + i) * 30; const w = Math.sin(t * 30 + i) * 14; return <path key={i} d={`M ${x - 30} ${y - w} Q ${x - 14} ${y + 6} ${x} ${y} Q ${x + 14} ${y + 6} ${x + 30} ${y - w} Q ${x + 10} ${y - 8} ${x} ${y - 4} Q ${x - 10} ${y - 8} ${x - 30} ${y - w} Z`} fill="#15101F" />; })}</Svg>;
};
const EchoRings: React.FC<{x: number; y: number; t: number; t0: number}> = ({x, y, t, t0}) => {
  const k = t - t0;
  if (k < 0 || k > 2.2) return null;
  return <Svg>{[0, 1, 2, 3].map((i) => { const r = (k - i * 0.3) * 520; return r > 0 ? <circle key={i} cx={x} cy={y} r={r} stroke="#BFA8FF" strokeWidth={10} fill="none" opacity={Math.max(0, 0.8 - r / 900)} /> : null; })}</Svg>;
};
const Tunnel: React.FC<{x: number; w: number; n: string}> = ({x, w, n}) => (
  <Svg><g filter={pb_()}><path d={`M ${x - w / 2 - 30} 975 C ${x - w / 2 - 30} ${975 - w * 1.2}, ${x + w / 2 + 30} ${975 - w * 1.2}, ${x + w / 2 + 30} 975 Z`} fill="#54447A" /><path d={`M ${x - w / 2} 975 C ${x - w / 2} ${975 - w * 1.05}, ${x + w / 2} ${975 - w * 1.05}, ${x + w / 2} 975 Z`} fill="#0D0717" /></g>
    <text x={x} y={975 - w * 0.95} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill="#CBB8F0">{n}</text></Svg>
);
const CrocPrints: React.FC<{x: number; y: number}> = ({x, y}) => <Svg>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${x + (i % 2 ? 70 : -70)} ${y + i * 26}) scale(${1 + i * 0.25})`} fill="#0D0717"><ellipse rx={34} ry={18} />{[-26, 0, 26].map((d) => <ellipse key={d} cx={d} cy={-24} rx={8} ry={14} />)}</g>)}</Svg>;
const MountainBG: React.FC<{t: number}> = ({t}) => (
  <>
    <BigFill bg="linear-gradient(180deg, #B9C6CF 0%, #DDE4E6 100%)" />
    <Svg><g filter={pb_()}><path d="M -300 700 L 300 260 L 760 620 L 1200 200 L 1700 640 L 2200 360 L 2200 1300 L -300 1300 Z" fill="#8E9AA0" /><path d="M -300 900 Q 960 840 2200 900 L 2200 1300 L -300 1300 Z" fill="#9A8C78" /><path d="M -300 960 Q 960 930 2200 960 L 2200 1300 L -300 1300 Z" fill="#B29F86" /></g></Svg>
  </>
);
const Fog: React.FC<{t: number; d: number}> = ({t, d}) => d <= 0 ? null : (
  <Svg>
    <g opacity={d} filter={pb_()}>
      {Array.from({length: 14}).map((_, i) => <ellipse key={i} cx={((i * 260 + t * 40 * (i % 2 ? 1 : -1)) % 2600) - 300} cy={300 + (i % 5) * 170} rx={420} ry={190} fill="#F2F4F4" />)}
    </g>
    <rect x={-400} y={-200} width={2800} height={1500} fill="#F2F4F4" opacity={d * 0.75} />
  </Svg>
);
const TollBox: React.FC<{x: number; y: number; gate?: number}> = ({x, y, gate = 0}) => (
  <Svg>
    <g filter={pf_()}>
      <path d={`M ${x - 150} ${y} L ${x - 140} ${y - 170} L ${x + 140} ${y - 175} L ${x + 150} ${y} Z`} fill="#C8A26E" />
      <path d={`M ${x - 140} ${y - 170} L ${x - 180} ${y - 210} M ${x + 140} ${y - 175} L ${x + 175} ${y - 215}`} stroke="#B08A58" strokeWidth={14} />
      <g transform={`rotate(${-gate * 80} ${x + 160} ${y - 90})`}>{Array.from({length: 6}).map((_, i) => <rect key={i} x={x + 160 + i * 50} y={y - 100} width={50} height={20} fill={i % 2 ? '#fff' : C.brick} />)}</g>
    </g>
    <text x={x} y={y - 80} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={58} fill="#7a3a2a" transform={`rotate(-4 ${x} ${y - 80})`}>TOLL</text>
    <text x={x} y={y - 30} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={26} fill="#7a3a2a">2 🍌</text>
  </Svg>
);
const GrottoBG: React.FC<{t: number}> = ({t}) => (
  <>
    <BigFill bg="linear-gradient(180deg, #1F4D4A 0%, #2F6E62 50%, #3D8070 100%)" />
    <Svg>
      {/* light rays */}
      <g opacity={0.25}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${900 + i * 160} -40 L ${1000 + i * 160} -40 L ${1250 + i * 200} 1000 L ${1080 + i * 200} 1000 Z`} fill="#FFF3C4" />)}</g>
      {/* water curtain on the left */}
      <rect x={-200} y={-40} width={430} height={1100} fill="#8CC4DC" opacity={0.8} filter={pb_()} />
      {Array.from({length: 10}).map((_, i) => { const k = (t * 1.3 + i * 0.29) % 1; return <path key={i} d={`M ${-150 + i * 38} ${k * 1100 - 100} l 0 140`} stroke="rgba(255,255,255,0.8)" strokeWidth={8} strokeLinecap="round" />; })}
      {/* rock + moss */}
      <g filter={pb_()}>
        <path d="M 230 -40 Q 400 200 330 600 L 230 1100 L 160 1100 L 160 -40 Z" fill="#284F45" />
        <path d="M 200 880 Q 960 820 2200 880 L 2200 1300 L 200 1300 Z" fill="#4E8A60" />
      </g>
      {/* glowing pool */}
      <ellipse cx={1250} cy={930} rx={560} ry={110} fill="#5FE0E6" opacity={0.25} />
      <ellipse cx={1250} cy={930} rx={500} ry={90} fill="#38B6C9" filter={pb_()} />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={1250} cy={930} rx={(t * 80 + i * 160) % 480} ry={((t * 80 + i * 160) % 480) * 0.18} stroke="rgba(255,255,255,0.5)" strokeWidth={4} fill="none" />)}
    </Svg>
  </>
);
const GoldTree: React.FC<{x: number; y: number; t: number; fruit?: boolean}> = ({x, y, t, fruit = true}) => (
  <Svg>
    <circle cx={x} cy={y - 330} r={240} fill="rgba(255,214,90,0.18)" />
    <g filter={pb_()}>
      <path d={`M ${x - 26} ${y} Q ${x - 10} ${y - 160} ${x - 20} ${y - 260} L ${x + 20} ${y - 260} Q ${x + 14} ${y - 140} ${x + 30} ${y} Z`} fill="#8A6040" />
      <circle cx={x - 110} cy={y - 330} r={110} fill="#3F7D5A" /><circle cx={x + 100} cy={y - 340} r={120} fill="#4E8A60" /><circle cx={x} cy={y - 420} r={120} fill="#5E9E6E" />
    </g>
    {fruit && [[-120, -300], [60, -380], [130, -280], [-40, -440], [0, -320]].map(([dx, dy], i) => <g key={i}><circle cx={x + dx} cy={y + dy} r={34 + Math.sin(t * 3 + i) * 3} fill="rgba(255,220,100,0.45)" /><ellipse cx={x + dx} cy={y + dy} rx={22} ry={18} fill="#F5B82E" stroke="#C88A1E" strokeWidth={3} /></g>)}
  </Svg>
);
const NicePath: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Svg>
    <g filter={pf_()}>
      <path d={`M ${x} ${y} L ${x + 520} ${y - 260} L ${x + 640} ${y - 260} L ${x + 180} ${y} Z`} fill="#D8CDB4" />
      {Array.from({length: 7}).map((_, i) => <rect key={i} x={x + 20 + i * 80} y={y - 70 - i * 38} width={10} height={70} fill="#8A6040" />)}
      <path d={`M ${x + 25} ${y - 70} L ${x + 505} ${y - 298}`} stroke="#8A6040" strokeWidth={10} />
      <rect x={x + 260} y={y - 200} width={120} height={16} fill="#8A6040" /><rect x={x + 270} y={y - 186} width={10} height={40} fill="#8A6040" /><rect x={x + 360} y={y - 186} width={10} height={40} fill="#8A6040" />
      <rect x={x - 60} y={y - 160} width={14} height={160} fill="#8A6040" />
      <path d={`M ${x - 140} ${y - 190} L ${x + 60} ${y - 190} L ${x + 90} ${y - 160} L ${x + 60} ${y - 130} L ${x - 140} ${y - 130} Z`} fill="#FBF7EE" />
    </g>
    <text x={x - 40} y={y - 148} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={C.charcoal}>EASY PATH</text>
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={x + 100 + i * 110} cy={y - 40 - i * 55} r={12} fill={[C.brick, C.mustard, '#F28FC6', '#fff'][i]} />)}
  </Svg>
);
const Sunglasses: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <Svg><g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-34} y={-18} width={40} height={30} rx={10} fill="#1F1A24" /><rect x={14} y={-18} width={40} height={30} rx={10} fill="#1F1A24" /><path d="M 6 -8 L 14 -8" stroke="#1F1A24" strokeWidth={6} /><path d="M -26 -12 l 14 0" stroke="#fff" strokeWidth={4} opacity={0.6} /></g></Svg>;
const Coconut: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g filter={pf_()}><circle cx={x} cy={y} r={30} fill="#7a5a3a" /><path d={`M ${x + 6} ${y - 26} l 22 -50`} stroke={C.brick} strokeWidth={6} /></g></Svg>;
const Bird: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => <Svg><g transform={`translate(${x} ${y}) rotate(${rot})`} filter={pf_()}><ellipse rx={36} ry={26} fill="#4E9BD1" /><circle cx={30} cy={-18} r={18} fill="#4E9BD1" /><path d="M 46 -18 l 18 6 l -18 6 Z" fill={C.mustard} /><path d="M 26 -26 l 8 8 M 34 -26 l -8 8" stroke={C.charcoal} strokeWidth={3} /></g></Svg>;
const BigFill: React.FC<{bg: string}> = ({bg}) => <div style={{position: 'absolute', left: -900, top: -700, width: 3720, height: 2480, background: bg}} />;
const Freeze: React.FC<{on: boolean}> = ({on}) => !on ? null : <AbsoluteFill style={{background: 'rgba(240,225,190,0.25)', mixBlendMode: 'multiply', boxShadow: 'inset 0 0 200px rgba(60,40,20,0.6)'}} />;

// ---------------- scenes ----------------
const Cold: React.FC<P> = ({t, lt, tc, pf}) => {
  const frozen = lt > 2.6 && lt < 7.6;
  const rew = lt >= 7.6 && lt < 9.4;
  const lf = frozen ? 2.6 : rew ? 2.6 - (lt - 7.6) * 1.4 : lt;
  if (lt >= 9.4) {
    // THIS MORNING: Turtel walks in, notices something sparkling in the ground
    const tx = iv(lt, [9.6, 12.4], [300, 820]);
    const cam = shotAt([{from: 0, cx: 960, cy: 560, z: 1}, {from: 12.4, cx: 960, cy: 820, z: 2.2, push: 0.05}], lt);
    return (
      <AbsoluteFill>
        <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
          <JungleMorning camX={0} t={t} /><Ground />
          <Svg><g opacity={0.6 + 0.4 * Math.sin(t * 8)}><text x={1000} y={930} fontSize={50} fill="#fff">✦</text></g><path d="M 960 990 l 90 -6" stroke="#D2B882" strokeWidth={22} strokeLinecap="round" filter={pf_()} /></Svg>
          <Turtel x={tx} y={1000} scale={0.7} walking={lt < 12.4} stepFrame={pf / 2} t={tc} blink={blink(tc)} surprised={lt > 12.6 ? 1 : 0} />
          <Zip x={1500} y={1000 - hop(t, 5, 70)} scale={0.6} flip t={tc} />
          <Foreground camX={0} t={t} />
        </Camera>
      </AbsoluteFill>
    );
  }
  const cam = shotAt([{from: 0, cx: 960, cy: 600, z: 1}, {from: 0.8, cx: 940, cy: 860, z: 2.5, push: 0.06}], lf);
  return (
    <AbsoluteFill style={{filter: frozen ? 'saturate(0.55) sepia(0.25)' : rew ? 'saturate(0.4) contrast(1.2)' : undefined}}>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z + (frozen ? iv(lt, [2.6, 7.6], [0, 0.4]) : 0)} shake={lf < 2.6 && lf > 0.3 ? Math.sin(t * 60) * 6 : 0}>
        <WaterfallEdge t={frozen ? 2.6 : lf} />
        <TurtleStones t={lf} />
        <Log state={lf < 0.3 ? 0 : 1} />
        <ZipHang x={950} y={LIP - 14} t={frozen ? 2.6 : lf} tc={frozen ? 2.6 : tc} pf={pf} />
      </Camera>
      <Freeze on={frozen} />
      {rew && <AbsoluteFill style={{background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 6px, transparent 6px 14px)`}}><div style={{position: 'absolute', left: 60, top: 50, fontFamily: F, fontWeight: 800, fontSize: 90, color: '#fff', textShadow: '4px 4px 0 #2B2B2B'}}>◀◀</div></AbsoluteFill>}
    </AbsoluteFill>
  );
};

const MapScene: React.FC<P> = ({t, lt, tc, pf}) => {
  const zipOff = lt > 6.0 && lt < 7.0;
  const zipX = lt < 6.0 ? 1320 : lt < 6.6 ? iv(lt, [6.0, 6.6], [1320, 2600]) : lt < 7.0 ? 2600 : iv(lt, [7.0, 7.3], [2600, 1320], outE);
  const leave = lt > 21.5;
  const tx = leave ? iv(lt, [21.5, 26], [820, 1700]) : 820;
  const marks = [0, 1, 2].map((i) => iv(lt, [11 + i * 0.6, 11.3 + i * 0.6], [0.15, 1]));
  const cam = shotAt([{from: 0, cx: 960, cy: 640, z: 1.6}, {from: 2.0, cx: 830, cy: 870, z: 2.6, push: 0.05}, {from: 5.2, cx: 1100, cy: 760, z: 1.6}, {from: 9.8, cx: 830, cy: 870, z: 2.6},
    {from: 13.4, cx: 1320, cy: 820, z: 2.4}, {from: 16.0, cx: 820, cy: 720, z: 2.7, push: 0.05}, {from: 18.4, cx: 1320, cy: 840, z: 2.6}, {from: 20.6, cx: 960, cy: 640, z: 1.6}, {from: 21.5, cx: 1000, cy: 580, z: 1.05, dx: 160}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <JungleMorning camX={-40} t={t} /><Ground />
        {!leave ? <TurtelFront x={820} y={1020} scale={0.62} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} smug={lt > 16 && lt < 21} shock={lt > 7.2 && lt < 9 ? 0.4 : 0} />
          : <Turtel x={tx} y={1000} scale={0.62} walking stepFrame={pf / 2} t={tc} blink={blink(tc)} />}
        {!leave && <OldMap x={820} y={lt > 0.5 ? 930 : 1000} s={0.45} t={t} glow={iv(lt, [2.4, 3, 5, 6], [0, 1, 1, 0.3])} marks={lt < 10 ? [1, 1, 1] : marks} />}
        <Puff x={820} y={920} k={iv(lt, [0.5, 1.6], [0, 1])} r={70} />
        {!leave && !zipOff && <Zip x={zipX} y={1000 - (lt > 13.6 && lt < 14.6 ? arc(iv(lt, [13.6, 14.6], [0, 1]), 80) * -1 : 0)} scale={0.62} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 18.4 && lt < 21 ? 1 : 0} />}
        {zipOff && <Lines x={1700} y={900} dir={1} />}
        {lt > 7.0 && lt < 7.4 && <Lines x={1400} y={900} dir={-1} />}
        {lt > 13.8 && lt < 15.4 && <Svg><text x={1420} y={760} fontSize={70} fill={C.mustard} stroke={C.charcoal} strokeWidth={3}>✦</text><text x={1220} y={720} fontSize={46} fill={C.mustard} stroke={C.charcoal} strokeWidth={3}>✦</text></Svg>}
        {lt > 18.6 && lt < 21 && <Sweat x={1400} y={800} t={t} />}
        {leave && <Zip x={tx + 200 + Math.cos(t * 3) * 160} y={1000 - hop(t, 7, 60)} scale={0.55} flip={Math.sin(t * 3) > 0} t={tc} />}
        <Foreground camX={-40} t={t} />
      </Camera>
    </AbsoluteFill>
  );
};

const Rapids: React.FC<P> = ({t, lt, tc, pf}) => {
  // Zip: left bank 260 -> hop onto hippo (4.6) -> sneezed into the mud (12.5-13.6) at 1700
  const onHippo = lt > 4.6 && lt < 12.6;
  const flyK = iv(lt, [12.6, 13.6], [0, 1]);
  const zipX = lt < 4.0 ? 260 : lt < 4.6 ? iv(lt, [4.0, 4.6], [260, 900]) : onHippo ? 900 : iv(flyK, [0, 1], [900, 1720]);
  const zipY = lt < 4.0 ? 880 : lt < 4.6 ? 880 + arc(iv(lt, [4.0, 4.6], [0, 1]), 200) - iv(lt, [4.0, 4.6], [0, 1]) * 135 : onHippo ? 745 : 745 + arc(flyK, 380) + flyK * 120;
  const inMud = lt > 13.6;
  // Turtel steps the spiral stones
  const stones = [520, 760, 1000, 1240, 1480];
  const stepT = [17.4, 18.5, 19.8, 21.1, 22.4];
  let tx = 260;
  for (let i = 0; i < stones.length; i++) if (lt > stepT[i]) tx = iv(lt, [stepT[i], stepT[i] + 0.9], [i ? stones[i - 1] : 260, stones[i]]);
  if (lt > 23.3) tx = iv(lt, [23.3, 23.9], [1480, 1560]);
  const muddy = lt > 26.2;
  const cam = shotAt([{from: 0, cx: 960, cy: 620, z: 1}, {from: 0.8, cx: 700, cy: 840, z: 2.6}, {from: 3.4, cx: 560, cy: 760, z: 1.5}, {from: 6.3, cx: 1040, cy: 790, z: 2.6, push: 0.08},
    {from: 9.8, cx: 960, cy: 700, z: 1.3}, {from: 13.8, cx: 1700, cy: 900, z: 2.6}, {from: 17.2, cx: 960, cy: 680, z: 1.15}, {from: 23.6, cx: 1620, cy: 860, z: 2.4}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={lt > 12.5 && lt < 12.9 ? Math.sin(t * 90) * 14 : 0}>
        <JungleMorning camX={0} t={t} />
        <Ground y={760} c="#7FB069" />
        <SideRiver t={t} />
        <Svg><g filter={pb_()}><path d="M -400 790 L 380 790 L 330 1300 L -400 1300 Z" fill="#7FB069" /><path d="M 1560 790 L 2400 790 L 2400 1300 L 1600 1300 Z" fill="#7FB069" /><ellipse cx={1740} cy={870} rx={170} ry={42} fill="#6B4A2E" /></g></Svg>
        <Hippo x={830} y={850} t={t} eye={iv(lt, [6.5, 6.9, 16, 16.6], [0, 1, 1, 0])} inhale={iv(lt, [11.0, 12.5, 12.6], [0, 1, 0])} sneeze={iv(lt, [12.5, 13.2], [0, 1])} />
        {stones.map((x) => <SpiralStone key={x} x={x} y={935} />)}
        {lt > 10 && lt < 11 && <Svg><text x={1120} y={700} fontFamily={F} fontWeight={800} fontSize={40} fill={C.charcoal}>sniff sniff</text></Svg>}
        <Turtel x={tx} y={lt > 17.4 && lt < 23.3 ? 925 - hop(lt, 3.5, 20) : 880} scale={0.5} walking={lt > 17.4 && lt < 23.9} stepFrame={pf / 2} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} />
        {muddy && <Svg>{[[1530, 820], [1580, 800], [1610, 840], [1550, 850]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#6B4A2E" />)}</Svg>}
        {!inMud ? (
          <Rot x={zipX} y={zipY - 100} deg={flyK > 0 && flyK < 1 ? flyK * 540 : 0}>
            <Zip x={zipX} y={zipY} scale={0.5} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 6.4 ? 1 : 0} />
          </Rot>
        ) : (
          <Svg>
            <g filter={pf_()}><ellipse cx={1740} cy={860} rx={90} ry={34} fill="#6B4A2E" /><ellipse cx={1730 + (lt > 25.6 && lt < 26.4 ? Math.sin(t * 60) * 12 : 0)} cy={835} rx={44} ry={40} fill="#7A5634" /><ellipse cx={1712} cy={770} rx={12} ry={40} fill="#7A5634" /><ellipse cx={1748} cy={772} rx={12} ry={40} fill="#7A5634" /></g>
            <circle cx={1718} cy={826} r={10} fill="#fff" /><circle cx={1746} cy={826} r={10} fill="#fff" /><circle cx={1720} cy={828} r={4} fill={C.charcoal} /><circle cx={1748} cy={828} r={4} fill={C.charcoal} />
          </Svg>
        )}
        {lt > 13.6 && lt < 14.4 && <Puff x={1740} y={850} k={iv(lt, [13.6, 14.4], [0, 1])} c="#7A5634" r={50} />}
        {lt > 25.6 && lt < 26.6 && <Svg>{Array.from({length: 8}).map((_, i) => { const k = iv(lt, [25.6, 26.4], [0, 1]); return <circle key={i} cx={1730 + Math.cos(i * 0.8 + 2) * 180 * k} cy={830 - Math.sin(i * 0.8 + 2) * 100 * k} r={10} fill="#6B4A2E" />; })}</Svg>}
        {cam.z < 1.5 && <Foreground camX={0} t={t} />}
      </Camera>
      <Label t={lt} t0={0.2} t1={2.6} text="DANGER 1: THE RAPIDS 🌊" />
    </AbsoluteFill>
  );
};

const Shortcut: React.FC<P> = ({t, lt, tc, pf}) => {
  const zipIn = lt > 6.2 && lt < 9.5;
  const zipX = lt < 6.2 ? 960 : lt < 6.8 ? iv(lt, [6.2, 6.8], [960, 1420]) : lt < 9.5 ? 1420 : lt < 10.4 ? iv(lt, [9.5, 10.4], [1420, 560]) : 560;
  const catX = iv(lt, [12.5, 18], [1430, 1180]);
  const hide = lt > 10.4;
  const cam = shotAt([{from: 0, cx: 1100, cy: 700, z: 1.3}, {from: 1.0, cx: 1170, cy: 780, z: 2.3}, {from: 3.0, cx: 820, cy: 820, z: 2.5}, {from: 5.2, cx: 1100, cy: 700, z: 1.3},
    {from: 7.0, cx: 1420, cy: 820, z: 2.4, push: 0.06}, {from: 9.4, cx: 1000, cy: 700, z: 1.2}, {from: 12.3, cx: 1400, cy: 950, z: 3.2, push: 0.08}, {from: 14.6, cx: 700, cy: 860, z: 2.4}, {from: 17.6, cx: 1000, cy: 760, z: 1.5}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <JungleMorning camX={-220} t={t} /><Ground />
        <Svg>
          <g filter={pb_()}><circle cx={1250} cy={830} r={170} fill="#2F5E45" /><circle cx={1600} cy={820} r={180} fill="#2F5E45" /><path d="M 1330 1000 C 1330 760, 1530 760, 1530 1000 Z" fill="#0F1A14" /></g>
          <g opacity={lt > 6.6 && lt < 9.4 ? 1 : 0}><circle cx={1410} cy={880} r={8} fill="#fff" /><circle cx={1446} cy={880} r={8} fill="#fff" /></g>
          <g filter={pf_()}><rect x={1110} y={700} width={16} height={300} fill="#7a5a3a" /><path d="M 1000 700 L 1300 690 L 1340 740 L 1300 790 L 1000 790 Z" fill="#C8A26E" /></g>
          <text x={1150} y={760} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill="#5a3a1a">SHORTCUT</text>
          {[1040, 1270].map((x) => <g key={x} transform={`translate(${x} 735)`}><circle r={14} fill="#FBF7EE" stroke="#5a3a1a" strokeWidth={3} /><circle cx={-5} cy={-2} r={3} fill="#5a3a1a" /><circle cx={5} cy={-2} r={3} fill="#5a3a1a" /></g>)}
        </Svg>
        <Turtel x={hide ? 760 : 700} y={1000} scale={0.62} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} wave={lt > 18 && lt < 20 ? 1 : 0} />
        {!zipIn && <div style={{position: 'absolute', left: 0, top: 0, opacity: hide ? 1 : 1}}>
          <Rot x={zipX} y={900} deg={hide ? Math.sin(t * 50) * 3 : 0}>
            <Zip x={zipX} y={1000 - (lt < 6.2 ? hop(t, 6, 30) : 0)} scale={0.6} flip={lt > 9.5} running={lt > 6.2 && lt < 10.4} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 9.5 ? 1 : 0} />
          </Rot>
        </div>}
        {lt > 9.5 && lt < 10.4 && <Lines x={zipX} y={900} dir={-1} />}
        {lt > 12.5 && <Caterpillar x={catX} y={1000} t={t} wave={lt > 18 ? 1 : 0} />}
        {cam.z < 1.5 && <Foreground camX={-220} t={t} />}
      </Camera>
      {lt > 7.4 && lt < 8.6 && <div style={{position: 'absolute', left: 1340, top: 330, fontSize: 70}}>🐦</div>}
    </AbsoluteFill>
  );
};

const Cave: React.FC<P> = ({t, lt, tc, pf}) => {
  // Snooze hangs upside down from the big stalactite at (980, 250): face at about (858, 346)
  const woke = lt > 9;
  const puff = iv(lt, [4.0, 5.8, 6.0], [0, 1, 0]);
  const cam = shotAt([{from: 0, cx: 960, cy: 600, z: 1}, {from: 0.8, cx: 760, cy: 820, z: 2.4}, {from: 3.8, cx: 1120, cy: 820, z: 2.8, push: 0.06}, {from: 6.0, cx: 960, cy: 560, z: 1},
    {from: 9.0, cx: 900, cy: 380, z: 2.4, push: 0.05}, {from: 11.8, cx: 860, cy: 360, z: 3.2, push: 0.05}, {from: 16.8, cx: 1120, cy: 800, z: 2.6}, {from: 20.3, cx: 860, cy: 360, z: 3.2, push: 0.06}, {from: 26.4, cx: 1050, cy: 780, z: 2.4}, {from: 29.0, cx: 960, cy: 580, z: 1.1}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={lt > 6 && lt < 7 ? Math.sin(t * 80) * 10 : 0}>
        <CaveBG t={t} />
        <Rot x={980} y={330} deg={180}><Snooze x={980} y={400} scale={0.85} t={t} mouth={mouthOf('snooze', t, pf)} /></Rot>
        {woke && lt < 27 && <Svg><path d="M 840 346 q 8 -5 16 0 M 876 346 q 8 -5 16 0" stroke="#fff" strokeWidth={3} opacity={0.0} /></Svg>}
        {lt > 27 && <Svg><text x={760} y={460 - ((lt - 27) * 30) % 60} fontFamily={F} fontWeight={800} fontSize={50} fill="#CBB8F0">z z z</text></Svg>}
        <Turtel x={760} y={975} scale={0.6} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} surprised={lt > 6 && lt < 8 ? 1 : 0} />
        <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '1150px 900px', transform: `scale(${1 + puff * 0.06})`}}>
          <Zip x={1150} y={975} scale={0.6} flip t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 9 && lt < 21 ? 1 : lt > 26 ? 1 : 0} />
        </div>
        {puff > 0 && <Svg><circle cx={1092} cy={835} r={20 + puff * 14} fill="#F4C7CF" opacity={0.8} /></Svg>}
        <EchoRings x={1090} y={830} t={lt} t0={6.0} />
        <Bats t={lt} t0={6.6} />
        {cam.z < 1.5 && <Foreground camX={-300} t={t} />}
      </Camera>
      <Label t={lt} t0={0.2} t1={2.6} text="DANGER 2: THE ECHO CAVE 🦇" bg="#CBB8F0" />
      {lt > 6.0 && lt < 8.2 && ['echo…', 'echo…', 'echo…'].map((e, i) => <div key={i} style={{position: 'absolute', left: 1180 + i * 170, top: 300 + i * 70, fontFamily: F, fontWeight: 800, fontSize: 60 - i * 12, color: '#E6DAFF', opacity: iv(lt, [6.3 + i * 0.38, 6.5 + i * 0.38, 7.8, 8.2], [0, 1 - i * 0.25, 1 - i * 0.25, 0])}}>{e}</div>)}
    </AbsoluteFill>
  );
};

const Tunnels: React.FC<P> = ({t, lt, tc, pf}) => {
  const zipX = lt < 6 ? iv(lt, [0, 1.2], [1100, 1300]) : lt < 8 ? iv(lt, [6, 8], [1300, 860]) : 860;
  const walk = lt > 12.8;
  const cam = shotAt([{from: 0, cx: 960, cy: 600, z: 1}, {from: 3.4, cx: 1440, cy: 900, z: 2.4, push: 0.08}, {from: 6.0, cx: 1200, cy: 800, z: 2.2}, {from: 8.0, cx: 760, cy: 840, z: 2.3}, {from: 11.3, cx: 620, cy: 820, z: 2.5}, {from: 12.8, cx: 760, cy: 640, z: 1.2}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={lt > 3.5 && lt < 4.2 ? Math.sin(t * 70) * 8 : 0}>
        <CaveBG t={t} />
        <Tunnel x={480} w={300} n="1" /><Tunnel x={960} w={300} n="2" /><Tunnel x={1440} w={440} n="3" />
        <CrocPrints x={1440} y={1000} />
        {lt > 4 && <Svg><text x={1440} y={760 - ((lt * 40) % 60)} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={70} fill="#8E7FB5">Z Z Z</text></Svg>}
        {!walk ? <Turtel x={560} y={1020} scale={0.55} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} /> : <Turtel x={iv(lt, [12.8, 16.5], [560, 480])} y={1020} scale={0.55 * iv(lt, [12.8, 17], [1, 0.6])} walking stepFrame={pf / 2} t={tc} />}
        {!walk && <Zip x={zipX} y={1020 - (lt < 1.2 ? hop(t, 8, 40) : lt > 6 && lt < 8 ? hop(t, 10, 14) : 0)} scale={0.55} flip={lt > 6} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 3.6 && lt < 8 ? 1 : 0} />}
        {walk && <Zip x={iv(lt, [12.8, 16.5], [700, 520])} y={1020 - hop(t, 6, 20)} scale={0.55 * iv(lt, [12.8, 17], [1, 0.6])} flip t={tc} />}
        {lt > 7.6 && lt < 10.4 && <Sweat x={820} y={800} t={t} />}
      </Camera>
    </AbsoluteFill>
  );
};

const FogScene: React.FC<P> = ({t, lt, tc, pf}) => {
  const fogD = lt < 5.4 ? 0.97 : iv(lt, [5.4, 6.4], [0.97, 0.18]);
  const gone = lt > 22.6;
  const zipX = gone ? iv(lt, [22.6, 23.2], [760, 2300]) : 760;
  const cam = shotAt([{from: 0, cx: 900, cy: 700, z: 1.3}, {from: 2.8, cx: 900, cy: 800, z: 2.2}, {from: 5.6, cx: 1250, cy: 820, z: 2.3, push: 0.05}, {from: 9.2, cx: 520, cy: 820, z: 2.6},
    {from: 11.6, cx: 1250, cy: 820, z: 2.5}, {from: 13.4, cx: 700, cy: 820, z: 2.4}, {from: 15.6, cx: 1000, cy: 700, z: 1.2}, {from: 19.0, cx: 900, cy: 760, z: 1.8, push: 0.05}, {from: 22.4, cx: 960, cy: 640, z: 1.05}], lt);
  const eye = (x: number, y: number, b = false) => <Svg><circle cx={x - 18} cy={y} r={14} fill="#fff" stroke={C.charcoal} strokeWidth={3} /><circle cx={x + 18} cy={y} r={14} fill="#fff" stroke={C.charcoal} strokeWidth={3} />{!b && <><circle cx={x - 16} cy={y + 2} r={5} fill={C.charcoal} /><circle cx={x + 20} cy={y + 2} r={5} fill={C.charcoal} /></>}{b && <path d={`M ${x - 32} ${y} l 28 0 M ${x + 4} ${y} l 28 0`} stroke={C.charcoal} strokeWidth={5} />}</Svg>;
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <MountainBG t={t} />
        {lt > 19 && <Svg><g opacity={0.8}>{[0, 1, 2].map((i) => <ellipse key={i} cx={1950} cy={760 - i * 60} rx={200} ry={60} fill="#fff" />)}</g></Svg>}
        <Turtel x={480} y={1000} scale={0.58} t={tc} blink={blink(tc)} mouth={mouthOf('turtel', t, pf)} />
        <Mango x={1250} y={880} scale={0.6} flip t={tc} mouth={mouthOf('mango', t, pf)} laugh={lt > 15.6 && lt < 18.8} shock={lt > 9.4 && lt < 11.4 ? 1 : 0} />
        <TollBox x={1250} y={1000} gate={iv(lt, [16.2, 16.8], [0, 1])} />
        {!gone || zipX < 2200 ? <Zip x={zipX} y={1000} scale={0.58} running={gone} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt < 5.6 ? 1 : 0} /> : null}
        {gone && <Lines x={zipX} y={900} />}
        <Fog t={t} d={fogD} />
        {lt < 6 && eye(817, 904)}
        {lt > 4.6 && lt < 6 && eye(1241, 769, lt > 4.8 && lt < 5.0)}
      </Camera>
      <Label t={lt} t0={0.2} t1={2.6} text="DANGER 3: THE FOG 🌫️" bg="#DDE4E6" />
    </AbsoluteFill>
  );
};

const LogScene: React.FC<P> = ({t, lt, tc, pf}) => {
  const frozen = lt > 3.8 && lt < 6.5;
  const lf = frozen ? 3.8 : lt;
  const onLog = lf < 6.5;
  const zipX = lf < 1.0 ? 380 : lf < 2.6 ? iv(lf, [1.0, 2.6], [380, 950]) : 950;
  const zipY = LIP - 46 - (lf > 1.0 && lf < 2.6 ? hop(lf, 9, 50) : 0);
  const turX = iv(lt, [10.4, 12], [-100, 330]);
  const cam = shotAt([{from: 0, cx: 900, cy: 620, z: 1.2}, {from: 2.8, cx: 950, cy: 700, z: 2.6, push: 0.05}, {from: 6.5, cx: 960, cy: 600, z: 1}, {from: 7.8, cx: 940, cy: 860, z: 2.6, push: 0.06}, {from: 10.4, cx: 600, cy: 700, z: 1.6}, {from: 12.0, cx: 960, cy: 540, z: 1}], lt);
  return (
    <AbsoluteFill style={{filter: frozen ? 'saturate(0.55) sepia(0.25)' : undefined}}>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z + (frozen ? iv(lt, [3.8, 6.5], [0, 0.3]) : 0)} shake={lt > 6.5 && lt < 7 ? Math.sin(t * 80) * 14 : lf > 3 && lf < 3.8 ? Math.sin(t * 40) * 3 : 0}>
        <WaterfallEdge t={frozen ? 3.8 : t} />
        <TurtleStones t={t} />
        <Log state={onLog ? 0 : 1} wob={lf > 3 && lf < 3.8 ? Math.sin(t * 30) * 1.5 : 0} />
        {onLog ? <Zip x={zipX} y={zipY} scale={0.5} t={frozen ? 3.8 : tc} mouth={mouthOf('zip', t, pf)} shock={lf > 3 ? 1 : 0} /> : <ZipHang x={950} y={LIP - 14} t={t} tc={tc} pf={pf} />}
        {lt > 6.5 && lt < 8 && <Svg><g transform={`translate(${1200} ${iv(lt, [6.5, 8], [LIP - 20, 1300])}) rotate(${(lt - 6.5) * 120})`} filter={pf_()}><rect x={-240} y={-25} width={480} height={50} rx={24} fill="#8A6040" /></g></Svg>}
        {lt > 10.4 && <Turtel x={turX} y={680} scale={0.42} walking={lt < 12} stepFrame={pf / 2} t={tc} surprised={lt > 12 ? 1 : 0} />}
      </Camera>
      <Freeze on={frozen} />
      {lt > 12 && lt < 15.6 && (
        <AbsoluteFill style={{background: `rgba(20,30,40,${0.5 * iv(lt, [12, 12.4], [0, 1])})`}}>
          <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(960px, 540px) scale(${pop(lt, 12.1, 0.4)})`}}><OldMap x={0} y={0} s={1.9} t={t} stones /></div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const Rescue: React.FC<P> = ({t, lt, tc, pf}) => {
  // Turtel crosses the stone turtles (3 -> 19), the log catapults Zip (20) onto his shell (21)
  const steps = [3, 4.6, 6.2, 7.8, 9.4, 11, 12.6];
  let si = -1; for (let i = 0; i < steps.length; i++) if (lt > steps[i]) si = i;
  const from = si <= 0 ? 330 : STONES[si - 1].x, to = si < 0 ? 330 : STONES[si].x;
  const k = si < 0 ? 0 : iv(lt, [steps[si], steps[si] + 1.0], [0, 1], Easing.inOut(Easing.quad));
  let tx = from + (to - from) * k;
  const back = lt > 27.6;
  if (back) tx = iv(lt, [27.6, 38], [930, 330]);
  const ty = 690 - (si >= 0 && k > 0 && k < 1 ? arc(k, 22) * -1 : 0);
  const flyK = iv(lt, [20.2, 21.0], [0, 1]);
  const flying = lt > 20.2 && lt < 21.0;
  const onShell = lt >= 21.0;
  const slip = iv(lt, [12.4, 13.4], [0, 1]);
  const cam = shotAt([{from: 0, cx: 520, cy: 640, z: 2.2}, {from: 2.6, cx: 900, cy: 640, z: 1.15}, {from: 5.0, cx: 950, cy: 860, z: 2.6}, {from: 7.4, cx: 700, cy: 680, z: 2.4, dx: 120},
    {from: 11.0, cx: 950, cy: 860, z: 2.6}, {from: 15.0, cx: 880, cy: 640, z: 2.6, push: 0.05}, {from: 18.0, cx: 920, cy: 700, z: 1.6}, {from: 21.2, cx: 930, cy: 620, z: 2.8, push: 0.05}, {from: 27.6, cx: 700, cy: 620, z: 1.6, dx: -200}, {from: 34.0, cx: 960, cy: 560, z: 1}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={lt > 20 && lt < 20.4 ? Math.sin(t * 90) * 14 : lt > 21 && lt < 21.3 ? Math.sin(t * 90) * 8 : 0}>
        <WaterfallEdge t={t} />
        <TurtleStones t={t} />
        {lt < 20.6 && <Log state={lt < 20 ? 1 : 2} snapK={iv(lt, [20, 20.6], [0, 1])} />}
        {lt < 20.2 && <ZipHang x={950} y={LIP - 14} t={t} tc={tc} pf={pf} slip={slip} />}
        {back ? <Flip x={tx}><Turtel x={tx} y={690} scale={0.42} walking stepFrame={pf / 2} t={tc} /></Flip>
          : lt > 21 && lt < 27.6 ? <TurtelFront x={930} y={700} scale={0.36} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} shock={lt < 22.5 ? 0.6 : 0} />
          : <Turtel x={tx} y={ty} scale={0.42} walking={si >= 0 && k > 0 && k < 1} stepFrame={pf / 2} t={tc} mouth={mouthOf('turtel', t, pf)} surprised={lt > 20 && lt < 21 ? 1 : 0} />}
        {flying && <Rot x={950 - 20 * flyK} y={LIP + 80 - flyK * 230 + arc(flyK, 260)} deg={flyK * 360}><Zip x={950 - 20 * flyK} y={LIP + 160 - flyK * 230 + arc(flyK, 260)} scale={0.45} t={tc} shock={1} /></Rot>}
        {onShell && <Zip x={back ? tx : 930} y={back ? 610 : 560 - (lt < 21.3 ? arc(iv(lt, [21, 21.3], [0, 1]), 30) : 0)} scale={0.36} flip={back} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt < 23 ? 1 : 0} />}
        {lt > 21 && lt < 23 && <Stars x={930} y={480} t={t} r={50} />}
        {lt > 24.6 && lt < 27.4 && <Svg><text x={930} y={450} textAnchor="middle" fontSize={50} fill="#E0453A">♥</text></Svg>}
      </Camera>
    </AbsoluteFill>
  );
};

const Grotto: React.FC<P> = ({t, lt, tc, pf}) => {
  const flash = iv(lt, [0.5, 0.9, 1.6], [0, 1, 0]);
  const twitch = lt > 17.6 && lt < 18.6;
  const cam = shotAt([{from: 0, cx: 600, cy: 640, z: 1.5}, {from: 1.6, cx: 1000, cy: 560, z: 1, push: 0.04}, {from: 3.8, cx: 620, cy: 820, z: 3.0, push: 0.05}, {from: 6.6, cx: 1400, cy: 780, z: 2.2},
    {from: 9.8, cx: 620, cy: 820, z: 2.8}, {from: 12.2, cx: 1400, cy: 780, z: 2.2}, {from: 14.8, cx: 1660, cy: 700, z: 1.8}, {from: 16.5, cx: 690, cy: 840, z: 3.3, push: 0.1}, {from: 20.8, cx: 1100, cy: 640, z: 1.2}, {from: 24.2, cx: 1450, cy: 760, z: 2.6}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z}>
        <GrottoBG t={t} />
        <GoldTree x={1000} y={890} t={t} />
        <NicePath x={1560} y={900} />
        <Ellie x={1450} y={1010} scale={0.68} flip talking={talking('ellie', t)} t={tc} />
        <Sunglasses x={1450 - 186 * 0.68} y={1010 - 268 * 0.68} s={0.8} />
        <Svg><path d="M 1180 940 Q 1450 900 1720 940 L 1720 1020 L 1180 1020 Z" fill="#38B6C9" opacity={0.9} filter={pb_()} /></Svg>
        {lt > 22 && <Coconut x={1262} y={955} />}
        <TurtelFront x={460} y={940} scale={0.5} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} shock={lt > 9 && lt < 12 ? 0.6 : 0} />
        <Zip x={640} y={950 + (twitch ? Math.sin(t * 80) * 3 : 0)} scale={0.55} t={tc} mouth={mouthOf('zip', t, pf)} shock={lt > 9 && lt < 21 ? 1 : 0} />
        {lt > 3.8 && lt < 6.6 && <Svg><circle cx={668} cy={796} r={6} fill="#F5B82E" opacity={0.9} /><text x={700} y={760} fontSize={40} fill="#FFE08A">✦</text></Svg>}
        {twitch && <Svg><path d="M 650 780 l 20 -6" stroke={C.charcoal} strokeWidth={4} /></Svg>}
      </Camera>
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
    </AbsoluteFill>
  );
};

const Button: React.FC<P> = ({t, lt, tc, pf}) => {
  const zipGone = lt > 11.3;
  const zipX = lt < 8.4 ? 700 : lt < 11.3 ? iv(lt, [8.4, 9.4, 9.6, 10.6], [700, 760, 760, 820]) : iv(lt, [11.3, 11.8], [820, 2400]);
  const snoozeX = lt < 13 ? iv(lt, [0, 13], [-300, 120]) : iv(lt, [13, 19.5], [120, 1500]);
  const birdY = iv(lt, [12.9, 13.6], [300, 1000], Easing.in(Easing.quad));
  const end = lt > 19.6;
  const cam = shotAt([{from: 0, cx: 960, cy: 620, z: 1.2}, {from: 0.8, cx: 820, cy: 820, z: 1.8}, {from: 4.8, cx: 560, cy: 780, z: 2.4}, {from: 6.8, cx: 760, cy: 820, z: 2.4}, {from: 10.8, cx: 1000, cy: 620, z: 1.1},
    {from: 13.0, cx: 960, cy: 820, z: 1.7}], lt);
  return (
    <AbsoluteFill>
      <Camera W={W} H={H} cx={cam.cx} cy={cam.cy} z={cam.z} shake={lt > 12.3 && lt < 12.6 ? Math.sin(t * 90) * 8 : 0}>
        <GrottoBG t={t} />
        <GoldTree x={1300} y={890} t={t} fruit={false} />
        <Svg>{[0, 1, 2, 3].map((i) => { const kk = iv(lt, [1.6 + i * 0.1, 2.2 + i * 0.1], [0, 1], outE); const tx = [560, 700, 1150, 1400][i]; return <g key={i} filter={pf_()} transform={`translate(${960 + (tx - 960) * kk} ${900 + arc(kk, 120)}) scale(2)`}><path d="M 0 0 L 34 -10 Q 40 12 0 20 Z" fill="#F5B82E" stroke="#C88A1E" strokeWidth={3} /></g>; })}
          {lt < 1.6 && <ellipse cx={960} cy={890} rx={60} ry={50} fill="#F5B82E" stroke="#C88A1E" strokeWidth={3} />}</Svg>
        <Ellie x={1500} y={980} scale={0.45} flip t={tc} />
        <TurtelFront x={560} y={950} scale={0.5} t={tc} viseme={visemeAt(words, 'turtel', t)} blink={blink(tc)} smug={lt > 12} />
        {!zipGone || zipX < 2300 ? <Zip x={zipX} y={960 - (lt > 8.4 && lt < 11 ? Math.abs(Math.sin((lt - 8.4) * Math.PI / 1.2)) * 30 : 0)} scale={0.55} running={zipGone} t={tc} mouth={mouthOf('zip', t, pf)} /> : null}
        {zipGone && lt < 12.2 && <Lines x={zipX} y={880} />}
        {lt > 12.3 && <><Puff x={1920} y={900} k={iv(lt, [12.3, 13.3], [0, 1])} r={90} /><Stars x={1880} y={760} t={t} r={60} /></>}
        {lt > 12.9 && lt < 14 && <Bird x={1700} y={birdY} rot={(lt - 12.9) * 400} />}
        <Snooze x={snoozeX} y={1060} scale={0.9} t={t} mouth={mouthOf('snooze', t, pf)} />
      </Camera>
      {end && (
        <AbsoluteFill style={{background: `rgba(30,42,58,${0.82 * iv(lt, [19.6, 20.2], [0, 1])})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', transform: `scale(${pop(lt, 19.7, 0.5)}) rotate(-2deg)`}}><span style={{background: C.cream, fontFamily: F, fontWeight: 800, fontSize: 100, padding: '14px 50px', color: C.charcoal}}>TURTEL THINGS <span style={{color: C.leaf}}>STUDIO</span></span></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', transform: `scale(${pop(lt, 20.2, 0.4)})`}}><span style={{background: lt > 21.6 ? '#6b7682' : C.brick, color: C.cream, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '16px 52px'}}>{lt > 21.6 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</span></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 42, color: C.mustard, opacity: iv(lt, [20.8, 21.2], [0, 1])}}>Next episode: Jungle Wrapped 2026 🎁</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC<P>> = {cold: Cold, map: MapScene, rapids: Rapids, shortcut: Shortcut, cave: Cave, tunnels: Tunnels, fog: FogScene, log: LogScene, rescue: Rescue, grotto: Grotto, button: Button};

export const Waterfall2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  BOIL = Math.floor(frame / 4) % 3;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const Scene = SCENES[sc.id];
  const flash = sc.start > 0 && sc.id !== 'map' ? iv(lt, [0, 0.3], [0.4, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.25], [1, 0]), iv(t, [tl.duration - 0.8, tl.duration], [0, 1]));
  const capsOff = sc.id === 'button' && lt > 19.6;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Scene t={t} lt={lt} tc={tc} pf={pf} />
      {sc.id === 'cold' && <Label t={lt} t0={9.6} t1={12.2} text="THIS MORNING ☀️" />}
      {!capsOff && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={0.33} />
      <Finish />
      {flash > 0 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 40%, rgba(255,200,110,0.9), rgba(255,140,70,0.3) 50%, rgba(255,120,60,0) 75%)', mixBlendMode: 'screen', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('waterfall2/mix.wav')} />
    </AbsoluteFill>
  );
};

export const Waterfall2Thumb: React.FC = () => {
  BOIL = 0;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <Camera W={1920} H={1080} cx={900} cy={760} z={1.7}>
        <WaterfallEdge t={0.6} />
        <TurtleStones t={0} />
        <Log state={1} />
        <ZipHang x={950} y={LIP - 14} t={0} tc={0} pf={0} s={0.55} />
        <TurtelFront x={700} y={700} scale={0.4} t={0} shock={0.8} />
      </Camera>
      <div style={{position: 'absolute', left: 0, right: 50, top: 50, textAlign: 'right'}}><span style={{display: 'inline-block', background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 140, padding: '4px 44px', transform: 'rotate(-3deg)', textShadow: '5px 5px 0 #2B2B2B'}}>SHORTCUT?!</span></div>
      <PaperTexture opacity={0.3} />
    </AbsoluteFill>
  );
};
