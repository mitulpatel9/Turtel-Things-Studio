import React from 'react';
import {AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie} from '../props';
import {Beetle, Breakfast, Fish, Pip, Rock, Seaweed} from '../props2';
import {Snooze} from '../short1/Short1';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {At, Bubbles, Center, F, Label, Tint, iv, makeTalk, outE, pop} from '../ui';
import tl from './tl.json';

const CU: any = tl.cues;
const words = tl.words as any[];
const {talking, mouthOf} = makeTalk(words);
type P = {t: number; tc: number; pf: number};

// ---------- vlog camera: handheld shake + REC overlay ----------
const shake = (t: number, k = 1) => ({
  x: (Math.sin(t * 1.3) * 6 + Math.sin(t * 3.7) * 3) * k,
  y: (Math.sin(t * 1.7 + 1) * 5 + Math.sin(t * 4.3) * 2) * k,
  r: Math.sin(t * 0.9) * 0.4 * k,
});
const RecOverlay: React.FC<{t: number; clock: string}> = ({t, clock}) => {
  const corner = (x: number, y: number, rx: number, ry: number) => <path d={`M ${x} ${y + 60 * ry} L ${x} ${y} L ${x + 60 * rx} ${y}`} stroke="rgba(251,247,238,0.85)" strokeWidth={6} fill="none" strokeLinecap="round" />;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {corner(40, 40, 1, 1)}{corner(1880, 40, -1, 1)}{corner(40, 1040, 1, -1)}{corner(1880, 1040, -1, -1)}
      </svg>
      <div style={{position: 'absolute', left: 80, top: 70, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 26, height: 26, borderRadius: 13, background: '#E0453A', opacity: Math.floor(t * 1.4) % 2 ? 1 : 0.25}} />
        <div style={{fontFamily: F, fontWeight: 800, fontSize: 34, color: '#FBF7EE', textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>REC</div>
        <Label text={clock} s={1} size={40} bg="#FBF7EE" rot={-2} />
      </div>
      <div style={{position: 'absolute', right: 90, top: 76, width: 64, height: 30, border: '4px solid #FBF7EE', borderRadius: 5}}>
        <div style={{position: 'absolute', left: 3, top: 3, bottom: 3, width: `${Math.max(10, 80 - t / 4)}%`, background: '#FBF7EE'}} />
      </div>
    </>
  );
};

// ---------- scenes ----------
const Wake: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.wake;
  const awake = t > c.hello - 0.7;
  const squash = iv(t, [c.hello - 0.7, c.hello - 0.5, c.hello - 0.2], [0, -0.8, 0]);
  const leaf = iv(t, [c.hello - 0.9, c.hello - 0.4], [0, 1], outE);
  const boil = useBoil();
  return (
    <AbsoluteFill>
      <JungleMorning camX={-20} t={t} />
      <Tint color="rgba(255,160,130,0.45)" />
      <Turtel x={400} y={990} scale={1.4} blink={!awake || tc % 3.3 < 0.1} squash={squash} mouth={mouthOf('turtel', t, pf)} t={tc} />
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
        <g filter={`url(#paper${boil})`} transform={`translate(${560 + leaf * 500} ${720 - leaf * 300}) rotate(${-20 + leaf * 120})`} opacity={1 - leaf}>
          <path d="M -200 0 C -100 -110, 120 -110, 220 0 C 120 60, -100 60, -200 0 Z" fill="#4E8A60" />
        </g>
      </svg>
      {!awake && <div style={{position: 'absolute', left: 980, top: 520, fontFamily: F, fontWeight: 800, fontSize: 64, color: '#6b7a8a'}}>z z z</div>}
      <At x={1180} y={300}><Label text="Shell = part of my skeleton" s={pop(t, c.skeleton - 0.2)} size={46} bg="#FBF7EE" rot={3} tape /></At>
      <Foreground camX={-30} t={t} />
    </AbsoluteFill>
  );
};

