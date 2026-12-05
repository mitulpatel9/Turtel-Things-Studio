// Art for the TURTEL CITY special (all original designs).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useBoil, C} from '../paper';
import {N} from './neon';
import {F} from '../ui';

const Svg: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity}} width={1} height={1}>{children}</svg>
);
const useF = () => `url(#paper${useBoil()})`;
const rng = (seed: number) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

// ---------- vehicles ----------
// Sports coupe, side view facing right. (x,y) = ground point under centre. driver: 'turtel' | 'croc' | null
export const Car: React.FC<{x: number; y: number; scale?: number; t?: number; speed?: number; driver?: 'turtel' | 'croc' | null; tilt?: number; doorOpen?: number; color?: string}> = ({x, y, scale = 1, t = 0, speed = 0, driver = null, tilt = 0, doorOpen = 0, color = N.magenta}) => {
  const f = useF();
  const wheelRot = (t * speed * 900) % 360;
  const bounce = speed > 0 ? Math.sin(t * 30) * 2 : 0;
  const wheel = (wx: number) => (
    <g transform={`translate(${wx} -48) rotate(${wheelRot})`}>
      <circle r={48} fill={N.line} /><circle r={30} fill="#C9C9D6" />
      {[0, 60, 120].map((a) => <rect key={a} x={-4} y={-30} width={8} height={60} fill="#7a7a8e" transform={`rotate(${a})`} />)}
      <circle r={8} fill={N.line} />
    </g>
  );
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${tilt})`}>
        <ellipse cx={0} cy={4} rx={290} ry={18} fill="rgba(10,5,20,0.4)" />
        <g transform={`translate(0 ${bounce})`}>
          <g filter={f}>
            <path d="M -270 -60 L -260 -110 C -200 -120, -140 -130, -100 -132 L -40 -190 C 20 -200, 120 -198, 160 -180 L 220 -130 C 260 -126, 280 -110, 286 -80 L 290 -60 Z" fill={color} />
            <path d="M -30 -180 L 20 -186 L 20 -134 L -84 -134 Z" fill={N.cyan} opacity={0.75} />
            <path d="M 34 -186 C 90 -188, 130 -184, 152 -170 L 196 -134 L 34 -134 Z" fill={N.cyan} opacity={0.75} />
            <rect x={-270} y={-80} width={560} height={14} fill={N.purple} />
            <path d="M 250 -110 L 290 -104 L 290 -88 L 250 -92 Z" fill={N.yellow} />
            <path d="M -268 -106 L -248 -106 L -248 -90 L -270 -90 Z" fill={N.red} />
          </g>
          {driver && (
            <g filter={f}>
              {driver === 'turtel' ? (
                <g transform="translate(40 -150)">
                  <ellipse cx={0} cy={0} rx={40} ry={34} fill={C.skin} />
                  <path d="M -38 -14 Q 0 -36 38 -14 L 38 -4 Q 0 -24 -38 -4 Z" fill="#E0453A" />
                  <rect x={-4} y={-14} width={46} height={20} rx={7} fill={N.line} />
                  <path d="M 10 16 Q 24 24 36 14" stroke="#3d6b3d" strokeWidth={4} fill="none" />
                </g>
              ) : (
                <g transform="translate(40 -150)">
                  <ellipse cx={0} cy={0} rx={38} ry={30} fill="#5E8C3A" />
                  <rect x={10} y={-6} width={70} height={30} rx={14} fill="#5E8C3A" />
                  <circle cx={-6} cy={-18} r={10} fill="#fff" /><circle cx={-4} cy={-18} r={5} fill={N.line} />
                </g>
              )}
            </g>
          )}
          {doorOpen > 0 && <g filter={f}><path d={`M 20 -134 L ${20 + 120 * doorOpen} -${150 + 20 * doorOpen} L ${20 + 120 * doorOpen} -60 L 20 -66 Z`} fill={color} /></g>}
          <g filter={f}>{wheel(-170)}{wheel(170)}</g>
          {speed > 0.3 && [0, 1, 2].map((i) => <circle key={i} cx={-300 - ((t * 400 + i * 50) % 160)} cy={-60 - i * 6} r={14 + ((t * 400 + i * 50) % 160) / 8} fill="rgba(200,190,220,0.35)" />)}
        </g>
      </g>
    </Svg>
  );
};

export const Van: React.FC<{x: number; y: number; scale?: number; t?: number; speed?: number; doorOpen?: number}> = ({x, y, scale = 1, t = 0, speed = 0, doorOpen = 0}) => {
  const f = useF();
  const wr = (t * speed * 700) % 360;
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse cx={0} cy={4} rx={300} ry={18} fill="rgba(10,5,20,0.4)" />
        <g filter={f}>
          <path d="M -300 -60 L -300 -300 L 160 -300 C 230 -300, 260 -240, 290 -170 L 300 -60 Z" fill="#5C3C8C" />
          <path d="M 170 -280 C 220 -276, 246 -230, 268 -180 L 170 -180 Z" fill={N.cyan} opacity={0.7} />
          <rect x={-300} y={-120} width={600} height={16} fill={N.line} />
        </g>
        {/* hyena gang logo (our own design) */}
        <g transform="translate(-80 -200)" filter={f}>
          <circle r={62} fill={N.yellow} />
          <path d="M -36 -20 L -20 -56 L -6 -24 M 6 -24 L 20 -56 L 36 -20" fill="#C9A36A" stroke={N.line} strokeWidth={6} />
          <path d="M -30 10 Q 0 40 30 10" stroke={N.line} strokeWidth={8} fill="none" />
          <circle cx={-16} cy={-6} r={6} fill={N.line} /><circle cx={16} cy={-6} r={6} fill={N.line} />
        </g>
        {doorOpen > 0 && <g filter={f}><rect x={-20} y={-290} width={130 * doorOpen} height={220} fill="#4A2F73" /></g>}
        <g filter={f}>
          {[-190, 190].map((wx) => (
            <g key={wx} transform={`translate(${wx} -50) rotate(${wr})`}><circle r={50} fill={N.line} /><circle r={28} fill="#9a9aae" /><rect x={-4} y={-28} width={8} height={56} fill="#5a5a6e" /></g>
          ))}
        </g>
      </g>
    </Svg>
  );
};

// ---------- Hyena Gang ----------
// Side view facing right (flip = left). pose: idle | walk | hit | goo (stuck) | aim
export const Hyena: React.FC<{x: number; y: number; scale?: number; flip?: boolean; t?: number; mouth?: number; pose?: string; boss?: boolean; spin?: number}> = ({x, y, scale = 1, flip, t = 0, mouth = 0, pose = 'idle', boss, spin = 0}) => {
  const f = useF();
  const fur = boss ? '#B58A55' : '#C9A36A', spot = '#6E4F2E';
  const walk = pose === 'walk' ? Math.sin(t * 12) : 0;
  const bob = pose === 'hit' ? 0 : Math.abs(Math.sin(t * 5)) * 4;
  const r = rng(boss ? 7 : 3);
  return (
    <Svg>
      <g transform={`translate(${x} ${y - bob}) scale(${(flip ? -1 : 1) * scale} ${scale}) rotate(${spin})`}>
        <ellipse cx={0} cy={6} rx={110} ry={14} fill="rgba(10,5,20,0.35)" />
        <g filter={f}>
          <rect x={-70 + walk * 10} y={-110} width={26} height={110} rx={10} fill={spot} />
          <rect x={40 - walk * 10} y={-110} width={26} height={110} rx={10} fill={spot} />
          <path d="M -120 -150 Q -150 -170 -140 -120" stroke={spot} strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d="M -110 -110 C -120 -190, 60 -230, 110 -170 C 120 -130, 90 -100, 60 -100 L -90 -100 Z" fill={fur} />
          <path d="M -60 -190 C -20 -210, 40 -210, 80 -185 L 60 -160 C 20 -180, -30 -180, -60 -165 Z" fill={spot} />
          <rect x={-58 + walk * 10} y={-110} width={26} height={112} rx={10} fill={fur} />
          <rect x={52 - walk * 10} y={-110} width={26} height={112} rx={10} fill={fur} />
        </g>
        {Array.from({length: 7}).map((_, i) => <circle key={i} cx={-80 + r() * 160} cy={-170 + r() * 60} r={7 + r() * 6} fill={spot} />)}
        <g filter={f}>
          <ellipse cx={130} cy={-220} rx={62} ry={52} fill={fur} />
          <path d="M 170 -210 C 220 -210, 240 -190, 236 -178 C 220 -168, 190 -170, 170 -178 Z" fill={fur} />
          <path d="M 96 -262 L 84 -320 L 128 -272 Z" fill={spot} /><path d="M 140 -268 L 150 -328 L 170 -262 Z" fill={spot} />
          {boss && <path d="M 70 -258 C 90 -300, 190 -300, 200 -258 L 230 -252 L 230 -240 L 70 -244 Z" fill={N.red} />}
        </g>
        {boss ? <rect x={130} y={-240} width={64} height={22} rx={8} fill={N.line} /> : <><circle cx={160} cy={-232} r={10} fill="#fff" /><circle cx={164} cy={-232} r={5} fill={N.line} /></>}
        <circle cx={232} cy={-192} r={9} fill={N.line} />
        {mouth > 0.08 || pose === 'idle' || pose === 'aim' ? (
          <path d={`M 170 -176 Q 200 ${-150 - mouth * 10} 230 -172`} fill="#fff" stroke={N.line} strokeWidth={4} />
        ) : <path d="M 176 -176 Q 200 -168 226 -176" stroke={N.line} strokeWidth={4} fill="none" />}
        {boss && <path d="M 80 -170 Q 120 -120 170 -168" stroke={N.yellow} strokeWidth={8} fill="none" />}
        {pose === 'aim' && <g filter={f}><rect x={150} y={-140} width={110} height={30} rx={8} fill="#5a5a6e" /><rect x={250} y={-136} width={30} height={22} fill={N.lime} /></g>}
        {pose === 'hit' && [0, 1, 2].map((i) => <text key={i} x={100 + Math.cos(t * 6 + i * 2) * 70} y={-300 + Math.sin(t * 6 + i * 2) * 20} fontSize={40} fill={N.yellow} fontFamily={F} fontWeight={800}>★</text>)}
        {pose === 'goo' && <g filter={f}><path d="M -140 -10 C -150 -160, 0 -280, 120 -230 C 260 -200, 260 -40, 200 0 Z" fill={N.lime} opacity={0.85} /></g>}
      </g>
    </Svg>
  );
};

// Crocodile driver (grumpy, gets soaked). Facing right (flip = left).
export const Croc: React.FC<{x: number; y: number; scale?: number; flip?: boolean; t?: number; mouth?: number; wet?: boolean; rot?: number}> = ({x, y, scale = 1, flip, t = 0, mouth = 0, wet, rot = 0}) => {
  const f = useF();
  const g = '#5E8C3A', d = '#476E2A';
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * scale} ${scale}) rotate(${rot})`}>
        <g filter={f}>
          <rect x={-60} y={-110} width={30} height={110} rx={10} fill={d} />
          <rect x={30} y={-110} width={30} height={110} rx={10} fill={d} />
          <path d="M -90 -120 C -200 -110, -220 -60, -260 -40 C -200 -70, -140 -80, -90 -80 Z" fill={g} />
          <ellipse cx={0} cy={-170} rx={90} ry={80} fill={g} />
          <ellipse cx={20} cy={-160} rx={60} ry={50} fill="#C9D9A0" />
          <rect x={40} y={-290} width={170} height={60} rx={28} fill={g} />
          <ellipse cx={60} cy={-290} rx={36} ry={34} fill={g} />
          <path d={`M 60 ${-240 + mouth * 6} L 206 ${-236 + mouth * 22} L 206 ${-226 + mouth * 22} L 60 ${-232 + mouth * 6} Z`} fill={d} />
          <rect x={60} y={-128} width={90} height={22} rx={8} fill="#E8E2D2" transform="rotate(-30 60 -128)" />
        </g>
        <circle cx={66} cy={-308} r={14} fill="#fff" /><circle cx={70} cy={-306} r={7} fill={N.line} />
        <path d="M 46 -326 L 86 -318" stroke={N.line} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${80 + i * 26} -236 l 8 12 l 8 -12`} fill="#fff" />)}
        {wet && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={-40 + i * 40} cy={-60 + ((t * 300 + i * 50) % 140)} rx={6} ry={10} fill={N.cyan} />)}
      </g>
    </Svg>
  );
};

// ---------- props ----------
export const Fountain: React.FC<{x: number; y: number; t: number; splash?: number}> = ({x, y, t, splash = 0}) => {
  const f = useF();
  return (
    <Svg>
      <g transform={`translate(${x} ${y})`}>
        <g filter={f}>
          <ellipse cx={0} cy={-30} rx={220} ry={50} fill="#7A6AA6" />
          <ellipse cx={0} cy={-40} rx={190} ry={36} fill={N.cyan} />
          <rect x={-20} y={-180} width={40} height={140} fill="#7A6AA6" />
          <ellipse cx={0} cy={-180} rx={70} ry={18} fill="#7A6AA6" />
        </g>
        {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={Math.cos(i) * 50 * ((t * 1.5 + i / 6) % 1)} cy={-200 + 140 * ((t * 1.5 + i / 6) % 1) ** 2 - 60 * Math.sin(Math.PI * ((t * 1.5 + i / 6) % 1))} rx={6} ry={10} fill={N.cyan} />)}
        {splash > 0 && splash < 1 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <ellipse key={`s${i}`} cx={Math.cos(i * 0.8 - 2.7) * 260 * splash} cy={-60 - Math.sin(Math.PI * splash) * 240 * Math.abs(Math.sin(i * 0.8 + 0.4))} rx={14} ry={20} fill={N.cyan} />)}
      </g>
    </Svg>
  );
};

export const TrafficLight: React.FC<{x: number; y: number; state: 'red' | 'green'}> = ({x, y, state}) => {
  const f = useF();
  return (
    <Svg>
      <g transform={`translate(${x} ${y})`} filter={f}>
        <rect x={-10} y={-420} width={20} height={420} fill="#3A2E55" />
        <rect x={-40} y={-560} width={80} height={170} rx={16} fill={N.line} />
        <circle cx={0} cy={-520} r={24} fill={state === 'red' ? N.red : '#3a1a24'} />
        <circle cx={0} cy={-440} r={24} fill={state === 'green' ? '#5CE65C' : '#1a3a24'} />
      </g>
    </Svg>
  );
};

export const Barrel: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => {
  const f = useF();
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale})`} filter={f}>
        <rect x={-50} y={-140} width={100} height={140} rx={14} fill={N.red} />
        <rect x={-50} y={-110} width={100} height={12} fill={N.line} /><rect x={-50} y={-40} width={100} height={12} fill={N.line} />
        <path d="M -14 -84 L 0 -64 L 14 -84 L 0 -74 Z" fill={N.yellow} />
      </g>
    </Svg>
  );
};

