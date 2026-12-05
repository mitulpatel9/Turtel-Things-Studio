// Turtel and the Lost Waterfall Special Episode (1920x1080, 5:00.00 / 9,000 frames)
import React from 'react';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Snooze} from '../short1/Short1';
import {Captions} from '../Captions';
import {F, iv, makeTalk, pop} from '../ui';
import {
  AncientMapProp,
  AncientTrailBackground,
  EchoCaveBackground,
  MistyWaterfallBackground,
  RiverRapidsBackground,
} from './WaterfallProps';
import tl from './tl.json';

const words = tl.words as any[];
const {mouthOf, talking} = makeTalk(words);
const S0 = tl.SC as Record<string, number>;

export const Waterfall: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const boil = useBoil();
  const f = `url(#paper${boil})`;

  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  // Mouth drivers
  const mTur = mouthOf('turtel', t, pf);
  const mZip = mouthOf('zip', t, pf);
  const mSno = mouthOf('snooze', t, pf);
  const mMan = mouthOf('mango', t, pf);
  const mEll = mouthOf('ellie', t, pf);

  // Dynamic Camera System: Cuts, zooms, and screenshakes
  let camX = 0, camY = 0, camZoom = 1.0, camShake = 0;

  if (t < S0.river_rapids) {
    // Scene 1: Ancient Trail (0 - 25s)
    if (t < 9.0) {
      camX = 0;
      camY = 0;
      camZoom = 1.05 + 0.03 * (t / 9.0);
    } else if (t < 16.0) {
      // Zoom on Zip arrival
      camX = -120;
      camY = 40;
      camZoom = 1.25;
      if (t >= 9.2 && t < 9.8) camShake = Math.sin((t - 9.2) * 60) * 8;
    } else {
      camX = 0;
      camY = 20;
      camZoom = 1.15;
    }
  } else if (t < S0.shortcut_peril) {
    // Scene 2: River Rapids (25 - 55s)
    if (t < 35.0) {
      camX = 60;
      camY = 80;
      camZoom = 1.2;
    } else if (t < 46.0) {
      // Parkour slip and mud landing
      camX = -150;
      camY = 120;
      camZoom = 1.35;
      if (t >= 39.5 && t < 40.5) camShake = Math.sin((t - 39.5) * 50) * 9;
    } else {
      camX = 0;
      camY = 60;
      camZoom = 1.15;
    }
  } else if (t < S0.echo_cave) {
    // Scene 3: Shortcut & Sign (55 - 80s)
    if (t < 68.0) {
      camX = -50;
      camY = 40;
      camZoom = 1.2;
    } else {
      // Zip running back from caterpillar
      camX = 80;
      camY = 60;
      camZoom = 1.3;
    }
  } else if (t < S0.cave_tunnels) {
    // Scene 4: Echo Cave (80 - 110s)
    if (t < 96.0) {
      camX = 0;
      camY = 80;
      camZoom = 1.22;
    } else {
      // Close up on Snooze hanging from ceiling
      camX = -120;
      camY = -140;
      camZoom = 1.38;
    }
  } else if (t < S0.foggy_toll) {
    // Scene 5: Three Tunnels (110 - 135s)
    camX = 0;
    camY = 40;
    camZoom = 1.18;
  } else if (t < S0.rapids_danger) {
    // Scene 6: Foggy Toll Booth (135 - 165s)
    if (t < 150.0) {
      camX = 0;
      camY = 20;
      camZoom = 1.12;
    } else {
      // Mango close-up at toll
      camX = -100;
      camY = 60;
      camZoom = 1.32;
    }
  } else if (t < S0.turtle_rescue) {
    // Scene 7: Danger Zone Rapids Climax (165 - 195s)
    camX = 40;
    camY = 100;
    camZoom = 1.25;
    // Roaring rapids shake
    if (t >= 181.0) camShake = Math.sin(t * 35) * 6;
  } else if (t < S0.grotto_reveal) {
    // Scene 8: Turtle Stone Rescue (195 - 230s)
    if (t < 215.0) {
      camX = -80;
      camY = 120;
      camZoom = 1.3;
      camShake = Math.sin(t * 30) * 5;
    } else {
      // Pull onto shell
      camX = 0;
      camY = 80;
      camZoom = 1.35;
    }
  } else if (t < S0.golden_harvest) {
    // Scene 9: Grotto Reveal (230 - 260s)
    if (t < 244.0) {
      camX = 0;
      camY = 0;
      camZoom = 1.05 + 0.02 * ((t - 230) / 14);
    } else {
      // Ellie in spa pool
      camX = 140;
      camY = 80;
      camZoom = 1.28;
    }
  } else if (t < S0.outro_loop) {
    // Scene 10: Golden Harvest Reflection (260 - 285s)
    camX = 0;
    camY = 60;
    camZoom = 1.25;
  } else {
    // Scene 11: Outro Loop (285 - 300s)
    camX = 0;
    camY = 40;
    camZoom = 1.18;
    if (t >= 295.0) camShake = Math.sin((t - 295) * 50) * 8;
  }

  // Fade out at end
  const fade = iv(t, [298.8, 300.0], [0, 1]);

  return (
    <AbsoluteFill style={{background: '#FAF6EE'}}>
      <PaperDefs />

      {/* Main Camera Transform Viewport */}
      <div
        style={{
          position: 'absolute',
          width: 1920,
          height: 1080,
          left: 0,
          top: 0,
          transformOrigin: '960px 540px',
          transform: `translate(${camX + camShake}px, ${camY + camShake * 0.7}px) scale(${camZoom})`,
        }}
      >
        {/* ==================== SCENE 1: Ancient Trail (0 - 25s) ==================== */}
        {t < S0.river_rapids && (
          <g>
            <AncientTrailBackground t={t} />

            {/* Turtel with Explorer Hat & Ancient Map */}
            <g transform="translate(0 20)">
              <Turtel
                x={620}
                y={840}
                scale={1.25}
                mouth={mTur}
                walking={false}
                surprised={t >= 9.0 && t < 15.0 ? 0.6 : 0}
                t={tc}
              />
              {/* Explorer Pith Helmet on Turtel */}
              <svg style={{position: 'absolute', left: 620, top: 620, overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  <ellipse cx={80} cy={-20} rx={55} ry={14} fill="#D4A373" stroke="#8A6B47" strokeWidth={4} />
                  <ellipse cx={80} cy={-35} rx={38} ry={22} fill="#FAEDCD" />
                  <rect x={55} y={-24} width={50} height={8} fill="#9B2226" />
                </g>
              </svg>

              {/* Ancient Parchment Map held in front */}
              <AncientMapProp x={760} y={800} scale={1.1} rot={-8} />
            </g>

            {/* Zip arriving like lightning (after 9.0s) */}
            {t >= 9.0 && (
              <g transform="translate(140 30)">
                <Zip
                  x={1150}
                  y={820}
                  scale={1.2}
                  flip={true}
                  running={t < 9.8}
                  mouth={mZip}
                  shock={t >= 16.5 ? 0.8 : 0}
                  t={tc}
                />
              </g>
            )}
          </g>
        )}

        {/* ==================== SCENE 2: River Rapids (25 - 55s) ==================== */}
        {t >= S0.river_rapids && t < S0.shortcut_peril && (
          <g>
            <RiverRapidsBackground t={t} />

            {/* Turtel on Riverbank / Stepping Stone */}
            <g transform="translate(40 20)">
              <Turtel
                x={320}
                y={760}
                scale={1.15}
                mouth={mTur}
                walking={false}
                t={tc}
              />
            </g>

            {/* Zip Parkour Slip & Mud Splat */}
            {t < 39.5 ? (
              /* Zip jumping across stones */
              <g transform={`translate(${Math.sin(tc * 15) * 40} ${Math.cos(tc * 15) * 20})`}>
                <Zip
                  x={880}
                  y={740}
                  scale={1.15}
                  running={true}
                  mouth={mZip}
                  t={tc}
                />
              </g>
            ) : (
              /* Zip stuck head-first in mud bank */
              <g transform="translate(1380 760)">
                <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
                  <g filter={f}>
                    {/* Mud Heap */}
                    <ellipse cx={0} cy={60} rx={95} ry={35} fill="#543D2B" />
                    <ellipse cx={0} cy={50} rx={75} ry={25} fill="#6E4F32" />
                  </g>
                </svg>
                {/* Zip with legs twitching in the air */}
                <Zip
                  x={0}
                  y={60}
                  scale={1.15}
                  flip={false}
                  running={false}
                  mouth={mZip}
                  shock={1.0}
                  t={tc}
                />
              </g>
            )}
          </g>
        )}

        {/* ==================== SCENE 3: The Shortcut Peril (55 - 80s) ==================== */}
        {t >= S0.shortcut_peril && t < S0.echo_cave && (
          <g>
            <AncientTrailBackground t={t} />

            {/* Wooden Signpost: Safe Trail vs Skull Shortcut */}
            <svg style={{position: 'absolute', left: 960, top: 620, overflow: 'visible'}} width={1} height={1}>
              <g filter={f}>
                {/* Post */}
                <rect x={-14} y={0} width={28} height={260} fill="#6E4F32" rx={4} />
                {/* Left Arrow: Safe Trail */}
                <path d="M -160 -40 L -20 -40 L 0 -15 L -20 10 L -160 10 Z" fill="#8B633D" />
                <text x={-90} y={-10} fill="#FFF3B0" fontFamily={F} fontWeight={800} fontSize={22} textAnchor="middle">
                  SAFE TRAIL
                </text>
                {/* Right Arrow: Shortcut with Skull */}
                <path d="M 20 -40 L 160 -40 L 180 -15 L 160 10 L 20 10 Z" fill="#C85A32" />
                <text x={90} y={-10} fill="#FFF3B0" fontFamily={F} fontWeight={800} fontSize={20} textAnchor="middle">
                  SHORTCUT 💀
                </text>
              </g>
            </svg>

            {/* Turtel on Safe Trail */}
            <g transform="translate(100 20)">
              <Turtel
                x={440}
                y={840}
                scale={1.2}
                mouth={mTur}
                walking={false}
                t={tc}
              />
            </g>

            {/* Zip Running In & Chased Back */}
            <g transform="translate(0 20)">
              <Zip
                x={t < 73.0 ? 1220 : 680}
                y={820}
                scale={1.15}
                flip={t >= 73.0}
                running={t >= 73.0}
                mouth={mZip}
                shock={t >= 73.0 ? 1.0 : 0}
                t={tc}
              />
            </g>
          </g>
        )}

        {/* ==================== SCENE 4: Echo Cave (80 - 110s) ==================== */}
        {t >= S0.echo_cave && t < S0.cave_tunnels && (
          <g>
            <EchoCaveBackground t={t} />

            {/* Snooze hanging upside down from stalactite (y=320) */}
            <g transform="translate(860 380)">
              <Snooze
                x={0}
                y={0}
                scale={1.25}
                mouth={mSno}
                t={tc}
              />
              {/* Paper Nightcap on Snooze */}
              <svg style={{position: 'absolute', left: 40, top: 40, overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  <polygon points="0,0 60,30 20,-40" fill="#7209B7" />
                  <circle cx={60} cy={30} r={10} fill="#FFF3B0" />
                </g>
              </svg>
            </g>

            {/* Turtel on Cavern Ground */}
            <g transform="translate(120 40)">
              <Turtel
                x={380}
                y={880}
                scale={1.2}
                mouth={mTur}
                t={tc}
              />
            </g>

            {/* Zip Shouting Echo Check */}
            <g transform="translate(180 40)">
              <Zip
                x={740}
                y={860}
                scale={1.15}
                mouth={mZip}
                shock={t >= 89.5 ? 0.6 : 0}
                t={tc}
              />
            </g>
          </g>
        )}

        {/* ==================== SCENE 5: Cave Tunnels (110 - 135s) ==================== */}
        {t >= S0.cave_tunnels && t < S0.foggy_toll && (
          <g>
            <EchoCaveBackground t={t} />

            {/* Crocodile Footprints in front of Tunnel C */}
            <svg style={{position: 'absolute', left: 1540, top: 880, overflow: 'visible'}} width={1} height={1}>
              <g filter={f} opacity={0.6}>
                {[0, 60, 120].map((cy, i) => (
                  <g key={i} transform={`translate(${(i % 2) * 30} ${cy})`}>
                    <ellipse cx={0} cy={0} rx={22} ry={14} fill="#2D3B31" />
                    <circle cx={-12} cy={-12} r={5} fill="#2D3B31" />
                    <circle cx={0} cy={-16} r={6} fill="#2D3B31" />
                    <circle cx={12} cy={-12} r={5} fill="#2D3B31" />
                  </g>
                ))}
              </g>
            </svg>

            {/* Turtel & Zip Inspecting Tunnels */}
            <g transform="translate(60 30)">
              <Turtel x={720} y={880} scale={1.2} mouth={mTur} t={tc} />
              <Zip x={940} y={860} scale={1.15} mouth={mZip} shock={t >= 122.5 ? 0.8 : 0} t={tc} />
            </g>
          </g>
        )}

        {/* ==================== SCENE 6: Foggy Toll (135 - 165s) ==================== */}
        {t >= S0.foggy_toll && t < S0.rapids_danger && (
          <g>
            <AncientTrailBackground t={t} />

            {/* Thick Drifting Paper Fog Sheets */}
            <g filter={f} opacity={0.82}>
              {[0, 1, 2, 3].map((fi) => {
                const fx = ((t * 60 + fi * 500) % 2400) - 300;
                return (
                  <ellipse
                    key={fi}
                    cx={fx}
                    cy={700 + fi * 70}
                    rx={420}
                    ry={140}
                    fill="#F1FAEE"
                  />
                );
              })}
            </g>

            {/* Mango's Cardboard Toll Booth */}
            <g transform="translate(1340 760)">
              <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  {/* Cardboard Box Counter */}
                  <rect x={-90} y={0} width={180} height={120} fill="#C49A6C" stroke="#8A6B47" strokeWidth={5} />
                  {/* Funny Handwritten Sign */}
                  <rect x={-110} y={-60} width={220} height={50} fill="#FAF0CA" stroke="#C85A32" strokeWidth={4} />
                  <text x={0} y={-26} fill="#9B2226" fontFamily={F} fontWeight={800} fontSize={22} textAnchor="middle">
                    TOLL: 2 BANANAS 🍌
                  </text>
                </g>
              </svg>
              {/* Mango sitting in booth with Cardboard Ranger Hat */}
              <Mango x={0} y={0} scale={1.1} mouth={mMan} laugh={true} t={tc} />
            </g>

            {/* Turtel & Zip Arriving */}
            <g transform="translate(100 20)">
              <Turtel x={460} y={840} scale={1.2} mouth={mTur} t={tc} />
              <Zip x={740} y={820} scale={1.15} mouth={mZip} t={tc} />
            </g>
          </g>
        )}

        {/* ==================== SCENE 7: Rapids Danger (165 - 195s) ==================== */}
        {t >= S0.rapids_danger && t < S0.turtle_rescue && (
          <g>
            <RiverRapidsBackground t={t} />

            {/* Snapping Log Floating toward edge */}
            <g transform={`translate(${t < 181.0 ? 920 : 1240} ${760 + Math.sin(t * 15) * 12}) rotate(${t >= 181.0 ? 18 : 0})`}>
              <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  <rect x={-140} y={-20} width={280} height={40} fill="#5C3D24" rx={8} />
                  {/* Crack in log after 181s */}
                  {t >= 181.0 && (
                    <path d="M 0 -20 L 10 0 L -5 20" stroke="#FAF6EE" strokeWidth={6} fill="none" />
                  )}
                </g>
              </svg>
              {/* Zip clinging frantically to log/rock */}
              <Zip
                x={0}
                y={-30}
                scale={1.15}
                mouth={mZip}
                shock={1.0}
                t={tc}
              />
            </g>

            {/* Turtel on River Ridge */}
            <g transform="translate(80 20)">
              <Turtel x={340} y={760} scale={1.2} mouth={mTur} surprised={0.9} t={tc} />
            </g>
          </g>
        )}

        {/* ==================== SCENE 8: Turtle Rescue (195 - 230s) ==================== */}
        {t >= S0.turtle_rescue && t < S0.grotto_reveal && (
          <g>
            <RiverRapidsBackground t={t} />

            {/* Turtel moving across the stone turtles to rescue Zip */}
            <g transform={`translate(${t < 217.0 ? 820 : 1080} 780)`}>
              <Turtel
                x={0}
                y={0}
                scale={1.25}
                mouth={mTur}
                walking={t < 217.0}
                t={tc}
              />
              {/* Zip being pulled onto Turtel's sturdy shell */}
              {t >= 217.0 && (
                <Zip
                  x={-60}
                  y={-40}
                  scale={1.05}
                  mouth={mZip}
                  shock={t < 223.5 ? 0.7 : 0}
                  t={tc}
                />
              )}
            </g>

            {/* Zip clinging to river rock before rescue */}
            {t < 217.0 && (
              <g transform="translate(1260 760)">
                <Zip
                  x={0}
                  y={0}
                  scale={1.15}
                  mouth={mZip}
                  shock={1.0}
                  t={tc}
                />
              </g>
            )}
          </g>
        )}

        {/* ==================== SCENE 9: Grotto Reveal (230 - 260s) ==================== */}
        {t >= S0.grotto_reveal && t < S0.golden_harvest && (
          <g>
            <MistyWaterfallBackground t={t} />

            {/* Aunt Ellie relaxing in the warm grotto pool */}
            <g transform="translate(1320 760)">
              <Ellie x={0} y={0} scale={1.05} talking={talking('ellie', t)} t={tc} />
              {/* Hibiscus Flower behind Ellie's Ear */}
              <svg style={{position: 'absolute', left: -40, top: -75, overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  <circle cx={0} cy={0} r={15} fill="#E63946" />
                  <circle cx={0} cy={0} r={6} fill="#FFD166" />
                </g>
              </svg>
            </g>

            {/* Turtel & Zip in Awe */}
            <g transform="translate(80 40)">
              <Turtel x={420} y={840} scale={1.2} mouth={mTur} t={tc} />
              <Zip x={680} y={820} scale={1.15} mouth={mZip} shock={t >= 251.0 ? 0.9 : 0} t={tc} />
            </g>
          </g>
        )}

        {/* ==================== SCENE 10: Golden Harvest Reflection (260 - 285s) ==================== */}
        {t >= S0.golden_harvest && t < S0.outro_loop && (
          <g>
            <MistyWaterfallBackground t={t} />

            {/* Golden Fruit Tree */}
            <svg style={{position: 'absolute', left: 960, top: 480, overflow: 'visible'}} width={1} height={1}>
              <g filter={f}>
                {/* Golden Mangoes & Figs glowing on branch */}
                {[
                  {x: -120, y: 80},
                  {x: -40, y: 30},
                  {x: 60, y: 70},
                  {x: 130, y: 20},
                ].map((fr, idx) => (
                  <g key={idx} transform={`translate(${fr.x} ${fr.y})`}>
                    <circle cx={0} cy={0} r={28} fill="#FFE6A7" opacity={0.4} />
                    <ellipse cx={0} cy={0} rx={20} ry={26} fill="#E9C46A" />
                    <ellipse cx={-4} cy={-4} rx={12} ry={18} fill="#F4A261" />
                    <circle cx={-6} cy={-8} r={5} fill="#FFFFFF" opacity={0.7} />
                  </g>
                ))}
              </g>
            </svg>

            {/* Turtel & Zip Sitting Peaceful */}
            <g transform="translate(140 40)">
              <Turtel x={520} y={840} scale={1.22} mouth={mTur} t={tc} />
              <Zip x={780} y={820} scale={1.18} mouth={mZip} t={tc} />
            </g>
          </g>
        )}

        {/* ==================== SCENE 11: Outro Loop (285 - 300s) ==================== */}
        {t >= S0.outro_loop && (
          <g>
            <AncientTrailBackground t={t} />

            {/* Turtel Stretching & Watching Zip Sprint */}
            <g transform="translate(180 30)">
              <Turtel
                x={480}
                y={840}
                scale={1.25}
                mouth={mTur}
                wave={t >= 296.0 ? Math.sin(tc * 8) * 0.3 : 0}
                t={tc}
              />
            </g>

            {/* Zip Rocketing off-screen (291s - 295s) */}
            {t < 295.0 ? (
              <g transform={`translate(${t >= 291.0 ? (t - 291.0) * 450 : 0} 30)`}>
                <Zip
                  x={820}
                  y={820}
                  scale={1.2}
                  running={t >= 291.0}
                  mouth={mZip}
                  t={tc}
                />
              </g>
            ) : (
              /* Zip in bush at far right */
              <svg style={{position: 'absolute', left: 1680, top: 820, overflow: 'visible'}} width={1} height={1}>
                <g filter={f}>
                  <circle cx={0} cy={0} r={75} fill="#2D5A27" />
                  <circle cx={-30} cy={-20} r={55} fill="#3E7535" />
                  <circle cx={30} cy={-20} r={55} fill="#3E7535" />
                  <text x={0} y={-80} fill="#FFE6A7" fontFamily={F} fontWeight={800} fontSize={28} textAnchor="middle">
                    *CRASH!*
                  </text>
                </g>
              </svg>
            )}
          </g>
        )}
      </div>

      {/* Chapter Title Badge (Brief overlay at scene starts) */}
      {t < 4.0 && (
        <div
          style={{
            position: 'absolute',
            left: 60,
            top: 60,
            background: '#C85A32',
            color: '#FFF3B0',
            fontFamily: F,
            fontWeight: 800,
            fontSize: 38,
            padding: '14px 34px',
            borderRadius: 12,
            border: '4px solid #FFE6A7',
            boxShadow: '0 8px 18px rgba(35,15,5,0.3)',
            transform: 'rotate(-1.5deg)',
          }}
        >
          CHAPTER 1: THE ANCIENT MAP 🗺️
        </div>
      )}

      {/* Subtitles (Word-by-word paper strips) */}
      <Captions t={t} font={F} words={words} top={890} size={54} />

      {/* Paper Stop-Motion Finish */}
      <PaperTexture opacity={0.36} />
      <Finish />

      {/* Fade overlay at end */}
      <AbsoluteFill style={{background: '#000000', opacity: fade, pointerEvents: 'none'}} />

      {/* 48kHz Audio Track */}
      <Audio src={staticFile('waterfall/mix.wav')} />
    </AbsoluteFill>
  );
};
