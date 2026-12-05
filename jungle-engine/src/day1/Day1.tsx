import React from 'react';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont} from '@remotion/google-fonts/BricolageGrotesque';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {Bamboo, Ellie, Mango, Roots, Sunflower, WateringCan} from '../props';
import {Foreground, JungleMorning} from '../jungle';
import {Captions} from '../Captions';
import tl from './tl.json';

const {fontFamily: F} = loadFont('normal', {weights: ['700', '800'], subsets: ['latin']});
const CU: any = tl.cues;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const iv = (t: number, a: number[], b: number[], easing?: (n: number) => number) => interpolate(t, a, b, {...clamp, easing});
const outE = Easing.bezier(0.16, 1, 0.3, 1);
const springE = Easing.spring({damping: 11});
const pop = (t: number, t0: number, d = 0.45) => iv(t, [t0, t0 + d], [0, 1], springE);
const words = tl.words as any[];
const talking = (who: string, t: number) => words.some((w) => w.who === who && t >= w.s - 0.03 && t <= w.e + 0.02);
const mouthOf = (who: string, t: number, pf: number) => (talking(who, t) ? 0.3 + 0.7 * Math.abs(Math.sin(pf * (who === 'turtel' ? 1.37 : 1.6))) : 0);

// ---------- shared paper UI ----------
const Label: React.FC<{text: React.ReactNode; s: number; size?: number; rot?: number; bg?: string; color?: string; tape?: boolean; style?: React.CSSProperties}> = ({text, s, size = 96, rot = -2.5, bg = C.cream, color = C.charcoal, tape = true, style}) => {
  const boil = useBoil();
  if (s <= 0) return null;
  return (
    <div style={{transform: `scale(${s}) rotate(${rot}deg)`, position: 'relative', opacity: Math.min(1, s * 3), ...style}}>
      <div style={{background: bg, color, padding: `${size * 0.22}px ${size * 0.55}px ${size * 0.3}px`, fontFamily: F, fontWeight: 800, fontSize: size, letterSpacing: -1, filter: `url(#paper${boil})`, whiteSpace: 'nowrap'}}>{text}</div>
      {tape && <div style={{position: 'absolute', left: -24, top: -14, width: size * 1.1, height: size * 0.36, background: 'rgba(233,180,76,0.85)', transform: 'rotate(-28deg)'}} />}
      {tape && <div style={{position: 'absolute', right: -24, bottom: -12, width: size * 1.1, height: size * 0.36, background: 'rgba(233,180,76,0.85)', transform: 'rotate(-28deg)'}} />}
    </div>
  );
};
const Center: React.FC<{top: number; children: React.ReactNode; left?: number; right?: number}> = ({top, children, left = 0, right = 0}) => (
  <div style={{position: 'absolute', left, right, top, display: 'flex', justifyContent: 'center'}}>{children}</div>
);
const RuleBadge: React.FC<{t: number; t0: number; num: number; title: string}> = ({t, t0, num, title}) => {
  const s = pop(t, t0, 0.35);
  return (
    <div style={{position: 'absolute', left: 60, top: 50, display: 'flex', alignItems: 'center', gap: 22}}>
      <Label text={`RULE #${num}`} s={s} size={54} bg={C.mustard} tape={false} rot={-4} />
      <Label text={title} s={pop(t, t0 + 0.25, 0.4)} size={42} tape={false} rot={1.5} />
    </div>
  );
};
const Weather: React.FC<{t: number; rain: number; dark: number; flash?: number; tint?: string}> = ({t, rain, dark, flash = 0, tint}) => (
  <>
    {tint && <AbsoluteFill style={{background: tint, mixBlendMode: 'multiply'}} />}
    {dark > 0 && <AbsoluteFill style={{background: '#3a4a5a', mixBlendMode: 'multiply', opacity: dark}} />}
    {rain > 0 && (
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: rain}}>
        {Array.from({length: 90}).map((_, i) => {
          const x = (i * 211) % 1980, y0 = (i * 97) % 1080, y = (y0 + t * 1400) % 1180 - 100;
          return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#dfe9f2" strokeWidth={3} strokeLinecap="round" opacity={0.75} />;
        })}
      </svg>
    )}
    {flash > 0 && <AbsoluteFill style={{background: '#fffbe8', opacity: flash}} />}
  </>
);

// ---------- scenes ----------
type P = {t: number; tc: number; pf: number};

