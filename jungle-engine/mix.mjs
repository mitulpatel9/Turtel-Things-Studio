// Mixes voice lines + paper SFX + soft original music (ducked under voice) into public/mix.wav
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
const SR = 48000, DUR = 22.5, N = Math.ceil(DUR * SR);
const vo = JSON.parse(fs.readFileSync('src/vo.json', 'utf8'));
const START = {l1: 1.9, l2: 4.4, l3: 10.95, l4: 13.7};
const decode = f => new Float32Array(new Uint8Array(spawnSync(ffmpeg, ['-v','error','-i',f,'-f','f32le','-ac','1','-ar',String(SR),'-'], {maxBuffer: 1<<28}).stdout).buffer);
const voice = new Float32Array(N);
for (const l of vo) { const p = decode('public/' + l.src); const o = Math.round(START[l.id]*SR); for (let i=0;i<p.length&&o+i<N;i++) voice[o+i]+=p[i]*(l.who==='zip'?0.9:1); }
let pk=0; for (const v of voice) pk=Math.max(pk,Math.abs(v)); for (let i=0;i<N;i++) voice[i]*=0.8/pk;
let seed=9; const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647);
const mk=(d,fn)=>{const a=new Float32Array(Math.round(d*SR));for(let i=0;i<a.length;i++)a[i]=fn(i/SR);return a;};
// paper swish = filtered noise with a soft bell envelope; rustle = crackly noise bursts
let lp=0; const swish=mk(0.6,x=>{const p=x/0.6;const fc=500+2500*Math.sin(Math.PI*p);const k=1-Math.exp(-2*Math.PI*fc/SR);lp+=k*((rnd()*2-1)-lp);return lp*Math.sin(Math.PI*p)**2*1.1;});
const rustle=mk(0.35,x=>(rnd()*2-1)*(rnd()<0.25?1:0.25)*Math.exp(-x/0.09)*0.35);
let ph=0; const pop=mk(0.12,x=>{ph+=2*Math.PI*(320+600*Math.exp(-x/0.02))/SR;return Math.sin(ph)*Math.exp(-x/0.035)*0.5;});
const ding=mk(1.5,x=>(Math.sin(2*Math.PI*1046.5*x)+0.5*Math.sin(2*Math.PI*1568*x)*Math.exp(-x/0.3))*Math.exp(-x/0.5)*0.22);
let ph2=0; const thump=mk(0.4,x=>{ph2+=2*Math.PI*(55+60*Math.exp(-x/0.05))/SR;return Math.sin(ph2)*Math.exp(-x/0.12)*0.7;});
const boing=mk(0.5,x=>Math.sin(2*Math.PI*(300+180*Math.sin(x*40)*Math.exp(-x/0.15))*x)*Math.exp(-x/0.15)*0.25);
const fx=new Float32Array(N); const add=(a,t,g=1)=>{const o=Math.round(t*SR);for(let i=0;i<a.length&&o+i<N;i++)fx[o+i]+=a[i]*g;};
add(swish,0.0,0.5); add(rustle,0.7,0.6); add(rustle,2.0,0.5);
add(swish,9.9,1.0); add(thump,10.55,0.9); add(boing,10.15,0.8);
add(swish,13.1,0.9); add(rustle,16.4,0.4);
add(swish,17.7,0.8); add(thump,18.35,0.6); add(ding,18.9,1);
for (let i=0;i<5;i++) add(pop,18.25+0.8+i*0.12,0.8);
add(rustle,20.0,0.4);
// music: C - Am - F - G at 80 bpm, soft piano + pad + plucked bass
const mtof=m=>440*Math.pow(2,(m-69)/12); const music=new Float32Array(N);
const note=(t0,m,d,a,kind)=>{const f=mtof(m),o=Math.round(t0*SR),L=Math.round(d*SR);for(let i=0;i<L&&o+i<N;i++){const x=i/SR;let v;
 if(kind==='p')v=(Math.sin(2*Math.PI*f*x)*Math.exp(-x/1.0)+0.35*Math.sin(4*Math.PI*f*x)*Math.exp(-x/0.5)+0.12*Math.sin(6*Math.PI*f*x)*Math.exp(-x/0.3))*Math.min(1,x/0.004);
 else if(kind==='pad')v=(Math.sin(2*Math.PI*f*x)+0.5*Math.sin(2*Math.PI*f*1.004*x))*Math.min(1,x/1.0)*Math.min(1,(d-x)/1.2);
 else v=Math.sin(2*Math.PI*f*x)*Math.exp(-x/0.6)*Math.min(1,x/0.01);
 music[o+i]+=v*a;}};
const chords=[[48,52,55,60],[45,48,52,57],[41,45,48,53],[43,47,50,55]]; const beat=60/80, cd=beat*4;
const pat=[0,2,1,3,2,1,3,1], vel=[0.9,0.5,0.7,0.5,0.8,0.5,0.6,0.45];
for(let k=0;k*cd<DUR;k++){const ch=chords[k%4],t0=k*cd; for(const m of ch)note(t0,m,cd+1.2,0.03,'pad'); note(t0,ch[0]-12,cd,0.09,'b');
 for(let e=0;e<8;e++) note(t0+e*beat/2+(rnd()-0.5)*0.01,ch[pat[e]]+12,2.2,0.045*vel[e]*(0.85+rnd()*0.3),'p');}
// a brighter bell melody on the card shot
[[18.9,79],[19.65,76],[20.4,77],[21.15,79]].forEach(([t,m])=>note(t,m,1.6,0.05,'p'));
let mpk=0; for(const v of music) mpk=Math.max(mpk,Math.abs(v));
let env=0; const aA=1-Math.exp(-1/(0.03*SR)), aR=1-Math.exp(-1/(0.4*SR));
const out=new Int16Array(N*2);
for(let i=0;i<N;i++){const v=Math.abs(voice[i]);env+=(v>env?aA:aR)*(v-env);const duck=1-0.5*Math.min(1,env/0.08);const x=i/SR;
 const fade=Math.min(1,x/1.0)*Math.min(1,(DUR-x)/1.2); const m=music[i]/mpk*0.24*duck*fade;
 const s=voice[i]+fx[i]*0.55+m; const l=Math.round(Math.max(-1,Math.min(1,s))*32767); out[2*i]=l; out[2*i+1]=l;}
const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+out.byteLength,4);h.write('WAVE',8);h.write('fmt ',12);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(SR,24);h.writeUInt32LE(SR*4,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(out.byteLength,40);
fs.writeFileSync('public/mix.wav',Buffer.concat([h,Buffer.from(out.buffer)])); console.log('mix ok');
