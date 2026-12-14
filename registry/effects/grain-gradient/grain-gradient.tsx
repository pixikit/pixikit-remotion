import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { useSeconds, useUnit } from '../../lib/motion';
import { cssColor, Shader } from '../../lib/shader';

export const grainGradientSchema = z.object({
  preset: z.enum(['ember', 'lagoon', 'dusk', 'satin', 'dunes', 'tide', 'aurora', 'rings']),
  colors: z.array(z.string()),
  type: z.enum(['linear', 'radial']),
  angle: z.number().min(0).max(360),
  bands: z.number().min(1).max(6),
  softness: z.number().min(0).max(1),
  flow: z.number().min(0).max(2),
  scale: z.number().min(0.25).max(3),
  speed: z.number().min(0).max(3),
  silk: z.number().min(0).max(1),
  grainAmount: z.number().min(0).max(0.3),
  grainSize: z.number().min(0.5).max(4),
  grainAnimated: z.boolean(),
  contrast: z.number().min(0.5).max(1.6),
  saturation: z.number().min(0).max(2),
  variation: z.number().min(0).max(20),
  intro: z.boolean(),
  lightMode: z.boolean(),
  loopFrames: z.number().int().min(0).max(1800),
});

export type GrainGradientProps = z.infer<typeof grainGradientSchema> & { children?: React.ReactNode };

export const grainGradientDefaults: z.infer<typeof grainGradientSchema> = {
  preset: 'ember',
  colors: ['#120f17', '#2a0f0a', '#9a3412', '#f97316', '#fed7aa'],
  type: 'linear',
  angle: 55,
  bands: 1,
  softness: 1,
  flow: 0.8,
  scale: 1,
  speed: 1,
  silk: 0.35,
  grainAmount: 0.08,
  grainSize: 1.2,
  grainAnimated: true,
  contrast: 1,
  saturation: 1,
  variation: 0,
  intro: true,
  lightMode: false,
  loopFrames: 0,
};

const PRESETS: Record<string, Record<string, unknown>> = {
  ember: {},
  lagoon: { colors: ['#071318', '#0e7490', '#2dd4bf', '#ccfbf1'], angle: 20, flow: 0.9 },
  dusk: { colors: ['#120f17', '#3f0d1a', '#be123c', '#fb923c', '#fde68a'], angle: 150, silk: 0.4 },
  satin: { colors: ['#0c0c0f', '#3f3f46', '#a1a1aa', '#fafafa'], angle: 40, silk: 1, bands: 2 },
  dunes: { colors: ['#120f17', '#451a03', '#b45309', '#fbbf24', '#fef3c7'], angle: 70, silk: 0, bands: 2, softness: 0.08, scale: 1.2, grainAmount: 0.12, grainSize: 1.8 },
  tide: { colors: ['#06101f', '#0c4a6e', '#0284c7', '#7dd3fc', '#f0f9ff'], angle: 0, silk: 0.3, bands: 3, softness: 0.25, flow: 0.7 },
  aurora: { colors: ['#05110f', '#065f46', '#34d399', '#ecfccb'], angle: 100, silk: 0.6, bands: 3, flow: 1.1 },
  rings: { colors: ['#120f17', '#4c0519', '#e11d48', '#fecdd3'], silk: 0.3, bands: 3, flow: 0.7, type: 'radial', softness: 0.2 },
};

const UNTOUCHED: Record<string, unknown[]> = { colors: [['#120f17', '#2a0f0a', '#9a3412', '#f97316', '#fed7aa']], angle: [55], flow: [0.8], silk: [0.35], bands: [1], softness: [1], scale: [1], grainAmount: [0.08], grainSize: [1.2], type: ['linear'] };

const same = (a: unknown, b: unknown) => JSON.stringify(a).toLowerCase() === JSON.stringify(b).toLowerCase();

function withPreset<T extends { preset: string }>(raw: T): T {
  const next = PRESETS[raw.preset];
  if (!next) return raw;
  const out: Record<string, unknown> = { ...raw };
  for (const key in next) {
    if (out[key] === undefined || (UNTOUCHED[key] ?? []).some((value) => same(out[key], value))) out[key] = next[key];
  }
  return out as unknown as T;
}