const Hook: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.hook;
  const shoot = iv(tc, [c.planted - 0.6, c.planted + 0.3], [0, 46], outE);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${iv(t, [0, 16], [1, 1.07])})`, transformOrigin: '50% 75%'}}>
        <JungleMorning camX={iv(t, [0, 16], [20, -60])} t={t} />
        <SoilMound x={960} />
        <Bamboo x={960} y={845} height={shoot} t={t} />
        <WateringCan x={850} y={770} tilt={iv(tc, [1.0, 1.4, 2.6, 3.0], [0, 22, 22, 0])} pouring={tc > 1.3 && tc < 2.7} t={t} scale={0.62} />
        <Turtel x={600} y={860} scale={1.05} mouth={mouthOf('turtel', t, pf)} t={tc} blink={tc % 3.3 < 0.1} />
        {t > c.zip - 0.6 && <Zip x={iv(t, [c.zip - 0.6, c.zip - 0.1], [2200, 1420], outE)} y={850} scale={0.8} flip t={tc} running={t < c.zip - 0.15} mouth={mouthOf('zip', t, pf)} />}
        <Foreground camX={-30} t={t} />
      </AbsoluteFill>
      <Center top={140}><Label text={<>THE <span style={{color: C.leaf}}>BAMBOO</span> THEORY</>} s={pop(t, c.title - 0.05, 0.5)} size={120} /></Center>
    </AbsoluteFill>
  );
};

const SoilMound: React.FC<{x: number}> = ({x}) => {
  const f = `url(#paper${useBoil()})`;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <ellipse cx={x} cy={850} rx={90} ry={22} fill="#8B6B4A" filter={f} />
    </svg>
  );
};

const Intro: React.FC<P> = ({t, tc}) => {
  const c = CU.intro;
  const lt = t - c.start;
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[[200, 140], [460, 260], [820, 110], [1240, 200], [1620, 130], [1780, 320], [120, 420], [1500, 470]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4 + (i % 3) * 2} fill="#F3E9D2" opacity={0.5 + 0.4 * Math.abs(Math.sin(tc * 2 + i))} />
        ))}
      </svg>
      <Center top={120}><Label text="TURTEL THINGS STUDIO" s={pop(lt, 0.2, 0.4)} size={40} bg={C.leaf} color={C.cream} tape={false} rot={-1} /></Center>
      <Center top={260}><Label text={<>THE <span style={{color: C.leaf}}>BAMBOO</span> THEORY</>} s={pop(lt, 0.5)} size={130} /></Center>
      <Center top={520}><Label text="Why your hard work isn't showing yet" s={pop(lt, 1.1)} size={52} bg="#FBF7EE" tape={false} rot={1.5} /></Center>
      <Bamboo x={1560} y={1000} height={iv(lt, [1.4, 4], [0, 330], outE)} t={t} />
      <Turtel x={iv(lt, [0.3, 1.4], [-250, 380], outE)} y={1000} scale={0.9} walking={lt < 1.3} stepFrame={Math.floor(t * 15)} wave={iv(lt, [1.6, 1.9, 4, 4.3], [0, 1, 1, 0])} t={tc} mouth={0} />
    </AbsoluteFill>
  );
};

