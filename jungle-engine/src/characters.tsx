import {ArmRig, Gesture, GestureArms} from './kit/gestures';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from './kit/eyes';
import React from 'react';
import {C, useBoil} from './paper';

type TurtelProps = {
  x: number; y: number; scale?: number;
  stepFrame?: number;      // posterized frame driving the walk cycle (0 = standing)
  walking?: boolean;
  mouth?: number;          // 0 closed .. 1 wide open
  blink?: boolean;
  surprised?: number;      // 0..1
  wave?: number;           // 0..1 raise of the front leg
  squash?: number;         // -1..1 (positive = squashed)
  glasses?: boolean;
  t?: number;
  sad?: number;
  gear?: number;           // 0..1 'Action Turtel' outfit: headband, vest, gloves, glowing rim
} & EyeActing & {gesture?: Gesture};

// Paper-cutout Turtel, side view, facing right. (x, y) is the ground point under the shell.
export const Turtel: React.FC<TurtelProps> = ({x, y, scale = 1, stepFrame = 0, walking, mouth = 0, blink, surprised = 0, wave = 0, squash = 0, glasses, t = 0, sad = 0, gear = 0, look, lookY, autoBlink, brow, gesture}) => {
  const tRig: ArmRig = {sh: [110, -48], sh2: [-30, -48], face: [188, -128], eye: [208, -138], L: 88, w: 32, hand: 18, color: C.skin, dark: C.skinDark};
  const tEye = lookXY({look, lookY}, 6, 5);
  const tBlink = blinkNow({blink, autoBlink}, t, 0);
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const ph = walking ? stepFrame * 0.9 : 0;
  const leg = (lx: number, k: number, far: boolean, extraRot = 0) => {
    const lift = walking ? Math.max(0, Math.sin(ph + k)) * 16 : 0;
    const sw = walking ? Math.cos(ph + k) * 10 : 0;
    return (
      <g transform={`translate(${lx + sw} ${-lift}) rotate(${extraRot} 0 -45)`}>
        <rect x={-23} y={-58} width={46} height={62} rx={20} fill={far ? C.skinDark : C.skin} />
        <ellipse cx={8} cy={2} rx={24} ry={9} fill={far ? C.skinDark : C.skin} />
      </g>
    );
  };
  const bob = walking ? Math.sin(ph * 2) * 4 : Math.sin(t * 2.2) * 3;
  const sy = 1 - squash * 0.12, sx = 1 + squash * 0.1;
  const eyeR = 1 + surprised * 0.25;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale * sx} ${scale * sy})`}>
        <ellipse cx={10} cy={6} rx={170} ry={16} fill="rgba(40,25,10,0.22)" />
        <g filter={f}>
          {leg(-80, Math.PI, true)}
          {leg(55, 0, true)}
          <path d="M -128 -44 L -175 -30 L -126 -22 Z" fill={C.skin} />
        </g>
        {/* neck + head */}
        <g filter={f} transform={`translate(0 ${bob})`}>
          <path d="M 90 -64 Q 140 -80 150 -112 L 196 -100 Q 168 -48 108 -32 Z" fill={C.skin} />
          <ellipse cx={188} cy={-128} rx={58} ry={50} fill={C.skin} />
        </g>
        <g transform={`translate(0 ${bob})`}>
          {gear > 0 && (
            <g filter={f} opacity={Math.min(1, gear * 2)}>
              <path d={`M 132 -150 Q 188 -176 244 -150 L 244 -136 Q 188 -160 132 -136 Z`} fill="#E0453A" />
              <path d={`M 136 -146 C 110 ${-150 + Math.sin(t * 9) * 8}, 90 ${-136 + Math.sin(t * 9 + 1) * 12}, ${66 + Math.sin(t * 7) * 6} ${-126 + Math.sin(t * 9 + 2) * 14} L ${70 + Math.sin(t * 7) * 6} ${-114 + Math.sin(t * 9 + 2) * 14} C 96 ${-124 + Math.sin(t * 9 + 1) * 12}, 116 ${-136 + Math.sin(t * 9) * 8}, 138 -134 Z`} fill="#C8352B" />
              <path d={`M 136 -142 C 116 ${-130 + Math.sin(t * 8) * 8}, 104 ${-112 + Math.sin(t * 8 + 1) * 12}, ${84 + Math.sin(t * 6) * 6} ${-96 + Math.sin(t * 8 + 2) * 14} L ${92 + Math.sin(t * 6) * 6} ${-88 + Math.sin(t * 8 + 2) * 14} C 110 ${-106 + Math.sin(t * 8 + 1) * 12}, 120 ${-124 + Math.sin(t * 8) * 8}, 140 -134 Z`} fill="#E0453A" />
            </g>
          )}
          {glasses ? (
            <g filter={f}>
              <rect x={176} y={-152} width={70} height={32} rx={11} fill={C.charcoal} />
              <rect x={150} y={-146} width={30} height={7} fill={C.charcoal} />
              <rect x={188} y={-147} width={16} height={6} rx={3} fill="rgba(255,255,255,0.55)" />
            </g>
          ) : (
            <g>
              <ellipse cx={208} cy={-138} rx={18 * eyeR} ry={21 * eyeR} fill="#FFF8EC" />
              <circle cx={214 + tEye.dx} cy={-136 + tEye.dy} r={9.5} fill={C.charcoal} />
              <circle cx={217 + tEye.dx} cy={-140 + tEye.dy} r={3.2} fill="#fff" />
              {tBlink && <rect x={186} y={-162} width={46} height={44} rx={20} fill={C.skin} />}
              {sad > 0.05 && (
                <path d="M 190 -166 L 226 -176" stroke={C.charcoal} strokeWidth={5} strokeLinecap="round" />
              )}
              <BrowLine cx={208} cy={-172} w={36} kind={brow} inner={1} sw={5} />
              {surprised > 0.05 && (
                <path d={`M 190 ${-170 - surprised * 10} Q 208 ${-182 - surprised * 12} 226 ${-168 - surprised * 10}`} stroke={C.charcoal} strokeWidth={5} fill="none" strokeLinecap="round" />
              )}
            </g>
          )}
          {mouth > 0.08 ? (
            <g>
              <ellipse cx={222} cy={-104} rx={15} ry={4 + mouth * 11} fill="#5a2a22" />
              <ellipse cx={222} cy={-100 + mouth * 5} rx={9} ry={3 + mouth * 4} fill="#e07a6a" />
            </g>
          ) : (
            sad > 0.3 ? <path d="M 206 -100 Q 220 -110 234 -100" stroke="#3d6b3d" strokeWidth={5} fill="none" strokeLinecap="round" /> : <path d="M 204 -108 Q 220 -96 236 -108" stroke="#3d6b3d" strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
          <ellipse cx={180} cy={-104} rx={11} ry={6} fill="rgba(230,120,110,0.45)" />
        </g>
        {/* shell: base, plates, rim (separate paper pieces) */}
        <g filter={f}>
          <path d="M -134 -44 C -134 -190, 134 -190, 134 -44 Z" fill={C.shell} />
        </g>
        <g filter={f}>
          <path d="M -40 -150 L 40 -150 L 56 -108 L 0 -78 L -56 -108 Z" fill={C.plate} />
          <path d="M -112 -60 L -98 -112 L -62 -100 L -48 -60 Z" fill={C.plate} />
          <path d="M 112 -60 L 98 -112 L 62 -100 L 48 -60 Z" fill={C.plate} />
          <path d="M -36 -64 L 0 -70 L 36 -64 L 30 -52 L -30 -52 Z" fill={C.plate} />
        </g>
        <g filter={f}>
          <rect x={-146} y={-56} width={292} height={24} rx={12} fill={C.rim} />
        </g>
        <ellipse cx={-40} cy={-140} rx={44} ry={14} fill="rgba(255,255,255,0.18)" transform="rotate(-18 -40 -140)" />
        {gear > 0 && (
          <g opacity={Math.min(1, gear * 2)}>
            <g filter={f}>
              <path d="M 40 -160 C 110 -140, 134 -100, 134 -46 L 60 -46 C 64 -90, 56 -130, 40 -160 Z" fill="#2B2340" />
              <path d="M 70 -150 L 92 -96 L 80 -96 Z" fill="#4A3F66" />
              <rect x={58} y={-110} width={16} height={10} rx={2} fill="#C9C9D6" />
            </g>
            <rect x={-146} y={-56} width={292} height={24} rx={12} fill="none" stroke="#33D6FF" strokeWidth={5} opacity={0.6 + 0.4 * Math.sin(t * 6)} />
          </g>
        )}
        <g filter={f}>
          {leg(-60, 0, false)}
          {leg(80, Math.PI, false, -wave * 115 + (wave > 0.5 ? Math.sin(t * 14) * 12 : 0))}
        </g>
        <GestureArms kind={gesture} t={t} rig={tRig} filter={f} />
        {gear > 0 && (
          <g opacity={Math.min(1, gear * 2)} filter={f}>
            <rect x={-82} y={-22} width={46} height={18} rx={6} fill="#2B2340" transform={`translate(${walking ? Math.cos(ph) * 10 : 0} ${walking ? -Math.max(0, Math.sin(ph)) * 16 : 0})`} />
            <g transform={`translate(${walking ? Math.cos(ph + Math.PI) * 10 : 0} ${walking ? -Math.max(0, Math.sin(ph + Math.PI)) * 16 : 0}) rotate(${-wave * 115 + (wave > 0.5 ? Math.sin(t * 14) * 12 : 0)} 80 -45)`}>
              <rect x={58} y={-22} width={46} height={18} rx={6} fill="#2B2340" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};

type ZipProps = {x: number; y: number; scale?: number; flip?: boolean; running?: boolean; t?: number; mouth?: number; ghost?: number; shock?: number} & EyeActing & {gesture?: Gesture; earLag?: number};

// Paper-cutout Zip the rabbit, side view, facing right (flip = facing left).
export const Zip: React.FC<ZipProps> = ({x, y, scale = 1, flip, running, t = 0, mouth = 0, ghost = 1, shock = 0, look, lookY, blink, autoBlink, brow, gesture, earLag}) => {
  const zRig: ArmRig = {sh: [42, -110], sh2: [8, -112], face: [100, -150], eye: [98, -164], L: 92, w: 22, hand: 14, color: '#D8CEBF', handColor: '#F4EEE4', dark: '#C9BFAF'};
  const zl = lookXY({look, lookY}, shock > 0.05 ? 6 : 3, shock > 0.05 ? 5 : 3);
  const zBlink = blinkNow({blink, autoBlink}, t, 1);
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const ph = t * 18;
  const hop = running ? Math.abs(Math.sin(ph)) * 26 : Math.abs(Math.sin(t * 5)) * 6;
  const lg = running ? Math.sin(ph) * 32 : 0;
  const body = '#EDE6DA', inner = '#E8A4A0';
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: ghost}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
        <ellipse cx={0} cy={6} rx={110} ry={13} fill="rgba(40,25,10,0.2)" />
        <g transform={`translate(0 ${-hop})`}>
          <g filter={f}>
            {[[52, -0.4], [80, -0.12]].map(([ex, er], i) => (
              <g key={i} transform={`translate(${ex} -178) rotate(${(er as number) * 57 + (running ? -28 : Math.sin(t * 3 + i) * 5) + (earLag ? earLag * (1 + i * 0.3) : 0)})`}>
                <ellipse cx={0} cy={-62} rx={20} ry={66} fill={body} />
                <ellipse cx={0} cy={-62} rx={9} ry={48} fill={inner} />
              </g>
            ))}
          </g>
          <GestureArms kind={gesture} t={t} rig={zRig} part="back" filter={f} />
          <g filter={f}>
            <ellipse cx={-14} cy={-82} rx={92} ry={68} fill={body} transform={running ? 'rotate(-10 -14 -82)' : undefined} />
            <circle cx={-104} cy={-98} r={24} fill="#fff" />
            <ellipse cx={-42 - lg} cy={-14} rx={46} ry={16} fill={body} />
            <ellipse cx={40 + lg} cy={-14} rx={30} ry={14} fill={body} />
          </g>
          <g filter={f}>
            <ellipse cx={78} cy={-152} rx={58} ry={50} fill={body} />
          </g>
          {zBlink ? <ClosedEye cx={98} cy={-164} w={11} /> : <>{shock > 0.05 ? <><ellipse cx={98} cy={-166} rx={17} ry={20} fill="#fff" stroke={C.charcoal} strokeWidth={3} /><circle cx={100 + zl.dx} cy={-166 + zl.dy} r={6} fill={C.charcoal} /></> : <ellipse cx={98 + zl.dx} cy={-164 + zl.dy} rx={9} ry={11} fill={C.charcoal} />}
          <circle cx={101 + zl.dx} cy={-168 + zl.dy} r={3} fill="#fff" /></>}
          <BrowLine cx={98} cy={shock > 0.05 ? -194 : -184} w={24} kind={brow} inner={1} />
          <circle cx={134} cy={-148} r={7} fill="#D9706B" />
          {shock > 0.05 && mouth < 0.08 ? <ellipse cx={124} cy={-126} rx={10} ry={14} fill="#5a2a22" /> : mouth > 0.08 ? (
            <ellipse cx={124} cy={-128} rx={10} ry={3 + mouth * 9} fill="#5a2a22" />
          ) : (
            <path d="M 112 -132 Q 124 -124 134 -132" stroke="#8a5a50" strokeWidth={4} fill="none" strokeLinecap="round" />
          )}
          <ellipse cx={74} cy={-130} rx={11} ry={6} fill="rgba(230,120,110,0.4)" />
          <GestureArms kind={gesture} t={t} rig={zRig} filter={f} />
        </g>
      </g>
    </svg>
  );
};
