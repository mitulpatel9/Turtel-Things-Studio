import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {C, Finish, PaperDefs, PaperTexture, useBoil} from '../paper';
import {Turtel, Zip} from '../characters';
import {Ellie, Mango} from '../props';
import {Pip} from '../props2';
import {Snooze} from '../short1/Short1';
import {JungleMorning, Foreground} from '../jungle';
import {Captions} from '../Captions';
import {Center, F, Label, iv, makeTalk, outE, pop} from '../ui';
import {Banner, Boom, Glitch, Goo, HUD, N, NameTag, NeonCity, NeonDefs, NeonFinish, SpeedLines} from './neon';
import {Barrel, Cage, Car, Croc, Fountain, HealthPack, Hyena, Phone, Screen, TrafficLight, Van} from './art';
import tl from './tl.json';

const SC: any = tl.SC;
const words = tl.words as any[];
const {talking, mouthOf} = makeTalk(words);
type P = {t: number; lt: number; tc: number; pf: number};
const blink = (tc: number) => tc % 3.3 < 0.1;
const arc = (k: number, h: number) => -Math.sin(Math.PI * Math.max(0, Math.min(1, k))) * h;
const Img0: React.FC<{src: string}> = ({src}) => <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}} />;
const Rot: React.FC<{x: number; y: number; deg: number; s?: number; children: React.ReactNode}> = ({x, y, deg, s = 1, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `rotate(${deg}deg) scale(${s})`}}>{children}</div>
);