const Story: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.story;
  const day = t < c.d30 ? Math.max(1, Math.floor(iv(t, [c.start + 1, c.d30 - 0.5], [1, 29]))) : t < c.d100 ? 30 : 100;
  const flip = (k: number) => iv(t, [k - 0.15, k, k + 0.15], [1, 0.05, 1]);
  const flipS = Math.min(flip(c.d30), flip(c.d100));
  const flower = iv(t, [c.flower - 1.6, c.flower + 1.2], [0, 430], Easing.bezier(0.3, 0, 0.3, 1));
  const rain = iv(t, [c.rain - 0.6, c.rain - 0.2, c.sun - 0.1, c.sun + 0.4], [0, 1, 1, 0]);
  const sad = iv(t, [c.hurt - 0.2, c.hurt + 0.2, c.kept - 0.3, c.kept], [0, 1, 1, 0]);
  const cold = t > c.cold - 0.3 && t < c.anyway - 0.5;
  const pouring = (tc % 6) < 2.4 && !(t > c.flower - 0.5 && t < c.mango + 3);
  return (
    <AbsoluteFill>
      <JungleMorning camX={iv(t, [c.start, c.start + 36], [40, -90])} t={t} />
      <SoilMound x={900} />
      <Bamboo x={900} y={845} height={46} t={t} />
      <Sunflower x={1380} y={850} height={flower} t={t} scale={1} />
      {t > c.flower - 2.2 && <Zip x={iv(t, [c.flower - 2.2, c.flower - 1.6], [2200, 1620], outE)} y={855} scale={0.78} flip t={tc} running={t < c.flower - 1.65} mouth={mouthOf('zip', t, pf)} />}
      <WateringCan x={790} y={770} tilt={pouring ? 22 : 0} pouring={pouring} t={t} scale={0.62} />
      <Turtel x={540 + (cold ? Math.sin(t * 60) * 3 : 0)} y={860} scale={1.05} mouth={mouthOf('turtel', t, pf)} t={tc} sad={sad} blink={tc % 3.3 < 0.1} />
      <Weather t={t} rain={rain} dark={rain * 0.35} />
      {/* Mango on a branch */}
      {t > c.mango - 0.8 && (
        <AbsoluteFill style={{transform: `translateY(${iv(t, [c.mango - 0.8, c.mango - 0.2], [-500, 0], outE)}px)`}}>
          <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
            <g filter={`url(#paper${useBoil()})`}><path d="M -40 330 Q 200 300 470 345 L 470 365 Q 200 322 -40 352 Z" fill="#7a5a3a" /></g>
          </svg>
          <Mango x={300} y={332} scale={0.75} laugh={talking('mango', t) && t > c.mango + 1.2} mouth={mouthOf('mango', t, pf)} t={tc} />
        </AbsoluteFill>
      )}
      {/* day calendar */}
      <div style={{position: 'absolute', right: 90, top: 70, transform: `scaleY(${flipS}) rotate(3deg)`, opacity: iv(t, [c.start + 0.6, c.start + 1], [0, 1])}}>
        <Label text={<span>DAY <span style={{color: C.brick}}>{day}</span></span>} s={1} size={64} bg="#FBF7EE" tape rot={0} />
      </div>
      <Foreground camX={-60} t={t} />
    </AbsoluteFill>
  );
};

const Rule1: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.rule1;
  const cut = iv(t, [c.ground - 0.4, c.ground + 0.4], [0, 1], Easing.inOut(Easing.cubic));
  const roots = iv(t, [c.spreading - 0.3, c.above + 6], [0, 1]);
  return (
    <AbsoluteFill>
      {/* above-ground view */}
      <AbsoluteFill style={{transform: `translateY(${-cut * 1080}px)`}}>
        <JungleMorning camX={-40} t={t} />
        <SoilMound x={900} />
        <Bamboo x={900} y={845} height={46} t={t} />
        <Turtel x={560} y={860} scale={1.05} mouth={mouthOf('turtel', t, pf)} t={tc} blink={tc % 3.3 < 0.1} />
        {t > c.ellie - 1.2 && <Ellie x={iv(t, [c.ellie - 1.2, c.ellie - 0.2], [2300, 1520], outE)} y={865} scale={0.75} flip talking={talking('ellie', t)} t={tc} />}
        <Foreground camX={-40} t={t} />
      </AbsoluteFill>
      {/* underground cutaway */}
      <AbsoluteFill style={{transform: `translateY(${(1 - cut) * 1080}px)`}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, #F7E3BE 0%, #F3E9D2 100%)'}} />
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          <g filter={`url(#paperBig${useBoil()})`}>
            <path d="M -20 300 Q 600 280 1000 300 T 1940 295 L 1940 1100 L -20 1100 Z" fill="#8B6B4A" />
            <path d="M -20 520 Q 700 500 1200 525 T 1940 515 L 1940 1100 L -20 1100 Z" fill="#7A5C3E" />
            <path d="M -20 780 Q 500 760 1100 790 T 1940 775 L 1940 1100 L -20 1100 Z" fill="#6B4F35" />
            <path d="M -20 300 Q 600 280 1000 300 T 1940 295 L 1940 330 Q 1000 320 -20 330 Z" fill="#7FB069" />
          </g>
          {[[300, 450], [1500, 620], [700, 860], [1300, 400], [200, 900], [1700, 880]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={24 + (i % 3) * 8} ry={14} fill="#9C8A72" filter={`url(#paper${useBoil()})`} />
          ))}
        </svg>
        <Roots x={960} y={320} progress={roots} scale={1.25} />
        <Bamboo x={960} y={310} height={46} t={t} scale={0.9} />
        <Turtel x={620} y={312} scale={0.55} mouth={mouthOf('turtel', t, pf)} t={tc} />
        <Ellie x={1450} y={312} scale={0.38} flip talking={talking('ellie', t)} t={tc} />
        <div style={{position: 'absolute', left: 1180, top: 150}}><Label text="ABOVE: nothing" s={pop(t, c.above)} size={46} bg="#FBF7EE" tape={false} rot={3} /></div>
        <div style={{position: 'absolute', left: 200, top: 640}}><Label text="BELOW: everything" s={pop(t, c.below)} size={56} bg={C.mustard} tape={false} rot={-3} /></div>
      </AbsoluteFill>
      <RuleBadge t={t} t0={c.start + 0.5} num={1} title="Growth starts underground" />
    </AbsoluteFill>
  );
};