export const Cage: React.FC<{x: number; y: number; open: number; scale?: number}> = ({x, y, open, scale = 1}) => {
  const f = useF();
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <g filter={f}>
          <rect x={-130} y={-12} width={260} height={16} fill="#5a5a6e" />
          <rect x={-130} y={-330} width={260} height={16} fill="#5a5a6e" />
          {[-120, -80, -40, 0, 40, 80, 120].map((bx) => <rect key={bx} x={bx - 5} y={-316 - (bx > -60 && bx < 60 ? open * 300 : 0)} width={10} height={306} fill="#8a8aa0" />)}
        </g>
        {open < 0.05 && <rect x={-20} y={-180} width={40} height={36} rx={6} fill={N.yellow} stroke={N.line} strokeWidth={5} />}
      </g>
    </Svg>
  );
};

export const HealthPack: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => s <= 0 ? null : (
  <Svg>
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#paper0)">
      <rect x={-46} y={-46} width={92} height={92} rx={18} fill="#fff" />
      <rect x={-12} y={-34} width={24} height={68} fill="#5CE65C" /><rect x={-34} y={-12} width={68} height={24} fill="#5CE65C" />
    </g>
  </Svg>
);

export const Phone: React.FC<{x: number; y: number; s: number; talking: boolean; t: number}> = ({x, y, s, talking, t}) => s <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 540, transform: `scale(${s}) rotate(4deg)`, transformOrigin: 'bottom right', background: N.line, borderRadius: 36, padding: 16, boxShadow: `0 0 40px ${N.magenta}`}}>
    <div style={{width: '100%', height: '100%', borderRadius: 24, background: `linear-gradient(180deg, ${N.purple}, ${N.night})`, position: 'relative', overflow: 'hidden', fontFamily: F, color: N.white, textAlign: 'center'}}>
      <div style={{marginTop: 30, fontSize: 26, opacity: 0.8}}>INCOMING CALL</div>
      <div style={{marginTop: 6, fontSize: 40, fontWeight: 800, color: N.yellow}}>UNKNOWN 😈</div>
      <svg width={268} height={260} style={{position: 'absolute', left: 0, top: 150}}>
        <g transform={`translate(-20 ${330 + (talking ? Math.sin(t * 20) * 3 : 0)}) scale(1.1)`}>
          <ellipse cx={130} cy={-220} rx={62} ry={52} fill="#B58A55" stroke={N.line} strokeWidth={6} />
          <path d="M 96 -262 L 84 -320 L 128 -272 Z" fill="#6E4F2E" /><path d="M 140 -268 L 150 -328 L 170 -262 Z" fill="#6E4F2E" />
          <rect x={100} y={-246} width={64} height={22} rx={8} fill={N.line} />
          <path d={`M 104 -196 Q 130 ${talking ? -166 : -186} 156 -196`} fill="#fff" stroke={N.line} strokeWidth={4} />
        </g>
      </svg>
      <div style={{position: 'absolute', bottom: 30, left: 0, right: 0, display: 'flex', justifyContent: 'space-around'}}>
        <div style={{width: 64, height: 64, borderRadius: 32, background: N.red}} /><div style={{width: 64, height: 64, borderRadius: 32, background: '#5CE65C'}} />
      </div>
    </div>
  </div>
);