// ---------------- 1. HOOK (game world, freeze frame) ----------------
const Hook: React.FC<P> = ({t, lt, tc}) => {
  const le = Math.min(lt, 4.2);
  const frozen = lt > 4.2;
  const rew = iv(lt, [10.9, 11.6], [0, 1]);
  return (
    <AbsoluteFill style={{filter: frozen ? `saturate(${0.45}) contrast(1.1)` : undefined}}>
      <NeonCity camX={-le * 2400 - rew * -900} />
      <Boom x={420 - (le - 1.5) * 500} y={640} t={le} t0={1.5} size={1.1} />
      <Boom x={1550 - (le - 2.6) * 500} y={600} t={le} t0={2.6} size={0.9} word="KABOOM!" />
      <Car x={900} y={1010} t={le} speed={frozen ? 0 : 1} driver="turtel" tilt={iv(le, [3.6, 4.0], [0, -7])} />
      <SpeedLines t={le} amount={frozen ? 0 : 1} />
      <HUD t={t} t0={SC.hook} money={1000000} wanted={4} mapRot={le * 40} route />
      {frozen && (
        <>
          <div style={{position: 'absolute', left: 1010, top: 620, fontFamily: F, fontWeight: 800, fontSize: 64, color: N.yellow, transform: `rotate(-6deg) scale(${pop(lt, 4.4)})`, textShadow: `4px 4px 0 ${N.line}`}}>← YEP. THAT'S ME.</div>
          <Center top={170}><Label text="Wait... how did a turtle end up HERE?" s={pop(lt, 7.6)} size={58} bg="#FBF7EE" rot={-2} /></Center>
        </>
      )}
      {rew > 0 && (
        <AbsoluteFill style={{background: `rgba(27,16,51,${rew * 0.5})`}}>
          <Glitch t={t} amount={rew} />
          <Center top={430}><div style={{fontFamily: F, fontWeight: 800, fontSize: 140, color: N.white, textShadow: `6px 6px 0 ${N.line}`}}>◀◀ REWIND</div></Center>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// treehouse outside (paper) for the walk
const TreeHouseOut: React.FC<{x: number}> = ({x}) => {
  const f = `url(#paperBig${useBoil()})`, g = `url(#paper${useBoil()})`;
  return (
    <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}>
      <g transform={`translate(${x} 860)`}>
        <g filter={f}><path d="M -60 0 L -40 -520 L 40 -520 L 60 0 Z" fill="#7a5a3a" /><ellipse cx={0} cy={-640} rx={300} ry={170} fill="#4E8A60" /><ellipse cx={-200} cy={-560} rx={160} ry={100} fill="#5E9E6E" /><ellipse cx={210} cy={-560} rx={170} ry={100} fill="#5E9E6E" /></g>
        <g filter={g}><rect x={-170} y={-480} width={340} height={200} fill="#C29464" /><path d="M -200 -480 L 0 -580 L 200 -480 Z" fill="#C8553D" /><rect x={-40} y={-400} width={80} height={120} fill="#6B4528" /><rect x={70} y={-450} width={70} height={60} fill="#FFD87A" /></g>
        <g filter={g}>{Array.from({length: 7}).map((_, i) => <rect key={i} x={-110} y={-260 + i * 38} width={60} height={10} fill="#8A6040" />)}<rect x={-116} y={-280} width={8} height={280} fill="#8A6040" /><rect x={-56} y={-280} width={8} height={280} fill="#8A6040" /></g>
      </g>
    </svg>
  );
};

// ---------------- 2. WALK (paper jungle) ----------------
const Walk: React.FC<P> = ({t, lt, tc, pf}) => {
  const camX = iv(lt, [0, 23], [0, -160]);
  const zipX = lt < 0.5 ? -300 : iv(lt, [0.5, 2], [-300, 1180], outE);
  const turtX = iv(lt, [2.5, 14], [-260, 760]);
  const mk = iv(lt, [11.8, 13.2], [0, 1], Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill>
      <JungleMorning camX={camX} t={t} />
      <TreeHouseOut x={1640 + camX * 0.6} />
      {lt > 14.2 && <Ellie x={iv(lt, [14.2, 21], [-300, 420])} y={880} scale={0.62} talking={talking('ellie', t)} t={tc} />}
      <Snooze x={iv(lt, [6, 23], [-300, 120])} y={900} scale={0.75} t={t} mouth={0} />
      <Turtel x={turtX} y={890} scale={0.95} walking={lt > 2.5 && lt < 14} stepFrame={pf / 2} mouth={mouthOf('turtel', t, pf)} t={tc} blink={blink(tc)} />
      <Zip x={zipX} y={885} scale={0.8} running={lt > 0.5 && lt < 1.95} t={tc} mouth={mouthOf('zip', t, pf)} />
      {lt > 1.6 && <Pip x={iv(lt, [1.6, 3.5], [-200, 1000], outE)} y={330 + Math.sin(t * 3) * 14} scale={0.6} mouth={mouthOf('pip', t, pf)} t={t} flap={1} />}
      {lt > 11.8 && <Mango x={iv(mk, [0, 1], [200, 1400])} y={885 + arc(mk, 360)} scale={0.72} mouth={mouthOf('mango', t, pf)} t={tc} />}
      <Foreground camX={camX} t={t} />
    </AbsoluteFill>
  );
};

// ---------------- 3. BOOT (treehouse interior) ----------------
const Inside: React.FC<{t: number; tc: number; pf: number; lt: number; mode: 'off' | 'loading' | 'title'; p: number; glow: number; suck?: number[]}> = ({t, tc, pf, lt, mode, p, glow, suck = []}) => {
  const fly = (i: number, x: number, y: number) => {
    const k = suck[i] ?? 0;
    return {x: x + (1360 - x) * k, y: y + (540 - y) * k, s: 1 - k * 0.9, r: k * 540, o: k > 0.97 ? 0 : 1};
  };
  const a = fly(0, 700, 900), b = fly(1, 520, 900), c = fly(2, 1360, 400), d = fly(3, 330, 900), e = fly(4, 180, 1000), tu = fly(5, 960, 900);
  return (
    <AbsoluteFill>
      <Img0 src="gta/treehouse.png" />
      <Screen mode={mode} p={p} glow={glow} t={t} />
      <div style={{opacity: d.o}}><Rot x={d.x} y={d.y - 100} deg={d.r} s={d.s}><Ellie x={d.x} y={d.y} scale={0.55} talking={talking('ellie', t)} t={tc} /></Rot></div>
      <div style={{opacity: b.o}}><Rot x={b.x} y={b.y - 100} deg={b.r} s={b.s}><Mango x={b.x} y={b.y} scale={0.7} mouth={mouthOf('mango', t, pf) || (Math.floor(t * 3) % 2 ? 0.4 : 0)} t={tc} /></Rot></div>
      <div style={{opacity: a.o}}><Rot x={a.x} y={a.y - 100} deg={a.r} s={a.s}><Zip x={a.x} y={a.y} scale={0.72} t={tc} mouth={mouthOf('zip', t, pf)} /></Rot></div>
      <div style={{opacity: tu.o}}><Rot x={tu.x} y={tu.y - 100} deg={tu.r} s={tu.s}><Turtel x={tu.x} y={tu.y} scale={0.85} mouth={mouthOf('turtel', t, pf)} t={tc} blink={blink(tc)} wave={mode === 'loading' && lt < 3 ? 0.4 + Math.sin(t * 20) * 0.1 : 0} surprised={glow > 0.2 ? 1 : 0} /></Rot></div>
      <div style={{opacity: c.o}}><Rot x={c.x} y={c.y - 100} deg={c.r} s={c.s}><Pip x={c.x} y={c.y} scale={0.5} mouth={mouthOf('pip', t, pf)} t={t} /></Rot></div>
      <div style={{opacity: e.o}}><Rot x={e.x} y={e.y - 60} deg={e.r} s={e.s}><Snooze x={e.x} y={e.y} scale={0.8} t={t} mouth={mouthOf('snooze', t, pf)} /></Rot></div>
    </AbsoluteFill>
  );
};
const Boot: React.FC<P> = ({t, lt, tc, pf}) => {
  const mode = lt < 1.0 ? 'off' : lt < 14.8 ? 'loading' : 'title';
  const p = Math.min(0.99, iv(lt, [1.2, 6], [0, 0.6]) + iv(lt, [6, 14.6], [0, 0.39]));
  return <Inside t={t} tc={tc} pf={pf} lt={lt} mode={mode} p={lt > 14.6 ? 1 : p} glow={0} />;
};

// ---------------- 4. SUCKED IN ----------------
const Sucked: React.FC<P> = ({t, lt, tc, pf}) => {
  const glow = iv(lt, [1.0, 5.8], [0, 1]);
  const order = [6.0, 6.3, 6.6, 7.2, 7.8, 8.4];
  const suck = order.map((s) => iv(lt, [s, s + 0.9], [0, 1], Easing.in(Easing.cubic)));
  const tear = iv(lt, [9.6, 10.5], [0, 1], Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      {lt < 10.5 && (
        <AbsoluteFill style={{transform: `scale(${1 + glow * 0.04}) translate(${Math.sin(t * 40) * glow * 4}px, ${Math.cos(t * 37) * glow * 4}px)`}}>
          <Inside t={t} tc={tc} pf={pf} lt={lt} mode="title" p={1} glow={glow} suck={suck} />
          <AbsoluteFill style={{background: `conic-gradient(from ${t * 40}deg at 1360px 540px, rgba(120,230,255,0) 0deg, rgba(160,240,255,${0.35 * glow}) 20deg, rgba(120,230,255,0) 40deg, rgba(255,120,220,${0.3 * glow}) 70deg, rgba(120,230,255,0) 90deg, rgba(160,240,255,${0.35 * glow}) 140deg, rgba(120,230,255,0) 170deg, rgba(255,120,220,${0.3 * glow}) 230deg, rgba(120,230,255,0) 260deg, rgba(160,240,255,${0.35 * glow}) 310deg, rgba(120,230,255,0) 340deg)`, mixBlendMode: 'screen'}} />
          <AbsoluteFill style={{background: '#F2FDFF', opacity: iv(lt, [8.8, 9.5, 9.6], [0, 1, 1])}} />
        </AbsoluteFill>
      )}
      {lt >= 9.4 && (
        <AbsoluteFill style={{background: N.night, overflow: 'hidden'}}>
          {Array.from({length: 14}).map((_, i) => {
            const k = ((lt * 0.6 + i / 14) % 1);
            return <div key={i} style={{position: 'absolute', left: 960, top: 540, width: 60 + k * 2600, height: 60 + k * 2600, transform: `translate(-50%,-50%) rotate(${t * 60 + i * 20}deg)`, border: `${6 + k * 20}px solid ${i % 2 ? N.magenta : N.cyan}`, borderRadius: i % 3 ? '50%' : '18%', opacity: 1 - k * 0.6}} />;
          })}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = t * 2 + i * 1.05, r = 260 + i * 30;
            const x = 960 + Math.cos(a) * r, y = 540 + Math.sin(a) * r * 0.6;
            return (
              <Rot key={i} x={x} y={y - 80} deg={t * 200 + i * 60} s={0.55}>
                {i === 0 ? <Turtel x={x} y={y} scale={0.8} t={tc} surprised={1} mouth={0.6} /> : i === 1 ? <Zip x={x} y={y} scale={0.8} t={tc} mouth={0.7} /> : i === 2 ? <Mango x={x} y={y} scale={0.8} t={tc} mouth={0.7} /> : i === 3 ? <Pip x={x} y={y} scale={0.7} t={t} flap={1} /> : i === 4 ? <Ellie x={x} y={y} scale={0.55} t={tc} /> : <Snooze x={x} y={y} scale={0.8} t={t} />}
              </Rot>
            );
          })}
          <AbsoluteFill style={{background: '#fff', opacity: iv(lt, [14.4, 15], [0, 1])}} />
        </AbsoluteFill>
      )}
      {tear > 0 && tear < 1 && (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', transform: `translateY(${-tear * 700}px)`}}><path d="M 0 0 L 1920 0 L 1920 520 L 1700 560 L 1500 500 L 1280 580 L 1060 510 L 860 590 L 640 520 L 420 570 L 220 510 L 0 560 Z" fill="#F3E9D2" /></svg>
          <svg width={1920} height={1080} style={{position: 'absolute', transform: `translateY(${tear * 700}px)`}}><path d="M 0 1080 L 1920 1080 L 1920 540 L 1700 580 L 1500 520 L 1280 600 L 1060 530 L 860 610 L 640 540 L 420 590 L 220 530 L 0 580 Z" fill="#F3E9D2" /></svg>
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------------- 5. WELCOME + transformation ----------------
const Welcome: React.FC<P> = ({t, lt, tc, pf}) => {
  const land = (d: number) => iv(lt, [d, d + 0.6], [-700, 0], Easing.in(Easing.quad));
  const montage = lt > 9.5 && lt < 18.2;
  const gear = iv(lt, [11.0, 12.8], [0, 1]);
  const pose = lt > 18.2;
  return (
    <AbsoluteFill>
      <NeonCity camX={-lt * 30 - 400} />
      {!montage && (
        <>
          <Snooze x={400} y={985 + land(0.9)} scale={0.8} t={t} mouth={0} />
          <Ellie x={560} y={910 + land(0.7)} scale={0.62} talking={talking('ellie', t)} t={tc} />
          <Turtel x={860} y={905 + land(0.2)} scale={1} mouth={mouthOf('turtel', t, pf)} t={tc} blink={blink(tc)} gear={pose ? 1 : 0} glasses={pose} wave={pose ? iv(lt, [19.5, 19.9], [0, 1]) : 0} surprised={lt < 9 ? 0.6 : 0} />
          <Zip x={1150} y={900 + land(0.4)} scale={0.8} flip t={tc} mouth={mouthOf('zip', t, pf)} />
          <Mango x={1350} y={905 + land(0.5)} scale={0.72} flip t={tc} mouth={mouthOf('mango', t, pf)} />
          <Pip x={1560} y={905 + land(0.6)} scale={0.6} flip mouth={mouthOf('pip', t, pf)} t={t} />
          {lt < 9.5 && (
            <>
              <NameTag x={860} y={640} s={pop(lt, 3.0)} name="TURTEL" stat="HP 100" color={N.lime} />
              <NameTag x={1150} y={580} s={pop(lt, 3.5)} name="ZIP" stat="SPEED 99" color={N.cyan} />
              <NameTag x={1350} y={600} s={pop(lt, 4.0)} name="MANGO" stat="SNACKS ∞" color={N.yellow} />
              <NameTag x={1560} y={680} s={pop(lt, 4.5)} name="PIP" stat="NEWS 10" color={N.magenta} />
              <NameTag x={560} y={560} s={pop(lt, 5.0)} name="ELLIE" stat="WISDOM 100" color="#C9A9FF" />
              <NameTag x={420} y={860} s={pop(lt, 5.5)} name="SNOOZE" stat="ZZZ" color={N.orange} />
            </>
          )}
        </>
      )}
      {montage && (
        <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, ${N.violet} 0%, ${N.night} 70%)`}}>
          <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.35}}>
            {Array.from({length: 16}).map((_, i) => <path key={i} d="M 0 0 L 1400 -60 L 1400 60 Z" fill={i % 2 ? N.magenta : N.cyan} transform={`translate(900 640) rotate(${i * 22.5 + t * 20})`} />)}
          </svg>
          <Turtel x={860} y={900} scale={1.7} t={tc} blink={false} gear={gear} glasses={lt > 14.2} squash={iv(lt, [14.2, 14.35, 14.6], [0, 0.6, 0])} />
          {lt > 15.8 && <svg width={1920} height={1080} style={{position: 'absolute'}}><circle cx={860} cy={720} r={iv(lt, [15.8, 16.4], [0, 420])} fill="none" stroke={N.cyan} strokeWidth={iv(lt, [15.8, 16.6], [40, 0])} /></svg>}
          <NameTag x={420} y={340} s={pop(lt, 11.0)} name="HEADBAND ✓" color={N.red} />
          <NameTag x={1460} y={340} s={pop(lt, 12.6)} name="JACKET + GLOVES ✓" color={N.magenta} />
          <NameTag x={420} y={560} s={pop(lt, 14.2)} name="SHADES ✓" color={N.yellow} />
          <NameTag x={1460} y={560} s={pop(lt, 15.8)} name="SHELL POWER ✓" color={N.cyan} />
          <Banner t={lt} t0={17.0} t1={18.2} title="ACTION TURTEL" sub="SPEED 3 · COURAGE 10 · SHELL 10" color={N.lime} />
        </AbsoluteFill>
      )}
      {!montage && lt > 0.3 && <HUD t={lt} t0={0.3} money={0} wanted={0} />}
    </AbsoluteFill>
  );
};

// ---------------- 6. KIDNAP ----------------
const Kidnap: React.FC<P> = ({t, lt, tc, pf}) => {
  const vanX = lt < 7.4 ? iv(lt, [1.0, 2.0], [2600, 1360], outE) : iv(lt, [7.4, 9.0], [1360, 2900], Easing.in(Easing.cubic));
  const grab = (d: number) => iv(lt, [d, d + 0.9], [0, 1], Easing.inOut(Easing.quad));
  const fr = (x: number, d: number) => ({x: x + (1360 - x) * grab(d), dy: arc(grab(d), 200), o: grab(d) > 0.95 ? 0 : 1});
  const z = fr(1150, 4.8), m = fr(1320, 3.4), p = fr(1500, 5.6), e = fr(1700, 6.0);
  const door = lt > 2.2 && lt < 6.8 ? 1 : 0;
  return (
    <AbsoluteFill>
      <NeonCity camX={-1700} />
      <div style={{opacity: e.o}}><Ellie x={e.x} y={905 + e.dy} scale={0.55} flip t={tc} talking={false} /></div>
      <div style={{opacity: p.o}}><Pip x={p.x} y={905 + p.dy} scale={0.55} flip t={t} flap={grab(5.6) > 0 ? 1 : 0} /></div>
      <div style={{opacity: m.o}}><Mango x={m.x} y={905 + m.dy} scale={0.7} flip t={tc} mouth={mouthOf('mango', t, pf)} /></div>
      <div style={{opacity: z.o}}><Zip x={z.x} y={900 + z.dy} scale={0.78} flip t={tc} mouth={mouthOf('zip', t, pf)} /></div>
      {lt > 3.0 && lt < 7.0 && <><Hyena x={1120} y={910} scale={0.62} t={t} pose="walk" /><Hyena x={1640} y={910} scale={0.62} flip t={t} pose="walk" /></>}
      <Van x={vanX} y={1020} scale={0.95} t={t} speed={lt < 2 || lt > 7.4 ? 1 : 0} doorOpen={door} />
      <Turtel x={iv(lt, [0, 2], [600, 520])} y={905} scale={1} t={tc} gear={1} glasses={lt < 4} surprised={lt > 4 ? 1 : 0} mouth={mouthOf('turtel', t, pf)} blink={blink(tc)} />
      <Phone x={1440} y={330} s={pop(lt, 8.2) * iv(lt, [15.6, 16.0], [1, 0])} talking={talking('boss', t)} t={t} />
      <Banner t={lt} t0={16.2} t1={19.7} title="NEW MISSION" sub="SAVE YOUR FRIENDS" color={N.yellow} />
      <HUD t={lt} t0={-1} money={0} wanted={lt > 16.2 ? 1 : 0} route={lt > 16.2} />
    </AbsoluteFill>
  );
};

// ---------------- 7. CAR ----------------
const CarScene: React.FC<P> = ({t, lt, tc, pf}) => {
  if (lt < 15.6) {
    const croc = iv(lt, [7.0, 8.4], [0, 1]);
    const crocX = 1130 + (330 - 1130) * croc, crocY = 880 + arc(croc, 420) + croc * 40;
    const inCar = lt > 13.4;
    const carX = lt < 14.2 ? 1150 : iv(lt, [14.2, 15.6], [1150, 2700], Easing.in(Easing.cubic));
    return (
      <AbsoluteFill>
        <NeonCity camX={-900} />
        <TrafficLight x={1640} y={890} state={lt < 14 ? 'red' : 'green'} />
        <Fountain x={330} y={940} t={t} splash={iv(lt, [8.4, 9.4], [0, 1])} />
        {lt >= 8.4 && <Croc x={330} y={900} scale={0.55} wet t={t} mouth={mouthOf('croc', t, pf)} rot={Math.sin(t * 8) * 4} />}
        <Car x={carX} y={1010} t={t} speed={lt > 14.2 ? 1 : 0} driver={inCar ? 'turtel' : lt < 7.0 ? 'croc' : null} doorOpen={lt > 5 && lt < 13.6 ? 1 : 0} />
        {lt > 7.0 && lt < 8.4 && <Croc x={crocX} y={crocY} scale={0.55} t={t} rot={croc * 540} mouth={0.8} />}
        {!inCar && <Turtel x={iv(lt, [0, 4.6], [300, 700])} y={905} scale={0.95} walking={lt < 4.6} stepFrame={pf / 2} t={tc} gear={1} glasses mouth={mouthOf('turtel', t, pf)} />}
        {lt > 14.2 && <SpeedLines t={t} amount={iv(lt, [14.2, 15], [0, 0.8])} />}
        <HUD t={lt} t0={-1} money={0} wanted={lt > 7 ? 2 : 1} route />
      </AbsoluteFill>
    );
  }
  const k = lt - 15.6;
  const jump = iv(lt, [28.4, 30.6], [0, 1]);
  const slowDur = Math.min(Math.max(lt, 28.4), 30.6) - 28.4;
  const kEff = lt < 31 ? k - 0.65 * slowDur : (31 - 15.6) - 0.65 * 2.2 + iv(lt, [31, 32.5], [0, 0.6], outE);
  const camX = -kEff * 2600;
  const stopped = lt > 32;
  return (
    <AbsoluteFill style={{transform: `translateY(${lt > 30.6 && lt < 30.9 ? Math.sin(t * 90) * 10 : 0}px)`}}>
      <NeonCity camX={camX} tint={jump > 0 && jump < 1 ? 'rgba(180,140,255,0.9)' : undefined} />
      <Car x={760} y={1010 + arc(jump, 380)} t={t} speed={stopped ? 0 : 1} driver="turtel" tilt={jump > 0 && jump < 1 ? -10 + jump * 18 : iv(lt, [20.8, 21.4, 22], [0, -8, 0])} />
      <SpeedLines t={t} amount={stopped ? 0 : jump > 0 && jump < 1 ? 0.4 : 1} />
      {jump > 0 && jump < 1 && <Center top={180}><div style={{fontFamily: F, fontWeight: 800, fontSize: 90, color: N.cyan, transform: 'skewX(-8deg)', textShadow: `5px 5px 0 ${N.line}`}}>SLOW-MO JUMP!</div></Center>}
      {stopped && <NameTag x={1300} y={500} s={pop(lt, 32.2)} name="OLD WAREHOUSE" stat="★ TARGET" color={N.yellow} />}
      <HUD t={lt} t0={-1} money={0} wanted={lt > 18 ? 3 : 2} mapRot={k * 25} route />
    </AbsoluteFill>
  );
};

// ---------------- 8. FIGHT ----------------
const Lamps: React.FC<{t: number}> = ({t}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    {[400, 960, 1520].map((x, i) => (
      <g key={x}>
        <rect x={x - 3} y={0} width={6} height={140} fill={N.line} />
        <path d={`M ${x - 60} 150 L ${x + 60} 150 L ${x + 40} 120 L ${x - 40} 120 Z`} fill="#5a5a6e" stroke={N.line} strokeWidth={5} />
        <path d={`M ${x - 50} 150 L ${x + 50} 150 L ${x + 300} 900 L ${x - 300} 900 Z`} fill={`rgba(255,230,160,${0.12 + 0.04 * Math.sin(t * 7 + i * 2)})`} />
      </g>
    ))}
  </svg>
);
const Fight: React.FC<P> = ({t, lt, tc, pf}) => {
  let tx = iv(lt, [0.3, 3.0], [-260, 520]);
  const spin = lt > 12 && lt < 15.2;
  if (spin) tx = iv(lt, [12, 15], [520, 1180]);
  if (lt >= 15.2) tx = iv(lt, [15.2, 18], [1180, 700]);
  const leap = iv(lt, [50.8, 51.4], [0, 1], Easing.inOut(Easing.quad));
  if (lt > 48) tx = 700 + leap * 650;
  const walkOut = lt > 57;
  const tScale = walkOut ? iv(lt, [57, 64], [1, 1.5]) : 1;
  if (walkOut) tx = iv(lt, [57, 64], [1350, 860]);
  const ty = 905 + arc(leap, 420) + (walkOut ? iv(lt, [57, 64], [0, 120]) : 0);
  const health = lt < 29.4 ? 1 : lt < 31.2 ? 0.18 : iv(lt, [31.2, 32.2], [0.18, 1]);
  const flash = lt > 29.4 && lt < 31 ? 0.25 + 0.15 * Math.sin(t * 20) : 0;
  const shield = (lt > 5.6 && lt < 10) || (lt > 40.6 && lt < 42.4);
  const hitAway = (d: number, i: number) => ({dx: iv(lt, [d, d + 0.9], [0, 900 + i * 100]), dy: arc(iv(lt, [d, d + 0.9], [0, 1]), 500), rot: iv(lt, [d, d + 0.9], [0, 720])});
  const g1 = hitAway(13.0, 0), g2 = hitAway(13.6, 1);
  const g3hit = lt > 14.2, g3goo = lt > 21.0, g4goo = lt > 19.6;
  const g5 = lt > 27.6 && lt < 34;
  const bossX = lt < 35 ? 2300 : iv(lt, [35, 36.5], [2300, 1450]);
  const shake = [24, 33, 51.4, 60].some((s) => lt > s && lt < s + 0.35) ? Math.sin(t * 90) * 14 : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.6}px)`}}>
      <Img0 src="gta/warehouse.png" />
      <Lamps t={t} />
      {lt < 24 && <Barrel x={1260} y={905} />}
      {lt < 33 && <Barrel x={340} y={905} scale={0.9} />}
      {lt < 13.9 && <Hyena x={1080 + g1.dx} y={905 + g1.dy} scale={0.62} flip t={t} spin={g1.rot} pose={lt > 13 ? 'hit' : lt > 5.8 && lt < 9.6 ? 'aim' : 'idle'} mouth={mouthOf('goon', t, pf)} />}
      {lt < 14.5 && <Hyena x={1300 + g2.dx} y={905 + g2.dy} scale={0.62} flip t={t} spin={g2.rot} pose={lt > 13.6 ? 'hit' : lt > 7.3 && lt < 9.6 ? 'aim' : 'idle'} />}
      {lt < 60 && <Hyena x={1520} y={905} scale={0.62} flip t={t} spin={g3hit && !g3goo ? -80 : 0} pose={g3goo ? 'goo' : g3hit ? 'hit' : lt > 8.8 && lt < 9.6 ? 'aim' : 'idle'} mouth={mouthOf('goon', t, pf)} />}
      {lt < 60 && <Hyena x={1720} y={905} scale={0.62} flip t={t} pose={g4goo ? 'goo' : 'idle'} />}
      {g5 && <Hyena x={iv(lt, [27.6, 28.8], [-300, 340])} y={905} scale={0.62} t={t} pose={lt > 33.1 ? 'hit' : lt > 28.8 ? 'idle' : 'walk'} spin={lt > 33.1 ? iv(lt, [33.1, 34], [0, -540]) : 0} />}
      <Hyena x={bossX} y={905} scale={0.85} flip boss t={t} pose={lt > 51.4 ? 'goo' : lt > 40.6 && lt < 41.6 ? 'aim' : lt < 36.5 ? 'walk' : 'idle'} mouth={mouthOf('boss', t, pf)} />
      <Rot x={tx} y={ty - 100} deg={spin ? (lt - 12) * 1440 : lt > 50.8 && lt < 51.4 ? leap * 360 : 0}>
        <Turtel x={tx} y={ty} scale={tScale} t={tc} gear={1} glasses={lt < 29 || lt > 32} walking={(lt > 0.3 && lt < 3) || (lt > 15.2 && lt < 18) || walkOut} stepFrame={pf / 2} mouth={mouthOf('turtel', t, pf)} squash={iv(lt, [48, 49, 50.6, 50.8], [0, 0.8, 0.8, 0])} surprised={lt > 29.4 && lt < 31 ? 1 : 0} blink={blink(tc)} />
      </Rot>
      {shield && <svg width={1920} height={1080} style={{position: 'absolute'}}><ellipse cx={tx + 40} cy={ty - 120} rx={240} ry={190} fill="rgba(51,214,255,0.18)" stroke={N.cyan} strokeWidth={8} opacity={0.7 + 0.3 * Math.sin(t * 20)} /></svg>}
      {[6, 7.5, 9].map((s, i) => <Goo key={s} t={lt} t0={s} x0={1100 + i * 220} y0={790} x1={tx + 200} y1={ty - 150} />)}
      <Goo t={lt} t0={19.0} x0={tx + 230} y0={ty - 120} x1={1720} y1={800} />
      <Goo t={lt} t0={20.4} x0={tx + 230} y0={ty - 120} x1={1520} y1={820} />
      <Goo t={lt} t0={40.8} x0={bossX - 150} y0={780} x1={tx + 200} y1={ty - 150} />
      <Goo t={lt} t0={56} x0={tx + 230} y0={ty - 120} x1={1720} y1={780} />
      <HealthPack x={600} y={iv(lt, [30.4, 31], [400, 820])} s={lt > 30.4 && lt < 31.2 ? 1 : 0} />
      <Boom x={1260} y={760} t={lt} t0={24} size={1.1} />
      <Boom x={360} y={760} t={lt} t0={33} size={1} word="POW!" />
      <Boom x={1450} y={760} t={lt} t0={51.4} size={1.4} word="SHELL SLAM!" />
      <Boom x={1600} y={600} t={lt} t0={60} size={1.6} word="KABOOM!" />
      <AbsoluteFill style={{background: N.red, opacity: flash, mixBlendMode: 'multiply'}} />
      {lt > 48 && lt < 51.4 && <AbsoluteFill style={{background: 'rgba(27,16,51,0.4)'}} />}
      <HUD t={lt} t0={-1} health={health} armor={lt > 29.4 ? 0.1 : 0.6} money={0} wanted={3} route={false} />
    </AbsoluteFill>
  );
};

// ---------------- 9. RESCUE ----------------
const Rescue: React.FC<P> = ({t, lt, tc, pf}) => {
  const run = (d: number, x0: number, x1: number) => iv(lt, [d, d + 1.4], [x0, x1], outE);
  const hug = lt > 5 && lt < 7 ? Math.abs(Math.sin(t * 8)) * 12 : 0;
  const money = iv(lt, [17.4, 19.2], [0, 1000000]);
  return (
    <AbsoluteFill>
      <Img0 src="gta/warehouse.png" />
      <Lamps t={t} />
      <Cage x={720} y={905} open={iv(lt, [0.5, 0.8], [0, 1])} scale={0.85} />
      <Cage x={1020} y={905} open={iv(lt, [1.3, 1.6], [0, 1])} scale={0.85} />
      <Cage x={1320} y={905} open={iv(lt, [2.1, 2.4], [0, 1])} scale={0.85} />
      <Cage x={1620} y={905} open={iv(lt, [2.9, 3.2], [0, 1])} scale={0.85} />
      <Zip x={run(1.0, 720, 640)} y={900 - hug} scale={0.7} flip t={tc} mouth={mouthOf('zip', t, pf)} />
      <Mango x={run(1.8, 1020, 820)} y={905 - hug} scale={0.65} flip t={tc} mouth={mouthOf('mango', t, pf)} />
      <Pip x={run(2.6, 1320, 980)} y={760 + Math.sin(t * 3) * 10} scale={0.5} flip t={t} flap={1} />
      <Ellie x={run(3.4, 1620, 1260)} y={905} scale={0.5} flip talking={talking('ellie', t)} t={tc} />
      <Turtel x={380} y={905 - hug} scale={1} t={tc} gear={1} glasses={lt > 15} mouth={mouthOf('turtel', t, pf)} blink={blink(tc)} wave={iv(lt, [4.5, 5], [0, 1]) * iv(lt, [8, 8.4], [1, 0])} />
      <Banner t={lt} t0={16.5} t1={20} title="MISSION PASSED" sub="FRIENDS SAVED: 4/4" color={N.lime} />
      <HUD t={lt} t0={-1} money={money} wanted={iv(lt, [3, 6], [3, 0])} />
    </AbsoluteFill>
  );
};

// ---------------- 10. PARTY ----------------
const Party: React.FC<P> = ({t, lt, tc, pf}) => {
  const beat = Math.abs(Math.sin(t * Math.PI * 2));
  const press = lt > 28.6;
  return (
    <AbsoluteFill>
      <Img0 src="gta/mansion.png" />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.35}}>
        {[0, 1, 2].map((i) => <path key={i} d="M 0 0 L 1300 -90 L 1300 90 Z" fill={[N.magenta, N.cyan, N.yellow][i]} transform={`translate(${400 + i * 560} 1080) rotate(${-90 + Math.sin(t * 1.3 + i * 2) * 40})`} />)}
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d="M 0 210 Q 480 290 960 210 T 1920 210" stroke={N.line} strokeWidth={4} fill="none" />
        {Array.from({length: 22}).map((_, i) => <circle key={i} cx={i * 90 + 30} cy={210 + Math.sin((i * 90 + 30) / 1920 * Math.PI * 2) * 40 + 16} r={11} fill={[N.magenta, N.cyan, N.yellow, N.lime][i % 4]} opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 4 + i))} />)}
        {Array.from({length: 40}).map((_, i) => { const y = ((t * 160 + i * 97) % 1100) - 20; return <rect key={`c${i}`} x={(i * 211) % 1920 + Math.sin(t * 2 + i) * 30} y={y} width={14} height={8} fill={[N.magenta, N.cyan, N.yellow, N.lime, N.white][i % 5]} transform={`rotate(${t * 200 + i * 30} ${(i * 211) % 1920} ${y})`} />; })}
      </svg>
      {/* DJ deck */}
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><g filter="url(#paper0)"><rect x={1360} y={690} width={360} height={110} fill={N.line} /><circle cx={1440} cy={730} r={36} fill="#3a3a4e" /><circle cx={1640} cy={730} r={36} fill="#3a3a4e" /><rect x={1500} y={710} width={80} height={14} fill={N.magenta} /></g></svg>
      <Ellie x={1540} y={690} scale={0.52} flip talking={talking('ellie', t)} t={tc} />
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><path d="M 1530 532 Q 1560 470 1610 512" stroke={N.line} strokeWidth={10} fill="none" /><circle cx={1534} cy={540} r={18} fill={N.magenta} /></svg>
      {/* pool float with Snooze */}
      <svg style={{position: 'absolute', overflow: 'visible'}} width={1} height={1}><g filter="url(#paper0)" transform={`translate(${980 + Math.sin(t * 0.8) * 60} ${935 + Math.sin(t * 2) * 6})`}><ellipse rx={150} ry={36} fill="#FF8FC8" /><ellipse rx={90} ry={18} fill={N.cyan} /></g></svg>
      <Snooze x={960 + Math.sin(t * 0.8) * 60} y={920 + Math.sin(t * 2) * 6} scale={0.62} t={t} mouth={mouthOf('snooze', t, pf)} />
      <Turtel x={560} y={820 - beat * 18} scale={0.85} t={tc} gear={1} glasses wave={Math.abs(Math.sin(t * 2))} mouth={mouthOf('turtel', t, pf)} />
      <Zip x={850} y={815 - Math.abs(Math.sin(t * 4)) * 40} scale={0.66} flip t={tc} mouth={mouthOf('zip', t, pf)} />
      <Pip x={1150 + Math.sin(t * 1.5) * 120} y={420 + Math.cos(t * 2) * 30} scale={0.5} t={t} flap={1} mouth={mouthOf('pip', t, pf)} />
      {/* DO NOT PRESS console */}
      <div style={{position: 'absolute', left: 1700, top: 640, width: 200, height: 170, background: N.line, border: `5px solid ${N.yellow}`, borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 90, height: 90, borderRadius: 45, background: press ? '#ff8a8a' : N.red, boxShadow: `0 0 ${30 + 20 * Math.sin(t * 6)}px ${N.red}`, transform: `scale(${press && lt < 28.9 ? 0.85 : 1})`}} />
        <div style={{fontFamily: F, fontWeight: 800, fontSize: 22, color: N.yellow, marginTop: 8}}>DO NOT PRESS</div>
      </div>
      {lt > 19.5 && <Mango x={iv(lt, [19.5, 21], [2200, 1620])} y={815} scale={0.6} t={tc} mouth={mouthOf('mango', t, pf)} />}
      <HUD t={lt} t0={-1} money={1000000} wanted={0} />
    </AbsoluteFill>
  );
};

