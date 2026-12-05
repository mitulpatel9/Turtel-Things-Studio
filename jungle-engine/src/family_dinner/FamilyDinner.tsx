// Short: "POV: Mango at Every Family Dinner" (Vertical 1080x1920)
import React from 'react';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel} from '../characters';
import {Leo} from '../cast/Leo';
import {Ellie, Mango} from '../props';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {DiningRoomBackground, FeastDiningTable, PuffyMango} from './FamilyDinnerProps';
import tl from './tl.json';

const W = 1080, H = 1920;
const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);

export const FamilyDinner: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  // Scene timing thresholds based on tl.json cues
  // Scene 1: 0.0 - 6.5s (Inspection / Spoon reach)
  // Scene 2: 6.5 - 12.5s (Silent grace / Bread roll crunch)
  // Scene 3: 12.5 - 20.6s (Uncle Leo's canopy question / Puffy Mango)
  // Scene 4: 20.6 - 27.5s (Missing pie mystery / Whipped cream eyebrows)
  // Scene 5: 27.5 - 30.5s (Hydrates the pores / Loop)

  // Camera system (smooth cuts, push-ins, and reaction zooms)
  let camX = 0, camY = 0, camZoom = 1.0, camShake = 0;

  if (t < 2.8) {
    // Scene 1A: Wide shot of table with Turtel setting down food
    camX = 0;
    camY = 40;
    camZoom = 1.05 + 0.02 * (t / 2.8);
  } else if (t < 6.5) {
    // Scene 1B: Zoom to Mango on stool with spoon
    const p = Math.min(1, (t - 2.8) / 0.4);
    camX = interpolate(p, [0, 1], [0, -180]);
    camY = interpolate(p, [0, 1], [40, 120]);
    camZoom = interpolate(p, [0, 1], [1.07, 1.32]);
  } else if (t < 9.5) {
    // Scene 2A: Close two-shot of Turtel & Mango bowing heads
    camX = 0;
    camY = 150;
    camZoom = 1.25;
  } else if (t < 12.5) {
    // Scene 2B: Crunch punchline & Turtel shock
    camX = 30;
    camY = 160;
    camZoom = 1.38;
    if (t >= 9.6 && t < 10.2) {
      camShake = Math.sin((t - 9.6) * 55) * 6;
    }
  } else if (t < 16.5) {
    // Scene 3A: Uncle Leo sitting smugly at head of table
    camX = 20;
    camY = 130;
    camZoom = 1.28;
  } else if (t < 20.6) {
    // Scene 3B: Extreme snap close-up on Mango with puffy cheeks
    camX = 0;
    camY = 320;
    camZoom = 1.55;
    if (t >= 16.8 && t < 17.4) {
      camShake = Math.sin((t - 16.8) * 65) * 5;
    }
  } else if (t < 24.5) {
    // Scene 4A: Aunt Ellie holding up empty pie plate
    camX = 140;
    camY = 140;
    camZoom = 1.28;
    if (t >= 21.0 && t < 21.5) {
      camShake = Math.sin((t - 21.0) * 45) * 7;
    }
  } else if (t < 27.5) {
    // Scene 4B: Turtel pointing at whipped cream eyebrows
    camX = 0;
    camY = 180;
    camZoom = 1.32;
  } else {
    // Scene 5: Mango final punchline & wink
    camX = 0;
    camY = 320;
    camZoom = 1.52;
  }

  // Mouth flap drivers
  const mTur = mouthOf('turtel', t, pf);
  const mMan = mouthOf('mango', t, pf);
  const mLeo = mouthOf('leo', t, pf);
  const mEll = mouthOf('ellie', t, pf);

  // Hook banner at start
  const bannerPop = pop(t, 0.1, 0.35);
  const bannerHide = iv(t, [2.5, 2.8], [1, 0]);

  // Fade out at end for infinite loop
  const fade = iv(t, [30.1, 30.5], [0, 1]);

  return (
    <AbsoluteFill style={{background: '#FAF6EE'}}>
      <PaperDefs />

      {/* Main Virtual Camera Stage */}
      <div
        style={{
          position: 'absolute',
          width: W,
          height: H,
          left: 0,
          top: 0,
          transformOrigin: '540px 960px',
          transform: `translate(${camX + camShake}px, ${camY + camShake * 0.7}px) scale(${camZoom})`,
        }}
      >
        {/* Background Dining Room */}
        <DiningRoomBackground t={t} />

        {/* ==================== SCENE 1: Inspection & Spoon Reach ==================== */}
        {t < 6.5 && (
          <g>
            {/* Dining Table */}
            <FeastDiningTable y={1200} hasPie={true} pieEaten={false} t={t} />

            {/* Turtel Host (Left side) */}
            <g transform="translate(0 -20)">
              <Turtel
                x={250}
                y={1220}
                scale={0.92}
                mouth={mTur}
                walking={false}
                surprised={t < 2.6 ? 0.3 : 0}
                wave={t < 2.6 ? Math.sin(tc * 10) * 0.4 : 0}
                t={tc}
              />
              {/* Host Apron */}
              <svg style={{position: 'absolute', left: 215, top: 1080, overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  <path d="M 0 0 L 80 0 L 95 90 L -15 90 Z" fill="#D94E34" />
                  <path d="M 15 25 L 65 25 L 60 70 L 20 70 Z" fill="#FFF3B0" opacity={0.7} />
                </g>
              </svg>
            </g>

            {/* Mango on Stool (Right side) */}
            <g transform="translate(0 -20)">
              {/* Wooden Stool */}
              <svg style={{position: 'absolute', left: 810, top: 1220, overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  <ellipse cx={0} cy={0} rx={50} ry={14} fill="#8D6B47" />
                  <line x1={-30} y1={0} x2={-40} y2={120} stroke="#6E4F32" strokeWidth={12} strokeLinecap="round" />
                  <line x1={30} y1={0} x2={40} y2={120} stroke="#6E4F32" strokeWidth={12} strokeLinecap="round" />
                </g>
              </svg>

              {/* Mango Character */}
              <Mango
                x={810}
                y={1180}
                scale={0.95}
                flip={true}
                mouth={mMan}
                laugh={t >= 2.9}
                t={tc}
              />

              {/* Rubber Stretchy Arm with Spoon dipping into Sweet Potato Mash */}
              {t >= 0.8 && (
                <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
                  <g filter={f}>
                    {/* Stretchy Arm Curve reaching from Mango (x=800, y=1160) to Bowl (x=450, y=1210) */}
                    <path
                      d="M 760 1150 Q 600 1110 440 1205"
                      stroke="#8B5A3C"
                      strokeWidth={20}
                      fill="none"
                      strokeLinecap="round"
                    />
                    {/* Wooden Leaf Spoon */}
                    <g transform="translate(435 1205) rotate(-35)">
                      <line x1={0} y1={0} x2={45} y2={0} stroke="#6E4F32" strokeWidth={8} strokeLinecap="round" />
                      <ellipse cx={0} cy={0} rx={18} ry={12} fill="#5E8348" />
                      {/* Sweet Potato Dollop on Spoon */}
                      <circle cx={-3} cy={-2} r={9} fill="#E07A5F" />
                    </g>
                  </g>
                </svg>
              )}
            </g>
          </g>
        )}

        {/* ==================== SCENE 2: The Silent Grace / Roll Crunch ==================== */}
        {t >= 6.5 && t < 12.5 && (
          <g>
            <FeastDiningTable y={1220} hasPie={true} pieEaten={false} t={t} />

            {/* Turtel Sitting at Table */}
            <g transform="translate(80 0)">
              <Turtel
                x={260}
                y={1220}
                scale={0.95}
                mouth={mTur}
                walking={false}
                surprised={t >= 9.6 ? 1.0 : 0}
                t={tc}
              />
              {/* Eyebrow & Eyes (Closed during grace, snapping open on crunch) */}
              <svg style={{position: 'absolute', left: 260, top: 1040, overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  {t < 9.6 ? (
                    // Closed peaceful prayer eyes
                    <g>
                      <path d="M 60 -15 Q 75 -8 90 -15" stroke={C.charcoal} strokeWidth={5} fill="none" strokeLinecap="round" />
                      <path d="M 100 -15 Q 115 -8 130 -15" stroke={C.charcoal} strokeWidth={5} fill="none" strokeLinecap="round" />
                    </g>
                  ) : (
                    // Giant shocked round eyes with twitching eyebrow
                    <g>
                      <ellipse cx={75} cy={-18} rx={14} ry={18} fill="#FFFFFF" />
                      <circle cx={77} cy={-18} r={5} fill={C.charcoal} />
                      <ellipse cx={115} cy={-18} rx={14} ry={18} fill="#FFFFFF" />
                      <circle cx={117} cy={-18} r={5} fill={C.charcoal} />
                      {/* Twitching Angry Eyebrow */}
                      <line x1={60} y1={-36} x2={90} y2={-28} stroke={C.charcoal} strokeWidth={6} strokeLinecap="round" />
                      <line x1={100} y1={-28} x2={130} y2={-36} stroke={C.charcoal} strokeWidth={6} strokeLinecap="round" />
                    </g>
                  )}
                </g>
              </svg>
            </g>

            {/* Mango Sitting beside Turtel */}
            <g transform="translate(-40 0)">
              <Mango
                x={760}
                y={1200}
                scale={0.96}
                flip={true}
                mouth={mMan}
                laugh={t >= 9.8}
                t={tc}
              />
              {/* Hand sneaking bread roll */}
              {t >= 9.0 && (
                <svg style={{position: 'absolute', left: 660, top: 1140, overflow: 'visible'}} width={1} height={1}>
                  <g filter={f}>
                    {/* Golden Bread Roll in Hand */}
                    <ellipse cx={0} cy={0} rx={26} ry={20} fill="#E9C46A" />
                    <path d="M -8 -8 Q 0 -12 8 -8" stroke="#FFF3B0" strokeWidth={3} fill="none" strokeLinecap="round" />
                    {/* Bite Taken Out after 9.6s */}
                    {t >= 9.6 && (
                      <ellipse cx={16} cy={0} rx={14} ry={12} fill="#FAF6EE" />
                    )}
                  </g>
                </svg>
              )}
            </g>
          </g>
        )}

        {/* ==================== SCENE 3: Uncle Leo's Question / Puffy Mango ==================== */}
        {t >= 12.5 && t < 20.6 && (
          <g>
            <FeastDiningTable y={1220} hasPie={true} pieEaten={false} t={t} />

            {/* Uncle Leo Speaking (12.5s - 16.5s) */}
            {t < 16.5 ? (
              <g transform="translate(180 0)">
                <Leo
                  x={360}
                  y={1200}
                  scale={1.12}
                  mood="smug"
                  mouth={mLeo}
                  swat={Math.sin(tc * 8) * 0.2}
                  t={tc}
                />
              </g>
            ) : (
              /* Extreme Close-up: Puffy Mango stuffed with bananas (16.5s - 20.6s) */
              <g transform="translate(0 -50)">
                <PuffyMango
                  x={540}
                  y={1160}
                  scale={1.35}
                  flip={false}
                  t={tc}
                  sweating={true}
                  whippedCream={false}
                />
              </g>
            )}
          </g>
        )}

        {/* ==================== SCENE 4: The Missing Pie Mystery ==================== */}
        {t >= 20.6 && t < 27.5 && (
          <g>
            {/* Table with Pie 100% EATEN */}
            <FeastDiningTable y={1220} hasPie={true} pieEaten={true} t={t} />

            {/* Aunt Ellie holding empty pie tin (20.6s - 24.5s) */}
            {t < 24.5 ? (
              <g transform="translate(80 0)">
                <Ellie
                  x={320}
                  y={1220}
                  scale={0.88}
                  talking={talking('ellie', t)}
                  t={tc}
                />
                {/* Ellie holding silver empty tin */}
                <svg style={{position: 'absolute', left: 400, top: 1120, overflow: 'visible'}} width={1} height={1}>
                  <g filter={f}>
                    <ellipse cx={0} cy={0} rx={60} ry={22} fill="#D0D5DD" stroke="#98A2B3" strokeWidth={4} />
                    <ellipse cx={0} cy={-2} rx={52} ry={16} fill="#EAECF0" />
                    <circle cx={-15} cy={-2} r={3} fill="#6A0D45" />
                    <circle cx={18} cy={-1} r={3} fill="#D48C3A" />
                  </g>
                </svg>

                {/* Whistling Mango in background */}
                <g transform="translate(320 0)">
                  <PuffyMango
                    x={460}
                    y={1210}
                    scale={0.85}
                    t={tc}
                    whippedCream={true}
                    sweating={false}
                  />
                  {/* Musical Whistle Notes */}
                  <text x={420} y={1080 + Math.sin(t * 8) * 10} fill="#5E8348" fontFamily={F} fontWeight={800} fontSize={32}>
                    ♪ ♫
                  </text>
                </g>
              </g>
            ) : (
              /* Turtel Calling out Mango on Eyebrow Cream (24.5s - 27.5s) */
              <g>
                {/* Turtel pointing finger */}
                <g transform="translate(60 0)">
                  <Turtel
                    x={240}
                    y={1220}
                    scale={0.95}
                    mouth={mTur}
                    t={tc}
                  />
                </g>

                {/* Mango with whipped cream on eyebrows & moustache */}
                <g transform="translate(-20 0)">
                  <PuffyMango
                    x={760}
                    y={1180}
                    scale={1.05}
                    t={tc}
                    whippedCream={true}
                    sweating={true}
                  />
                </g>
              </g>
            )}
          </g>
        )}

        {/* ==================== SCENE 5: "It Hydrates the Pores!" & Loop ==================== */}
        {t >= 27.5 && (
          <g>
            <FeastDiningTable y={1220} hasPie={true} pieEaten={true} t={t} />

            {/* Mango center stage, smiling cheekily */}
            <g transform="translate(0 -50)">
              <PuffyMango
                x={540}
                y={1150}
                scale={1.38}
                t={tc}
                whippedCream={true}
                sweating={false}
              />
              {/* Burp Heart Smoke Puff at 29.3s */}
              {t >= 29.2 && (
                <svg style={{position: 'absolute', left: 540, top: 960, overflow: 'visible'}} width={1} height={1}>
                  <g
                    filter={f}
                    transform={`translate(0 ${-(t - 29.2) * 60}) scale(${Math.min(1.2, 0.4 + (t - 29.2) * 1.5)})`}
                    opacity={Math.max(0, 1 - (t - 29.2) / 1.2)}
                  >
                    <path
                      d="M 0 0 C -25 -25 -45 5 0 35 C 45 5 25 -25 0 0 Z"
                      fill="#5E8348"
                      stroke="#415D30"
                      strokeWidth={3}
                    />
                    <text x={-20} y={-35} fill="#5E8348" fontFamily={F} fontWeight={800} fontSize={24}>
                      *burp*
                    </text>
                  </g>
                </svg>
              )}
            </g>
          </g>
        )}
      </div>

      {/* Top Hook Banner (0.0s - 2.8s) */}
      {t < 2.8 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 140,
            display: 'flex',
            justifyContent: 'center',
            opacity: bannerHide * bannerPop,
            transform: `scale(${0.8 + 0.2 * bannerPop}) rotate(-1.5deg)`,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              background: '#D94E34',
              color: '#FFF3B0',
              fontFamily: F,
              fontWeight: 800,
              fontSize: 46,
              padding: '16px 42px 20px',
              borderRadius: 14,
              boxShadow: '0 8px 18px rgba(40,15,5,0.3)',
              border: '4px solid #FFE6A7',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
            }}
          >
            POV: Mango at Family Dinner 😭🦃
          </div>
        </div>
      )}

      {/* Word-by-word Paper Subtitles */}
      <Captions t={t} font={F} words={words} top={1440} size={58} />

      {/* Film Finish Paper Texture & Grain */}
      <PaperTexture opacity={0.36} />
      <Finish />

      {/* Fade Overlay for Seamless Infinite Loop */}
      <AbsoluteFill style={{background: '#000000', opacity: fade, pointerEvents: 'none'}} />

      {/* Audio Track */}
      <Audio src={staticFile('family_dinner/mix.wav')} />
    </AbsoluteFill>
  );
};