const Sun: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.sun;
  const zipX = t < c.zip - 0.6 ? 2300 : t < c.zip + 0.4 ? iv(t, [c.zip - 0.6, c.zip + 0.4], [2300, 1450], outE) : 1450 + Math.sin((t - c.zip) * 7) * 30 * Math.max(0, 1 - (t - c.zip) / 2);
  return (
    <AbsoluteFill>
      <JungleMorning camX={-60} t={t} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.22}}>
        <g transform={`translate(1500 230) rotate(${t * 6})`}>
          {Array.from({length: 12}).map((_, i) => <path key={i} d="M 0 0 L 900 -60 L 900 60 Z" fill={C.mustard} transform={`rotate(${i * 30})`} />)}
        </g>
      </svg>
      <Rock x={860} y={880} scale={1.25} />
      <Turtel x={820} y={680} scale={1.1} mouth={mouthOf('turtel', t, pf)} t={tc} blink={tc % 3.3 < 0.1} glasses={t > c.coffee - 0.2} />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[0, 1, 2].map((i) => <path key={i} d={`M ${800 + i * 50} ${470 - ((t * 40 + i * 20) % 60)} q 10 -15 0 -30 q -10 -15 0 -30`} stroke={C.brick} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />)}
      </svg>
      {t > c.zip - 0.6 && <Zip x={zipX} y={880} scale={0.8} flip t={tc} running={t < c.zip + 0.3} mouth={mouthOf('zip', t, pf)} />}
      <At x={110} y={230}><Label text="Turtles can't make their own body heat ☀️" s={pop(t, c.rock + 1.5)} size={44} bg="#FBF7EE" rot={-2} /></At>
      <At x={150} y={330}><Label text="Morning coffee ☕" s={pop(t, c.coffee)} size={50} bg={C.mustard} rot={2} /></At>
      <At x={1220} y={330}><Label text="Rocks climbed: 1 ✓" s={pop(t, c.climbed + 0.4)} size={46} bg="#FBF7EE" rot={3} /></At>
      <Foreground camX={-60} t={t} />
    </AbsoluteFill>
  );
};

const Food: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.food;
  const left = 6 - Math.floor(iv(t, [c.berries, c.beetle - 0.3], [0, 4.99]));
  const beetleY = 760 + Math.sin(t * 6) * 6;
  return (
    <AbsoluteFill>
      <JungleMorning camX={-90} t={t} />
      <Turtel x={560} y={920} scale={1.25} mouth={mouthOf('turtel', t, pf) || (t > c.berries && t < c.beetle - 0.3 && Math.floor(t * 4) % 2 ? 0.5 : 0)} t={tc} blink={tc % 3.3 < 0.1} sad={iv(t, [c.good - 0.4, c.good - 0.1], [0, 0.6])} surprised={iv(t, [c.beetle + 0.2, c.beetle + 0.4, c.good - 0.4, c.good - 0.2], [0, 0.8, 0.8, 0])} />
      <Breakfast x={1000} y={925} left={left} scale={1.5} />
      {t > c.beetle - 0.7 && <Zip x={iv(t, [c.beetle - 0.7, c.beetle - 0.1], [2300, 1480], outE)} y={920} scale={0.85} flip t={tc} mouth={mouthOf('zip', t, pf)} />}
      {t > c.beetle - 0.1 && <Beetle x={iv(t, [c.beetle - 0.1, c.beetle + 0.6], [1440, 1260], outE)} y={beetleY} scale={1.3} t={t} />}
      <At x={1160} y={300}><Label text="Strawberries + leaves 🍓🥬" s={pop(t, c.berries)} size={46} bg="#FBF7EE" rot={2} /></At>
      <At x={1180} y={400}><Label text="No thanks 🙃" s={pop(t, c.good)} size={50} bg={C.mustard} rot={-3} /></At>
      <Foreground camX={-80} t={t} />
    </AbsoluteFill>
  );
};

const Water: React.FC<{t: number; top: number; front?: boolean}> = ({t, top, front}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', opacity: front ? 0.55 : 1}}>
    <path filter={`url(#paperBig${useBoil()})`} d={`M -20 ${top} ${Array.from({length: 21}).map((_, i) => `Q ${i * 100 + 50} ${top + Math.sin(t * 2 + i) * 10 - 8} ${(i + 1) * 100} ${top}`).join(' ')} L 1940 1100 L -20 1100 Z`} fill={front ? '#5E9EC4' : '#4F8FB8'} />
  </svg>
);

