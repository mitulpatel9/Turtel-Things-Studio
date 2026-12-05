import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel} from '../characters';
import {Captions} from '../Captions';
import {Center, F, Label, iv, makeTalk, outE, pop} from '../ui';
import tl from './tl.json';

const W = (tl as any).words as any[];
const L: any = (tl as any).L;
const CU: any = (tl as any).cues;
const {mouthOf} = makeTalk(W);

// Telephone cord drawn as a springy sine curve between handset and base
const PhoneCord: React.FC<{x1: number; y1: number; x2: number; y2: number}> = ({x1, y1, x2, y2}) => {
  const dx = x2 - x1, dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const coils = Math.max(8, Math.round(dist / 18));
  let d = `M ${x1} ${y1}`;
  for (let i = 1; i <= coils; i++) {
    const t = i / coils;
    const px = x1 + dx * t;
    const py = y1 + dy * t + Math.sin(i * Math.PI) * 22;
    d += ` Q ${px + (i % 2 === 0 ? 12 : -12)} ${py - 10} ${px} ${py}`;
  }
  return <path d={d} stroke="#7A2E22" strokeWidth={5} fill="none" strokeLinecap="round" />;
};

// Retro paper rotary telephone
const Telephone: React.FC<{
  x: number;
  y: number;
  scale?: number;
  ringing?: boolean;
  receiverPos?: {x: number; y: number; rot: number} | null;
  t: number;
}> = ({x, y, scale = 1, ringing, receiverPos, t}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const shake = ringing ? Math.sin(t * 85) * 4 : 0;
  const rShake = ringing ? Math.sin(t * 70) * 3 : 0;

  // Handset base rest position relative to telephone center
  const restX = 0, restY = -75;
  const hx = receiverPos ? receiverPos.x : restX;
  const hy = receiverPos ? receiverPos.y : restY + rShake;
  const hRot = receiverPos ? receiverPos.rot : 0;

  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        {/* Telephone base shadow */}
        <ellipse cx={0} cy={20} rx={95} ry={18} fill="rgba(40,25,10,0.25)" />

        {/* Tree stump base the phone sits on */}
        <g filter={f}>
          <path d="M -110 18 C -115 80, -125 150, -135 220 L 135 220 C 125 150, 115 80, 110 18 Z" fill="#7A5A3A" />
          <ellipse cx={0} cy={18} rx={110} ry={24} fill="#8D6B47" />
          <ellipse cx={0} cy={18} rx={92} ry={18} fill="#A27E56" />
          <ellipse cx={0} cy={18} rx={60} ry={11} fill="#8D6B47" />
        </g>

        {/* Phone cord from base to receiver */}
        <PhoneCord x1={-30} y1={-10} x2={hx} y2={hy + 20} />

        {/* Phone body */}
        <g transform={`translate(${shake} 0)`} filter={f}>
          {/* Main trapezoid body */}
          <path d="M -65 -45 L 65 -45 L 85 10 L -85 10 Z" fill={C.brick} />
          {/* Cradle prongs */}
          <rect x={-48} y={-64} width={16} height={22} rx={4} fill="#8A3222" />
          <rect x={32} y={-64} width={16} height={22} rx={4} fill="#8A3222" />
          {/* Cream faceplate & rotary dial */}
          <ellipse cx={0} cy={-12} rx={42} ry={34} fill="#FBF7EE" />
          <circle cx={0} cy={-12} r={28} fill={C.charcoal} />
          <circle cx={0} cy={-12} r={14} fill={C.mustard} />
          {/* Finger holes */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i * 38 - 140) * (Math.PI / 180);
            return <circle key={i} cx={Math.cos(a) * 20} cy={-12 + Math.sin(a) * 20} r={4} fill="#FBF7EE" />;
          })}
        </g>

        {/* Ring waves when active */}
        {ringing && (
          <g transform="translate(0 -90)">
            {[-1, 1].map((dir) => (
              <g key={dir} transform={`scale(${dir} 1)`}>
                <path d="M 45 -10 Q 75 -25 70 -50" stroke={C.mustard} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
                <path d="M 60 5 Q 100 -15 95 -60" stroke={C.brick} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
              </g>
            ))}
          </g>
        )}

        {/* Handset receiver */}
        <g transform={`translate(${hx} ${hy}) rotate(${hRot})`} filter={f}>
          {/* Handle */}
          <rect x={-62} y={-10} width={124} height={20} rx={10} fill={C.brick} />
          {/* Earpiece */}
          <ellipse cx={-62} cy={0} rx={22} ry={28} fill="#8A3222" />
          <ellipse cx={-64} cy={0} rx={14} ry={20} fill="#FBF7EE" />
          {/* Mouthpiece */}
          <ellipse cx={62} cy={0} rx={22} ry={28} fill="#8A3222" />
          <ellipse cx={64} cy={0} rx={14} ry={20} fill="#FBF7EE" />
        </g>
      </g>
    </svg>
  );
};

