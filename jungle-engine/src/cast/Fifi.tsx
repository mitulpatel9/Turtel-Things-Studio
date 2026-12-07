import {ArmRig, Gesture, GestureArms} from '../kit/gestures';
import {BrowLine, ClosedEye, EyeActing, blinkNow, lookXY} from '../kit/eyes';
import React from 'react';
import {C, useBoil} from '../paper';
import {Viseme} from '../upgrade';

const FIFI_FRONT_RIG: ArmRig = {
  sh: [36, -138], sh2: [-36, -138], face: [0, -340], eye: [-18, -356], eye2: [18, -356],
  L: 62, w: 18, hand: 11, color: '#F48FB1', handColor: '#FCE4EC', front: true,
};
const FIFI_SIDE_RIG: ArmRig = {
  sh: [10, -145], sh2: [-16, -145], face: [34, -390], eye: [36, -398],
  L: 76, w: 20, hand: 12, color: '#F48FB1', handColor: '#FCE4EC', dark: '#D81B60',
};

export type FifiMood = 'proud' | 'surprised' | 'shy' | 'laugh' | 'drama' | 'curious' | 'shock';

export type FifiProps = {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  front?: boolean; // false = side pose (facing right), true = front pose
  mood?: FifiMood;
  mouth?: number; // 0..1 open
  viseme?: Viseme;
  oneLeg?: boolean; // stands on one leg (classic flamingo pose)
  hop?: number; // 0..1 hop animation
  stepFrame?: number; // walk cycle
  walking?: boolean;
  wingUp?: number; // 0..1 gesture
  t?: number;
  tilt?: number;
  blush?: boolean;
  gesture?: Gesture;
} & EyeActing;