const Rule2: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.rule2;
  const h = iv(t, [c.shoot - 0.3, c.shoot + 0.6], [0, 60], outE) + iv(t, [c.grew, c.metre], [0, 520], Easing.bezier(0.5, 0, 0.5, 1));
  const cm = Math.round(Math.max(0, h - 60) / 520 * 90);
  const boil = useBoil();
  return (
    <AbsoluteFill>
      <JungleMorning camX={iv(t, [c.start, c.start + 20], [-20, -70])} t={t} />
      <SoilMound x={960} />
      <Bamboo x={960} y={845} height={h} t={t} thick={30} />
      {/* paper ruler */}
      <div style={{position: 'absolute', left: 1080, top: 845 - 600, opacity: iv(t, [c.grew - 0.6, c.grew - 0.2], [0, 1])}}>
        <svg width={90} height={620} style={{overflow: 'visible'}}>
          <g filter={`url(#paper${boil})`}><rect x={0} y={0} width={70} height={600} fill="#F6E7B8" /></g>
          {Array.from({length: 31}).map((_, i) => <line key={i} x1={0} x2={i % 5 ? 18 : 34} y1={600 - i * 20} y2={600 - i * 20} stroke={C.charcoal} strokeWidth={3} />)}
        </svg>
        <div style={{position: 'absolute', left: 90, top: 600 - Math.min(600, Math.max(0, h - 60)) - 30, fontFamily: F, fontWeight: 800, fontSize: 54, color: C.charcoal, whiteSpace: 'nowrap'}}>{cm} cm</div>
      </div>
      <Turtel x={620} y={860} scale={1.05} mouth={mouthOf('turtel', t, pf)} t={tc} surprised={iv(t, [c.grew + 1, c.grew + 1.4], [0, 1])} blink={tc % 3.3 < 0.1} />
      <div style={{position: 'absolute', left: 1260, top: 620}}><Label text="≈ 1 metre in 1 day!" s={pop(t, c.metre)} size={58} bg={C.mustard} rot={-4} /></div>
      {t > c.wait - 0.6 && <Zip x={iv(t, [c.wait - 0.6, c.wait - 0.1], [2200, 1560], outE)} y={855} scale={0.8} flip t={tc} running={t < c.wait - 0.15} mouth={mouthOf('zip', t, pf)} />}
      {t > c.wait && <div style={{position: 'absolute', left: 1610, top: 520, fontFamily: F, fontWeight: 800, fontSize: 110, color: C.brick, transform: `scale(${pop(t, c.wait)})`}}>!</div>}
      <Foreground camX={-60} t={t} />
      <RuleBadge t={t} t0={c.start + 0.5} num={2} title="When the roots are ready, things move fast" />
    </AbsoluteFill>
  );
};