// ---------------- 11. GLITCH back ----------------
const GlitchScene: React.FC<P> = ({t, lt, tc, pf}) => {
  const g = iv(lt, [0, 2, 6.4], [0.5, 0.8, 1]);
  const vort = iv(lt, [6.4, 7.2], [0, 1], Easing.in(Easing.cubic));
  if (lt < 7.2) {
    return (
      <AbsoluteFill style={{transform: `rotate(${vort * 720}deg) scale(${1 - vort * 0.95}) translateX(${Math.sin(t * 50) * 10 * g}px)`, filter: `hue-rotate(${Math.floor(t * 12) % 2 ? 90 * g : 0}deg)`}}>
        <Party t={t} lt={29} tc={tc} pf={pf} />
        <div style={{position: 'absolute', left: 420, top: 560, fontFamily: F, fontWeight: 800, fontSize: 70, color: N.red, textShadow: `4px 4px 0 ${N.line}`, transform: `scale(${pop(lt, 0.6)})`}}>NO!</div>
        <Glitch t={t} amount={g} />
        <Center top={420}><div style={{fontFamily: F, fontWeight: 800, fontSize: 96, color: N.white, opacity: iv(lt, [3.4, 3.6], [0, 1]), textShadow: `5px 5px 0 ${N.line}`, transform: `translateX(${Math.sin(t * 60) * 20}px)`}}>SYSTEM ERROR 404</div></Center>
      </AbsoluteFill>
    );
  }
  const drop = (d: number) => iv(lt, [d, d + 0.45], [-900, 0], Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <Img0 src="gta/treehouse.png" />
      <Screen mode="title" p={1} glow={iv(lt, [7.2, 8], [1, 0])} t={t} />
      <Ellie x={520} y={930 + drop(8.0)} scale={0.55} t={tc} talking={false} />
      <Snooze x={300} y={980 + drop(8.2)} scale={0.8} t={t} />
      <Turtel x={860} y={930 + drop(8.4)} scale={0.85} t={tc} squash={iv(lt, [8.85, 9.0, 9.3], [0, 0.7, 0])} surprised={lt > 9 ? 0.8 : 0} mouth={mouthOf('turtel', t, pf)} />
      <Zip x={760} y={900 + drop(8.8)} scale={0.66} t={tc} />
      <Pip x={980} y={760 + drop(9.0)} scale={0.45} t={t} />
      <Mango x={880} y={780 + drop(9.2)} scale={0.62} t={tc} mouth={mouthOf('mango', t, pf)} />
      {lt > 10.4 && <div style={{position: 'absolute', left: 930, top: 470, fontFamily: F, fontWeight: 800, fontSize: 50, color: C.charcoal, transform: `scale(${pop(lt, 10.4)})`}}>😬</div>}
      <AbsoluteFill style={{background: '#fff', opacity: iv(lt, [7.2, 7.8], [1, 0])}} />
    </AbsoluteFill>
  );
};

