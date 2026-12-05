import {ArmRig, Gesture, GestureArms} from '../kit/gestures';
import React from 'react';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from '../kit/eyes';
import {C, useBoil} from '../paper';
import {Viseme} from '../upgrade';

export type LeoMood = 'proud' | 'smug' | 'scared' | 'melt' | 'faint' | 'cool';

export type LeoProps = {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  mood?: LeoMood;
  mouth?: number;
  viseme?: Viseme;
  swat?: number;
  melt?: number;
  shock?: number;
  faint?: number;
  glasses?: boolean;
  t?: number;
  tilt?: number;
} & EyeActing & {gesture?: Gesture};

export const Leo: React.FC<LeoProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  mood = 'proud',
  mouth = 0,
  viseme = 'rest',
  swat = 0,
  melt = 0,
  shock = 0,
  faint = 0,
  glasses = false,
  t = 0,
  tilt = 0,
  look,
  lookY,
  blink,
  autoBlink,
  brow,
  gesture
}) => {
  const leoRig: ArmRig = {sh: [82, -112], sh2: [2, -112], face: [70, -190], eye: [40, -214], eye2: [100, -214], L: 105, w: 32, hand: 22, color: '#C9913A', handColor: '#EBC06C', front: true};
  const leoLook = lookXY({look, lookY}, 5, 4);
  const leoBlink = blinkNow({blink, autoBlink}, t, 5);
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  const fur = '#E2B258';
  const furDark = '#C89438';
  const mane = C.mustard;
  const maneDark = '#CD9332';
  const belly = '#F7E7C8';
  const cheek = 'rgba(230, 110, 90, 0.45)';

  // Faint rotation (falling backwards like a stiff wooden plank)
  const faintRot = faint * 88;
  const totalRot = tilt + faintRot;

  // Mane breathing sway
  const maneSway = Math.sin(t * 3.5) * 3;
  // Chest puff for proud
  const chestPuff = mood === 'proud' ? Math.sin(t * 2) * 5 : 0;
  // Swatting paws
  const swatL = swat > 0 ? Math.sin(swat * Math.PI * 4) * 25 : 0;
  const swatR = swat > 0 ? -Math.cos(swat * Math.PI * 4) * 25 : 0;

  // Eyes and brows calculation
  const eyeScale = 1 + shock * 0.4 - melt * 0.15;
  const pupilR = shock > 0.4 ? 4 : melt > 0.3 ? 12 : 8;
  // Cross eyes when butterfly is on nose
  const pupilOffsetX = melt > 0.3 ? 6 : shock > 0 ? 0 : 3;
  const pupilOffsetY = melt > 0.3 ? 7 : 0;

  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g
        transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * scale} ${scale}) rotate(${totalRot} 0 -50)`}
      >
        {/* Soft ground shadow (fades out as he faints) */}
        <ellipse
          cx={10}
          cy={8}
          rx={180 * (1 - faint * 0.5)}
          ry={22 * (1 - faint * 0.5)}
          fill="rgba(40, 25, 10, 0.25)"
        />

        {/* Tail */}
        <g filter={f}>
          <path
            d={`M -140 -90 Q -230 ${-120 + Math.sin(t * 4) * 15} -210 ${-190 + Math.cos(t * 4) * 20}`}
            stroke={furDark}
            strokeWidth={16}
            fill="none"
            strokeLinecap="round"
          />
          {/* Tail tuft */}
          <ellipse
            cx={-210}
            cy={-190 + Math.cos(t * 4) * 20}
            rx={24}
            ry={34}
            fill={maneDark}
            transform={`rotate(${Math.sin(t * 4) * 20} -210 ${-190 + Math.cos(t * 4) * 20})`}
          />
        </g>

        {/* Back legs */}
        <g filter={f}>
          <rect x={-130} y={-80} width={44} height={85} rx={18} fill={furDark} />
          <ellipse cx={-110} cy={6} rx={28} ry={14} fill={furDark} />
        </g>

        {/* Body */}
        <g filter={f}>
          <ellipse cx={-20} cy={-100 - chestPuff * 0.5} rx={135} ry={88} fill={fur} />
          <ellipse cx={20} cy={-85} rx={75} ry={60} fill={belly} />
        </g>

        {/* Back Mane Layer (burst of torn paper spikes) */}
        <g filter={f} transform={`translate(70 ${-200 + maneSway})`}>
          {Array.from({length: 12}).map((_, i) => {
            const ang = i * 30;
            return (
              <path
                key={i}
                d="M 0 0 L 110 -25 L 125 0 L 110 25 Z"
                fill={i % 2 === 0 ? mane : maneDark}
                transform={`rotate(${ang})`}
              />
            );
          })}
        </g>

        {/* Front legs / paws */}
        <g filter={f}>
          {/* Left paw */}
          <rect
            x={-35 + swatL}
            y={-90}
            width={40}
            height={95}
            rx={16}
            fill={fur}
            transform={`rotate(${swatL * 0.8} -15 -90)`}
          />
          <ellipse cx={-15 + swatL} cy={6} rx={26} ry={13} fill={fur} />

          {/* Right paw */}
          {!gesture && <rect
            x={45 + swatR}
            y={-90}
            width={40}
            height={95}
            rx={16}
            fill={fur}
            transform={`rotate(${swatR * 0.8} 65 -90)`}
          />}
          <ellipse cx={65 + swatR} cy={6} rx={26} ry={13} fill={fur} />
        </g>

        {/* Head & Face Group */}
        <g transform={`translate(70 ${-200 + maneSway})`}>
          {/* Main Head Base */}
          <g filter={f}>
            <circle cx={0} cy={0} r={80} fill={fur} />
            {/* Lion Ears */}
            <circle cx={-55} cy={-65} r={28} fill={furDark} />
            <circle cx={-55} cy={-65} r={16} fill="#F0B5BA" />
            <circle cx={55} cy={-65} r={28} fill={furDark} />
            <circle cx={55} cy={-65} r={16} fill="#F0B5BA" />
          </g>

          {/* Front Mane Collar */}
          <g filter={f}>
            <ellipse cx={-40} cy={45} rx={50} ry={36} fill={mane} />
            <ellipse cx={40} cy={45} rx={50} ry={36} fill={mane} />
            <ellipse cx={0} cy={65} rx={56} ry={38} fill={maneDark} />
          </g>

          {/* Cheeks / Muzzle */}
          <g filter={f}>
            <ellipse cx={-24} cy={22} rx={32} ry={25} fill={belly} />
            <ellipse cx={24} cy={22} rx={32} ry={25} fill={belly} />
            {/* Blushing cheeks on melt */}
            {(melt > 0.1 || mood === 'melt') && (
              <>
                <ellipse cx={-42} cy={8} rx={16} ry={11} fill={cheek} />
                <ellipse cx={42} cy={8} rx={16} ry={11} fill={cheek} />
              </>
            )}
          </g>

          {/* Lion Nose */}
          <g filter={f}>
            <path d="M -16 6 L 16 6 L 0 22 Z" fill={C.charcoal} />
            <line x1={0} y1={22} x2={0} y2={32} stroke={C.charcoal} strokeWidth={4} />
          </g>

          {/* Whisker dots */}
          <circle cx={-20} cy={22} r={3} fill="#8A6B42" />
          <circle cx={-28} cy={26} r={3} fill="#8A6B42" />
          <circle cx={20} cy={22} r={3} fill="#8A6B42" />
          <circle cx={28} cy={26} r={3} fill="#8A6B42" />

          {/* Eyes */}
          {glasses ? (
            /* Cool Sunglasses */
            <g filter={f}>
              <rect x={-58} y={-32} width={50} height={28} rx={8} fill={C.charcoal} />
              <rect x={8} y={-32} width={50} height={28} rx={8} fill={C.charcoal} />
              <rect x={-10} y={-24} width={20} height={6} fill={C.charcoal} />
              {/* White Glare Streak */}
              <line x1={-48} y1={-26} x2={-30} y2={-10} stroke="#FFF" strokeWidth={3} strokeLinecap="round" />
              <line x1={18} y1={-26} x2={36} y2={-10} stroke="#FFF" strokeWidth={3} strokeLinecap="round" />
            </g>
          ) : (
            <g>
              {/* Left Eye */}
              <ellipse
                cx={-30}
                cy={-14}
                rx={18 * eyeScale}
                ry={22 * eyeScale}
                fill="#FFF8EC"
                stroke={C.charcoal}
                strokeWidth={3}
              />
              <circle
                cx={-30 + (melt > 0.3 ? pupilOffsetX : 2) + leoLook.dx}
                cy={-14 + pupilOffsetY + leoLook.dy}
                r={pupilR}
                fill={C.charcoal}
              />
              <circle cx={-28} cy={-18} r={3} fill="#FFF" />

              {/* Right Eye */}
              <ellipse
                cx={30}
                cy={-14}
                rx={18 * eyeScale}
                ry={22 * eyeScale}
                fill="#FFF8EC"
                stroke={C.charcoal}
                strokeWidth={3}
              />
              <circle
                cx={30 - (melt > 0.3 ? pupilOffsetX : -2) + leoLook.dx}
                cy={-14 + pupilOffsetY + leoLook.dy}
                r={pupilR}
                fill={C.charcoal}
              />
              <circle cx={32} cy={-18} r={3} fill="#FFF" />

              {leoBlink && <><ellipse cx={-30} cy={-14} rx={19 * eyeScale} ry={23 * eyeScale} fill="#E2B258" /><ellipse cx={30} cy={-14} rx={19 * eyeScale} ry={23 * eyeScale} fill="#E2B258" /><ClosedEye cx={-30} cy={-14} w={16} sw={5} /><ClosedEye cx={30} cy={-14} w={16} sw={5} /></>}
              <BrowLine cx={-30} cy={-46} w={32} kind={brow} inner={1} sw={5} /><BrowLine cx={30} cy={-46} w={32} kind={brow} inner={-1} sw={5} />
              {/* Eyebrows */}
              {!brow && mood === 'proud' && (
                <>
                  <path d="M -46 -38 Q -30 -44 -14 -38" stroke={C.charcoal} strokeWidth={5} fill="none" strokeLinecap="round" />
                  <path d="M 14 -38 Q 30 -44 46 -38" stroke={C.charcoal} strokeWidth={5} fill="none" strokeLinecap="round" />
                </>
              )}
              {!brow && mood === 'smug' && (
                <>
                  <path d="M -44 -44 L -16 -34" stroke={C.charcoal} strokeWidth={5} strokeLinecap="round" />
                  <path d="M 16 -46 Q 32 -54 46 -40" stroke={C.charcoal} strokeWidth={6} fill="none" strokeLinecap="round" />
                </>
              )}
              {shock > 0.1 && (
                <>
                  <path d="M -46 -48 Q -30 -60 -14 -48" stroke={C.charcoal} strokeWidth={6} fill="none" strokeLinecap="round" />
                  <path d="M 14 -48 Q 30 -60 46 -48" stroke={C.charcoal} strokeWidth={6} fill="none" strokeLinecap="round" />
                </>
              )}
              {melt > 0.2 && (
                <>
                  <path d="M -44 -36 Q -30 -44 -16 -40" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
                  <path d="M 16 -40 Q 30 -44 44 -36" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
                </>
              )}
            </g>
          )}

          {/* Mouth */}
          {mouth > 0.08 || viseme !== 'rest' ? (
            <g>
              <ellipse
                cx={0}
                cy={36}
                rx={18 + (viseme === 'open' ? 10 : viseme === 'wide' ? 14 : 0)}
                ry={6 + mouth * 18}
                fill="#5A2A22"
              />
              <ellipse cx={0} cy={38 + mouth * 6} rx={12} ry={4 + mouth * 5} fill="#E07A6A" />
              {/* Roar sharp teeth */}
              {mood === 'proud' && (
                <path d="M -14 30 L -10 37 L -6 30 M 6 30 L 10 37 L 14 30" stroke="#FFF" strokeWidth={3} fill="#FFF" />
              )}
            </g>
          ) : mood === 'smug' ? (
            <path d="M -14 32 Q 0 38 18 28" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
          ) : melt > 0.2 ? (
            <path d="M -12 34 Q 0 40 12 34" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
          ) : (
            <path d="M -14 33 Q 0 38 14 33" stroke={C.charcoal} strokeWidth={4} fill="none" strokeLinecap="round" />
          )}
        </g>
        <GestureArms kind={gesture} t={t} rig={leoRig} filter={f} />
      </g>
    </svg>
  );
};