const Rule3: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.rule3;
  const stormOn = iv(t, [c.storm - 0.8, c.storm, c.mango - 0.8, c.mango], [0, 1, 1, 0]);
  const flash = Math.max(iv(t, [c.storm, c.storm + 0.08, c.storm + 0.4], [0, 0.7, 0]), iv(t, [c.fell - 0.25, c.fell - 0.17, c.fell + 0.15], [0, 0.6, 0]));
  const fall = iv(t, [c.fell, c.fell + 0.9], [0, 1], Easing.in(Easing.cubic));
  const bend = stormOn * (Math.sin(t * 3.2) * 7 + 5);
  const diagram = iv(t, [c.trap - 0.5, c.trap + 0.1], [0, 1]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - diagram}}>
        <JungleMorning camX={-50} t={t} />
        <SoilMound x={900} />
        <Bamboo x={900} y={845} height={580} bend={bend} t={t * (1 + stormOn * 2)} thick={30} />
        <Sunflower x={1380} y={850} height={430} fall={fall} t={t * (1 + stormOn * 3)} />
        <Turtel x={480} y={860} scale={1} mouth={mouthOf('turtel', t, pf)} t={tc} surprised={stormOn > 0.5 ? 0.6 : 0} blink={tc % 3.3 < 0.1} />
        {t > c.mango - 1 && <Mango x={iv(t, [c.mango - 1, c.mango - 0.3], [2200, 1650], outE)} y={850} scale={0.7} flip mouth={mouthOf('mango', t, pf)} t={tc} />}
        {t > c.mango + 1 && <Ellie x={iv(t, [c.mango + 1.6, c.mango + 2.4], [-500, 160], outE)} y={865} scale={0.6} talking={talking('ellie', t)} t={tc} />}
        <Weather t={t} rain={stormOn} dark={stormOn * 0.55} flash={flash} />
        <Foreground camX={-50} t={t} />
      </AbsoluteFill>
      {diagram > 0 && (
        <AbsoluteFill style={{background: C.cream, opacity: diagram}}>
          <Center top={210}><Label text="Where most people quit" s={pop(t, c.trap)} size={70} rot={-2} /></Center>
          <div style={{position: 'absolute', left: 220, top: 520, width: 1480, height: 110, display: 'flex', filter: `url(#paper${useBoil()})`}}>
            <div style={{width: `${iv(t, [c.trap + 0.2, c.trap + 1.6], [0, 74])}%`, background: '#8B6B4A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: 48, color: C.cream, overflow: 'hidden', whiteSpace: 'nowrap'}}>ROOT YEARS</div>
            <div style={{width: `${iv(t, [c.trap + 1.6, c.trap + 2.4], [0, 26])}%`, background: C.leaf, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: 48, color: C.cream, overflow: 'hidden', whiteSpace: 'nowrap'}}>GROWTH</div>
          </div>
          <div style={{position: 'absolute', left: 640, top: 680}}><Label text="QUIT" s={pop(t, c.quit, 0.3)} size={70} bg={C.brick} color={C.cream} tape={false} rot={-8} /></div>
          <Turtel x={iv(t, [c.trap + 0.5, c.trap + 9], [240, 1480])} y={510} scale={0.5} walking stepFrame={Math.floor(t * 15)} t={tc} glasses={t > c.trap + 7} />
        </AbsoluteFill>
      )}
      <RuleBadge t={t} t0={c.start + 0.5} num={3} title="Deep roots survive storms" />
    </AbsoluteFill>
  );
};