const River: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.river;
  const under = t > c.under - 0.2;
  const drop = iv(t, [c.uhoh - 1.5, c.uhoh - 0.6], [0, 1], Easing.in(Easing.cubic));
  const recover = iv(t, [c.fact - 0.5, c.fact + 0.2], [0, 1], outE);
  const tilt = (drop * 22 - drop * 10 * iv(t, [c.uhoh + 0.8, c.uhoh + 1.4], [0, 1])) * (1 - recover);
  const sink = drop * 120 * (1 - recover);
  const swimX = under ? 300 + ((t - c.under) * 110) % 1500 : 760;
  return (
    <AbsoluteFill>
      {!under ? (
        <AbsoluteFill>
          <JungleMorning camX={-120} t={t} />
          <Water t={t} top={800} />
          <Turtel x={760 + Math.sin(t * 1.2) * 30} y={880} scale={1.1} mouth={mouthOf('turtel', t, pf)} t={tc} walking stepFrame={Math.floor(t * 8)} blink={tc % 3.3 < 0.1} />
          <Water t={t + 1} top={850} front />
          <At x={1200} y={300}><Label text="On land: slow 🐢" s={pop(t, c.swim + 1.5)} size={46} bg="#FBF7EE" rot={-2} /></At>
          <At x={1200} y={400}><Label text="In water: slow, but graceful ✨" s={pop(t, c.graceful)} size={46} bg={C.mustard} rot={2} /></At>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{transform: `rotate(${tilt}deg) translateY(${sink}px) scale(${1 + drop * 0.25 * (1 - recover)})`, filter: drop > 0.05 && drop < 0.95 ? 'blur(3px)' : undefined}}>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, #6FB0D0 0%, #3D7FA8 55%, #2C5F80 100%)'}} />
          <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.18}}>
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${300 + i * 420 + Math.sin(t + i) * 40} -20 L ${420 + i * 420} -20 L ${200 + i * 420} 1100 L ${120 + i * 420} 1100 Z`} fill="#fff" />)}
          </svg>
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <path filter={`url(#paperBig${useBoil()})`} d="M -20 960 Q 400 920 900 960 T 1940 950 L 1940 1100 L -20 1100 Z" fill="#D9C79E" />
          </svg>
          {[150, 330, 620, 1100, 1450, 1750].map((x, i) => <Seaweed key={i} x={x} y={980} h={220 + (i % 3) * 90} t={t} c={i % 2 ? '#3F7D5A' : '#4E8A60'} />)}
          <Fish x={((t * 160) % 2300) - 200} y={300} scale={0.9} t={t} />
          <Fish x={2100 - ((t * 120 + 700) % 2400)} y={520} scale={0.7} color={C.brick} flip t={t} />
          <Fish x={((t * 90 + 1200) % 2300) - 200} y={700} scale={0.6} color="#E58FA0" t={t} />
          <Turtel x={swimX} y={640 + Math.sin(t * 1.5) * 20} scale={1.0} walking stepFrame={Math.floor(t * 6)} mouth={mouthOf('turtel', t, pf)} t={tc} surprised={iv(t, [c.uhoh - 1.4, c.uhoh - 1.2, c.uhoh + 1, c.uhoh + 1.4], [0, 1, 1, 0])} />
          <Bubbles t={t} big={drop > 0.05 && recover < 0.5} />
        </AbsoluteFill>
      )}
      {under && <Center top={420}><Label text="NEW CAMERA ANGLE 📷" s={pop(t, c.uhoh + 0.9) * (1 - recover)} size={70} bg={C.brick} color={C.cream} rot={-4} /></Center>}
      {under && <At x={140} y={240}><Label text="Some turtles can rest underwater for hours" s={pop(t, c.fact + 0.3)} size={44} bg="#FBF7EE" rot={-2} /></At>}
    </AbsoluteFill>
  );
};