const FRAGMENT = `uniform float uT;
uniform vec2 uPtr;
uniform vec2 uLag;
uniform vec2 uVel;
uniform float uHover;
uniform vec3 uClick;
uniform float uIntro;
float hash(vec2 p){
  p=fract(p*vec2(123.34,456.21));
  p+=dot(p,p+45.32);
  return fract(p.x*p.y);
}
float vnoise(vec2 p){
  vec2 i=floor(p);
  vec2 f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);
}
mat2 rot(float a){
  float c=cos(a);
  float s=sin(a);
  return mat2(c,-s,s,c);
}
float edge(vec2 uv,float f){
  vec2 e=smoothstep(vec2(0.0),vec2(0.001+f*0.5),uv)*smoothstep(vec2(0.0),vec2(0.001+f*0.5),1.0-uv);
  return mix(1.0,e.x*e.y,step(0.0001,f));
}
uniform vec3 uTr0;
uniform vec3 uTr1;
uniform vec3 uTr2;
uniform vec3 uTr3;
uniform vec3 uTr4;
uniform vec3 uTr5;
uniform vec3 uTr6;
uniform vec3 uTr7;
float trSeg(vec2 p,float ratio,float sz,vec3 a,vec3 b){
  if(b.z>90.0)return 0.0;
  vec2 pa=p-(a.xy-0.5)*vec2(ratio,1.0);
  vec2 ba=(b.xy-a.xy)*vec2(ratio,1.0);
  float k=clamp(dot(pa,ba)/max(dot(ba,ba),0.0001),0.0,1.0);
  float d=length(pa-ba*k);
  return exp(-d*d/sz)*exp(-mix(a.z,b.z,k)*1.5);
}
float wake(vec2 p,float ratio,float sz){
  float w=trSeg(p,ratio,sz,vec3(uPtr,0.0),uTr0);
  w=max(w,trSeg(p,ratio,sz,uTr0,uTr1));
  w=max(w,trSeg(p,ratio,sz,uTr1,uTr2));
  w=max(w,trSeg(p,ratio,sz,uTr2,uTr3));
  w=max(w,trSeg(p,ratio,sz,uTr3,uTr4));
  w=max(w,trSeg(p,ratio,sz,uTr4,uTr5));
  w=max(w,trSeg(p,ratio,sz,uTr5,uTr6));
  w=max(w,trSeg(p,ratio,sz,uTr6,uTr7));
  return w;
}
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform vec3 uC4;
uniform vec3 uC5;
uniform vec3 uC6;
uniform vec3 uC7;
uniform float uCN;
vec3 pal(float t){
  t=clamp(t,0.0,1.0)*max(uCN-1.0,0.0);
  vec3 c=uC0;
  c=mix(c,uC1,clamp(t,0.0,1.0));
  c=mix(c,uC2,clamp(t-1.0,0.0,1.0));
  c=mix(c,uC3,clamp(t-2.0,0.0,1.0));
  c=mix(c,uC4,clamp(t-3.0,0.0,1.0));
  c=mix(c,uC5,clamp(t-4.0,0.0,1.0));
  c=mix(c,uC6,clamp(t-5.0,0.0,1.0));
  c=mix(c,uC7,clamp(t-6.0,0.0,1.0));
  return c;
}
uniform float uRadial;
uniform float uAngle;
uniform float uBands;
uniform float uSoft;
uniform float uFlow;
uniform float uScale;
uniform float uSilk;
uniform float uGrain;
uniform float uGsize;
uniform float uGanim;
uniform float uCon;
uniform float uSat;
uniform float uVar;
uniform float uOn;
uniform float uWk;
uniform float uStir;
void main(){
  vec2 uv=gl_FragCoord.xy/uResolution;
  float asp=uResolution.x/uResolution.y;
  vec2 p=(uv-0.5)*vec2(asp,1.0);
  vec2 m=(uPtr-0.5)*vec2(asp,1.0);
  vec2 l=(uLag-0.5)*vec2(asp,1.0);
  float dm=length(p-m);
  vec2 q=p-(m-l)*uStir*1.6*uOn*exp(-dm*dm*5.0);
  float wk=wake(p,asp,0.05)*uStir*uWk;
  q+=0.05*wk*vec2(sin(p.y*17.0+uT),cos(p.x*15.0-uT));
  vec2 c=(uClick.xy-0.5)*vec2(asp,1.0);
  float age=uClick.z;
  vec2 pc=q-c;
  q=c+rot(3.2*exp(-age*0.6)*exp(-dot(pc,pc)*8.0)*smoothstep(0.0,0.3,age))*pc;
  float t=uT*0.25;
  vec2 w=q/uScale;
  vec2 b=vec2(sin(w.y*2.1+t+uVar*1.3)+0.5*sin(w.x*3.3-t*0.7+uVar*2.1),cos(w.x*1.8-t*0.8+uVar*0.7)+0.5*cos(w.y*3.7+t*0.6+uVar*1.9));
  vec2 b2=vec2(sin((w.y+b.x*0.4)*4.3+t*1.3),cos((w.x+b.y*0.4)*4.1-t*1.1));
  vec2 bend=(b*0.16+b2*0.07*max(uFlow-0.6,0.0))*uFlow*uScale;
  vec2 g2=q+bend;
  vec2 gu=g2/vec2(asp,1.0);
  float lin=dot(gu,vec2(sin(uAngle),cos(uAngle)))/(abs(sin(uAngle))+abs(cos(uAngle)))+0.5;
  float rad=1.0-length(g2)*1.35;
  float g=pow(clamp(mix(lin,rad,uRadial),0.0,1.0),1.6);
  float gb=mix(g*uBands,(1.0-length(g2)*0.62)*uBands,uRadial);
  float tri=1.0-abs(fract(gb*0.5)*2.0-1.0);
  g=mix(g,tri,step(1.5,uBands));
  float n=max(uCN-1.0,1.0);
  float st=g*n;
  float fl=floor(st);
  float fr=st-fl;
  float hard=(fl+smoothstep(0.5-0.5*max(uSoft,0.02),0.5+0.5*max(uSoft,0.02),fr))/n;
  g=mix(hard,g,uSoft*uSoft);
  float bloom=uIntro*uIntro*(3.0-2.0*uIntro);
  g*=smoothstep(bloom*1.7,bloom*1.7-0.6,length(p))*step(0.001,bloom)+(1.0-step(0.001,bloom))*0.0;
  vec3 col=pal(g);
  float sat=sin(st*3.1416+(bend.x+bend.y)*9.0);
  float sk=uSilk*mix(mix(0.12,1.0,smoothstep(0.0,0.5,uSoft)),1.0,1.0-step(1.5,uBands));
  col*=1.0+sk*0.28*sat;
  col+=sk*0.10*pow(max(sat,0.0),6.0);
  float lum=dot(col,vec3(0.299,0.587,0.114));
  col=mix(vec3(lum),col,uSat);
  col=(col-0.5)*uCon+0.5;
  float gr=hash(floor(gl_FragCoord.xy/max(uGsize,0.5))+fract(uGanim)*71.0)-0.5;
  col+=gr*uGrain*1.5;
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}`;