// Snooze the sloth with animatable arm extension for reaching the phone
const SnoozeWithArm: React.FC<{
  x: number;
  y: number;
  scale?: number;
  armProgress?: number; // 0 = resting, 1 = fully reached phone
  holdingPhone?: boolean;
  mouth?: number;
  t: number;
  sleeping?: boolean;
}> = ({x, y, scale = 1, armProgress = 0, holdingPhone, mouth = 0, t, sleeping}) => {
  const boil = useBoil();
  const f = `url(#paper${boil})`;
  const fur = '#9C8A72', dark = '#7E6C56', face = '#E8DCC4';

  // Front arm stretching out towards phone
  const stretchX = armProgress * 320;
  const stretchY = armProgress * 15;

  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        {/* Sloth body shadow */}
        <ellipse cx={0} cy={10} rx={170} ry={16} fill="rgba(40,25,10,0.22)" />

        {/* Hind leg / back */}
        <g filter={f}>
          <ellipse cx={-110} cy={-40} rx={55} ry={35} fill={dark} />
          <path d="M -150 -30 C -170 -10, -150 0, -120 -4 L -100 -24 Z" fill={dark} />
        </g>

        {/* Main body */}
        <g filter={f}>
          <ellipse cx={-25} cy={-55} rx={135} ry={58} fill={fur} />
        </g>

        {/* Head */}
        <g filter={f}>
          <circle cx={110} cy={-80} r={52} fill={fur} />
          <ellipse cx={122} cy={-76} rx={40} ry={34} fill={face} />
          <path d="M 92 -86 C 100 -100, 120 -98, 126 -84 C 118 -76, 100 -76, 92 -86 Z" fill="#5a4a3a" />
          <path d="M 132 -86 C 140 -100, 158 -96, 160 -82 C 154 -76, 140 -76, 132 -86 Z" fill="#5a4a3a" />
        </g>

        {/* Sleepy eyes vs awake eyes */}
        {sleeping ? (
          <>
            <path d="M 102 -84 Q 110 -80 118 -84" stroke="#1f1a14" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M 140 -84 Q 148 -80 156 -84" stroke="#1f1a14" strokeWidth={4} fill="none" strokeLinecap="round" />
            <text x={180} y={-140 - Math.sin(t * 2) * 8} fontSize={44} fontWeight={800} fill="#6b7a8a" fontFamily={F} opacity={0.75}>z z z</text>
          </>
        ) : (
          <>
            <ellipse cx={110} cy={-86} rx={8} ry={10} fill="#FFF8EC" />
            <circle cx={112} cy={-85} r={5} fill="#1f1a14" />
            <ellipse cx={148} cy={-86} rx={8} ry={10} fill="#FFF8EC" />
            <circle cx={150} cy={-85} r={5} fill="#1f1a14" />
          </>
        )}

        {/* Nose & mouth */}
        <ellipse cx={136} cy={-70} rx={7} ry={5} fill="#3a2e24" />
        {mouth > 0.08 ? (
          <ellipse cx={134} cy={-56} rx={9} ry={2 + mouth * 6} fill="#5a2a22" />
        ) : (
          <path d="M 124 -58 Q 134 -52 144 -58" stroke="#5a4a3a" strokeWidth={3} fill="none" strokeLinecap="round" />
        )}

        {/* Stretching Front Arm */}
        <g filter={f}>
          {holdingPhone ? (
            // Arm holding receiver up to head
            <path d="M 60 -35 Q 110 -20 155 -65" stroke={dark} strokeWidth={24} fill="none" strokeLinecap="round" />
          ) : (
            // Arm reaching horizontally towards phone
            <g>
              <path d={`M 40 -35 C 70 -30, ${100 + stretchX * 0.5} ${-25 + stretchY}, ${130 + stretchX} ${-15 + stretchY}`} stroke={dark} strokeWidth={26} fill="none" strokeLinecap="round" />
              {/* Long claws */}
              {[0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={`M ${130 + stretchX} ${-22 + i * 7 + stretchY} Q ${145 + stretchX} ${-18 + i * 8 + stretchY} ${160 + stretchX} ${-12 + i * 10 + stretchY}`}
                  stroke="#5a4a3a"
                  strokeWidth={5}
                  fill="none"
                  strokeLinecap="round"
                />
              ))}
            </g>
          )}
        </g>
      </g>
    </svg>
  );
};