export const Fifi: React.FC<FifiProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  front = false,
  mood = 'proud',
  mouth = 0,
  viseme = 'rest',
  oneLeg = true,
  hop = 0,
  stepFrame = 0,
  walking = false,
  wingUp = 0,
  t = 0,
  tilt = 0,
  blush = false,
  gesture,
  look,
  lookY,
  blink,
  autoBlink = true,
  brow,
}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const fifiLook = lookXY({look, lookY}, 4, 3.5);
  const fifiBlink = blinkNow({blink, autoBlink}, t, 2.5);

  // Palette C tones for flamingo
  const pinkLight = '#FCE4EC';
  const pinkMid = '#F48FB1';
  const pinkBody = '#EC407A';
  const pinkDark = '#D81B60';
  const pinkDeep = '#C2185B';
  const legColor = '#E91E63';
  const legKnee = '#AD1457';
  const beakCream = '#FFF9C4';
  const beakTip = '#263238';
  const eyeIris = '#FFFDE7';

  // Effective mouth aperture
  let openAmt = mouth;
  if (viseme && viseme !== 'rest') {
    if (viseme === 'open' || viseme === 'wide') openAmt = Math.max(openAmt, 0.85);
    else if (viseme === 'round' || viseme === 'mid') openAmt = Math.max(openAmt, 0.55);
    else if (viseme === 'fv' || viseme === 'mbp') openAmt = Math.max(openAmt, 0.25);
  }
  if (mood === 'laugh') openAmt = Math.max(openAmt, 0.7);
  if (mood === 'surprised' || mood === 'shock') openAmt = Math.max(openAmt, 0.8);

  // Bobbing and movement
  const walkPhase = walking ? stepFrame * 0.9 : 0;
  const legBounce = walking ? Math.abs(Math.sin(walkPhase)) * 14 : hop * 35;
  const idleBob = Math.sin(t * 2.8) * 4;
  const totalY = y - legBounce + (walking ? 0 : idleBob);

  // Neck sway & mood poses
  const neckSway = Math.sin(t * 2.2) * 3;
  let neckCurve = 0;
  let headTilt = tilt;
  if (mood === 'drama') {
    neckCurve = -15;
    headTilt += -18;
  } else if (mood === 'proud') {
    neckCurve = 6;
    headTilt += 4;
  } else if (mood === 'shy') {
    neckCurve = -12;
    headTilt += 10;
  } else if (mood === 'surprised' || mood === 'shock') {
    neckCurve = 14;
    headTilt += -8;
  }

  // -------------------------------------------------------------------------
  // FRONT POSE
  // -------------------------------------------------------------------------
  if (front) {
    return (
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <g transform={`translate(${x} ${totalY}) scale(${(flip ? -1 : 1) * scale} ${scale}) rotate(${tilt} 0 -120)`}>
          {/* Ground shadow */}
          <ellipse cx={0} cy={6} rx={75} ry={14} fill="rgba(40,25,10,0.22)" />

          {/* Legs (Front) */}
          <g filter={f}>
            {/* Left leg (standing straight) */}
            <line x1={-14} y1={-100} x2={-14} y2={0} stroke={legColor} strokeWidth={7} strokeLinecap="round" />
            <ellipse cx={-14} cy={-50} rx={5.5} ry={7} fill={legKnee} />
            {/* Left foot */}
            <path d="M -28 0 L -14 -6 L 0 0 Z" fill={legColor} />

            {/* Right leg: either standing or tucked up */}
            {oneLeg && !walking ? (
              <g>
                <path d="M 14 -100 L 26 -55 L 10 -40" stroke={legColor} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <ellipse cx={26} cy={-55} rx={5.5} ry={7} fill={legKnee} />
                <path d="M 4 -40 L 10 -45 L 14 -35 Z" fill={legColor} />
              </g>
            ) : (
              <g>
                <line x1={14} y1={-100} x2={14} y2={0} stroke={legColor} strokeWidth={7} strokeLinecap="round" />
                <ellipse cx={14} cy={-50} rx={5.5} ry={7} fill={legKnee} />
                <path d="M 0 0 L 14 -6 L 28 0 Z" fill={legColor} />
              </g>
            )}
          </g>

          {/* Body (Front View) */}
          <g filter={f}>
            {/* Tail/Rear feathers */}
            <path d="M -30 -140 Q 0 -180 30 -140 Q 0 -120 -30 -140 Z" fill={pinkDeep} />
            {/* Main egg body */}
            <ellipse cx={0} cy={-135} rx={52} ry={60} fill={pinkBody} />
            {/* Belly highlight layer */}
            <ellipse cx={0} cy={-125} rx={38} ry={44} fill={pinkMid} />

            {/* Left Wing */}
            <g transform={`translate(-40 -145) rotate(${wingUp > 0 ? -wingUp * 40 : -Math.sin(t * 3) * 4})`}>
              <path d="M 0 0 C -25 20 -30 60 5 65 C -10 40 5 15 0 0 Z" fill={pinkDark} />
              <path d="M -5 10 C -20 28 -22 55 2 58 C -8 38 0 20 -5 10 Z" fill={pinkMid} />
            </g>

            {/* Right Wing */}
            <g transform={`translate(40 -145) rotate(${wingUp > 0 ? wingUp * 40 : Math.sin(t * 3) * 4})`}>
              <path d="M 0 0 C 25 20 30 60 -5 65 C 10 40 -5 15 0 0 Z" fill={pinkDark} />
              <path d="M 5 10 C 20 28 22 55 -2 58 C 8 38 0 20 5 10 Z" fill={pinkMid} />
            </g>
          </g>

          {/* S-Neck and Head (Front View) */}
          <g filter={f} transform={`translate(${neckSway * 0.5} 0)`}>
            {/* Neck pillar */}
            <path d="M -11 -180 C -16 -230 -14 -270 -8 -305 L 8 -305 C 14 -270 16 -230 11 -180 Z" fill={pinkMid} />
            <path d="M -6 -180 C -9 -230 -8 -270 -4 -305 L 4 -305 C 8 -270 9 -230 6 -180 Z" fill={pinkLight} />

            {/* Head Center */}
            <g transform={`translate(0 -325) rotate(${headTilt})`}>
              {/* Head Feather Crest */}
              <path d="M -4 -32 Q 0 -52 6 -46 Q 3 -36 0 -30 Z" fill={pinkDark} />
              <path d="M -10 -28 Q -12 -46 -5 -42 Q -4 -32 -6 -26 Z" fill={pinkMid} />

              {/* Head Oval */}
              <ellipse cx={0} cy={-12} rx={28} ry={30} fill={pinkMid} />
              <ellipse cx={0} cy={-8} rx={22} ry={22} fill={pinkLight} />

              {/* Cheeks blush */}
              {(blush || mood === 'shy') && (
                <g>
                  <ellipse cx={-18} cy={-4} rx={7} ry={5} fill="rgba(233, 30, 99, 0.45)" />
                  <ellipse cx={18} cy={-4} rx={7} ry={5} fill="rgba(233, 30, 99, 0.45)" />
                </g>
              )}

              {/* Eyes Front */}
              {fifiBlink ? (
                <g>
                  <ClosedEye cx={-12} cy={-16} w={8} sw={3.5} color={pinkDeep} />
                  <ClosedEye cx={12} cy={-16} w={8} sw={3.5} color={pinkDeep} />
                </g>
              ) : (
                <g>
                  {/* Left Eye */}
                  <ellipse cx={-12} cy={-16} rx={8} ry={10} fill={eyeIris} />
                  <ellipse cx={-12 + fifiLook.dx * 0.7} cy={-16 + fifiLook.dy * 0.7} rx={4.5} ry={5.5} fill="#111" />
                  <circle cx={-14 + fifiLook.dx * 0.7} cy={-18 + fifiLook.dy * 0.7} r={1.8} fill="#fff" />
                  {/* Eyelashes */}
                  <path d="M -18 -24 L -23 -28 M -14 -26 L -16 -31 M -9 -25 L -8 -30" stroke={pinkDeep} strokeWidth={2.5} strokeLinecap="round" />

                  {/* Right Eye */}
                  <ellipse cx={12} cy={-16} rx={8} ry={10} fill={eyeIris} />
                  <ellipse cx={12 + fifiLook.dx * 0.7} cy={-16 + fifiLook.dy * 0.7} rx={4.5} ry={5.5} fill="#111" />
                  <circle cx={10 + fifiLook.dx * 0.7} cy={-18 + fifiLook.dy * 0.7} r={1.8} fill="#fff" />
                  {/* Eyelashes */}
                  <path d="M 18 -24 L 23 -28 M 14 -26 L 16 -31 M 9 -25 L 8 -30" stroke={pinkDeep} strokeWidth={2.5} strokeLinecap="round" />

                  {/* Eyebrows */}
                  <BrowLine cx={-12} cy={-27} w={10} kind={brow ?? (mood === 'proud' ? 'up' : mood === 'shy' ? 'sad' : undefined)} inner={1} sw={3} color={pinkDeep} />
                  <BrowLine cx={12} cy={-27} w={10} kind={brow ?? (mood === 'proud' ? 'up' : mood === 'shy' ? 'sad' : undefined)} inner={-1} sw={3} color={pinkDeep} />
                </g>
              )}

              {/* Flamingo Beak Front (Downward Hook) */}
              <g transform={`translate(0 2)`}>
                {/* Upper Beak Base */}
                <path d="M -12 -6 L 12 -6 L 10 18 Q 0 24 -10 18 Z" fill={beakCream} />
                {/* Black Beak Tip */}
                <path d="M -10 18 Q 0 24 10 18 L 8 40 Q 0 46 -8 40 Z" fill={beakTip} />

                {/* Mouth opening (talking) */}
                {openAmt > 0.1 && (
                  <ellipse cx={0} cy={16 + openAmt * 12} rx={6 * openAmt} ry={5 * openAmt} fill="#880E4F" />
                )}
              </g>
            </g>
          </g>
          <GestureArms kind={gesture} t={t} rig={FIFI_FRONT_RIG} filter={f} />
        </g>
      </svg>
    );
  }

  // -------------------------------------------------------------------------
  // SIDE POSE (Facing right)
  // -------------------------------------------------------------------------
  const legFarLift = walking ? Math.max(0, Math.sin(walkPhase + Math.PI)) * 22 : 0;
  const legNearLift = walking ? Math.max(0, Math.sin(walkPhase)) * 22 : 0;

  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${totalY}) scale(${(flip ? -1 : 1) * scale} ${scale}) rotate(${tilt} 0 -120)`}>
        {/* Ground shadow */}
        <ellipse cx={-10} cy={6} rx={85} ry={14} fill="rgba(40,25,10,0.22)" />

        {/* Far Leg (Back Leg) */}
        <g filter={f}>
          {walking ? (
            <g transform={`translate(-8 ${-legFarLift})`}>
              <line x1={0} y1={-110} x2={Math.sin(walkPhase + Math.PI) * 16} y2={0} stroke={legKnee} strokeWidth={6.5} strokeLinecap="round" />
              <ellipse cx={Math.sin(walkPhase + Math.PI) * 8} cy={-55} rx={5} ry={6} fill={legKnee} />
              <path d="M -10 0 L 12 0 L 4 -6 Z" fill={legKnee} />
            </g>
          ) : oneLeg ? (
            /* Tucked up leg in classic flamingo stance */
            <g transform="translate(-15 -110)">
              <path d="M 0 0 L -24 50 L -6 75" stroke={legKnee} strokeWidth={6.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx={-24} cy={50} rx={5.5} ry={6.5} fill={pinkDeep} />
              <path d="M -12 75 L -4 80 L -6 70 Z" fill={legKnee} />
            </g>
          ) : (
            <g transform="translate(-20 0)">
              <line x1={0} y1={-110} x2={0} y2={0} stroke={legKnee} strokeWidth={6.5} strokeLinecap="round" />
              <ellipse cx={0} cy={-55} rx={5} ry={6} fill={legKnee} />
              <path d="M -10 0 L 14 0 L 4 -6 Z" fill={legKnee} />
            </g>
          )}
        </g>

        {/* Near Leg (Standing Leg) */}
        <g filter={f}>
          <g transform={`translate(10 ${-legNearLift})`}>
            <line x1={0} y1={-110} x2={walking ? Math.sin(walkPhase) * 16 : 0} y2={0} stroke={legColor} strokeWidth={7} strokeLinecap="round" />
            <ellipse cx={walking ? Math.sin(walkPhase) * 8 : 0} cy={-55} rx={5.5} ry={7} fill={legKnee} />
            <path d="M -12 0 L 16 0 L 6 -7 Z" fill={legColor} />
          </g>
        </g>

        {/* Flamingo Body (Side Cutout) */}
        <g filter={f}>
          {/* Fluffy tail feathers pointing backward-upward */}
          <g transform={`translate(-65 -150) rotate(${Math.sin(t * 3) * 5})`}>
            <path d="M 0 0 C -25 -20 -50 0 -55 25 C -40 25 -20 15 0 0 Z" fill={pinkDeep} />
            <path d="M -5 10 C -25 -5 -45 15 -48 35 C -35 32 -18 20 -5 10 Z" fill={pinkDark} />
            <path d="M -10 20 C -25 15 -35 30 -38 42 C -28 38 -15 28 -10 20 Z" fill={pinkMid} />
          </g>

          {/* Main Oval Body */}
          <path
            d="M -60 -130 C -65 -180 15 -190 40 -140 C 50 -120 40 -95 10 -90 C -35 -85 -55 -100 -60 -130 Z"
            fill={pinkBody}
          />
          {/* Body Underbelly shading */}
          <path
            d="M -45 -115 C -25 -95 15 -95 32 -115 C 20 -100 -10 -95 -45 -115 Z"
            fill={pinkDark}
          />

          {/* Layered Wing (Side) */}
          <g transform={`translate(-10 -150) rotate(${wingUp > 0 ? -wingUp * 45 : Math.sin(t * 2.5) * 4})`}>
            {/* Top wing tier */}
            <path
              d="M 25 0 C -15 -10 -60 10 -55 45 C -40 50 10 35 35 15 Z"
              fill={pinkDark}
            />
            {/* Middle tier */}
            <path
              d="M 20 8 C -10 0 -45 20 -40 48 C -25 50 10 38 28 20 Z"
              fill={pinkMid}
            />
            {/* Scalloped accent feathers */}
            <path
              d="M 12 16 C -5 10 -30 26 -25 48 C -12 48 10 38 18 25 Z"
              fill={pinkLight}
            />
          </g>
        </g>

        {/* Graceful S-Curved Neck & Head */}
        <g filter={f} transform={`translate(28 -145) rotate(${neckCurve})`}>
          {/* The iconic flamingo S-curve neck */}
          <path
            d={`M 0 0 C 15 -25 35 -55 25 -95 C 15 -135 -15 -165 -5 -205 C 0 -225 15 -235 25 -245 L 35 -240 C 25 -230 12 -220 8 -200 C -2 -160 25 -135 36 -95 C 46 -55 25 -20 12 0 Z`}
            fill={pinkMid}
          />
          {/* Subtle lighter highlight inside the neck */}
          <path
            d={`M 5 -10 C 18 -32 30 -60 22 -95 C 14 -130 -10 -158 -2 -198 L 6 -196 C -2 -158 20 -132 30 -95 C 38 -60 20 -28 12 -10 Z`}
            fill={pinkLight}
          />

          {/* Head & Beak at top of neck */}
          <g transform={`translate(25 -245) rotate(${headTilt + neckSway})`}>
            {/* Feather tuft on top/back of head */}
            <path d="M -10 -15 Q -22 -28 -15 -35 Q -8 -25 -2 -18 Z" fill={pinkDark} />
            <path d="M -6 -12 Q -14 -22 -10 -28 Q -4 -20 0 -15 Z" fill={pinkMid} />

            {/* Head oval */}
            <ellipse cx={8} cy={-6} rx={22} ry={18} fill={pinkMid} />
            <ellipse cx={10} cy={-4} rx={16} ry={13} fill={pinkLight} />

            {/* Cheek blush */}
            {(blush || mood === 'shy') && (
              <ellipse cx={2} cy={2} rx={6} ry={4} fill="rgba(233, 30, 99, 0.45)" />
            )}

            {/* Eye (Side) */}
            {fifiBlink ? (
              <ClosedEye cx={12} cy={-8} w={8} sw={3.5} color={pinkDeep} />
            ) : (
              <g>
                <ellipse cx={12} cy={-8} rx={8} ry={9} fill={eyeIris} />
                <ellipse cx={13 + fifiLook.dx * 0.7} cy={-8 + fifiLook.dy * 0.7} rx={4.5} ry={5} fill="#111" />
                <circle cx={14.5 + fifiLook.dx * 0.7} cy={-10 + fifiLook.dy * 0.7} r={1.6} fill="#fff" />
                {/* Glamorous eyelashes */}
                <path d="M 12 -17 L 11 -23 M 16 -16 L 17 -22 M 20 -14 L 23 -19" stroke={pinkDeep} strokeWidth={2.2} strokeLinecap="round" />
                {/* Eyebrow */}
                <BrowLine cx={12} cy={-18} w={9} kind={brow ?? (mood === 'proud' ? 'up' : mood === 'shy' ? 'sad' : undefined)} inner={-1} sw={3} color={pinkDeep} />
              </g>
            )}

            {/* Downward Hooked Flamingo Beak */}
            <g transform="translate(24 -4)">
              {/* Upper Beak (Base: cream/yellow, Tip: hooked black) */}
              <path
                d="M 0 -8 L 18 -6 Q 30 -2 34 16 L 24 24 Q 22 10 12 4 L 0 2 Z"
                fill={beakCream}
              />
              <path
                d="M 18 12 Q 26 14 34 16 L 31 34 Q 24 38 20 28 L 18 18 Z"
                fill={beakTip}
              />

              {/* Lower Beak / Jaw (opens when speaking) */}
              <g transform={`rotate(${openAmt * 28} 0 4)`}>
                <path
                  d="M 0 4 L 14 6 Q 24 14 26 26 L 20 28 Q 18 16 10 10 L 0 6 Z"
                  fill={beakCream}
                />
                <path
                  d="M 14 18 Q 20 22 26 26 L 22 34 Q 18 32 16 26 Z"
                  fill={beakTip}
                />
                {/* Inside mouth pink when open */}
                {openAmt > 0.15 && (
                  <path d="M 2 4 Q 10 8 16 12 L 8 10 Z" fill="#D81B60" />
                )}
              </g>
            </g>
          </g>
        </g>
        <GestureArms kind={gesture} t={t} rig={FIFI_SIDE_RIG} filter={f} />
      </g>
    </svg>
  );
};