// ---------------- 12. CELEBRATE ----------------
const Celebrate: React.FC<P> = ({t, lt, tc, pf}) => {
  const toss = [7.0, 8.6, 10.2].reduce((acc, s) => acc + arc(iv(lt, [s, s + 1.5], [0, 1]), 430), 0);
  const tossing = lt > 7 && lt < 11.7;
  const cheer = lt > 6.6 && lt < 12;
  const end = iv(lt, [15.9, 16.6], [0, 1]);
  return (
    <AbsoluteFill>
      <Img0 src="gta/treehouse.png" />
      <Screen mode="title" p={1} glow={0} t={t} />
      <Ellie x={300} y={930} scale={0.55} t={tc} talking={talking('ellie', t)} />
      <Mango x={600} y={925 - (cheer ? Math.abs(Math.sin(t * 6)) * 20 : 0)} scale={0.62} t={tc} mouth={mouthOf('mango', t, pf)} />
      <Zip x={1150} y={920 - (cheer || lt > 15.2 ? Math.abs(Math.sin(t * 7)) * 40 : 0)} scale={0.66} flip t={tc} mouth={mouthOf('zip', t, pf)} />
      <Snooze x={1420} y={990} scale={0.75} t={t} />
      <Pip x={1000} y={420 + Math.sin(t * 3) * 20} scale={0.45} t={t} flap={1} />
      <Rot x={860} y={830 + toss} deg={tossing ? (lt - 7) * 240 : 0}>
        <Turtel x={860} y={930 + toss} scale={0.85} t={tc} mouth={mouthOf('turtel', t, pf) || (lt > 2 && lt < 4.5 && Math.floor(t * 6) % 2 ? 0.6 : 0)} blink={blink(tc)} wave={lt > 13 ? 1 : 0} />
      </Rot>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {lt > 6.6 && Array.from({length: 60}).map((_, i) => { const k = (lt - 6.6) * (0.5 + (i % 7) * 0.1); const x = 860 + Math.cos(i * 2.4) * k * 300, y = 500 - Math.sin(i * 1.7 + 1) * 300 * Math.min(1, k) + k * k * 60; return <rect key={i} x={x} y={y} width={16} height={9} fill={[C.mustard, C.brick, C.leaf, '#9CC3D5', '#E58FA0'][i % 5]} transform={`rotate(${k * 300 + i * 20} ${x} ${y})`} />; })}
      </svg>
      {end > 0 && (
        <AbsoluteFill style={{background: `rgba(30,42,58,${0.82 * end})`}}>
          <Center top={180}><Label text={<>TURTEL THINGS <span style={{color: C.leaf}}>STUDIO</span></>} s={pop(lt, 16.0, 0.5)} size={100} tape /></Center>
          <Center top={430}><div style={{transform: `scale(${pop(lt, 16.6)}) rotate(-2deg)`, background: lt > 18 ? '#6b7682' : C.brick, color: C.cream, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '18px 56px'}}>{lt > 18 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div></Center>
          <Center top={610}><div style={{fontFamily: F, fontWeight: 700, fontSize: 40, color: C.mustard, opacity: iv(lt, [17, 17.5], [0, 1])}}>Same time next week? 🐢🎮</div></Center>
          <Center top={980}><div style={{fontFamily: F, fontWeight: 600, fontSize: 24, color: 'rgba(243,233,210,0.8)'}}>Fan parody. Not affiliated with Rockstar Games. "Turtel City" is a made-up game.</div></Center>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC<P>> = {hook: Hook, walk: Walk, boot: Boot, sucked: Sucked, welcome: Welcome, kidnap: Kidnap, car: CarScene, fight: Fight, rescue: Rescue, party: Party, glitch: GlitchScene, celebrate: Celebrate};
const NEON = new Set(['hook', 'welcome', 'kidnap', 'car', 'fight', 'rescue', 'party']);

export const Gta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pf = Math.floor(frame / 2) * 2;
  const tc = pf / fps;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) || tl.scenes[tl.scenes.length - 1];
  const lt = t - sc.start;
  const neon = NEON.has(sc.id) || (sc.id === 'sucked' && lt > 9.6) || (sc.id === 'glitch' && lt < 7.2);
  const Scene = SCENES[sc.id];
  const cut = iv(lt, [0, 0.4], [1.06, 1], outE);
  const flash = sc.start > 0 ? iv(lt, [0, 0.3], [0.45, 0]) : 0;
  const fade = Math.max(iv(t, [0, 0.4], [1, 0]), iv(t, [tl.duration - 1.0, tl.duration], [0, 1]));
  const capsOff = (sc.id === 'celebrate' && lt > 15.9) || (sc.id === 'welcome' && lt > 9.5 && lt < 18.2);
  return (
    <AbsoluteFill style={{background: neon ? N.night : C.cream}}>
      {neon ? <NeonDefs /> : <PaperDefs />}
      <AbsoluteFill style={{transform: `scale(${cut})`}}>
        <Scene t={t} lt={lt} tc={tc} pf={pf} />
      </AbsoluteFill>
      {!capsOff && <Captions t={t} font={F} words={words} />}
      {neon ? <NeonFinish frame={frame} /> : <><PaperTexture opacity={0.34} /><Finish /></>}
      {flash > 0 && <AbsoluteFill style={{background: neon ? `radial-gradient(ellipse at 50% 50%, rgba(255,79,163,0.8), rgba(51,214,255,0.3) 60%, rgba(0,0,0,0) 80%)` : 'radial-gradient(ellipse at 40% 40%, rgba(255,200,110,0.9), rgba(255,140,70,0.3) 50%, rgba(255,120,60,0) 75%)', mixBlendMode: 'screen', opacity: flash}} />}
      <AbsoluteFill style={{background: '#000', opacity: fade}} />
      <Audio src={staticFile('gta/mix.wav')} />
    </AbsoluteFill>
  );
};

// ---------------- thumbnail ----------------
export const GtaThumb: React.FC = () => (
  <AbsoluteFill style={{background: N.night}}>
    <NeonDefs />
    <NeonCity camX={-600} />
    <Boom x={1450} y={430} t={0.5} t0={0} size={1.5} word="" />
    <Car x={1300} y={1040} t={0} speed={0} driver={null} tilt={-4} />
    <Turtel x={560} y={1080} scale={2.3} t={0.3} gear={1} glasses mouth={0.5} />
    <div style={{position: 'absolute', right: 60, top: 40, fontFamily: F, fontWeight: 800, fontSize: 160, lineHeight: 0.9, textAlign: 'right', color: N.yellow, transform: 'skewX(-8deg)', textShadow: `7px 7px 0 ${N.line}, -7px 7px 0 ${N.line}, 7px -7px 0 ${N.line}, -7px -7px 0 ${N.line}, 0 0 40px ${N.magenta}`}}>TURTEL<br /><span style={{color: N.cyan}}>CITY</span></div>
    <div style={{position: 'absolute', left: 60, top: 60, background: N.red, color: N.white, fontFamily: F, fontWeight: 800, fontSize: 64, padding: '8px 28px', transform: 'rotate(-4deg)', border: `6px solid ${N.line}`}}>SUCKED IN?!</div>
    <NeonFinish frame={0} />
  </AbsoluteFill>
);

// ---------------- bake compositions ----------------
export {BakeSky, BakeFar, BakeMid, BakeNear, BakeWarehouse, BakeMansion, BakeTreehouse} from './art';