// ---------- backgrounds to bake ----------
const W = 3840;
export const BakeSky: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${N.night} 0%, ${N.purple} 35%, #8A2D7A 62%, ${N.orange} 85%, #FFB067 100%)`}}>
    <svg width={1920} height={1080}>
      {Array.from({length: 70}).map((_, i) => <circle key={i} cx={(i * 263) % 1920} cy={(i * 97) % 420} r={1 + (i % 3)} fill="#fff" opacity={0.5 + (i % 4) * 0.12} />)}
      <defs><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={N.yellow} /><stop offset="1" stopColor={N.magenta} /></linearGradient></defs>
      <g transform="translate(1250 640)">
        <circle r={300} fill="url(#sun)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-320} y={40 + i * 38} width={640} height={8 + i * 3} fill="#8A2D7A" />)}
      </g>
    </svg>
  </AbsoluteFill>
);
const Skyline: React.FC<{seed: number; color: string; top: number; hmin: number; hmax: number; win: string; signs?: string[]}> = ({seed, color, top, hmin, hmax, win, signs = []}) => {
  const r = rng(seed);
  const bs: React.ReactNode[] = [];
  let x = 20, si = 0;
  while (x < W - 260) {
    const w = 160 + r() * 200, h = hmin + r() * (hmax - hmin), y = top - h;
    bs.push(<rect key={`b${x}`} x={x} y={y} width={w} height={h + 400} fill={color} stroke={N.line} strokeWidth={5} />);
    for (let wy = y + 30; wy < top - 20; wy += 46) for (let wx = x + 20; wx < x + w - 30; wx += 40) if (r() < 0.45) bs.push(<rect key={`w${wx}-${wy}`} x={wx} y={wy} width={18} height={24} fill={win} opacity={0.85} />);
    if (signs[si] && r() < 0.6) { bs.push(<g key={`s${x}`}><rect x={x + 10} y={y + 20} width={w - 20} height={64} rx={10} fill={N.line} stroke={si % 2 ? N.cyan : N.magenta} strokeWidth={5} /><text x={x + w / 2} y={y + 66} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={si % 2 ? N.cyan : N.magenta}>{signs[si]}</text></g>); si++; }
    x += w + 10 + r() * 40;
  }
  return <>{bs}</>;
};
export const BakeFar: React.FC = () => <svg width={W} height={1080}><Skyline seed={5} color="#3A2366" top={820} hmin={260} hmax={520} win="#FF9AD5" /></svg>;
export const BakeMid: React.FC = () => <svg width={W} height={1080}><Skyline seed={9} color="#4E2F86" top={860} hmin={180} hmax={420} win={N.yellow} signs={['TURTEL CITY', 'SHELL BURGER', 'PALM MOTEL', 'SLOW CAFE', 'NEON GYM', 'PAWN SHELL']} /></svg>;
export const BakeNear: React.FC = () => {
  const palms = [200, 900, 1700, 2500, 3300];
  return (
    <svg width={W} height={1080}>
      <rect x={0} y={860} width={W} height={60} fill="#6A5A9A" stroke={N.line} strokeWidth={5} />
      <rect x={0} y={920} width={W} height={160} fill="#2E2448" />
      {Array.from({length: 24}).map((_, i) => <rect key={i} x={i * 160 + 20} y={994} width={90} height={12} fill={N.yellow} />)}
      {palms.map((px) => (
        <g key={px} stroke={N.line} strokeWidth={5}>
          <path d={`M ${px} 870 C ${px + 10} 700, ${px + 40} 560, ${px + 30} 420`} stroke="#5E3A2A" strokeWidth={26} fill="none" />
          {[-150, -100, -40, 20, 70, 130].map((a) => <path key={a} d={`M ${px + 30} 420 q ${Math.cos(a * Math.PI / 180) * 120} ${Math.sin(a * Math.PI / 180) * 80 - 20} ${Math.cos(a * Math.PI / 180) * 220} ${Math.sin(a * Math.PI / 180) * 160 + 60}`} stroke="#1E6B4A" strokeWidth={22} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      {[550, 1300, 2100, 2900, 3650].map((lx) => (
        <g key={lx}><rect x={lx} y={560} width={14} height={310} fill="#3A2E55" stroke={N.line} strokeWidth={4} /><rect x={lx - 50} y={548} width={70} height={18} rx={8} fill="#3A2E55" stroke={N.line} strokeWidth={4} /><ellipse cx={lx - 30} cy={570} rx={22} ry={10} fill={N.yellow} /></g>
      ))}
    </svg>
  );
};
export const BakeWarehouse: React.FC = () => (
  <AbsoluteFill style={{background: '#231636'}}>
    <svg width={1920} height={1080}>
      {Array.from({length: 18}).map((_, r) => Array.from({length: 14}).map((__, c) => <rect key={`${r}-${c}`} x={c * 140 + (r % 2) * 70 - 70} y={r * 50} width={134} height={44} fill={r % 3 ? '#2E1D48' : '#34214F'} />))}
      <rect x={0} y={860} width={1920} height={220} fill="#1A1028" />
      <rect x={0} y={856} width={1920} height={10} fill="#4B2A8A" />
      {[[120, 860, 260, 220], [380, 860, 180, 150], [1560, 860, 300, 260], [1420, 860, 150, 120]].map(([x, y, w, h], i) => (
        <g key={i} stroke={N.line} strokeWidth={6}><rect x={x} y={y - h} width={w} height={h} fill="#8A5A3A" /><path d={`M ${x} ${y - h} L ${x + w} ${y} M ${x + w} ${y - h} L ${x} ${y}`} stroke="#6A4028" strokeWidth={10} /></g>
      ))}
      <rect x={700} y={60} width={520} height={260} fill="#120A1E" stroke={N.line} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={720 + i * 125} y={80} width={110} height={220} fill="#2A3A6A" />)}
    </svg>
  </AbsoluteFill>
);
export const BakeMansion: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${N.night} 0%, ${N.purple} 70%)`}}>
    <svg width={1920} height={1080}>
      {Array.from({length: 50}).map((_, i) => <circle key={i} cx={(i * 263) % 1920} cy={(i * 97) % 300} r={1 + (i % 3)} fill="#fff" opacity={0.6} />)}
      <g stroke={N.line} strokeWidth={7}>
        <rect x={300} y={240} width={1320} height={520} fill="#F3E3D6" />
        <path d="M 260 250 L 960 120 L 1660 250 Z" fill="#C8553D" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={370 + i * 210} y={320} width={140} height={150} fill={N.yellow} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`d${i}`} x={370 + i * 210} y={540} width={140} height={220} fill="#FFB067" />)}
        {[300, 1620].map((cx) => <rect key={cx} x={cx - 20} y={240} width={40} height={520} fill="#FFF6F0" />)}
      </g>
      <rect x={0} y={760} width={1920} height={320} fill="#E6D2C2" stroke={N.line} strokeWidth={6} />
      <ellipse cx={1080} cy={930} rx={640} ry={110} fill={N.cyan} stroke={N.line} strokeWidth={8} />
      {[120, 1820].map((px) => (
        <g key={px} stroke={N.line} strokeWidth={5}>
          <path d={`M ${px} 790 C ${px + 10} 620, ${px - 20} 480, ${px} 340`} stroke="#5E3A2A" strokeWidth={26} fill="none" />
          {[-150, -100, -40, 20, 70, 130].map((a) => <path key={a} d={`M ${px} 340 q ${Math.cos(a * Math.PI / 180) * 120} ${Math.sin(a * Math.PI / 180) * 80 - 20} ${Math.cos(a * Math.PI / 180) * 220} ${Math.sin(a * Math.PI / 180) * 160 + 60}`} stroke="#1E6B4A" strokeWidth={22} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
    </svg>
  </AbsoluteFill>
);

// Paper-style treehouse interior (jungle world) with an old computer
export const BakeTreehouse: React.FC = () => {
  const f = useF();
  return (
    <AbsoluteFill style={{background: '#B88A5A'}}>
      <svg width={1920} height={1080}>
        <g filter={f}>{Array.from({length: 12}).map((_, i) => <rect key={i} x={i * 170 - 20} y={-20} width={164} height={1000} fill={i % 2 ? '#A97B4C' : '#B88A5A'} />)}</g>
        <g filter={f}><rect x={120} y={140} width={420} height={320} rx={20} fill="#7FB4C8" /><rect x={120} y={290} width={420} height={18} fill="#7a5a3a" /><rect x={320} y={140} width={18} height={320} fill="#7a5a3a" /></g>
        <g filter={f}><ellipse cx={240} cy={420} rx={90} ry={50} fill="#5E9E6E" /><ellipse cx={440} cy={400} rx={110} ry={60} fill="#4E8A60" /></g>
        <g filter={`url(#paperBig${0})`}><rect x={-20} y={860} width={1960} height={240} fill="#8A6040" /></g>
        <g filter={f}><rect x={1040} y={700} width={640} height={36} fill="#6B4528" /><rect x={1080} y={736} width={30} height={140} fill="#6B4528" /><rect x={1610} y={736} width={30} height={140} fill="#6B4528" /></g>
        <g filter={f}><rect x={1130} y={380} width={460} height={320} rx={30} fill="#E8DCC4" /><rect x={1250} y={690} width={220} height={20} fill="#D9C9A8" /></g>
        <g filter={f}><rect x={1170} y={720} width={300} height={50} rx={10} fill="#5E9E6E" />{Array.from({length: 10}).map((_, i) => <rect key={i} x={1180 + i * 28} y={730} width={22} height={12} fill="#8DBF7A" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
// Live screen content for the computer (screen area 1160..1560 x 410..670)
export const Screen: React.FC<{mode: 'off' | 'loading' | 'title'; p: number; glow: number; t: number}> = ({mode, p, glow, t}) => (
  <div style={{position: 'absolute', left: 1162, top: 410, width: 396, height: 262, borderRadius: 16, overflow: 'hidden', background: mode === 'off' ? '#2B2B2B' : `linear-gradient(180deg, ${N.night}, ${N.purple})`, boxShadow: glow > 0 ? `0 0 ${80 * glow}px ${40 * glow}px rgba(120,230,255,${0.6 * glow})` : undefined}}>
    {mode === 'loading' && (
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: F, color: N.white}}>
        <div style={{fontSize: 30, fontWeight: 800, letterSpacing: 2}}>TURTEL OS</div>
        <div style={{marginTop: 16, width: 280, height: 22, border: `3px solid ${N.white}`, borderRadius: 6}}><div style={{width: `${p * 100}%`, height: '100%', background: N.lime}} /></div>
        <div style={{marginTop: 10, fontSize: 18, opacity: 0.8}}>loading... {Math.floor(p * 100)}%</div>
      </div>
    )}
    {mode === 'title' && (
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: F, background: `linear-gradient(180deg, ${N.purple} 0%, #8A2D7A 60%, ${N.orange} 100%)`}}>
        <div style={{fontSize: 58, fontWeight: 800, color: N.yellow, transform: 'skewX(-8deg)', textShadow: `3px 3px 0 ${N.line}, 0 0 20px ${N.magenta}`}}>TURTEL</div>
        <div style={{fontSize: 58, fontWeight: 800, color: N.cyan, marginTop: -12, transform: 'skewX(-8deg)', textShadow: `3px 3px 0 ${N.line}, 0 0 20px ${N.cyan}`}}>CITY</div>
        <div style={{fontSize: 18, color: N.white, opacity: Math.floor(t * 2) % 2 ? 1 : 0.3, marginTop: 6}}>PRESS START</div>
      </div>
    )}
    {glow > 0 && <div style={{position: 'absolute', inset: 0, background: `rgba(220,250,255,${glow * 0.9})`}} />}
  </div>
);