export const Short4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;

  // Timelapse phases: 2.5s to 11.2s
  const tlStart = 2.5;
  const tlEnd = CU.pickup; // 11.315s
  const inTimelapse = t >= tlStart && t < tlEnd;

  // Sky progress: 0 (morning) -> 0.4 (afternoon) -> 0.7 (sunset) -> 1.0 (midnight)
  const skyP = iv(t, [0, tlStart, tlStart + 3, tlStart + 5.5, tlEnd], [0, 0, 0.35, 0.75, 1.0]);

  // Color interpolation for sky
  const skyTop = skyP < 0.4
    ? '#F7E3BE'
    : skyP < 0.75
    ? '#F5B076'
    : skyP < 0.95
    ? '#9C4A6B'
    : '#121824';

  const skyBottom = skyP < 0.4
    ? '#F3E9D2'
    : skyP < 0.75
    ? '#E88B52'
    : skyP < 0.95
    ? '#4A2A4D'
    : '#1A2436';

  // Sun setting & Moon rising
  const sunY = iv(t, [0, tlStart + 2, tlStart + 5.5], [420, 520, 1150]);
  const sunOpacity = iv(t, [tlStart + 4, tlStart + 5.8], [1, 0]);
  const moonY = iv(t, [tlStart + 5.0, tlEnd], [1150, 400], outE);
  const moonOpacity = iv(t, [tlStart + 5.0, tlStart + 6.5], [0, 1]);

  // Clock progression from 9:00 AM to 11:59 PM
  const clockHours = iv(t, [tlStart, tlEnd], [9, 23.98]);
  const ch = Math.floor(clockHours);
  const cm = Math.floor((clockHours % 1) * 60);
  const ampm = ch >= 12 ? 'PM' : 'AM';
  const displayH = ch > 12 ? ch - 12 : ch === 0 ? 12 : ch;
  const clockStr = `${displayH}:${String(cm).padStart(2, '0')} ${ampm}`;

  // Sloth reach progression
  const reachP = iv(t, [tlStart, tlEnd - 0.2], [0, 1], Easing.linear);

  // Phone ringing state: true when near any of the ringTimes and before pickup
  const isRinging = t < CU.pickup && CU.ringTimes.some((rt: number) => t >= rt && t < rt + 0.85);

  // Receiver position when lifted - positioned right at Snooze's ear
  const holdingPhone = t >= CU.pickup && t < CU.hangup;
  const receiverPos = holdingPhone
    ? {x: -445, y: -72, rot: -32}
    : t >= CU.hangup
    ? {x: 0, y: -75, rot: 0}
    : null;

  // Turtel call avatar pop
  const turtelCalling = t >= L.voicemail.s - 0.2 && t <= L.voicemail.e + 0.4;
  const turtelPop = pop(t, L.voicemail.s - 0.2, 0.4);

  // Sleeping state
  const isSleeping = t < L.gotit.s - 0.2 || t >= CU.hangup + 0.5;

  const fade = iv(t, [0, 0.3], [1, 0]);

  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />

      {/* Dynamic Timelapse Sky */}
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${skyTop} 0%, ${skyBottom} 70%)`}} />

      {/* Sun */}
      {sunOpacity > 0.05 && (
        <svg width={1080} height={1920} style={{position: 'absolute', opacity: sunOpacity}}>
          <g filter="url(#paperBig0)" transform={`translate(780 ${sunY})`}>
            <circle cx={0} cy={0} r={95} fill={C.mustard} />
          </g>
        </svg>
      )}

      {/* Moon & Twinkling Stars */}
      {moonOpacity > 0.05 && (
        <svg width={1080} height={1920} style={{position: 'absolute', opacity: moonOpacity}}>
          <g filter="url(#paperBig0)" transform={`translate(640 ${moonY})`}>
            <circle cx={0} cy={0} r={70} fill="#FFF3CD" />
            <circle cx={-25} cy={-12} r={62} fill={skyTop} />
          </g>
          {/* Paper star field */}
          {[
            [140, 420], [280, 360], [420, 450], [560, 380], [700, 460],
            [200, 520], [350, 590], [780, 560], [180, 680], [490, 660],
          ].map(([sx, sy], i) => (
            <text
              key={i}
              x={sx}
              y={sy}
              fill="#FFF8EC"
              fontSize={18 + (i % 3) * 6}
              opacity={0.6 + Math.sin(t * 4 + i) * 0.3}
            >
              ✦
            </text>
          ))}
        </svg>
      )}

      {/* Jungle Backdrop silhouette */}
      <div style={{position: 'absolute', left: 0, top: 580, width: 1080, height: 750, opacity: skyP > 0.8 ? 0.35 : 0.85}}>
        <svg width={1080} height={750} style={{position: 'absolute'}}>
          <g filter="url(#paperBig0)">
            <ellipse cx={200} cy={600} rx={420} ry={220} fill="#4E8A60" />
            <ellipse cx={880} cy={620} rx={460} ry={240} fill="#3F7D5A" />
            <ellipse cx={540} cy={680} rx={500} ry={220} fill="#366B4D" />
          </g>
        </svg>
      </div>

      {/* Solid ground shelf */}
      <div style={{position: 'absolute', left: 0, top: 1360, width: 1080, height: 560, background: skyP > 0.8 ? '#35523D' : '#6A9D5A'}} />

      {/* Snooze's resting branch */}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g filter="url(#paper0)">
          <path d="M -50 1250 Q 220 1260 480 1290 L 480 1330 Q 220 1300 -50 1300 Z" fill="#6B4F35" />
          {/* Leaves dangling from branch */}
          {[[80, 1310], [180, 1315], [320, 1325]].map(([lx, ly], i) => (
            <ellipse key={i} cx={lx} cy={ly} rx={22} ry={10} fill="#5E9E6E" transform={`rotate(${25 + i * 15} ${lx} ${ly})`} />
          ))}
        </g>
      </svg>

      {/* Snooze the Sloth */}
      <SnoozeWithArm
        x={210}
        y={1240}
        scale={1.05}
        armProgress={reachP}
        holdingPhone={holdingPhone}
        mouth={mouthOf('snooze', t, pf)}
        t={tc}
        sleeping={isSleeping}
      />

      {/* Vintage Rotary Telephone on Stump */}
      <Telephone
        x={860}
        y={1220}
        scale={1.15}
        ringing={isRinging}
        receiverPos={receiverPos}
        t={t}
      />

      {/* Turtel Caller Badge popping up when Turtel speaks */}
      {turtelCalling && (
        <div style={{position: 'absolute', right: 80, top: 780, transform: `scale(${turtelPop})`, transformOrigin: 'center center'}}>
          <div style={{background: C.cream, borderRadius: 28, padding: '16px 20px', boxShadow: '0 8px 24px rgba(0,0,0,0.3)', border: `4px solid ${C.brick}`, filter: 'url(#paper0)'}}>
            <div style={{width: 250, height: 160, overflow: 'hidden', position: 'relative', borderRadius: 16, background: '#F5ECE0'}}>
              <Turtel x={-30} y={190} scale={0.95} mouth={mouthOf('turtel', t, pf)} t={tc} glasses />
            </div>
            <div style={{fontFamily: F, fontWeight: 800, fontSize: 24, color: C.brick, textAlign: 'center', marginTop: 8, letterSpacing: -0.5}}>
              TURTEL (ON PHONE) 📞
            </div>
          </div>
        </div>
      )}

      {/* Hook Banner */}
      <Center top={160}>
        <div style={{maxWidth: 960}}>
          <Label
            text={
              <span style={{whiteSpace: 'normal', display: 'block', textAlign: 'center', lineHeight: 1.08}}>
                When the phone rings across the room... 🦥📞
              </span>
            }
            s={pop(t, 0.05, 0.4)}
            size={66}
          />
        </div>
      </Center>

      {/* Clock Badge (spinning time) */}
      <div style={{position: 'absolute', right: 70, top: 350}}>
        <Label text={`🕒 ${clockStr}`} s={pop(t, 0.4)} size={44} bg="#FBF7EE" rot={2} />
      </div>

      {/* Timelapse indicator label */}
      {inTimelapse && (
        <div style={{position: 'absolute', left: 70, top: 350}}>
          <Label text="12 HOURS LATER ⏩" s={pop(t, tlStart + 0.2)} size={44} bg={C.mustard} rot={-3} />
        </div>
      )}

      {/* Captions */}
      <Captions t={t} font={F} words={W} top={1560} size={58} />

      {/* Paper texture & Finish */}
      <PaperTexture opacity={0.36} />
      <Finish />

      {/* Opening & closing black fade */}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('short4/mix.wav')} />
    </AbsoluteFill>
  );
};