const Example: React.FC<P> = ({t, tc}) => {
  const c = CU.example;
  const boil = useBoil();
  const n = Math.min(12, Math.floor(iv(t, [c.rejected, c.yes - 0.3], [0, 12.99])));
  const part2 = iv(t, [c.singer - 0.6, c.singer], [0, 1]);
  const athletes = (CU.example as any).start;
  return (
    <AbsoluteFill style={{background: '#EADCC0'}}>
      <AbsoluteFill style={{opacity: 1 - part2}}>
        <Center top={70}><Label text="Even famous stories have root years" s={pop(t, c.start + 0.4)} size={58} rot={-1.5} /></Center>
        {Array.from({length: n}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 300 + (i % 6) * 220, top: 300 + Math.floor(i / 6) * 230, transform: `rotate(${((i * 37) % 13) - 6}deg) scale(${pop(t, c.rejected + i * ((c.yes - 0.3 - c.rejected) / 12), 0.25)})`}}>
            <div style={{width: 190, height: 130, background: '#FBF7EE', filter: `url(#paper${boil})`, position: 'relative'}}>
              <svg width={190} height={130} style={{position: 'absolute'}}><path d="M 0 0 L 95 70 L 190 0" stroke="#d8cbb0" strokeWidth={4} fill="none" /></svg>
              <div style={{position: 'absolute', left: 14, top: 44, padding: '2px 10px', border: `5px solid ${C.brick}`, color: C.brick, fontFamily: F, fontWeight: 800, fontSize: 26, transform: 'rotate(-12deg)'}}>REJECTED</div>
            </div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 120, top: 830}}><Label text={`${n} rejections`} s={iv(t, [c.rejected, c.rejected + 0.3], [0, 1])} size={54} bg={C.mustard} tape={false} rot={-3} /></div>
        <div style={{position: 'absolute', left: 1240, top: 790}}><Label text={<span>YES! <span style={{fontSize: 34}}>Harry Potter, published</span></span>} s={pop(t, c.yes)} size={64} bg={C.leaf} color={C.cream} rot={3} /></div>
        <div style={{position: 'absolute', left: 560, top: 190, fontFamily: F, fontWeight: 700, fontSize: 38, color: '#6b5a40', opacity: iv(t, [c.rowling - 0.2, c.rowling + 0.4], [0, 1])}}>J.K. Rowling's first Harry Potter book</div>
      </AbsoluteFill>
      {part2 > 0 && (
        <AbsoluteFill style={{opacity: part2}}>
          {/* what you see: a stage */}
          <div style={{position: 'absolute', left: 120, top: 90, width: 780, height: 600, background: C.ink, filter: `url(#paper${boil})`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 190, top: -40, width: 400, height: 700, background: 'linear-gradient(180deg, rgba(255,240,180,0.55), rgba(255,240,180,0))', clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)'}} />
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: '#7a5a3a'}} />
            <svg width={780} height={640} style={{position: 'absolute'}}><rect x={385} y={360} width={10} height={160} fill="#ccc" /><ellipse cx={390} cy={350} rx={22} ry={30} fill="#888" /></svg>
            {Array.from({length: 18}).map((_, i) => <div key={i} style={{position: 'absolute', left: 20 + i * 42, bottom: 10 + (i % 2) * 14, width: 34, height: 44, borderRadius: '50% 50% 0 0', background: '#2b3a4a'}} />)}
          </div>
          <div style={{position: 'absolute', left: 330, top: 735}}><Label text="What you see" s={pop(t, c.singer)} size={50} tape={false} rot={-2} /></div>
          {/* what you don't see: years of practice */}
          <div style={{position: 'absolute', left: 1020, top: 90, width: 780, height: 600, background: '#5a4a3a', filter: `url(#paper${boil})`, overflow: 'hidden', opacity: iv(t, [c.practice - 1.5, c.practice - 0.5], [0.4, 1])}}>
            <div style={{position: 'absolute', left: 300, top: 0, width: 4, height: 160, background: '#333'}} />
            <div style={{position: 'absolute', left: 250, top: 150, width: 104, height: 60, borderRadius: '50% 50% 10px 10px', background: C.mustard}} />
            <div style={{position: 'absolute', left: 120, top: 210, width: 380, height: 400, background: 'radial-gradient(ellipse at 50% 0%, rgba(255,220,140,0.35), rgba(0,0,0,0) 70%)'}} />
            <svg width={780} height={640} style={{position: 'absolute'}}>
              <circle cx={620} cy={140} r={70} fill="#F3E9D2" /><line x1={620} y1={140} x2={620} y2={95} stroke={C.charcoal} strokeWidth={6} transform={`rotate(${t * 240} 620 140)`} /><line x1={620} y1={140} x2={660} y2={140} stroke={C.charcoal} strokeWidth={6} transform={`rotate(${t * 20} 620 140)`} />
              {Array.from({length: 9}).map((_, i) => <rect key={i} x={60 + (i % 5) * 120} y={420 + Math.floor(i / 5) * 90} width={90} height={64} fill="#FBF7EE" transform={`rotate(${(i * 7) % 11 - 5} ${100 + (i % 5) * 120} ${450})`} />)}
            </svg>
          </div>
          <div style={{position: 'absolute', left: 1180, top: 735}}><Label text="What you DON'T see" s={pop(t, c.practice - 1.2)} size={50} bg={C.mustard} tape={false} rot={2} /></div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const Steps: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.steps;
  const boil = useBoil();
  const items: [string, number, string][] = [['Pick one seed', c.one, '1'], ['Water it every day', c.two, '2'], ['Measure your roots, not your height', c.three, '3']];
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <Center top={60}><Label text={<>GROW LIKE <span style={{color: C.leaf}}>BAMBOO</span></>} s={pop(t, c.start + 0.3)} size={92} /></Center>
      {items.map(([lb, t0, num], i) => {
        const a = iv(t, [t0 - 0.1, t0 + 0.35], [0, 1], outE);
        if (a <= 0) return null;
        const ck = iv(t, [t0 + 0.8, t0 + 1.1], [0, 1]);
        return (
          <div key={i} style={{position: 'absolute', left: 230 + (1 - a) * -80, top: 300 + i * 180, opacity: a, display: 'flex', alignItems: 'center', gap: 34}}>
            <div style={{width: 96, height: 96, background: '#FBF7EE', filter: `url(#paper${boil})`, position: 'relative'}}>
              <svg width={96} height={96} style={{position: 'absolute'}}><path d="M 18 50 L 40 72 L 80 22" stroke={C.leaf} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ck} /></svg>
            </div>
            <Label text={<span><span style={{color: C.brick}}>{num}.</span> {lb}</span>} s={1} size={64} tape={false} rot={i % 2 ? 1 : -1} bg="#FBF7EE" />
          </div>
        );
      })}
      {t > c.tick - 0.3 && (
        <div style={{position: 'absolute', left: 360, top: 790, display: 'flex', gap: 14}}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <div key={i} style={{width: 74, height: 74, background: '#FBF7EE', filter: `url(#paper${boil})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: 40, color: t > c.tick + 0.3 + i * 0.25 ? C.leaf : '#9a8f7a'}}>
              {t > c.tick + 0.3 + i * 0.25 ? '✓' : d}
            </div>
          ))}
        </div>
      )}
      <Bamboo x={1640} y={1010} height={iv(t, [c.start, c.start + 22], [60, 640])} t={t} thick={34} />
      <Turtel x={1360} y={1010} scale={0.85} mouth={mouthOf('turtel', t, pf)} t={tc} blink={tc % 3.3 < 0.1} glasses={t > c.tick + 2} />
    </AbsoluteFill>
  );
};

const Outro: React.FC<P> = ({t, tc, pf}) => {
  const c = CU.outro;
  const lt = t - c.start;
  const rise = iv(t, [c.start + 0.3, c.keep + 0.5], [0, 1], Easing.inOut(Easing.cubic));
  const end = iv(t, [c.subscribe - 0.8, c.subscribe - 0.2], [0, 1]);
  const clicked = t > c.subscribe + 0.5;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - end * 0.85}}>
        <AbsoluteFill style={{transform: `translateY(${rise * 380}px)`}}>
          <JungleMorning camX={-40} t={t} />
          <Weather t={t} rain={0} dark={0} tint="rgba(255,170,110,0.45)" />
          <Bamboo x={760} y={850} height={200 + rise * 800} t={t} thick={30} />
          <Bamboo x={960} y={850} height={260 + rise * 1000} t={t} thick={36} />
          <Bamboo x={1160} y={850} height={180 + rise * 760} t={t} thick={28} />
          <Turtel x={960 - 200} y={850 - (260 + rise * 1000) + 30} scale={0.75} mouth={mouthOf('turtel', t, pf)} t={tc} glasses={rise > 0.6} wave={iv(t, [c.keep, c.keep + 0.3], [0, 1])} />
        </AbsoluteFill>
        <Center top={110}><Label text="Your roots are growing. Keep watering." s={pop(t, c.roots - 0.3)} size={70} bg="#FBF7EE" rot={-2} /></Center>
      </AbsoluteFill>
      {end > 0 && (
        <AbsoluteFill style={{opacity: end, background: C.cream}}>
          <Center top={120}><Label text="TURTEL THINGS STUDIO" s={pop(t, c.subscribe - 0.6)} size={96} /></Center>
          <div style={{position: 'absolute', left: 640, top: 360, transform: `scale(${pop(t, c.subscribe - 0.3) * (clicked && t < c.subscribe + 0.65 ? 0.93 : 1)}) rotate(-2deg)`}}>
            <div style={{background: clicked ? '#6b7682' : C.brick, color: C.cream, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '22px 60px', filter: `url(#paper${useBoil()})`}}>{clicked ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>
          </div>
          <div style={{position: 'absolute', left: 1180, top: 360, fontSize: 90, transform: `rotate(${clicked ? Math.sin((t - c.subscribe) * 25) * 22 * Math.max(0, 1 - (t - c.subscribe - 0.6)) : 0}deg) scale(${pop(t, c.subscribe)})`, color: C.mustard, fontFamily: F, fontWeight: 800}}>🔔</div>
          <div style={{position: 'absolute', left: 1380, top: 330}}><Label text="🌱 Day 1" s={pop(t, c.comment)} size={60} bg="#FBF7EE" rot={4} /></div>
          <Turtel x={iv(t, [c.subscribe - 0.6, c.subscribe + 0.4], [-200, 420], outE)} y={980} scale={0.8} glasses wave={iv(t, [c.tomorrow - 0.4, c.tomorrow], [0, 1])} mouth={mouthOf('turtel', t, pf)} t={tc} />
          <Zip x={iv(t, [c.subscribe, c.subscribe + 0.6], [2200, 1180], outE)} y={975} scale={0.65} flip t={tc} />
          <Mango x={iv(t, [c.subscribe + 0.2, c.subscribe + 0.8], [2400, 1460], outE)} y={975} scale={0.6} flip t={tc} />
          <Ellie x={iv(t, [c.subscribe + 0.4, c.subscribe + 1.1], [2600, 1720], outE)} y={985} scale={0.5} flip t={tc} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC<P>> = {hook: Hook, intro: Intro, story: Story, rule1: Rule1, rule2: Rule2, rule3: Rule3, example: Example, steps: Steps, outro: Outro};

export const Day1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const Scene = SCENES[sc.id];
  const sinceCut = t - sc.start;
  const zoomIn = iv(sinceCut, [0, 0.45], [1.06, 1], outE);
  const flash = sc.start > 0 ? iv(sinceCut, [0, 0.35], [0.5, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.6], [1, 0]), iv(t, [tl.duration - 1.2, tl.duration], [0, 1]));
  const capsOff = sc.id === 'intro' || (sc.id === 'outro' && t > CU.outro.subscribe - 0.8);
  return (
    <AbsoluteFill style={{background: C.cream}}>
      <PaperDefs />
      <AbsoluteFill style={{transform: `scale(${zoomIn})`}}>
        <Scene t={t} tc={tc} pf={pf} />
      </AbsoluteFill>
      {!capsOff && <Captions t={t} font={F} words={words} />}
      <PaperTexture opacity={sc.id === 'intro' ? 0.3 : 0.38} />
      {flash > 0 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 40%, rgba(255,200,110,0.9), rgba(255,140,70,0.3) 50%, rgba(255,120,60,0) 75%)', mixBlendMode: 'screen', opacity: flash}} />}
      <Finish />
      <div style={{position: 'absolute', left: 36, top: 1020, fontFamily: F, fontWeight: 800, fontSize: 22, color: 'rgba(43,43,43,0.45)', letterSpacing: 1}}>TURTEL THINGS STUDIO</div>
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('day1/mix.wav')} />
    </AbsoluteFill>
  );
};

// YouTube thumbnail: left = "day 1, just a stick", right = "the payoff". 3 words, strong emotion.
export const Day1Thumb: React.FC = () => (
  <AbsoluteFill style={{background: C.cream}}>
    <PaperDefs />
    <AbsoluteFill style={{background: '#8B6B4A', clipPath: 'polygon(0 0, 52% 0, 46% 100%, 0 100%)'}} />
    <AbsoluteFill style={{background: '#2E5E45', clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 46% 100%)'}} />
    <Roots x={420} y={760} progress={1} scale={1.1} />
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><rect x={0} y={740} width={880} height={30} fill="#6A9D5A" /></svg>
    <Bamboo x={420} y={760} height={60} t={0} thick={30} />
    <Bamboo x={1500} y={1100} height={1250} t={0.5} thick={56} />
    <Bamboo x={1720} y={1100} height={1150} t={1} thick={46} />
    <Turtel x={1080} y={1060} scale={1.55} glasses t={0.4} />
    <Zip x={250} y={700} scale={0.75} t={0} mouth={0.9} />
    <div style={{position: 'absolute', left: 70, top: 60, fontFamily: F, fontWeight: 800, fontSize: 150, color: '#FBF7EE', transform: 'rotate(-4deg)', textShadow: '5px 5px 0 #2B2B2B, -5px 5px 0 #2B2B2B, 5px -5px 0 #2B2B2B, -5px -5px 0 #2B2B2B, 0 6px 0 #2B2B2B, 0 -6px 0 #2B2B2B, 6px 0 0 #2B2B2B, -6px 0 0 #2B2B2B, 0 14px 0 rgba(0,0,0,0.3)', lineHeight: 0.95}}>DAY 1</div>
    <div style={{position: 'absolute', right: 70, top: 50, fontFamily: F, fontWeight: 800, fontSize: 150, color: C.mustard, transform: 'rotate(3deg)', textShadow: '5px 5px 0 #2B2B2B, -5px 5px 0 #2B2B2B, 5px -5px 0 #2B2B2B, -5px -5px 0 #2B2B2B, 0 6px 0 #2B2B2B, 0 -6px 0 #2B2B2B, 6px 0 0 #2B2B2B, -6px 0 0 #2B2B2B, 0 14px 0 rgba(0,0,0,0.3)', lineHeight: 0.95, textAlign: 'right'}}>DAY 365</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: C.brick, color: '#FBF7EE', fontFamily: F, fontWeight: 800, fontSize: 92, padding: '10px 40px', transform: 'rotate(-3deg)', filter: 'url(#paper0)'}}>WAIT FOR IT</div>
    </div>
    <PaperTexture opacity={0.3} />
  </AbsoluteFill>
);