export const GrainGradient: React.FC<GrainGradientProps> = ({ children, ...raw }) => {
  const { fps } = useVideoConfig();
  const real = useSeconds();
  const u = useUnit();
  const p = withPreset(raw);
  const list = p.lightMode ? ['#ffffff', ...p.colors.slice(p.colors.length > 3 ? 2 : 1).reverse()] : p.colors;
  const palette: Record<string, number | number[]> = { uCN: Math.max(1, Math.min(list.length, 8)) };
  for (let i = 0; i < 8; i++) palette['uC' + i] = cssColor(list[Math.min(i, list.length - 1)] ?? '#000000');
  const rest = [0.5, 0.5, 99];
  const uniforms = (seconds: number) => ({
    ...palette, uTr0: rest, uTr1: rest, uTr2: rest, uTr3: rest, uTr4: rest, uTr5: rest, uTr6: rest, uTr7: rest,
    uT: seconds * p.speed, uPtr: [0.5, 0.5], uLag: [0.5, 0.5], uVel: [0, 0], uHover: 0, uClick: rest, uIntro: p.intro ? Math.min(real / 1.8, 1) : 1,
    uRadial: p.type === 'radial' ? 1 : 0, uAngle: (p.angle * Math.PI) / 180, uBands: p.bands, uSoft: p.softness, uFlow: p.flow, uScale: p.scale,
    uSilk: p.silk, uGrain: p.grainAmount, uGsize: p.grainSize * 2.5 * u, uGanim: p.grainAnimated ? real : 0, uCon: p.contrast, uSat: p.saturation,
    uVar: p.variation, uOn: 0, uWk: 0, uStir: 0,
  });
  return (
    <AbsoluteFill>
      <Shader fragment={FRAGMENT} loop={p.loopFrames / fps} uniforms={uniforms} />
      {children}
    </AbsoluteFill>
  );
};