const Friends: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.friends;
  const boil = useBoil();
  const splash = (k: number) => (t > k && t < k + 0.8 ? (t - k) / 0.8 : -1);
  return (
    <AbsoluteFill>
      <JungleMorning camX={-140} t={t} />
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
        <ellipse cx={1420} cy={930} rx={330} ry={70} fill="#7A5C3E" filter={`url(#paperBig${boil})`} />
      </svg>
      <Ellie x={1470} y={940} scale={0.78} flip talking={talking('ellie', t)} t={tc} />
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
        <path d="M 1110 935 Q 1420 990 1740 935 L 1740 1000 L 1110 1000 Z" fill="#7A5C3E" filter={`url(#paper${boil})`} />
        {[c.mud, c.mud + 0.9].map((k, j) => {
          const p = splash(k);
          if (p < 0) return null;
          return [0, 1, 2, 3, 4].map((i) => <circle key={`${j}${i}`} cx={1350 + i * 40 + (i - 2) * p * 60} cy={900 - Math.sin(p * Math.PI) * (80 + i * 15)} r={12} fill="#6B4F35" />);
        })}
        <g filter={`url(#paper${boil})`}><path d="M 560 470 Q 820 440 1060 470 L 1060 488 Q 820 460 560 490 Z" fill="#7a5a3a" /></g>
      </svg>
      {t > c.pip - 0.7 && <Pip x={iv(t, [c.pip - 0.7, c.pip - 0.1], [600, 820], outE)} y={iv(t, [c.pip - 0.7, c.pip - 0.1], [200, 472], outE)} scale={0.75} mouth={mouthOf('pip', t, pf)} t={t} flap={t < c.pip ? 1 : 0} />}
      <Turtel x={420} y={940} scale={1.1} mouth={mouthOf('turtel', t, pf)} t={tc} blink={tc % 3.3 < 0.1} />
      <At x={1250} y={280}><Label text="ELLIE · wisest elephant" s={pop(t, c.ellie - 0.6)} size={44} bg="#E4DDF0" rot={3} tape /></At>
      <At x={1200} y={380}><Label text="Mud = elephant sunscreen ☀️" s={pop(t, c.mud + 0.4)} size={42} bg="#FBF7EE" rot={-2} /></At>
      <At x={560} y={210}><Label text="PIP · future news reporter" s={pop(t, c.pip + 0.2)} size={44} bg={C.mustard} rot={-3} tape /></At>
      <Center top={560}><Label text="Tomorrow: Jungle News with Pip 📰" s={pop(t, c.reporter)} size={52} bg={C.brick} color={C.cream} rot={-2} /></Center>
      <Foreground camX={-120} t={t} />
    </AbsoluteFill>
  );
};

const Nap: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.nap;
  const lapse0 = c.nap + 1.4, lapse1 = c.zip - 0.3;
  const lapse = iv(t, [lapse0, lapse1], [0, 1]);
  const mins = Math.round(lapse * 150);
  const clock = `${2 + Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')} PM`;
  const zipPass = t > lapse0 && t < lapse1;
  const zp = ((t - lapse0) * 1.25) % 1;
  const dir = Math.floor((t - lapse0) * 1.25) % 2;
  const awake = t > c.now - 0.1;
  return (
    <AbsoluteFill>
      <JungleMorning camX={-40 - lapse * 30} t={t} />
      <Tint color={`rgba(255,${210 - lapse * 50},${150 - lapse * 60},0.45)`} />
      <Turtel x={600} y={930} scale={1.15} blink={!awake || tc % 3.3 < 0.1} surprised={awake ? iv(t, [c.now - 0.1, c.now + 0.1], [0, 1]) : 0} mouth={mouthOf('turtel', t, pf)} t={tc} />
      <Snooze x={1000} y={950} scale={0.9} t={t} />
      {!awake && t > c.nap + 0.8 && <div style={{position: 'absolute', left: 820, top: 560 - Math.sin(t * 2) * 10, fontFamily: F, fontWeight: 800, fontSize: 70, color: '#6b7a8a', opacity: 0.8}}>z z z</div>}
      {zipPass && [3, 2, 1, 0].map((k) => <Zip key={k} x={(dir ? 2200 - zp * 2600 : -400 + zp * 2600) + (dir ? 1 : -1) * k * 110} y={960} scale={0.75} flip={!!dir} running t={t} ghost={k === 0 ? 1 : 0.12 * (4 - k)} />)}
      {t > c.zip - 0.4 && <Zip x={iv(t, [c.zip - 0.4, c.zip], [2200, 1500], outE)} y={950} scale={0.85} flip t={tc} mouth={mouthOf('zip', t, pf)} />}
      {zipPass && <Center top={380}><Label text="TIMELAPSE ⏩" s={1} size={60} bg="#FBF7EE" rot={-2} /></Center>}
      <At x={1420} y={170}><Label text={clock} s={pop(t, lapse0)} size={50} bg={C.mustard} rot={3} /></At>
      <Foreground camX={-50} t={t} />
    </AbsoluteFill>
  );
};

const Sunset: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.sunset;
  return (
    <AbsoluteFill>
      <JungleMorning camX={-30} t={t} />
      <Tint color="rgba(255,150,90,0.55)" />
      <Rock x={960} y={900} scale={1.15} />
      <Turtel x={900} y={720} scale={1.15} mouth={mouthOf('turtel', t, pf)} t={tc} blink={tc % 3.3 < 0.1} wave={iv(t, [c.tomorrow, c.tomorrow + 0.3], [0, 1])} />
      <Center top={180}><Label text="small, slow, good days 🐢" s={pop(t, c.small)} size={64} bg="#FBF7EE" rot={-2} tape /></Center>
      <At x={1180} y={420}><Label text="What does YOUR day look like? 👇" s={pop(t, c.comments - 0.4)} size={44} bg={C.mustard} rot={3} /></At>
      <At x={120} y={420}><Label text="Tomorrow: Jungle News with Pip 📰" s={pop(t, c.tomorrow)} size={44} bg={C.brick} color={C.cream} rot={-3} /></At>
      <Foreground camX={-30} t={t} />
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC<P>> = {wake: Wake, sun: Sun, food: Food, river: River, friends: Friends, nap: Nap, sunset: Sunset};

export const Day2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc: any = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const Scene = SCENES[sc.id];
  // jump cut: alternate between wide and a small punch-in on every new line
  const lineIdx = (tl.lines as any[]).filter((l) => l.scene === sc.id && l.s - 0.05 <= t).length;
  const punch = lineIdx % 2 === 0 && lineIdx > 0 ? 1.08 : 1;
  const sh = shake(t, sc.id === 'river' && t > CU.river.under ? 0.5 : 1);
  const sinceCut = t - sc.start;
  const whip = iv(sinceCut, [0, 0.3], [1, 0]);
  const fade = Math.max(iv(t, [0, 0.5], [1, 0]), iv(t, [tl.duration - 1.2, tl.duration], [0, 1]));
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <AbsoluteFill style={{transform: `translate(${sh.x + whip * -160}px, ${sh.y}px) rotate(${sh.r}deg) scale(${1.04 * punch})`, filter: whip > 0.3 ? `blur(${whip * 6}px)` : undefined}}>
        <Scene t={t} tc={tc} pf={pf} />
      </AbsoluteFill>
      <Captions t={t} font={F} words={words} />
      <PaperTexture opacity={0.34} />
      <RecOverlay t={t} clock={sc.id === 'nap' ? '2:00 PM' : sc.clock} />
      <Finish />
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('day2/mix.wav')} />
    </AbsoluteFill>
  );
};

// Thumbnail: big Turtel "vlogging", REC, 3 words.
export const Day2Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.cream}}>
    <PaperDefs />
    <JungleMorning camX={-60} t={0} />
    <Tint color="rgba(255,170,120,0.35)" />
    <Turtel x={760} y={1150} scale={2.4} t={0.4} mouth={0.9} />
    <Breakfast x={1560} y={1000} left={6} scale={1.6} />
    <div style={{position: 'absolute', left: 70, top: 60, display: 'flex', alignItems: 'center', gap: 20}}>
      <div style={{width: 52, height: 52, borderRadius: 26, background: '#E0453A'}} />
      <div style={{fontFamily: F, fontWeight: 800, fontSize: 80, color: '#FBF7EE', textShadow: '4px 4px 0 #2B2B2B'}}>REC</div>
    </div>
    <div style={{position: 'absolute', right: 70, top: 60, fontFamily: F, fontWeight: 800, fontSize: 150, lineHeight: 0.95, textAlign: 'right', color: '#FBF7EE', transform: 'rotate(3deg)', textShadow: '5px 5px 0 #2B2B2B, -5px 5px 0 #2B2B2B, 5px -5px 0 #2B2B2B, -5px -5px 0 #2B2B2B, 0 6px 0 #2B2B2B, 0 -6px 0 #2B2B2B, 6px 0 0 #2B2B2B, -6px 0 0 #2B2B2B, 0 14px 0 rgba(0,0,0,0.3)'}}>
      DAY IN<br />MY <span style={{color: C.mustard}}>SHELL</span>
    </div>
    <div style={{position: 'absolute', left: 90, top: 200, background: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 64, padding: '8px 30px', transform: 'rotate(-4deg)', filter: 'url(#paper0)'}}>6:58 AM</div>
    <PaperTexture opacity={0.3} />
  </AbsoluteFill>
);
